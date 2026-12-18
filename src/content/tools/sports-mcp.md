---
name: "Sports MCP"
tagline: "Ask your AI for last night's scores — live scores, schedules & results from ESPN over MCP"
author: "Justin Stuart"
author_github: "justinmstuart"
github_url: "https://github.com/justinmstuart/sports-mcp"
thumbnail: "/thumbnails/sports-mcp.webp"
thumbnail_source: "https://raw.githubusercontent.com/justinmstuart/sports-mcp/main/docs/demo.png"
tags: ["mcp", "ai", "sports", "espn", "dotnet"]
language: "C#"
license: "MIT"
date_added: "2026-12-18"
featured: false
---

Sports MCP is a tiny, single-purpose Model Context Protocol server that lets any MCP-compatible AI assistant answer "what were the scores last night?" It pulls live scores, final results, upcoming schedules, team stats, venues and broadcast details from ESPN across 23 pro and college leagues in football, basketball, baseball, soccer, hockey, tennis, golf and racing — no API key, no account, no pricing page. It ships as a self-contained executable for Windows and Linux (macOS builds with a single dotnet publish) and returns compact JSON so tool responses stay small. I built it because my AI kept shrugging when I asked for last night's scores. Fair warning: it leans on ESPN's undocumented public API, so it may break when ESPN sneezes.