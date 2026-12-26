# personal-site

Dhruv Tantia's personal site: About, Projects, Reading, Courses, resume and links. One static page.
Made in phase M of Stats Playground (its `PROJECT.md`, D109 to D113, and `docs/steps/M1.md`, `M2b.md` and `M2d.md` there).
White cards over a sky that turns from sunset to night as you scroll, with a moon from about 70% of the page
(`components/Sky.tsx`, `lib/sky.ts`, `lib/sky-art.ts`; D114, D116). The palette is in `app/globals.css`
and `lib/palette.ts`, and `lib/palette.test.ts` checks that they agree and that every text colour passes WCAG AA contrast. Text sits on cards only, never on the sky.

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
- `content/about.ts` `reading`: three empty slots after the shareholder letters. A row appears once its `title` is filled in.
- `content/papers.ts`: papers. The Papers section and its link in the section nav appear once the list has an entry.

Courses are in `content/about.ts` `courseGroups`, by area.

## Independence from Stats Playground
The two sites share no code. Stats Playground redirects its old `/about`, `/projects` and `/resume.pdf` to `/`,
`/#projects` and `/resume.pdf` here; `app/incoming-links.test.tsx` fails if either of the last two goes missing.

## Search engines
`lib/site.ts` holds the live address (`SITE_URL`) and the Google Search Console code (`GOOGLE_VERIFICATION`; no tag is
written while it is `[PLACEHOLDER]`, and it stays after Google has checked it). They feed `app/robots.ts`,
`app/sitemap.ts` and the canonical link in `app/page.tsx`. `lib/person.ts` describes the maker in the form search engines
read, from `content/about.ts`. `next.config.ts` keeps `/resume.pdf` out of search results, because it shows a phone number.
`app/search.test.tsx` checks all of it.

## Links
`lib/links.ts` decides how every link opens: the resume downloads (as `Dhruv-Tantia-resume.pdf`), links to other
sites and the email link open in a new tab, section links stay on the page.
