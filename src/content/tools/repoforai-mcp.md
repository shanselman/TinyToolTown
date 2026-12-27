---
name: "RepoForAI MCP"
tagline: "Local-first stdio MCP server for offline SPDX license audits and GitHub AI repo health scoring."
author: "Bryson"
author_github: "brysoooooon"
github_url: "https://github.com/repoforai/repoforai-mcp"
website_url: "https://repoforai.com/developers"
thumbnail_source: "https://repoforai.com/og/site.png"
tags: ["mcp", "ai", "open-source", "spdx", "license"]
language: "TypeScript"
license: "MIT"
theme: "terminal"
date_added: "2026-12-21"
featured: false
ai_summary: "Keep repo checks close to home with local-first SPDX audits and deterministic GitHub health scoring. It’s a handy MCP sidekick for spotting license surprises and sizing up projects without a hosted backend."
ai_features: ["🔎 Offline SPDX license auditing", "📦 Local dependency scanning", "📊 Deterministic GitHub health scores", "⚖️ Compare and search AI repositories"]
---

RepoForAI MCP is a free, zero-API-key Model Context Protocol server (MIT TypeScript) that lets coding assistants like Claude Code, Cursor, and Windsurf inspect open-source AI repositories before you drop them into a codebase. It runs fully offline SPDX expression and raw LICENSE trap checks (catching AGPL-3.0, BSL-1.1, FSL-1.1-MIT, and missing SPDX headers), scans local project manifests (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`), and computes deterministic 0–100 Engineering Health Scores directly via the public GitHub REST API with zero signup or vendor lock-in.