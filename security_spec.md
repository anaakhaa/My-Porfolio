# Security Specification (`security_spec.md`)

## 1. Data Invariants
1. Only the verified portfolio owner (`request.auth.token.email == 'anakharejaniremesh227@gmail.com'` AND `request.auth.token.email_verified == true`) can create or update `/portfolio/profile`.
2. Public visitors may only `get` the singleton document `/portfolio/profile` (`allow list` is denied to prevent collection enumeration).
3. No document in `/portfolio` other than `profile` can ever be read or written (`docId == 'profile'` and `isValidId(docId)`).
4. `ownerUid` must equal `request.auth.uid` on create and remain immutable on update; `ownerEmail` must equal `'anakharejaniremesh227@gmail.com'` and remain immutable.
5. All string fields enforce explicit min/max lengths and URL format guards (`^https://.*` for `linkedin` and `github`); `updatedAt` must equal server `request.time`.
6. Deletion of `/portfolio/profile` is unconditionally forbidden (`allow delete: if false`).

## 2. The "Dirty Dozen" Payloads (Expected: `PERMISSION_DENIED`)
1. Unauthenticated visitor attempts `setDoc` on `/portfolio/profile`.
2. Signed-in non-owner (`other@gmail.com`, verified) attempts `updateDoc` on `/portfolio/profile`.
3. Spoofed email user (`anakharejaniremesh227@gmail.com` with `email_verified: false`) attempts `create`/`update` on `/portfolio/profile`.
4. Owner attempts `create` with `ownerUid` set to another user's UID (`identity spoofing`).
5. Owner attempts `create` or `update` with a shadow field (`isAdmin: true` or `extraField: "x"`).
6. Owner attempts `create` on `/portfolio/other_doc` (non-singleton document ID).
7. Attacker attempts `get` on `/portfolio/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa` (ID poisoning > 128 chars or invalid characters).
8. Public or authenticated user attempts `list` (collection query) on `/portfolio`.
9. Owner attempts `update` changing immutable `ownerUid` or `ownerEmail`.
10. Owner attempts `update` with `summary` exceeding 1500 characters (Denial-of-Wallet payload bloat).
11. Owner attempts `update` with `linkedin: "javascript:alert(1)"` (non-HTTPS URL injection).
12. Owner attempts `update` with client-forged timestamp (`updatedAt: new Date('2099-01-01')` instead of `request.time`) or attempts `deleteDoc`.
