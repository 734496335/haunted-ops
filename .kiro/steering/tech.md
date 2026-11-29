# Tech Steering — Haunted Ops

- Pure static site: vanilla HTML/CSS/JS only. No frameworks, no bundler, no npm,
  no build step. Files are served directly by GitHub Pages.
- All health checks run client-side with `fetch()` + `AbortController` timeouts.
- Respect CORS reality: use JSON status APIs where available, HTTP checks where
  CORS allows, and `no-cors` reachability probes otherwise (labeled as such).
- Keep state in memory only (ring buffer of the last 20 checks per service).
- Accessibility: honor `prefers-reduced-motion`; keep text contrast readable on
  the dark theme.
- Keep every file small and dependency-free so the demo loads instantly.
