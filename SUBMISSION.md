# Cognizant Open Agentic Web — submission pack (Devpost, deadline 2027-01-11 16:00 UTC / Beijing 01-12 00:00)

Status: registered on Devpost, Working solo (2026-12-16). Repo https://github.com/395485051w/cognizant-agentic and Pages demo https://395485051w.github.io/cognizant-agentic/ live (2026-12-16).
Assets ready: screenshot-1.png (Monitor), screenshot-2-chat-sol.png, screenshot-3-agent-json.png, video-broll-60s.mp4 (B-roll only), X-POST.md.
Remaining: <2min YouTube demo WITH LIN ON CAMERA explaining (AI voice not allowed — Lin agreed, schedule in January), Devpost submit form.

## Project name
Funding & Basis Agent — the website is the agent

## One-liner
An agentic website that answers perpetual-futures funding, basis and crowding questions; discoverable via agent.json, callable in-browser via runtime.js, usable by humans through the same interface.

## Description (paste-ready)
Most market dashboards are pages humans read. Funding & Basis Agent turns our Funding & Basis Monitor into an agent other agents can call: agent.json describes its capabilities and interface, runtime.js exposes FundingBasisAgent.ask(query) in the browser (and Node), and index.html gives humans the identical interface.

It answers symbol lookups ("ETH funding and basis"), crowding/divergence alerts, and most-crowded-long/short queries, using the Monitor's data model (price, basis %, funding % per 8h, annualized funding, open interest) and alert rules (extreme funding |rate| > 0.05%, funding/basis sign divergence, basis extremes |basis| > 0.15%). Demo ships an embedded snapshot with the production schema; the live version swaps in the CoinGecko-backed Monitor feed. Market-structure information only, not financial advice.

## Video script (<2min, Lin on camera + screen)
0:00 Lin: "This website is an agent. Other agents find it through agent.json."
0:15 Screen: agent.json capabilities. "And call it in the browser through runtime.js."
0:35 Ask "Is SOL crowded?" → crowded-long answer with funding/basis/OI.
0:55 Ask "Show crowding alerts" → divergence/extreme list.
1:15 Lin: "Same interface for humans and agents — that's the open agentic web."
1:35 End card: repo + demo links. (Must be Lin's own voice/on camera per rules.)

## Screenshots to capture
1. index.html chat with SOL crowding answer
2. agent.json rendered
3. Funding & Basis Monitor dashboard (screenshot-1.png included)

## Checklist
- [x] Create public GitHub repo, push all files
- [x] Enable GitHub Pages, verify index/agent.json/runtime live
- [x] Screenshots: Monitor + chat SOL + agent.json; B-roll video rendered
- [ ] Lin records <2min demo on camera, upload YouTube
- [ ] Devpost submit: repo, demo URL, video, screenshots, agent.json link
- [ ] Screenshot confirmation, report to Lin

## Update 2026-12-17 (official FAQ)
Video rule corrected: Chinese narration + English subtitles and AI voice are
allowed; Lin on-camera English NOT required. Draft video
video-demo-zh-en-subs.mp4 (49s) ready for confirmation; re-record on compliant
site after official runtime copy + conformance pass. Lin approved official-repo handling + GitHub push 2026-12-17; compliant runtime copied, build --check OK, files-only conformance PASS. Video 49s Chinese AI narration + English subtitles ready; YouTube upload + Devpost submit remain (browser).
Devpost fields: demo https://395485051w.github.io/cognizant-agentic/ ,
manifest https://395485051w.github.io/cognizant-agentic/agent-manifest.json ,
network https://395485051w.github.io/cognizant-agentic/funding_basis.network.json ,
repo https://github.com/395485051w/cognizant-agentic .
