# 🪦 Haunted Ops

A Halloween-costumed, live service-status dashboard — built with **Kiro** for
**Kiroween 2026** (Costume Contest).

Haunted Ops watches a graveyard of public services. Every 30 seconds your browser
holds a *séance*: it pings each service and reports back —

- 🪦 **Resting** — the service answers fast and healthy
- 🌫️ **Stirring** — it answers, but slowly…
- 👻 **Haunting** — it's down, and its tombstone flickers

No backend, no API keys, no fake data: all checks run live in your browser with
`fetch()`, including one intentionally *cursed* endpoint so the Haunting state is
always on display.

## Run it

It's a static site — just open `index.html`, or visit the GitHub Pages URL
(to be added after deployment).

## How it was built with Kiro

- Specs live in [`.kiro/specs/haunted-ops/`](.kiro/specs/haunted-ops/)
  (requirements in EARS format, design, task list) and drove the implementation.
- Steering files in [`.kiro/steering/`](.kiro/steering/) kept the agent on-brief
  (vanilla JS only, honest data, costume in the presentation layer).
- Agent hooks are documented in [`.kiro/hooks/`](.kiro/hooks/).

## License

MIT — see [LICENSE](LICENSE).
