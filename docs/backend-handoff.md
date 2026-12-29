# CollabO | Backend implementation handoff

**Status • Proposed v1 contract, ready for implementation.** Import [openapi.json](./openapi.json) into Postman or an OpenAPI 3.1 viewer. Set the server to your staging origin plus `/api/v1`. No backend is connected yet. This brief covers all 14 page routes and their dialogs. See [release review](./release-review.md) for frontend work.

CollabO lets people discover developers and projects, publish a project, ask to join a team, and accept or decline applicants. Projects, profiles, memberships and discussion are public. Request messages belong only to the applicant and the project owner. Following is one-way. Availability is a public profile badge, independent of project capacity.

## Build this first

**First demo with real data** — Alice signs up and creates a project with one vacancy. Bob finds it, requests to join, and Alice accepts. After separate browser refreshes, Bob sees the project under Joined, Alice sees a team of two, and a third user sees no vacancy or private messages. Make this pass against staging before polishing recommendations.

1. Agree on the contract and provision staging. Use one HTTP service, managed authentication with email recovery and GitHub support, and one PostgreSQL database. Use the team's existing stack if available. A TypeScript service can reuse the project's Zod validation patterns. Keep one same-origin `/api/v1` boundary so the browser and TanStack server rendering use the same session.
2. Set up a session resolver, request validation, error mapping and a public profile serializer once. Implement signup, login, logout, `/me`, developer lookup and project create/list/detail. Seed two accounts in development only.
3. Implement the request transaction, inbox and membership queries next. Reuse the project list for both profile tabs and My Projects. Give the frontend a staging URL and two test accounts through a private channel as soon as the first demo works.
4. Finish comments, follows, editing profiles, preferences and dashboard. Configure recovery email and GitHub credentials early so provider setup can proceed alongside the core work. Verify both callbacks on staging before launch.
5. Generate API client types from the contract, run the acceptance checks below, and publish the exact deployed spec. Use ordinary HTTP refetch after mutations and on focus. Skip queues, a second search system, WebSockets and microservices until there is measured need.

**Repository boundary** — The current Lovable workspace is frontend-only. Keep the TanStack file router. For Lovable-managed storage request schema changes in Lovable. Do not hand-edit generated files, `supabase/migrations/` or `drizzle/` here. For a separate backend, manage its schema in its own service. Keep credentials in server-side secret storage, never `VITE_*` variables. No database changes are included in this handoff.

## What each screen needs

| Browser route | Data and actions |
|---|---|
| `/` | List projects with `limit=3` and developers with `limit=4`. Use returned IDs for featured links. Handle an empty launch database. |
| `/explore` | Search projects by `q`, `category`, `tech`, `difficulty`, `status`. Show filtered `total`. Each project card needs the owner and viewer's join state. |
| `/projects/$id` | Detail, owner, team preview, related cards, discussion, join or withdraw. GitHub is an external link. |
| `/developers` | Search by `q`, `skill`, `interest`. Follow or unfollow from a card. |
| `/developers/$id` | Public profile, follow state and two project lists filtered by `ownerId` and `memberId`. |
| `/signup`, `/signin` | Email credentials, GitHub redirect and forgot-password dialog. Add a recovery completion screen at `/reset-password`. |
| `/dashboard` | Restore viewer, fetch one dashboard response. |
| `/create` | Submit validated project, then navigate to `/projects/{returned id}`. |
| `/my-projects` | Request both project lists using the signed-in user's ID. Show each total on its tab. |
| `/requests` | Fetch both directions for Sent and Received totals. The sender can withdraw. The owner can accept or decline. |
| `/profile` | Use `/me`, the same two project lists and the edit dialog. |
| `/settings` | Patch `available` on the profile, persist preview preference separately, and sign out. Remove demo reset. |

## Wire conventions

All paths below are relative to `/api/v1`. Use UTF-8 JSON, camelCase keys, opaque string IDs, and UTC ISO 8601 timestamps. The linked schema defines every field and enum. Return objects directly. A page is `{items, total, nextCursor}`. Total covers all matching rows, with `nextCursor: null` at the end. Accept `limit` 1–50, default 20. Use a stable cursor on creation time and ID, newest first except discussion oldest first. Reset cursors when filters change. Reject invalid cursors. All listed query filters combine with AND.

Trim user text before validating, except passwords. Convert CSV fields to trimmed, deduplicated string arrays in the UI and validate arrays on the server. Reject unknown write fields. Never accept owner, user ID, counts, timestamps or permission flags from a write body. Render user content as text. Empty optional links are `""`. No credentials or email addresses in public profiles. Only the current viewer can receive their own `myRequest`. Anonymous reads return `myRequest: null` and `isFollowing: false`.

| HTTP | Error handling |
|---|---|
| 400 / 422 | Malformed JSON or cursor / invalid fields. Map `fields` to input names. |
| 401 / 403 | Session missing or expired / signed-in user lacks permission. |
| 404 | Missing object or request hidden from a third party. |
| 409 | `USERNAME_TAKEN`, `ALREADY_REQUESTED`, `ALREADY_MEMBER`, `PROJECT_FULL`, `PROJECT_CLOSED` or `REQUEST_RESOLVED`. Refetch affected state. |
| 429 / 500 / 503 | Rate limit with `Retry-After` / unexpected error / temporarily unavailable. No stack traces. |

```json
{"code":"VALIDATION_ERROR","message":"Check the highlighted fields.","fields":{"message":"Use 15 to 1000 characters."},"requestId":"req_72"}
```

### Identity and settings

| Method and path | Access and payload | Success |
|---|---|---|
| POST `/auth/signup` | Guest, `{name,email,password}` | 201 Session and cookie. Provision a unique username because signup has no username field. |
| POST `/auth/login` | Guest, `{email,password}` | 200 Session and cookie. Return generic 401 on failure. |
| GET `/me` | Signed in | 200 `{user,preferences}` or 401 for visitor. |
| POST `/auth/logout` | Current session if present | 204, revoke session and clear cookie. Safe to repeat. |
| POST `/auth/forgot-password` | Guest, `{email}` | 202 empty for both known and unknown addresses. Send a recovery link only when eligible. |
| POST `/auth/reset-password` | Valid recovery `{token,password}` | 204, consume once, revoke prior sessions and return to sign-in. |
| GET `/auth/github` | Browser navigation | 302 to GitHub via provider. |
| GET `/auth/github/callback` | Provider returns `state` and `code` or `error` | 302 to dashboard with cookie on success. On denial return to sign-in with a safe error. |
| PATCH `/me` | Signed in, any nonempty subset of editable fields | 200 Developer. Availability alone is valid. |
| PATCH `/me/preferences` | Signed in, `{projectUpdatePreviews:boolean}` | 200 Preferences. Default true. No email subscription. |

The UI currently accepts names of 2–80 characters and passwords of 8–128. Align the UI with the chosen provider's password policy before release. Proposed defaults for new profiles are a generated handle, empty bio, skills, interests and links, violet avatar and availability off. Profile edits support `name`, `username`, `bio` (10–500 when supplied), `skills`, `interests`, `github`, `portfolio` and `available`. Proposed handles use 3–32 letters, digits or underscores, unique ignoring case. Profile links must parse as HTTPS, up to 200 characters. Each submitted list has 1–30 nonblank entries of up to 60 characters. These proposed caps need matching frontend checks.

Use the provider's session and password lifecycle. The same-origin adapter should issue a Secure, HttpOnly, SameSite=Lax `__Host-collabo` cookie at Path=/ with no Domain. Rotate at login, expire and revoke on logout. Verify trusted Origin and apply CSRF protection on mutations including login. Use an allowlisted callback URL, single-use state, PKCE and server-side exchange. Key GitHub identities by stable provider subject. Never silently merge accounts by matching email. Use short-lived, single-use recovery tokens. Redact tokens, passwords, cookies and request messages from logs. Rate-limit authentication, recovery, comments and applications by actor and IP. See [OWASP sessions](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), [recovery](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html), [REST access control](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) and [GitHub authorization](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps).

### Developers and projects

| Method and path | Access and payload | Success |
|---|---|---|
| GET `/developers` | Public, optional `q,skill,interest` | 200 DeveloperPage. Search name, username and skills by case-insensitive substring. Skill and interest are exact tags. |
| GET `/developers/{id}` | Public | 200 Developer including viewer's `isFollowing`. Return 404 for unknown IDs. |
| PUT `/developers/{id}/follow` | Signed in, no body | 204. Idempotent. Reject self-follow with 422. |
| DELETE `/developers/{id}/follow` | Signed in, no body | 204 even if already unfollowed. |
| GET `/projects` | Public, optional `q,category,tech,difficulty,status,ownerId,memberId` | 200 ProjectPage. Search title, short, description and tech by case-insensitive substring. Other filters exact. Member excludes owner. |
| POST `/projects` | Signed in, ProjectInput below | 201 Project with server ID, owner and one owner membership. |
| GET `/projects/{id}` | Public | 200 `{project,team,related}`. Owner first, up to four actual team members total, up to three other projects. |
| GET `/projects/{id}/comments` | Public | 200 CommentPage with author, kind and timestamp. |
| POST `/projects/{id}/comments` | Signed in, `{text}` of 3–2000 characters | 201 Comment. Derive author from session and set kind to `comment`. |

```json
{
  "title": "Garden Map",
  "short": "Find community gardens near you.",
  "description": "Build a map where residents can discover local gardens and volunteer for planting days.",
  "category": "Web Development",
  "tech": ["React", "TypeScript"],
  "required": ["Map designer"],
  "difficulty": "Intermediate",
  "status": "Looking for Contributors",
  "needed": 1,
  "github": ""
}
```

Title 3–60, short 20–160, description 40–5000. Both arrays required. Use exact category, difficulty and status strings in ProjectInput. Optional GitHub field accepts an HTTPS github.com owner or owner/repository path, matching current validation. The form submits 1–50 open places even for Completed. Normalize Completed to zero open places and 100% progress. Otherwise start progress at zero. Set `owner` to ID, `ownerProfile` to the public record, `collaborators` to 1 including owner, `roles` from required, `goals` to an empty array if none supplied by product defaults, `icon` to workflow, `color` to violet, `stars` to 0. Hide empty goals and fabricated welcome updates. Do not generate sample applicants.

### Requests and dashboard

| Method and path | Access and payload | Success |
|---|---|---|
| POST `/projects/{id}/requests` | Signed-in nonmember, `{message}` of 15–1000 characters | 201 Application, initially Pending. |
| GET `/me/requests?direction=sent` or `received` | Signed in, direction required | 200 RequestRowPage. Include resolved history. Hide withdrawn rows. |
| PATCH `/requests/{id}` | Project owner only, `{"status":"Accepted"}` or `{"status":"Declined"}` | 200 updated Application. |
| DELETE `/requests/{id}` | Applicant only, Pending only | 204, withdraw without changing capacity. |
| GET `/me/dashboard` | Signed in | 200 Dashboard with created, joined, pending, completion, recommendations and activity. |

`developerId` always identifies the applicant. `incoming` is computed for the viewer. In received rows `person` is the applicant. In sent rows it is the project owner. Each row includes `project: {id,title}` and a nested `request`. Project cards include only the viewer's Pending or Accepted application as `myRequest`, otherwise null. Owners use the private inbox.

**Application transaction**

1. On submission, lock the project row. Reject the owner, existing members, Completed projects, zero vacancies and duplicate active requests. Both Looking for Contributors and In Progress can recruit. Insert the request and activity in one transaction. No seat is reserved. A declined or withdrawn applicant may apply again if eligible.
2. For decisions and withdrawals, look up the project ID, then lock the project and request in that order. Recheck the authenticated actor, project and Pending status under the locks. A stale decision returns 409. Third parties get 404. A known participant attempting the wrong action gets 403.
3. Decline only changes status and activity. Withdrawal can set an internal withdrawn timestamp. For acceptance, recheck eligibility and remaining capacity, insert one unique membership, decrement remaining places once, mark Accepted and append both users' activity. Commit together or roll everything back. Derive team size from memberships.
4. Proposed final-seat policy — atomically decline other pending requests on that project when the last slot fills. Keep project status unchanged. A full team does not imply finished work. Return 409 on a racing acceptance. Confirm this product choice before enabling automatic declines.

Dashboard totals count owned projects, non-owner memberships and Pending in both directions across all pages. Award 20 points each for name, bio, at least three skills, at least one interest and portfolio. Rank non-owned, non-Completed projects by number of matching tech tags, then newest and ID. Return at most two. Return the five latest private activity entries with real timestamps.

## Storage and speed

| Record | Keys, constraints and access patterns |
|---|---|
| Identity and profile | Managed identity subject unique, public profile ID primary key, unique lowercased username, private preferences by user ID. |
| Project | ID, owner FK, ProjectInput fields, display fields, remaining places constrained to 0–50, progress 0–100, created time. Index owner/time/ID and time/ID. |
| Membership | Unique project/user pair, role owner or member, joined time. Index user/role/project for Joined. Insert owner with project. |
| Application | ID, project FK, applicant FK, message, status, created/resolved/withdrawn times. Unique active project/applicant pair where Pending or Accepted and not withdrawn. Index applicant/time and project/status/time. |
| Follow | Follower and target FKs as composite key, forbid equal IDs. |
| Comment | ID, project and author FKs, kind, body, time. Index project/time/ID. |
| Activity | ID, viewer FK, event type, related IDs, time. Index viewer/time/ID. Never include private messages in public feeds. |

Fetch owner and viewer flags in bulk. Avoid a request per card. Use bounded queries with stable ordering, parameter binding and pooled connections. Start with SQL filtering. Add trigram indexes for substring searches or GIN indexes for array filters after checking query plans. Return `Cache-Control: private, no-store` on personalized data including HTML with user state. Only share-cache purely anonymous variants with no viewer data. Measure p95 latency and database query counts on representative staging data. Suggested initial targets are under 300 ms for reads and 500 ms for local writes, excluding provider calls. These are goals, not measurements.

## Staging acceptance script

Use separate cookie jars for Alice, Bob and Cara. Send JSON with the staging origin and the configured CSRF proof on mutations. Replace P and R below with actual response IDs.

1. Create each account via `POST /auth/signup`. Confirm `GET /me` after refresh. Verify anonymous `GET /me` returns 401 and anonymous browsing works.
2. Alice submits the Garden Map example. Save `id` as P. Expect one owner, one vacancy and no applicants. A forged `owner` property must fail. Alice cannot apply.
3. Bob calls `GET /projects?q=garden&tech=React`. Then `POST /projects/P/requests` with `{"message":"I can build the accessible map view."}`. Save `id` as R. Repeat and expect 409. Cara cannot read Bob's message in detail or act on R.
4. Check Bob's Sent and Alice's Received. Bob withdraws R. Confirm it disappears from both lists. Reapply and have Alice decline. Confirm a fresh application is allowed.
5. Bob and Cara each submit pending requests. Send both owner acceptance calls concurrently. Expect one 200 and one 409. Check exactly two memberships including Alice, zero vacancies, and one joined project for the winner. Replaying the successful decision cannot add another member. Repeat with a withdrawal racing acceptance.
6. Post a comment, follow twice, unfollow twice, update a profile and switch preferences. Refresh each screen. Check counts, real authors, filters, cursor boundaries and empty states. Verify a duplicate handle fails. Sign out and sign in as another account in the same browser. No previous private data should appear.
7. Test a denied GitHub redirect, invalid state, successful login, unknown recovery email, expired and reused recovery tokens, session revocation, throttling and failed writes. Verify neither logs nor public responses contain secrets.

**Scope decisions** — The current screens have no project editing, archive, leave-team, member removal, star button, direct messaging, uploads, account deletion, notification delivery or moderation controls. No v1 operations are assumed for those. Agree on a way to close recruitment, handle abuse and remove content before a public launch. Never expose a production reset-workspace endpoint.
