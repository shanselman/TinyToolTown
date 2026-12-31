---
name: "Runbend"
tagline: "Halve a GitHub Actions job and see how much sooner CI would finish."
author: "chidori31"
author_github: "chidori31"
github_url: "https://github.com/chidori31/runbend"
thumbnail: "/thumbnails/runbend.webp"
website_url: "https://chidori31.github.io/runbend/#demo=vite&job=161260266265&cut=50&a_job=161260266313&a_cut=50"
thumbnail_source: "https://raw.githubusercontent.com/chidori31/runbend/main/docs/compare.png"
tags: ["github-actions", "ci", "developer-tools", "performance", "visualization"]
language: "TypeScript"
license: "MIT"
theme: "terminal"
date_added: "2026-12-31"
featured: false
---

I wanted to know which job was worth speeding up before changing a workflow. In the bundled Vite run, halving Windows removes 98 seconds of work and saves zero seconds of waiting. Halve macOS instead and the estimated finish moves from 6:16 to 3:38. Now try 75% and see why it stops getting faster.

Pin a result, try another change, and compare them on the same timeline. The demo runs in your browser without signing in. You can also download a single HTML file and try it offline. These are estimates based on recorded timings.