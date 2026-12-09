# Security Specification — THE CAREER GAZETTE

## Phase 0: Data Invariants & Threat Model

1. **Identity Isolation (PII Protection)**: `/users/{userId}` stores `email` and `displayName`. Only the authenticated user whose `request.auth.uid == userId` may `get`, `create`, or `update` their own profile. Blanket `list` on `/users` is strictly denied (`if false`).
2. **Master Gate Ownership**: Subcollections (`/users/{userId}/survey/{surveyId}`, `/users/{userId}/roadmaps/{careerId}`, `/users/{userId}/savedCareers/{careerId}`) require BOTH `request.auth.uid == userId` AND verification that the parent `/users/{userId}` document exists (`exists(/databases/$(database)/documents/users/$(userId))`), and enforce `incoming().userId == request.auth.uid`.
3. **Immutable Ownership & Temporal Integrity**: `uid`, `userId`, and `createdAt` cannot be modified on `update`. All `create` operations require `createdAt == request.time && updatedAt == request.time`, and all `update` operations require `updatedAt == request.time`.
4. **Strict Key & Size Bounds**: Every write validates exact required and allowed keys (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update), string length bounds (`headlineTag` <= 80, `schoolOrFocus` <= 100, `bio` <= 320, `cohortLabel` <= 40, `personalMotto` <= 140), ID regex (`^[a-zA-Z0-9_\-]+$`), enum allowlists (`accentColor`, `paperTone`, `avatarIcon`, `frameStyle`, `backdropStyle`), bounded array lengths (`interests.size() <= 15`, `completedTaskIds.size() <= 50`, `removedTaskIds.size() <= 50`, `customTasks.size() <= 40`), and per-task field validation (`weekNumber` 1–4, `title` 1–140 chars, `description` 0–320 chars, `estimatedMinutes` 5–600).

## The "Dirty Dozen" Adversarial Payloads (All Must Fail with PERMISSION_DENIED)

1. Unauthenticated read of `/users/alice`.
2. Unauthenticated write to `/users/alice/survey/profile`.
3. Cross-user read: Bob reading `/users/alice`.
4. Cross-user list: Bob listing `/users`.
5. Identity spoofing on create: Bob writing `/users/bob/survey/profile` with `userId: "alice"`.
6. Ghost/shadow field injection on user create: `{ uid: "bob", ..., isAdmin: true }`.
7. Ghost/shadow field injection on update: updating `/users/bob` with `{ role: "editor" }`.
8. Path ID poisoning: creating `/users/bob/roadmaps/../../bad$id` or 500-char ID.
9. Oversized string DoS: writing `dreamCareer` > 120 chars, `notes` > 500 chars, or custom task `title` > 140 chars.
10. Unbounded array DoS: writing `completedTaskIds` > 50 items, `customTasks` > 40 items, or `interests` > 15 items.
11. Timestamp forgery: creating a document with client-supplied past/future `createdAt` != `request.time`.
12. Immutable field mutation: updating `createdAt` or `uid` / `userId` on an existing document.
