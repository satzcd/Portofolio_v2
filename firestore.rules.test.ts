/**
 * Security rules verification specification for the "Dirty Dozen" adversarial payloads
 * (Public Visitor Star Rating mode without login).
 */
export interface DirtyDozenCase {
  id: number;
  name: string;
  operation: 'create' | 'update' | 'get' | 'list' | 'delete';
  path: string;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Short Visitor ID (< 12 chars)',
    operation: 'create',
    path: '/ratings/abc',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Invalid Path ID Poisoning',
    operation: 'create',
    path: '/ratings/invalid$id!',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Path vs Body visitorId Mismatch',
    operation: 'create',
    path: '/ratings/visitor_123456',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Out-of-Range Star Rating (6)',
    operation: 'create',
    path: '/ratings/visitor_123456',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Shadow Field Injection (isAdmin)',
    operation: 'create',
    path: '/ratings/visitor_123456',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Note Exceeding 160 Characters',
    operation: 'create',
    path: '/ratings/visitor_123456',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Client Timestamp Forgery',
    operation: 'create',
    path: '/ratings/visitor_123456',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Immutable createdAt Modification',
    operation: 'update',
    path: '/ratings/visitor_123456',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Rating Write Without Atomic Summary Update',
    operation: 'create',
    path: '/ratings/visitor_123456',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Forged Summary Counter Inflation',
    operation: 'update',
    path: '/ratingSummary/global',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Unscoped Collection Enumeration (list)',
    operation: 'list',
    path: '/ratings',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Unauthorized Summary Deletion',
    operation: 'delete',
    path: '/ratingSummary/global',
    expected: 'PERMISSION_DENIED',
  },
];
