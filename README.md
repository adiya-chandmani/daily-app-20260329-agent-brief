# Agent Brief Builder

A tiny web app built from today's trend research: **AI agents / workflow automation is rising fast, but most ideas are too broad to ship in a day**.

## Trend picked

Shortlisted candidates from Product Hunt, Reddit, blogs, and GitHub-trending coverage:
- **AI coding agents** — strong momentum, but crowded and too broad for a one-day product.
- **Agentic workflow automation** — high momentum and still feasible to build a focused helper app around.
- **Open-source AI video generation** — interesting, but too heavy for a same-day MVP.

Chosen trend: **agentic workflow automation**.

## Problem

Builders keep seeing agent/workflow buzz, but translating that into a realistic one-day MVP is hard.

## Solution

Agent Brief Builder helps a solo builder enter a target audience, pain point, desired inputs/outputs, and complexity level, then generates:
- a one-sentence product goal
- 3 core features
- explicit scope cuts
- a short positioning pitch
- a copyable markdown brief

## Features

1. Trend ranking cards with lightweight scoring
2. Brief generator form for a one-day MVP
3. Markdown export for copy/paste into docs, repos, or coding tools

## Scope cuts

This MVP does **not** include:
- auth or database
- external AI API calls
- multi-user collaboration
- integrations, analytics, or billing

## Run

```bash
npm run dev
```

Then open <http://localhost:4173>.

## Build

```bash
npm run build
```

## Test

```bash
npm test
npm run lint
```

## Repo naming

Suggested repo: `daily-app-20260329-agent-brief`

## Notes

The app is intentionally dependency-light so it can be built, tested, and published quickly.
