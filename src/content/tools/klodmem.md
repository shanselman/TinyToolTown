---
name: "klodmem"
tagline: "Search Claude Code's memory, transcripts, prompts, and plans across every project, local-first in one tiny Go binary"
author: "Josue Kouka"
author_github: "josuebrunel"
github_url: "https://github.com/josuebrunel/klodmem"
tags: ["mcp", "claude-code", "cli", "golang", "sqlite"]
language: "Go"
license: "MIT"
date_added: "2027-01-01"
featured: false
---

klodmem is a local-first MCP server and CLI that gives Claude Code (and any MCP-capable agent) full-text search over Claude Code's auto-memory, raw conversation transcripts, global prompt history, and Plan Mode plans, across every project. It indexes everything into a disposable SQLite FTS5 database at `~/.claude/klodmem/klodmem.db`, watches the files live, and exposes `search_memory`, `search_history`, `search_prompts`, `search_plans`, and `usage_stats` tools. I built it because Claude Code could only surface memories one project at a time through `MEMORY.md` keyword matching, and solutions from past debugging sessions were effectively lost. It's delightful because it's one Go binary with no cloud, no API key, and no config: register it once with `claude mcp add --scope user klodmem -- klodmem` and it works in every project.