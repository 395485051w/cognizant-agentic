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
