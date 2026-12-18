# SiagaWeb — Open Agentic Web Challenge entry (prototype)

Portable multi-agent flood-preparedness network for Indonesian residents, conforming to the Worldwide Agentic Web MVP spec: published `agent-manifest.json` + resolved data-only `agent-network.json` (Neuro SAN data model, JSON serialization) + browser `runtime.js` that validates and runs the graph with built-in rule agents (no API key required; BYOK optional).

Agents: `coordinator` (front) → `risk_triage`, `checklist`, `comms`.

Run: serve this folder over HTTPS (any static host) and open `index.html`. Tests: `node test.mjs`.

Status 18 Dec 2026: prototype built and tested locally. Remaining before submit (deadline 11 Jan 2027 23:00 WIB): register on Devpost, host publicly with CORS, screenshots, <2 min YouTube demo with entrant's own voice (AI narration banned), submit after guru approval.
