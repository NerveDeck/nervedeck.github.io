# NerveDeck website

[![CI](https://github.com/NerveDeck/nervedeck.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/NerveDeck/nervedeck.github.io/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)
[![Stars](https://img.shields.io/github/stars/NerveDeck/nervedeck.github.io?style=flat)](https://github.com/NerveDeck/nervedeck.github.io/stargazers)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-buy_me_a_coffee-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/codewrath)
[![GitHub Sponsors](https://img.shields.io/badge/GitHub_Sponsors-sponsor-EA4AAA?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/HarshalKudale)

The landing page, plugin gallery and theme gallery for [NerveDeck](https://github.com/NerveDeck/nervedeck).
A static Next.js export (`next build` → `out/`), published with GitHub Pages by `.github/workflows/ci.yml`.
No server, no analytics, no downloads hosted here: installs and updates come from the app's
[GitHub releases](https://github.com/NerveDeck/nervedeck/releases) and the Microsoft Store.

It is published at https://nervedeck.github.io, the organization's Pages site, which is why this repository is
named `nervedeck.github.io`. The site expects to be served from the root of its host (the overlay sandbox uses
absolute paths like `/sandbox/` and `/api/registry/themes/`); for any other host, set `NEXT_PUBLIC_SITE_URL`.

| Route | What |
|---|---|
| `/` | Landing page (see below) |
| `/plugins` | Plugin gallery (search, categories, OS filter), from the registry's catalog (`lib/registry.ts`) |
| `/plugins/<id>` | One plugin: per-OS downloads, actions, readme, changelog, versions, companions |
| `/themes` | Theme gallery on the live overlay (`?t=<id>` opens one) |
| `/legal/terms`, `/legal/privacy` | The license summary and the privacy note (`content/legal.ts`, copies of the app's) |

Plugin and theme pages are written when the site is built, from the registry on GitHub Pages
(https://nervedeck.github.io/nervedeck-registry, the `nervedeck-registry` repo). `scripts/fetch-themes.mjs`
runs first and unpacks every registry theme into `public/api/registry/themes/` (not committed), where the
live overlay reads them. The daily workflow run picks up new releases.

## Landing page

`app/page.tsx` with its copy in `lib/content.ts` (integrations, video briefs, the comparison table,
the FAQ). Claims about other apps come from their own websites. Keep the table fair: where another app does
more, say so.

**The live overlay.** The hero, the profile demo, the theme gallery and the press-K navigation run the
app's real overlay engine and themes, not a look-alike. `public/sandbox/` is built by
`scripts/build-sandbox.mjs` from the app (`../nervedeck`, npm install done in `app/`) and the built plugins
in `../nervedeck-plugins`; commit its output (the site's build doesn't need the other repos).

**Videos.** Every `VideoSlot` shows a placeholder describing its clip until it has a file. To ship
one, put it in `public/video/` and set `src` (and `poster`) on its entry in `VIDEOS` in
`lib/content.ts`. Loops autoplay muted; the hero video gets controls.

**Install buttons.** `downloads` in `lib/site.ts`: macOS and Linux point at the install command in the
app's README, Windows at the Microsoft Store.

## Develop

```bash
npm install
npm run dev        # next dev
npm run build      # the static site in out/ (fetches the registry's themes first)
```

To build against a registry that isn't published yet, set `NEXT_PUBLIC_APP_SITE_URL`, for example to
`https://raw.githubusercontent.com/NerveDeck/nervedeck-registry/master/public`.

## License

GNU AGPL 3.0 or later, see [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md). Contributions go under the
[CLA](https://github.com/NerveDeck/.github/blob/master/CLA.md).
