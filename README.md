# AK Studio

Independent developer portfolio for Artem Kolesnikov: released mobile apps, original games and software in daily use.

- Primary website: https://ak-studio-artem.pages.dev/
- GitHub Pages mirror: https://artemluty.github.io/ak-games-landing/

## Development

```sh
npm install
npm run dev
```

## Build and hosting

```sh
npm run build
```

Next.js exports static pages into `out/`. The existing GitHub Actions workflow builds and publishes GitHub Pages on pushes to `main`. `next.config.mjs` sets the repository base path for that build; local development uses `/`. Images use the same base path via the `asset` helper.

`NEXT_PUBLIC_SITE_URL` can override the canonical site URL for a separate hosting build. Set it before building so metadata, social images, the sitemap and robots.txt all reference the intended public address. A Cloudflare Pages build must run without `GITHUB_ACTIONS=true`, so assets and routes start at `/`.

Cloudflare Pages uses Direct Upload. With Wrangler installed and authenticated, publish an update with:

```sh
GITHUB_ACTIONS=false npm run build
GITHUB_ACTIONS=false npm run check:export
wrangler pages deploy out --project-name ak-studio-artem --branch main
```

Both deployments identify the Cloudflare URL as canonical. Pushing to GitHub updates the GitHub Pages mirror automatically; Cloudflare requires the deployment command above. The older `ak-games.pages.dev` deployment is separate and is not changed by this workflow.

## Content

- `data/site.ts`: every project's text, colours, pictures, facts and store links, plus contact details.
- `public/media/<project>/`: pictures, icons and optimized gameplay videos.
- `docs/content-sources.md`: where each fact and picture comes from.
- `app/projects/[slug]/`: project pages. Old addresses are listed there in `moved`.
- `app/hollow/` and `app/hollow2/`: support and privacy pages the App Store links to. Do not rename them.

## Design

Plain CSS in `app/globals.css`, one typeface (Geologica). Each project has its own ground, ink and button colour in `data/site.ts`, and the tile, page and feature blocks are drawn from those.

- `components/lantern.tsx`: the first screen. A light follows the pointer or finger.
- `components/worlds.tsx`: five HOLLOW II places that open one over another as the page scrolls.
- `components/live-phone.tsx`: a gameplay video inside a phone.
- `components/header.tsx`: the bar takes the ink of any section marked `data-dark`.

Videos start muted, pause offscreen, and stay still with reduced motion or data saving. The contact form prepares an email in the visitor's own mail app; nothing is sent to a server. There is no analytics.
