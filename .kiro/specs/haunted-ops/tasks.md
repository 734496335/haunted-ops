# Implementation Plan — Haunted Ops

- [ ] 1. Project skeleton
  - [ ] 1.1 Create index.html with header, verdict line, card grid, detail drawer
  - [ ] 1.2 Create style.css with graveyard theme and tombstone cards
  - _Requirements: 3.1, 3.4, 5.1_

- [ ] 2. Spirit registry
  - [ ] 2.1 Define spirits.js with at least 6 Spirits incl. one cursed endpoint
  - _Requirements: 1.1, 1.2_

- [ ] 3. Séance engine
  - [ ] 3.1 Implement checkSpirit for json-status, http, and nocors modes
  - [ ] 3.2 Implement runSeance with parallel checks and 20-result ring buffer
  - [ ] 3.3 Wire 30 s scheduler and last-Séance timestamp
  - _Requirements: 2.1–2.6_

- [ ] 4. Rendering
  - [ ] 4.1 Render cards with state badges, Ectoplasm Level, sparklines
  - [ ] 4.2 Implement verdict line and Active Hauntings counter
  - [ ] 4.3 Implement detail drawer on card click
  - [ ] 4.4 Haunting glitch/flicker animation + reduced-motion fallback
  - _Requirements: 3.1–3.4, 4.1–4.3_

- [ ] 5. Deployment and submission polish
  - [ ] 5.1 Enable GitHub Pages on the repo, verify the live URL
  - [ ] 5.2 README with Kiro usage notes and screenshots
  - [ ] 5.3 Record < 3 min demo video, upload to YouTube (public)
  - _Requirements: 5.1–5.3_
