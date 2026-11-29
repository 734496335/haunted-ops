# Requirements Document — Haunted Ops

## Introduction

Haunted Ops is a Halloween-themed, browser-only service status dashboard built for the
Kiroween 2026 hackathon (Costume Contest category). It monitors the live health of a
curated list of public endpoints and presents their status as a "haunted house" of
services: healthy services rest in peace, degraded services stir, and down services
haunt the dashboard with visual disturbances. The app is a static site (HTML/CSS/JS,
no backend) deployable to GitHub Pages.

## Glossary

- **Spirit**: a monitored endpoint entry (name, URL, check type).
- **Séance**: one polling round in which every Spirit is checked.
- **Resting**: a Spirit whose endpoint responds successfully within the latency budget.
- **Stirring**: a Spirit whose endpoint responds but slower than the latency budget,
  or with a degraded status payload.
- **Haunting**: a Spirit whose endpoint fails to respond or returns an error.
- **Ectoplasm Level**: the rolling average latency of a Spirit, in milliseconds.

## Requirements

### Requirement 1: Spirit Registry

**User Story:** As a visitor, I want to see a fixed list of monitored services, so that
I can tell at a glance which services the dashboard watches.

#### Acceptance Criteria

1. THE Haunted Ops SHALL display at least 6 Spirits on load, each with a display name,
   a target URL, and a current state.
2. THE Haunted Ops SHALL define the Spirit registry in a single configuration array
   that can be edited without changing rendering code.
3. WHEN a Spirit uses a JSON status API, THE Haunted Ops SHALL interpret the payload
   according to that Spirit's configured status mapping.

### Requirement 2: Live Séance (Health Checking)

**User Story:** As a visitor, I want the dashboard to check each service live from my
browser, so that the states I see are real and current.

#### Acceptance Criteria

1. WHEN the page loads, THE Haunted Ops SHALL run a Séance immediately.
2. WHILE the page is open, THE Haunted Ops SHALL repeat the Séance every 30 seconds.
3. WHEN a check succeeds within 1500 ms, THE Haunted Ops SHALL mark the Spirit Resting.
4. WHEN a check succeeds in more than 1500 ms, THE Haunted Ops SHALL mark the Spirit Stirring.
5. WHEN a check fails, times out after 8000 ms, or returns an HTTP error status,
   THE Haunted Ops SHALL mark the Spirit Haunting.
6. WHERE an endpoint does not send CORS headers, THE Haunted Ops SHALL fall back to an
   opaque reachability check and SHALL label the result as reachability-only.

### Requirement 3: Haunted Presentation (Costume)

**User Story:** As a visitor, I want the dashboard dressed as a haunted house, so that
the Costume Contest theme is unmistakable while the data stays readable.

#### Acceptance Criteria

1. THE Haunted Ops SHALL render each Spirit as a tombstone card showing its name,
   state icon, and Ectoplasm Level.
2. WHEN a Spirit is Haunting, THE Haunted Ops SHALL apply a glitch/flicker animation
   to its card and increment the "Active Hauntings" counter in the header.
3. THE Haunted Ops SHALL show an overall verdict line: "All quiet in the graveyard"
   when every Spirit is Resting, or a haunting warning otherwise.
4. THE Haunted Ops SHALL use a dark graveyard palette with pumpkin-orange and
   ghost-green accents, and SHALL remain readable without animations enabled
   (prefers-reduced-motion respected).

### Requirement 4: History and Detail

**User Story:** As a visitor, I want to see recent check history per service, so that
I can tell a one-off flicker from a real outage.

#### Acceptance Criteria

1. THE Haunted Ops SHALL keep the last 20 check results per Spirit in memory and
   render them as a sparkline strip on the Spirit's card.
2. WHEN a visitor clicks a Spirit card, THE Haunted Ops SHALL show the last check
   time, last latency, and the last 5 raw results for that Spirit.
3. THE Haunted Ops SHALL display the time of the most recent Séance in the header.

### Requirement 5: Static Deployment

**User Story:** As the project owner, I want the app to run from a static host, so
that the submitted App URL is a GitHub Pages site with no server to maintain.

#### Acceptance Criteria

1. THE Haunted Ops SHALL consist only of static files (HTML, CSS, JS, assets).
2. THE Haunted Ops SHALL make no network calls other than the Spirit checks and
   SHALL NOT require any API keys or accounts.
3. IF JavaScript is disabled, THEN THE Haunted Ops SHALL show a readable fallback
   message instead of a blank page.
