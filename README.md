# CollabO

CollabO helps developers find projects that match their skills and meet people to build with. Project owners can publish open roles, review collaboration requests, and manage their teams.

**Project status** — Frontend demo. The app uses sample data and keeps changes in memory until you refresh the page. Sign-in is simulated. Use fictional credentials.

## Run locally

Install [Node.js](https://nodejs.org/) and [Bun](https://bun.sh/), then run the following commands with access to the private repository.

```sh
git clone https://github.com/KodeSociety/collabO.git
cd collabO
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Vite. The demo runs without a backend or API credentials.

## Try the collaboration flow

1. Open **Explore Projects** and filter by technology, difficulty, or project status.
2. Sign in to the demo, open a project with an available spot, and select **Join Project**.
3. Write a short introduction. Open **Requests** to review or withdraw the sent request.
4. Create your own project. The demo adds a sample incoming request so you can try accepting or declining it.
5. Check **My Projects** and the dashboard to see how your workspace changed.

You can also browse developer profiles, follow people, and edit your own skills, interests, and availability.

## Development

The frontend uses React, TypeScript, TanStack Start, TanStack Router, Tailwind CSS, and shadcn/ui.

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the development server |
| `bun run build` | Create a production build |
| `bun run preview` | Preview the build locally |
| `bun run lint` | Check the source with ESLint |
| `bun run test` | Run the Vitest suite |

| Directory | Contents |
| --- | --- |
| [src/routes](src/routes) | File-based routes and page components |
| [src/components/collabo](src/components/collabo) | Shared views, authentication forms, and session state |
| [src/components/ui](src/components/ui) | Reusable interface components |
| [src/lib](src/lib) | Demo records, discovery filters, validation, and utilities |
| [src/test](src/test) | Test setup and test files |

## Backend integration

Start with the [backend handoff](docs/backend-handoff.md) for screen requirements, access rules, and a two-account walkthrough. The [OpenAPI specification](docs/openapi.json) describes the proposed API. The [release review](docs/release-review.md) tracks outstanding work before launch.
