import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

export const RATING_NOTE_MAX_LENGTH = 160;
export const VISITOR_ID_PATTERN = /^[a-zA-Z0-9_\-]{12,64}$/;
const VISITOR_STORAGE_KEY = 'portfolio-visitor-id';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  const serialized = JSON.stringify(errInfo);
  console.error('Firestore Error: ', serialized);
  throw new Error(serialized);
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') {
    return 'visitor_ssr_default_id';
  }
  const existing = window.localStorage.getItem(VISITOR_STORAGE_KEY);
  if (existing && VISITOR_ID_PATTERN.test(existing)) {
    return existing;
  }
  const randomPart =
    typeof window.crypto !== 'undefined' && typeof window.crypto.randomUUID === 'function'
      ? window.crypto.randomUUID().replace(/-/g, '').slice(0, 24)
      : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
  const generated = `visitor_${randomPart}`;
  window.localStorage.setItem(VISITOR_STORAGE_KEY, generated);
  return generated;
}

export interface RatingSummaryData {
  totalVotes: number;
  totalStars: number;
  star1: number;
  star2: number;
  star3: number;
  star4: number;
  star5: number;
}

export interface VisitorRatingData {
  stars: number;
  note: string;
}

export const EMPTY_RATING_SUMMARY: RatingSummaryData = {
  totalVotes: 0,
  totalStars: 0,
  star1: 0,
  star2: 0,
  star3: 0,
  star4: 0,
  star5: 0,
};

export async function fetchRatingSummary(): Promise<RatingSummaryData> {
  const path = 'ratingSummary/global';
  try {
    const snapshot = await getDoc(doc(db, 'ratingSummary', 'global'));
    if (!snapshot.exists()) {
      return EMPTY_RATING_SUMMARY;
    }
    const data = snapshot.data();
    return {
      totalVotes: typeof data.totalVotes === 'number' ? data.totalVotes : 0,
      totalStars: typeof data.totalStars === 'number' ? data.totalStars : 0,
      star1: typeof data.star1 === 'number' ? data.star1 : 0,
      star2: typeof data.star2 === 'number' ? data.star2 : 0,
      star3: typeof data.star3 === 'number' ? data.star3 : 0,
      star4: typeof data.star4 === 'number' ? data.star4 : 0,
      star5: typeof data.star5 === 'number' ? data.star5 : 0,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchVisitorRating(visitorId: string): Promise<VisitorRatingData | null> {
  if (!VISITOR_ID_PATTERN.test(visitorId)) return null;
  const path = `ratings/${visitorId}`;
  try {
    const snapshot = await getDoc(doc(db, 'ratings', visitorId));
    if (!snapshot.exists()) return null;
    const data = snapshot.data();
    return {
      stars: typeof data.stars === 'number' ? data.stars : 0,
      note: typeof data.note === 'string' ? data.note : '',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function submitVisitorRating(
  starsInput: number,
  noteInput: string,
): Promise<{ summary: RatingSummaryData; userRating: VisitorRatingData; isUpdate: boolean }> {
  const visitorId = getOrCreateVisitorId();
  const validStars = Math.min(5, Math.max(1, Math.round(starsInput)));
  const cleanNote = noteInput.trim().slice(0, RATING_NOTE_MAX_LENGTH);
  const ratingRef = doc(db, 'ratings', visitorId);
  const summaryRef = doc(db, 'ratingSummary', 'global');
  const path = `ratings/${visitorId}`;

  try {
    return await runTransaction(db, async (tx) => {
      const [ratingSnap, summarySnap] = await Promise.all([
        tx.get(ratingRef),
        tx.get(summaryRef),
      ]);

      const currentSummary: RatingSummaryData = summarySnap.exists()
        ? {
            totalVotes: Number(summarySnap.data().totalVotes ?? 0),
            totalStars: Number(summarySnap.data().totalStars ?? 0),
            star1: Number(summarySnap.data().star1 ?? 0),
            star2: Number(summarySnap.data().star2 ?? 0),
            star3: Number(summarySnap.data().star3 ?? 0),
            star4: Number(summarySnap.data().star4 ?? 0),
            star5: Number(summarySnap.data().star5 ?? 0),
          }
        : { ...EMPTY_RATING_SUMMARY };

      const isUpdate = ratingSnap.exists();
      const previousStars = isUpdate ? Number(ratingSnap.data().stars ?? 0) : 0;

      const bucketKey = (starValue: number) =>
        `star${starValue}` as 'star1' | 'star2' | 'star3' | 'star4' | 'star5';

      const nextSummary: RatingSummaryData = {
        totalVotes: isUpdate ? currentSummary.totalVotes : currentSummary.totalVotes + 1,
        totalStars: currentSummary.totalStars - previousStars + validStars,
        star1: currentSummary.star1,
        star2: currentSummary.star2,
        star3: currentSummary.star3,
        star4: currentSummary.star4,
        star5: currentSummary.star5,
      };

      if (isUpdate && previousStars >= 1 && previousStars <= 5) {
        const prevKey = bucketKey(previousStars);
        nextSummary[prevKey] = Math.max(0, nextSummary[prevKey] - 1);
      }
      const nextKey = bucketKey(validStars);
      nextSummary[nextKey] += 1;

      if (isUpdate) {
        tx.update(ratingRef, {
          stars: validStars,
          note: cleanNote,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(ratingRef, {
          visitorId,
          stars: validStars,
          note: cleanNote,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      if (summarySnap.exists()) {
        tx.update(summaryRef, {
          ...nextSummary,
          lastVisitorId: visitorId,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(summaryRef, {
          ...nextSummary,
          lastVisitorId: visitorId,
          updatedAt: serverTimestamp(),
        });
      }

      return {
        summary: nextSummary,
        userRating: { stars: validStars, note: cleanNote },
        isUpdate,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function getFirebaseUpgradeLink(): string {
  return `https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/databases/${firebaseConfig.firestoreDatabaseId}/data?openUpgradeDialog=true`;
}
