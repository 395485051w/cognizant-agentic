# Funding & Basis Agent — Cognizant Open Agentic Web

An agentic website: the page itself is the agent. It answers perpetual-futures
funding-rate, basis and crowding questions, reusing the Funding & Basis
Monitor data model and alert rules (extreme funding |rate| > 0.05%/period,
funding/basis divergence, basis extremes |basis| > 0.15%).

## Deliverables
- `agent.json` — machine-readable agent-network description (capabilities,
  interface, example queries, data schema, assumptions).
- `runtime.js` — browser runtime; exposes `FundingBasisAgent.ask(query)`.
  Also loadable in Node (`module.exports`) for agent-to-agent calls.
- `index.html` — human interaction interface using the same runtime.
- `SUBMISSION.md` — Devpost copy, screenshot list, <2min video script.
- `screenshot-1.png` — Funding & Basis Monitor dashboard (data source UI).

## Try it
Open `index.html`, or in Node:
```js
const agent = require('./runtime.js');
agent.ask('Is SOL crowded?');
agent.ask('Show crowding alerts');
```
Demo uses an embedded snapshot with the Monitor's schema; production swaps in
the live CoinGecko-backed feed. Funding annualized = rate × 3 × 365 (8h periods).
Market-structure information only, not financial advice.

## Open Agentic Web compliance (2026-12-17 FAQ fix)
- `agent-manifest.json` — Stage 1 discovery manifest (network, router, actions).
- `funding_basis.network.json` + `funding_basis.hocon` — agent network
  (front agent `funding_basis_assistant`, website_* read tools).
- `site-actions.js` — read-only actions: get_market_state, get_symbol,
  get_alerts, most_crowded.
- `index.html` — BYOK settings (OpenAI-compatible base URL/model/key, tab-only
  session storage); no-key local fallback via `runtime.js`.
- `video-demo-zh-en-subs.mp4` — Chinese AI narration + English subtitles (<2min).
- `runtime/` — official browser runtime copied unchanged from
  cognizant-ai-labs/agentic-web (skills/agentify-website/runtime).
- `site.js` mounts the assistant; `bridge/` shares the read actions with
  other agent sites; `.well-known/` + `agent-mcp.json` are build-generated
  discovery files.
- Verified 2026-12-17: build_network.mjs --check OK (no warnings);
  conformance check_site files-only: all Stage 1 file criteria PASS
  (page check needs Chrome; run against the live Pages URL).
