---
name: "Kilobat CLI"
tagline: "Find out why your Mac can reach one website but not another, from the terminal."
author: "Philip Seifi"
author_github: "seifip"
github_url: "https://github.com/seifip/kilobat-cli"
thumbnail: "/thumbnails/kilobat-cli.webp"
website_url: "https://github.com/seifip/kilobat-cli#readme"
tags: ["cli", "macos", "networking", "diagnostics", "mcp"]
language: "Swift"
license: "GPL-3.0-only"
date_added: "2026-11-07"
featured: false
ai_summary: "When your Mac plays favorites with websites, get to the bottom of it without leaving the terminal. Troubleshoot connections, inspect traffic, and give your AI agent a network detective badge!"
ai_features: ["🔍 Diagnose failing hosts and APIs", "📊 Monitor app traffic", "📶 Check Wi-Fi and DNS", "🤖 Connect AI agents via MCP"]
---

I built Kilobat CLI to make network troubleshooting less of a scavenger hunt. Run `kilobat why example.com --json` to investigate a failed connection, use the terminal interface, or let an agent use its local stdio MCP server.

The CLI is free and GPL-3.0-only. It requires macOS 14+; `brew install seifip/kilobat/kilobat` builds from source and requires Xcode 16+. The separate menu-bar app is proprietary with free and Pro features. Some CLI data and actions depend on that companion, its licence tier and permissions; the host diagnostic example above runs directly in the CLI. This nomination is for the CLI.