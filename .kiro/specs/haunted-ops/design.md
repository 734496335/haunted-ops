# Design Document — Haunted Ops

## Overview

Haunted Ops is a single-page static web app. The browser itself is the monitoring
agent: it polls public endpoints with `fetch()`, classifies each result, and renders
a haunted-graveyard dashboard. There is no backend, no database, and no build step —
the repository files are served as-is by GitHub Pages.

## Architecture

```
┌────────────────────────────────────────────────────────┐
│ Browser (GitHub Pages serves index.html + assets)      │
│                                                        │
│  ┌─────────────┐   ┌──────────────┐   ┌─────────────┐  │
│  │  registry   │──▶│   séance     │──▶│   render    │  │
│  │ (spirits.js)│   │  (checks.js) │   │  (app.js +  │  │
│  │             │   │              │   │   style.css)│  │
│  └─────────────┘   └──────┬───────┘   └─────────────┘  │
│                           │ fetch()                    │
└───────────────────────────┼────────────────────────────┘
                            ▼
        Public endpoints (status APIs / CORS-friendly /
        no-cors reachability probes)
```

## Components

### 1. Spirit Registry (`spirits.js`)
A plain JS array of Spirit objects:

```js
{ id, name, url, mode: 'json-status' | 'http' | 'nocors',
  statusPath?, okValues?, grave: 'emoji/icon id' }
```

Initial Spirits (all public, no keys):
- GitHub API status (`api.github.com` / GitHub Status API JSON)
- Cloudflare trace endpoint (reachability)
- httpbingo / httpbin status 200 probe
- Hacker News Firebase API (JSON)
- npm registry ping document
- A deliberately "cursed" endpoint (e.g. httpbin status 500) so the Haunting state
  is always demonstrable in the demo video.

### 2. Séance Engine (`checks.js`)
- `checkSpirit(spirit)` → `{ state, latencyMs, at, detail }`
  - Uses `AbortController` with an 8000 ms timeout.
  - `json-status`: parse payload, map via `statusPath`/`okValues`.
  - `http`: `response.ok` decides Resting/Haunting; latency decides Stirring.
  - `nocors`: `fetch(url, { mode: 'no-cors' })`; resolution = reachable (Resting,
    flagged reachability-only), rejection/timeout = Haunting.
- `runSeance()` runs all checks in parallel (`Promise.allSettled`) and stores
  results in an in-memory ring buffer (last 20 per Spirit).
- Scheduler: `setInterval(runSeance, 30000)` plus an immediate first run.

### 3. Renderer (`app.js`, `style.css`)
- Header: title, overall verdict, Active Hauntings counter, last Séance time.
- Grid of tombstone cards (CSS-drawn tombstone shape, flicker/glitch animation for
  Haunting cards via CSS keyframes; disabled under `prefers-reduced-motion`).
- Card: name, state badge (🪦 Resting / 🌫️ Stirring / 👻 Haunting), Ectoplasm
  Level (avg latency), sparkline strip (20 divs colored by state).
- Detail drawer: click a card → last 5 results with timestamps.

## Data Flow

1. Page load → registry renders skeleton cards in "Unknown" state.
2. Séance runs → results update the store → renderer patches DOM in place.
3. Every 30 s the cycle repeats; sparkline and averages recomputed from the ring
   buffer. Nothing persists across reloads (by design; keeps the demo honest and
   the app dependency-free).

## Error Handling

- Network failure, timeout, HTTP 4xx/5xx, and JSON parse failure all classify as
  Haunting with the error kind kept in `detail` (shown in the detail drawer).
- A failed Séance for one Spirit never blocks the others (`allSettled`).

## Testing Strategy

- Manual verification checklist in BUILD_PLAN.md (states forced via the cursed
  endpoint and by toggling network in devtools).
- Optional: a tiny `tests.html` that runs the classifier against stubbed responses.

## Costume Notes (Costume Contest)

- Graveyard scene header (CSS moon, fog gradient), tombstone cards, ghost-green /
  pumpkin-orange palette, "Séance in progress…" spinner styled as a candle flicker.
- All theme is presentation-layer only; state logic is theme-agnostic so the costume
  can be re-skinned after the contest.
