---
name: "Pogo"
tagline: "Simple database client that auto-configures itself to talk to your kubernetes database"
author: "Trond Hindenes"
author_github: "trondhindenes"
github_url: "https://github.com/trondhindenes/pogo"
tags: ["cli", "database", "kubernetes"]
language: "Go"
license: "MIT"
date_added: "2026-11-29"
featured: false
ai_summary: "A desktop Postgres client that finds your Kubernetes databases and handles the connection busywork. Query away without the port-forwarding juggling act!"
ai_features: ["🔎 CloudNativePG cluster discovery", "🔌 Automatic port forwarding and reconnection", "📝 Autosaved SQL scratchpads", "🌳 Searchable JSON explorer"]
---

run "pogo" and the tool starts a lightweight database client configured against a CNPG cluster in that namespace. No manual port-forwarding or figuring out credentials.