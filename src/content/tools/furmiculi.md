---
name: "furmiculi"
tagline: "A colony of coding agents, one Markdown file each. Queue tasks and let the ants work while you're away 🐜"
author: "Gianni Leggio"
author_github: "giannileggio"
github_url: "https://github.com/giannileggio/furmiculi"
thumbnail: "/thumbnails/furmiculi.webp"
thumbnail_source: "https://raw.githubusercontent.com/giannileggio/furmiculi/main/assets/dashboard.png"
tags: ["cli", "ai-agents", "task-queue", "automation", "tmux"]
language: "Rust"
license: "Apache-2.0"
date_added: "2027-01-01"
featured: false
---

furmiculi (the command is `furmi`) queues and runs coding-agent tasks written as plain Markdown files: YAML frontmatter says where and how to run, and the body is the prompt. Tasks run unattended in tmux, each in its own git worktree, with schedules, retries, optional PRs and a web dashboard. It works with Claude Code, Codex, Gemini CLI, opencode, Pi and others, and can run plain shell commands too. The queue has no database, so you can grep it and version it, and one dashboard can show the queues of several machines over plain SSH. "Furmiculi" means "ants" in Sicilian: lots of small workers, each carrying one task. Runs on Linux and macOS.