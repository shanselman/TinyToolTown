---
name: "WinSight"
tagline: "Reads the crash logs Windows hides, scrubs your private data locally, and explains failures in plain English — and warns you before the next one"
author: "Nikhil Shivpuja"
author_github: "nikhilshivpuja"
github_url: "https://github.com/nikhilshivpuja/winsight"
thumbnail: "/thumbnails/winsight.webp"
tags: ["windows", "diagnostics", "bsod", "crash-analysis", "privacy"]
language: "TypeScript"
license: "Apache-2.0"
theme: "terminal"
date_added: "2026-12-04"
featured: false
---

Windows already records why your PC crashed, froze, or rebooted overnight — then shows you none of it. WinSight reads that evidence (crash dumps, event logs, Reliability Monitor) with 13 read-only diagnostic probes and explains what happened in plain English, with ranked next steps.

Privacy is the design, not a feature: before anything reaches an AI model, WinSight scrubs usernames, paths, SIDs, SSIDs, and serial numbers locally — and shows you the raw vs. scrubbed data side by side so you can audit exactly what was sent. It runs on your own API keys (OpenRouter, OpenAI, Anthropic, Gemini) or 100% offline with Ollama. An opt-in watchdog watches for failure patterns and warns you *before* the blue screen.

Free, open source, and read-only by design — it never edits your registry or installs background services.