# dijker-website

Site for "the dijker" (single page, nl + en). Based on Rutger505-Org/nextjs-template: same branch/PR rules and app pitfalls, see that repo's AGENTS.md. **Not on K8s**: own deploy to a VM with Docker Compose + Caddy. This file = where and how to change things; README "Deployments" = VM setup in depth.

## Commands

```bash
bun run --silent lint          # 0 warnings allowed (CI)
bun run --silent typecheck     # tsc (CI); the build ignores type errors
bunx eslint src/components/site/hero.tsx   # one file
cp .env.example .env && bun db:migrate && bun dev
diff <(jq -r 'paths|join(".")' messages/nl.json) <(jq -r 'paths|join(".")' messages/en.json)   # must be empty
```

- No tests: check `/nl` and `/en` on the dev server, desktop and phone width.

## Map

- `src/app/[locale]/page.tsx`: section order + metadata. `layout.tsx`: fonts, providers. `[...rest]/` + `not-found.tsx`: localized 404.
- `src/components/site/`: one file per section: `header`, `hero`, `properties` (+ `teaser` video), `technique`, `creator`, `investing`, `contact`, `footer`; shared `section` (`Container`, `SectionHeading`), `language-switcher`, `play-video-link`, `youtube-embed` (loads YouTube only after a click).
- `messages/nl.json` + `messages/en.json`: all text, one namespace per section (`dijker` = teaser/properties).
- `src/app/actions/contact.ts` `submitContact` (zod, `ContactState`).
- `src/lib/site.ts`: `siteUrl`, `ogImage`, `localeUrl`, `languageAlternates`. `src/lib/structured-data.ts`: JSON-LD. `src/app/sitemap.ts` (image list), `src/app/robots.ts`.
- `src/i18n/`: `routing.ts`, `locales.ts`, `request.ts`, `navigation.ts`; `src/proxy.ts`: locale middleware. `next.config.ts`: `/` redirect, security + media cache headers.
- `public/media/`: photos, videos, PDFs; `illustrations/`: drawn scenes (SVG). `src/fonts/`: self-hosted font.
- `deploy/compose.app.yml` (`migrate`, `web`), `deploy/compose.proxy.yml` (Caddy), `deploy/caddy/Caddyfile`. `.github/workflows/deploy.yaml`: build, upload, compose up, smoke test.
- Template leftovers the site itself doesn't use: `src/server/{api,auth.ts,db}`, `src/trpc`. Their env vars and the migration still run, so don't drop them halfway.

## Data flow

- Page: `[locale]` → section component → text from `messages/<locale>.json`, media from `/media/*`.
- Contact: `contact.tsx` form → `submitContact` → Strato SMTP → `CONTACT_EMAIL`.
- Request: Caddy (TLS, legacy 301s, noindex on non-canonical hosts) → container alias `production` / `pr-<N>` on network `dijker-web` → Next.js.
- Config: `DEPLOYMENT_*` vars/secrets → env file in `deploy.yaml` → `env_file` in compose → `src/env.ts`.

## Recipes

- **Copy change**: both `messages/*.json`; key check above.
- **Section**: `components/site/<x>.tsx` → `page.tsx` → namespace in both languages → link in `header.tsx` + `nav` text.
- **Photo/video**: new file in `public/media/` under a **new name** (cached for a week, names aren't hashed) → component → `sitemap.ts` image list; a video also in `structured-data.ts`.
- **SEO**: `generateMetadata` in `page.tsx` + `metadata` namespace, `lib/site.ts`, `structured-data.ts`, `sitemap.ts`.
- **Redirect from an old URL/domain**: `Caddyfile` (`legacy_paths` map, `old_domain` snippet).
- **Contact field**: zod schema in `actions/contact.ts` → `contact.tsx` → `contact` namespace in both languages.
- **Env var**: `src/env.ts` + `.env.example` → `DEPLOYMENT_<NAME>` var/secret before merging; build-time ones as build arg in `Dockerfile` + `deploy.yaml`.
- **Deploy/container change**: `deploy/` + `deploy.yaml`; the PR preview exercises the same path. The proxy is shared by all envs, prod included.

## Rules

- Keep `nl.json` and `en.json` in sync.
- Default `nl`, `localePrefix: "always"`; `/` → `/nl` permanent; `localeDetection` + `alternateLinks` off on purpose (see `src/i18n/routing.ts`).
- Keep section ids `#dijker`, `#technique`, `#creator`, `#investing`, `#contact`: the Caddy redirects from old domains point at them.
- No `lastModified` in the sitemap (comment there).
- Files or symbols moved/renamed: update Map/Recipes here in the same PR.

## Deploy

- **Prod**: `https://dijker.eu` (`BASE_DOMAIN`). **Previews**: `https://pr-<N>.<PREVIEW_DOMAIN>` = `https://pr-<N>.dijker.rutgerpronk.com` (Strato DNS for dijker.eu has no wildcard); PR close removes the env incl. its DB volume.
- Every merge to main (also docs-only) redeploys prod; no `workflow_dispatch`.
- Compose projects `dijker-production` / `dijker-pr-<N>`; `migrate` runs `bun db:migrate` before `web`. Prod DB copy: README "Database on the VM".
- Caddy: one proxy for all envs, preview certs on demand (first request is slow), 301s from old domains (dijkersite.eu, dyker.org, myshelter.nl).

## Pitfalls

- `DEPLOYMENT_` values can't contain a single quote.
- `NEXT_PUBLIC_SITE_URL` is a build arg from `BASE_DOMAIN`, so it can't change at runtime.
- `DEPLOYMENT_AUTH_EMAIL_HOST/PORT/USER/PASSWORD` **must be repo secrets**: org secrets with the same names win over repo variables.
- Strato SMTP: port 465 only (SSL; STARTTLS 587 fails). From = `AUTH_EMAIL_FROM <AUTH_EMAIL_USER>`; Strato rejects a From that differs from the login.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
