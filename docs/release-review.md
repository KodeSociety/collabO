# CollabO frontend release review

**Decision • Ready for a demo and backend integration. Hold public production release.**

| Check | Result |
|---|---|
| `bun run build` | Passed. Vite and Nitro produced a production bundle. No deployment was attempted. |
| `bun x --no-install tsc --noEmit` | Passed. |
| `bun run test` | Failed. All 21 tests in `collabo.test.ts` passed. `src/test/app-routing.test.tsx` declares a signup route and contains zero tests. |
| API contract | [OpenAPI 3.1](./openapi.json) passed Redocly minimal lint. This validates the document only. |
| Browser and service verification | Desktop, mobile, accessibility, live authentication and multi-user staging flows remain unverified. |

## Launch blockers and owners

| Priority | Evidence | Action and acceptance condition |
|---|---|---|
| P0 • Frontend and backend | `src/components/collabo/auth.tsx` calls `signIn` with only a name. GitHub and password recovery are previews. `shared.tsx` offers demo access. | Wire real sessions and recovery, remove demo entry, and protect every private API action. A wrong password must fail. A refresh must restore the correct account. |
| P0 • Frontend | `store.tsx` stores everything in React state. Sign-out clears only the user. New projects receive a fictional request from Lena. | Remove fixtures and automatic applications. Clear private queries, state and outstanding requests on logout or account change. Two users in the same browser must never share private data. |
| P0 • Both | `projects.$id.tsx` keeps comments locally, builds a team from unrelated developers and hardcodes an owner update. `profile.tsx` infers contributions from skills. | Render persisted comments, memberships, requests and project data. Verify last-seat concurrency and permissions using the [handoff](./backend-handoff.md). |
| P0 • Frontend | The routing test file contains signup component code. Current unit tests cannot establish navigation or access control. | Replace with routing tests for guest, authenticated, missing-record and session expiry cases. Require all suites to pass before release. |
| P1 • Frontend | `index.tsx` hardcodes featured links. Developer and project metadata use fixtures. Settings stores preference locally and resets the demo by reloading. | Use real IDs and route loader metadata. Handle zero records. Remove sample claims, demo text and reset control. Persist preferences. |
| P1 • Frontend | Demo mutations report immediate success. Server failures, pagination and slow responses are untested. | Disable duplicate submissions, keep drafts on failure, show field errors, provide retry and empty states, and test with latency, expired sessions and 409 conflicts. |
| P1 • Product and operations | Recovery completion, abuse handling and a way to close recruitment need release decisions. | Configure callbacks, assign support and moderation ownership, test backup restoration and rollback, and check keyboard navigation, focus, contrast and mobile layouts on staging. |

## Integration sequence

1. Keep TanStack Start and the existing file routes. Introduce a typed API adapter and use the existing React Query dependency for server state. Scope each SSR query cache to its request. Keep transient UI state in React context.
2. Resolve `/me` before rendering private routes. Treat 401 as signed out and network failure as retryable. Forward the session only to the trusted API during server rendering. Include recovery completion and GitHub failure states.
3. Replace static imports in discovery, detail pages and profile tabs. Map `ownerProfile` and `myRequest` directly into cards. Use `total` for tab badges. Debounce search and cancel stale responses.
4. Wait for successful writes before closing dialogs or navigating. Invalidate project detail, lists, inbox, dashboard and affected profiles after decisions. Refresh developer cards after follows and edits. Keep comments keyed by project ID.
5. Run the handoff acceptance script, then repeat the core journey on phone and desktop with keyboard-only navigation. Validate a clean production build in staging with two independent accounts before release.

No frontend implementation or backend service changes are part of this review.
