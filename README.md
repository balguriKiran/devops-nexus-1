# DevOps Nexus

A personal, multi-page DevOps/cloud learning dashboard. No accounts, no database,
no job-application tracker, no AI — just one place to see:

- **Dashboard** — everything at a glance
- **Events** — curated recurring series (Scaler, KodeKloud, CNCF, AWS, HashiCorp, meetups...)
- **Learning** — a Linux → Git → Python → Docker → AWS → Terraform → Kubernetes → Ansible → CI/CD roadmap, each topic linking to real docs/tutorials
- **Resources** — a curated, categorized link library (replaces your bookmarks)
- **News** — live, auto-updating feed pulled from official blogs (AWS, Kubernetes, CNCF, HashiCorp, GitHub, Docker)
- **Jobs** — live listings from a free public job API, filtered to DevOps/AWS/Kubernetes/Terraform/SRE roles
- **Videos** — latest uploads from YouTube channels you configure, via YouTube's free public RSS (no API key)

Built with Next.js 16, React 19, TypeScript and Tailwind v4.

## Running it

Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000. That's it — no environment variables, no API keys, no
external accounts required for anything in this app.

For production-style running locally:

```bash
npm run build
npm run start
```

## What's live vs. what's curated

- **Events, Resources, Learning** are static data in `lib/data/*.ts`. Hand-curated
  on purpose — most event calendars and "best resource" lists don't have a clean
  public API, so these are files you edit directly. Add, remove, or re-tag entries
  freely; nothing else depends on their order.
- **News, Jobs, Videos** are fetched live on each page load (cached for 15–30
  minutes so you're not hammering the upstream services) from:
  - News: official RSS feeds, see `lib/fetchers/news.ts`
  - Jobs: [Arbeitnow's free public job board API](https://www.arbeitnow.com/api/job-board-api) (no key, no signup), see `lib/fetchers/jobs.ts`
  - Videos: YouTube's free public per-channel RSS feed, see `lib/fetchers/videos.ts`

Every live fetch fails soft — if a feed is down or a URL changes upstream, that
section just shows an empty state instead of breaking the page.

## Adding YouTube channels

Only "TechWorld with Nana" is pre-configured (its channel ID was verified). To
add more:

1. Open the channel's page (e.g. `youtube.com/@handle`)
2. Right-click → "View Page Source"
3. `Ctrl+F` for `channelId` — copy the value starting with `UC`
4. Add it to `lib/data/youtube-channels.ts`

## Notes & known caveats

- **Jobs** come from Arbeitnow, which is Europe/remote-heavy — it won't cover
  every India-based listing. It was the best free, no-auth, no-scraping option
  available; swap in another source in `lib/fetchers/jobs.ts` if you find a
  better fit.
- **News feed URLs** were checked against known-good sources, but blogs
  occasionally move their RSS paths. If a source in `/news` goes quiet, check
  its feed URL still resolves in a browser and update it in `lib/fetchers/news.ts`.
- **Fonts** use the system font stack (no external font download), so the app
  works fully offline once `npm install` has run. Swap in `next/font/google`
  in `app/layout.tsx` if you want a specific custom typeface.

## Customizing the look

Colors, spacing and the monospace/sans-serif split are all defined as CSS
variables in `app/globals.css` (`@theme` block) — change `--color-accent` etc.
there rather than hunting through components.

## Deploying somewhere other than localhost

This is a plain Next.js app, so it deploys anywhere Next.js does (Vercel,
Netlify, a VPS with `next start`, etc.) with zero extra configuration — nothing
here needs secrets or a database.
