# Firestore Security Specification (`security_spec.md`)

## Data Invariants
1. **Strict Ownership**: A `/userProgress/{userId}` document may only be read, created, updated, or deleted when `request.auth != null`, `request.auth.token.email_verified == true`, `isValidId(userId)`, and `request.auth.uid == userId`.
2. **No Collection Listing**: Users may never list `/userProgress` across accounts (`allow list: if false;`).
3. **Strict Schema & Bounds**: Every required key (`ownerId`, `practisedPhraseIds`, `completedDialogueIds`, `dialogueStepById`, `completedTranslationIds`, `correctTranslationIds`, `completedFillBlankIds`, `correctFillBlankIds`, `speechRate`, `lastActivity`, `createdAt`, `updatedAt`) must be present on `create` with zero shadow keys (`hasOnly`). Every array is bounded (`<= 100` or `<= 50`) and first-element typed when non-empty.
4. **Immutable Ownership & Creation Time**: `ownerId` must equal `request.auth.uid` on create and remain immutable on update. `createdAt` must equal `request.time` on create and remain immutable on update. `updatedAt` must equal `request.time` on both create and update.
5. **No PII Storage**: Emails and personal details are never written to Firestore.

## Dirty Dozen Adversarial Payloads (Expected: `PERMISSION_DENIED`)
1. **Unauthenticated read**: `get(/userProgress/userA)` with `auth = null`.
2. **Cross-user read**: `get(/userProgress/userB)` signed in as `userA`.
3. **Collection list scraping**: `list(/userProgress)` signed in as `userA`.
4. **Unverified email write**: `create(/userProgress/userA, validPayload)` with `email_verified = false`.
5. **Identity spoofing on create**: `create(/userProgress/userA, { ...validPayload, ownerId: "userB" })` signed in as `userA`.
6. **Shadow/ghost field injection**: `create(/userProgress/userA, { ...validPayload, isAdmin: true })`.
7. **Oversized document ID poisoning**: `create(/userProgress/<150-char-id>, validPayload)`.
8. **Invalid ID character poisoning**: `create(/userProgress/user$A!, validPayload)`.
9. **Array overflow (Denial of Wallet)**: `create(/userProgress/userA, { ...validPayload, practisedPhraseIds: [101 strings] })`.
10. **Timestamp forgery on create/update**: `create(/userProgress/userA, { ...validPayload, createdAt: "2020-01-01T00:00:00Z" })`.
11. **Mutating immutable `createdAt` or `ownerId` on update**: `update(/userProgress/userA, { ownerId: "userB", updatedAt: request.time })`.
12. **Invalid `speechRate` enum / poisoned `lastActivity` payload**: `update(/userProgress/userA, { speechRate: 99, updatedAt: request.time })`.
