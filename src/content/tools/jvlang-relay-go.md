---
name: "jvlang-relay-go"
tagline: "Zero-dependency Go CLI to check LLM API relay website uptime and public pricing from the terminal."
author: "2EU55"
author_github: "2eu55"
github_url: "https://github.com/2EU55/jvlang-relay-go"
website_url: "https://jvlangai.com/alive"
tags: ["cli", "llm", "api", "monitoring", "developer-tools"]
language: "Go"
license: "MIT"
theme: "terminal"
date_added: "2026-12-18"
featured: false
---

I maintain jvlang-relay-go as a tiny, zero-dependency Go CLI and library (standard library only) for developers who use third-party LLM API relays and want a quick way to check daily website reachability, look up public model quotes, or convert common workflow error payloads from the terminal without opening a browser.

It is free, MIT-licensed, and works out of the box with `go run` or a single compiled binary.

Note: Status checks reflect daily official-website HTTP reachability monitoring only—they do not guarantee live API call pass-through or fund safety.