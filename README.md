# personal-site

Dhruv Tantia's personal site: About, Projects, Reading, Courses, resume and links. One static page.
Made in phase M of Stats Playground (its `PROJECT.md`, D109 and D110, and `docs/steps/M1.md` there); same tokens and fonts.

## Setup
Node 26 (`.nvmrc`), then `npm install`.

## Commands
| Command | What it does |
|---|---|
| `npm run dev` | Local site at http://localhost:3000 |
| `npm run check` | Lint, type check and tests |
| `npm run build` | Production build, as Vercel runs it |

## Content
Everything shown is in `content/`. `[PLACEHOLDER]` marks what is not supplied yet:
- `content/about.ts` `spotify`: the Spotify profile URL. The "Listening" card appears once it is set.
- `content/papers.ts`: papers. The Papers section and its header link appear once the list has an entry.
