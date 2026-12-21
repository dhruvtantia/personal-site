# personal-site

Dhruv Tantia's personal site: About, Projects, Reading, Courses, resume and links. One static page.
Made in phase M of Stats Playground (its `PROJECT.md`, D109 to D112, and `docs/steps/M1.md` and `M2b.md` there).
A dark navy page with cyan accents; the colours are in `app/globals.css` and `lib/palette.ts`, and `lib/palette.test.ts`
checks that they agree and that every text colour passes WCAG AA contrast.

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
- `content/about.ts` `courses`: specific courses (STAT 442, STAT 443, advanced regression, logistic regression).
  Each slot appears under Courses once both its `code` and its `name` are filled in.
- `content/papers.ts`: papers. The Papers section and its link in the section nav appear once the list has an entry.

## Links
`lib/links.ts` decides how every link opens: the resume downloads (as `Dhruv-Tantia-resume.pdf`), links to other
sites and the email link open in a new tab, section links stay on the page.
