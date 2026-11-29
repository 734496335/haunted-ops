# Product Steering — Haunted Ops

- Haunted Ops is a Halloween-costumed service status dashboard (Kiroween 2026,
  Costume Contest). The costume is presentation only; the monitoring data must
  always be real, live-fetched, and honestly labeled (e.g. reachability-only
  checks must say so).
- Audience: hackathon judges and casual visitors opening the GitHub Pages URL.
  Everything must work with zero setup, zero accounts, zero API keys.
- Tone: playful haunted-house language in UI labels ("Séance", "Ectoplasm Level",
  "Active Hauntings"), but status meanings must stay unambiguous.
- Never fake or hard-code health results. The one intentionally broken "cursed"
  endpoint exists so the Down state is demonstrable, and it must be labeled as
  intentionally cursed.
