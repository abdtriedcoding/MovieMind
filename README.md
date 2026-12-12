# MovieMind

![Next.js](https://img.shields.io/badge/Next.js-16.5.1-black?style=flat-square)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.3-06B6D4?style=flat-square)
![Playwright](https://img.shields.io/badge/Playwright-1.66-2EAD33?style=flat-square)

MovieMind helps you find your next favourite film: browse trending and top-rated titles by genre,
search the catalogue, open a details dialog for any film, and save films to a personal favourites
list that persists in your browser — now with a dark theme, real loading/empty/error states, and
live TMDB data that never leaves the server.

![MovieMind — rebuilt home page on desktop](docs/after-desktop.png)

> [!IMPORTANT]
> ## Experiment
> This rebuild was executed end-to-end by **one AI model, `opencode/muse-ember-1.1-free`**
> (OpenCode / Muse Ember 1.1 Free), in a single autonomous session: the model cloned the
> original repository, ran and screenshotted it, diagnosed its failures from observed evidence,
> redesigned and rebuilt it, wrote and ran the test suite, captured before/after screenshots,
> rewrote this README, and committed and pushed the result. The human supplied the brief and
> reviewed the outcome. No paid or default model was used for this unattended work.

## Before / After

### Before — the original app (Next.js 13, 2023)

Captured 2026-12-12 from a fresh clone of the original code (`f7ca2c6`), production build,
**no API key set** (the original README never mentioned that one was required, and there was no
`.env.example`). Honest caption: the hero is an empty gradient with dead *Play* / *Watch Later*
buttons and an `<img>` pointing at `…/t/p/original/undefined`; the movie grid below the fold is
completely empty because the server-side TMDB fetch fails without a key. The same empty hero was
also observed on the live deployment at <https://movie-mind.vercel.app> the same day (its
client-side hero fetch fails even though its server-rendered grid works).

| Desktop (1440×900) | Mobile (390×844) |
| --- | --- |
| ![Original app on desktop: empty hero, dead buttons, empty grid](docs/before-desktop.png) | ![Original app on mobile: empty hero, truncated category row](docs/before-mobile.png) |

### After — this rebuild

Same viewports, same machine, production build, still **no TMDB key** — but now the app renders
a real built-in catalogue (clearly labelled in the UI) instead of blanks, with a working hero,
search, detail dialog, favourites, and theme toggle.

The current theme is a second, owner-requested design pass (2026-12-12) by
`opencode/muse-ember-1.1-free`: a **grand-theatre playbill** identity — claret velvet and brass
trim in dark mode, gallery paper and ink in light mode, Fraunces serif display type with Archivo
for interface text, sharp poster frames, and a framed full-bleed hero. It replaced the first
rebuild's generic zinc-and-blue SaaS styling; functionality and the test suite are unchanged
(18/18 Playwright runs still pass).

| Desktop (1440×900) | Mobile (390×844) |
| --- | --- |
| ![Rebuilt MovieMind on desktop](docs/after-desktop.png) | ![Rebuilt MovieMind on mobile](docs/after-mobile.png) |

### Gallery

| Film details dialog | Favourites drawer | Dark theme |
| --- | --- | --- |
| ![Movie detail dialog with backdrop, rating, genres and favourite action](docs/after-detail.png) | ![Favourites drawer listing a saved film with remove and clear-all](docs/after-favourites.png) | ![MovieMind in dark mode](docs/after-dark.png) |

## Features

- **Browse by category** — Trending, Top Rated, Action, Comedy, Horror, Romance, Mystery,
  Sci-Fi, Western, Animation and TV Movie, as real links (`/?category=sci-fi`) with
  `aria-current` on the active one. Legacy `/?results=…` URLs (including the original's
  misspelled `Sky_Fi`) redirect to their modern equivalents.
- **Featured hero** — server-rendered backdrop, rating, year, genres and synopsis, with working
  *View details* and *Add to favourites* actions (the original's hero buttons did nothing).
- **Search** — a labelled form that submits to `/?q=<query>`, so searches are shareable,
  survive reloads, and work without JavaScript. Includes a proper empty state for no matches.
- **Film details dialog** — native `<dialog>` (Escape/backdrop to close, focus handled by the
  platform) with backdrop, rating, release date, genres and synopsis.
- **Favourites** — heart any film; your list persists in `localStorage`, migrates automatically
  from the original app's `movies` key, and can be opened from the header with a count badge,
  per-item remove, and clear-all. Toast confirmations via an `aria-live` status region.
- **Dark / light theme** — follows your OS preference initially, then remembers your choice
  (`localStorage`, applied before first paint to avoid flashing).
- **Always renders something real** — with a TMDB key the app serves live data; without one (or
  if the TMDB API is unreachable) it serves a built-in catalogue of real films and says so in
  the UI and in every API response (`"source": "fallback"`).
- **Loading, error and 404 states** — skeleton screens (`loading.tsx`), an error boundary with
  retry, and a styled not-found page.
- **SEO** — per-category/search titles and descriptions, Open Graph/Twitter metadata with an
  absolute image URL, `robots.txt` and `sitemap.xml`.

## Run it

Requires Node.js 20+ (developed and verified on Node 24).

```bash
git clone https://github.com/abdtriedcoding/MovieMind.git
cd MovieMind
npm install
cp .env.example .env.local   # optional — see below
npm run dev                  # http://localhost:3000
```

Production build and tests:

```bash
npm run build
npm run start                # http://localhost:3000
npm run lint                 # ESLint (flat config)
npm run typecheck            # tsc --noEmit
npm test                     # Playwright E2E against the production build (desktop + mobile)
```

### Environment variables

All variables are optional. With none set, the app runs on its built-in catalogue and labels
itself accordingly — this is also how the screenshots and tests above were produced.

| Variable | Purpose |
| --- | --- |
| `TMDB_API_KEY` | TMDB v3 API key. Server-only; never sent to the browser. Get one at <https://www.themoviedb.org/settings/api>. |
| `TMDB_ACCESS_TOKEN` | TMDB v4 read access token (Bearer), as an alternative to the v3 key. |
| `NEXT_PUBLIC_SITE_URL` | Public base URL for SEO metadata (defaults to the live Vercel URL). No secret value. |

## Architecture

```
app/
  layout.tsx          Root layout: metadata, theme-init script, providers, header/footer
  page.tsx            Server component: category/search resolution, legacy redirects, data fetch
  loading.tsx         Skeleton loading state
  error.tsx           Error boundary with retry
  not-found.tsx       404 page
  robots.ts / sitemap.ts
  api/movies/route.ts GET /api/movies?category=<slug>   (400 on unknown category)
  api/search/route.ts GET /api/search?q=<text>          (400 on missing query)
  api/hello/route.ts  Legacy route, preserved verbatim ({ "name": "John Doe" })
lib/
  tmdb.ts             Server-only TMDB client (key/token, 8s timeout) + normalisation + fallback
  fallback-data.ts    Built-in catalogue (real films, TMDB image paths verified 2026-12-12)
  categories.ts       Category slugs, TMDB genre mapping, legacy ?results= mapping, genre names
  favourites.tsx      Favourites store (useSyncExternalStore + localStorage, legacy migration)
  theme.ts            Shared theme storage key
components/
  Header.tsx / CategoryNav.tsx / ThemeToggle.tsx
  Hero.tsx / Catalog.tsx / MovieCard.tsx / SearchBar.tsx
  MovieDetailDialog.tsx / FavouritesDrawer.tsx  Native <dialog> modal + drawer
  Footer.tsx / Icons.tsx (inline SVGs, no image files or icon packages)
tests/moviemind.spec.ts   9 Playwright tests × desktop + mobile projects = 18 runs
```

Data flow: `app/page.tsx` (server) → `lib/tmdb.ts` → TMDB API **or** built-in catalogue →
`components/Catalog.tsx` (client) renders hero/grid/dialogs; favourites and theme are
client-side `localStorage` state. The original app's `NEXT_PUBLIC_API_KEY` (key shipped to every
browser, hero/search fetched client-side) is gone: keys are read only on the server.

## What changed

| Before (original) | Now (rebuild) |
| --- | --- |
| Next.js 13.1.6 Pages Router, JavaScript, deprecated `@next/font` | Next.js 16.5.1 App Router, TypeScript (strict), React 19.3.1 |
| Tailwind CSS 3.2 + line-clamp/scrollbar-hide plugins | Tailwind CSS 4.3 (CSS-first config, built-in utilities) |
| `NEXT_PUBLIC_API_KEY` in client bundles; hero & search fetched in the browser | Server-only `TMDB_API_KEY` / `TMDB_ACCESS_TOKEN`; no key ever reaches the browser |
| No `.env.example`; README never mentioned a key ⇒ fresh clone = blank grid + broken hero (`…/undefined`) | `.env.example` documented; keyless/outage runs serve a labelled built-in catalogue with real posters |
| Hero: client-fetched random pick, empty on the live site, dead *Play*/*Watch Later* buttons | Server-rendered featured film with working *View details* / *Add to favourites* |
| Genre nav: `<h2 onClick>` (keyboard-inaccessible), param `?results=action_movies`, typo title "Sky-Fi" | Real `<Link>`s (`/?category=sci-fi`, `aria-current`); legacy `?results=` values — typo included — 307-redirect to modern slugs |
| Search: unencoded query, no label/form semantics, icon-only buttons without names | Labelled GET form (`/?q=`), shareable URLs, encoded server-side, honest empty state |
| Cards: `key={movie.name}` (undefined for films), `alt=""`, plain `<img>` | Stable `mediaType-id` keys, `next/image` with TMDB `remotePatterns`, meaningful alt text, rating/genre badges |
| Favourites: toast claimed success even for duplicates, unguarded `JSON.parse(localStorage)` | Toggle semantics with `aria-pressed`, announcement toasts, corruption-tolerant load, legacy `movies` key migrated |
| Stale links (`Abdullah-SoftDev/MovieMind`), `linkedln.png` typo file, hard-coded © 2023 | Correct repo URL, inline SVG social icons with labels, dynamic year |
| No tests, no loading/error/404 states, relative `og:image`, fake `linkedin:` meta tags | 18 Playwright E2E runs (desktop + mobile) against the production build; skeletons, error boundary, 404; absolute OG metadata, sitemap/robots |
| Deps: `@headlessui/react`, `react-toastify`, `react-top-loading-bar`, ESLint 8 in `dependencies` | Zero runtime deps beyond Next/React; native `<dialog>`, flat ESLint 10 config, all tooling in `devDependencies` |

## Limitations

- **No TMDB key was available during the rebuild.** Live-data paths (hero/grid/search against
  `api.themoviedb.org`) are implemented and typechecked, but were verified only through the
  fallback they degrade to: from the build machine, `api.themoviedb.org` was unreachable
  (`HTTP 000` / fetch failed) while `image.tmdb.org` responded normally — which is precisely
  the failure this rebuild is designed to survive. Set `TMDB_API_KEY` in `.env.local` for live
  data; the UI note and `"source"` fields disappear automatically.
- **Built-in catalogue is a snapshot** of 18 real trending titles as captured from the live
  site on 2026-12-12 (all 36 poster/backdrop URLs verified HTTP 200). Categories with no seed
  titles (e.g. Western) fall back to the full seed list; Romance maps to the seed's drama
  titles. It is a safety net, not a substitute for the API.
- **Favourites and theme are per-browser** (`localStorage`). There are no accounts or sync —
  same as the original, by design.
- **Rotate the legacy published key.** The original app shipped its TMDB key to browsers as
  `NEXT_PUBLIC_API_KEY` on the live Vercel deployment; if that key still exists, treat it as
  public and rotate it before reusing it server-side.
- Posters/backdrops are TMDB-hosted images (`image.tmdb.org`); if TMDB removes an image, the
  card falls back to a "No poster" placeholder instead of a broken icon.

## Original project

The pre-rebuild code (Next.js 13, commits `a5b706d`…`f7ca2c6`) remains in this repository's
history. Original live preview: <https://movie-mind.vercel.app>. Movie data/images: TMDB —
this product uses the TMDB API but is not endorsed or certified by TMDB.
