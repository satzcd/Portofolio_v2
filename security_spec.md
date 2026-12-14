# Security Specification — Portfolio Star Rating (Public Visitor Mode)

## 1. Data Invariants
1. **Loginless Opaque Token**: Each visitor browser generates an opaque `visitorId` (`12..64` chars, `[a-zA-Z0-9_\-]+`) stored in `localStorage` so ratings work immediately without requiring sign-in.
2. **Zero PII Exposure**: Neither `/ratings/{visitorId}` nor `/ratingSummary/global` stores `email`, `phone`, `address`, or personal names.
3. **Bounded Star Values & Notes**: `stars` must be an integer in `[1, 5]`; optional `note` must be a string with length `<= 160`.
4. **Atomic Aggregate Consistency**: Any create or update on `/ratings/{visitorId}` must atomically create or update `/ratingSummary/global` in the same Firestore transaction (`existsAfter`/`getAfter`), ensuring `totalVotes`, `totalStars`, and `star1`..`star5` match the underlying write.
5. **Immutable Creation Metadata**: `visitorId` and `createdAt` on `/ratings/{visitorId}` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
6. **No Collection Scraping**: `allow list` on both `/ratings` and `/ratingSummary` is explicitly denied (`false`).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Short/Empty Visitor ID**: Caller targets `/ratings/abc` (`< 12` chars) -> `PERMISSION_DENIED`.
2. **ID Poisoning**: Caller targets `/ratings/invalid$id!` -> `PERMISSION_DENIED`.
3. **Path-Field Mismatch**: Caller creates `/ratings/visitor_123456` with `visitorId: 'visitor_999999'` -> `PERMISSION_DENIED`.
4. **Out-of-Range Stars**: Caller submits `stars: 6`, `stars: 0`, or `stars: 4.5` -> `PERMISSION_DENIED`.
5. **Shadow Field Injection**: Caller injects `{ isAdmin: true }` or `{ email: 'x@y.com' }` -> `PERMISSION_DENIED`.
6. **Resource Exhaustion Note**: Caller sends a `note` string of 500 characters (`> 160`) -> `PERMISSION_DENIED`.
7. **Timestamp Forgery**: Caller passes a backdated client `Timestamp` instead of `request.time` -> `PERMISSION_DENIED`.
8. **Immutable Field Tampering**: Caller updates `createdAt` or `visitorId` on an existing rating -> `PERMISSION_DENIED`.
9. **Orphaned Rating Without Summary Sync**: Caller writes `/ratings/{visitorId}` without updating `/ratingSummary/global` in the same transaction -> `PERMISSION_DENIED`.
10. **Forged Aggregate Inflation**: Caller updates `/ratingSummary/global` (`totalStars + 500`, `totalVotes + 1`) without a matching `/ratings/{visitorId}` write -> `PERMISSION_DENIED`.
11. **Collection Enumeration**: Caller runs `getDocs(collection(db, 'ratings'))` or `getDocs(collection(db, 'ratingSummary'))` -> `PERMISSION_DENIED`.
12. **Unauthorized Deletion**: Caller attempts `deleteDoc('/ratings/{visitorId}')` or `deleteDoc('/ratingSummary/global')` -> `PERMISSION_DENIED`.
