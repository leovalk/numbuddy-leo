# NumBuddy

## Current State

Version 35 is live with 11 modules, user accounts via Internet Identity, multi-learner profiles backed by the ICP backend, Parent & Teacher Dashboard, and accessibility improvements. The codebase has three outstanding data integrity issues from the Milestone 1 audit:

1. A `console.log` leaking certificate bytes in `StorageClient.ts:getCertificate()` — was supposed to be removed in Sprint 4a but is still present.
2. `saveSessionToBackend` in `progress.ts` makes one attempt and silently discards failures. If the ICP call fails (timeout, transient error), the session is saved only to localStorage and the user has no feedback.
3. Analytics functions (`getStreak`, `getModuleTrend`, `getSuggestedModule`, `getSparklineData`) all read from localStorage. The `ProgressScreen` does not re-sync from the backend when navigated to, so a logged-in user who played sessions on another device may see stale analytics until they log out and back in.

## Requested Changes (Diff)

### Add
- Retry logic in `saveSessionToBackend`: attempt up to 3 times with exponential backoff; return a boolean success indicator.
- A non-intrusive failure toast in `App.tsx` shown briefly when all retry attempts fail, telling the user the session was saved locally but not to the account.
- A background sync in `ProgressScreen`: when the component mounts and the user is logged in, call `syncProgressFromBackend` silently, then re-compute and display the refreshed analytics.

### Modify
- `StorageClient.ts` — remove the `console.log("Certificate:", respone.certificate)` line.
- `progress.ts` — `saveSessionToBackend` signature unchanged but now retries and returns `Promise<boolean>`.
- `App.tsx` — wire the failure toast; pass `actor` down to `ProgressScreen`.
- `ProgressScreen.tsx` — accept optional `actor` prop; on mount, if actor is available, sync and refresh stats state.

### Remove
- `console.log` in `StorageClient.ts:getCertificate()`.

## Implementation Plan

1. Remove the `console.log` from `StorageClient.ts`.
2. Update `saveSessionToBackend` in `progress.ts` to retry up to 3 times (1s, 2s backoff) and return `Promise<boolean>`.
3. Add `SaveFailedToast` component to `App.tsx`; update `handleResult` to show toast on failure.
4. Pass `actor` from `App.tsx` to `ProgressScreen`.
5. In `ProgressScreen`, add `actor` prop and `useEffect` that calls `syncProgressFromBackend` on mount if logged in, then updates a `refreshKey` to trigger stats recomputation.
