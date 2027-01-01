---
name: "Readme Replay"
tagline: "Replay a README example at two Git commits and spot where it broke."
author: "jsksjosk199-lang"
author_github: "jsksjosk199-lang"
github_url: "https://github.com/jsksjosk199-lang/readme-replay"
thumbnail: "/thumbnails/readme-replay.webp"
website_url: "https://jsksjosk199-lang.github.io/readme-replay/inspect/?case=labels"
thumbnail_source: "https://raw.githubusercontent.com/jsksjosk199-lang/readme-replay/54104dbab38b180b074e37802b875359453e58d6/docs/inspect/preview-en.png"
tags: ["cli", "markdown", "developer tools", "testing", "documentation"]
language: "Python"
license: "MIT"
theme: "terminal"
date_added: "2026-12-31"
featured: false
ai_summary: "Replay README examples across Git commits to catch the moment a once-working command starts fibbing. Check what it prints, not just whether it exits happily."
ai_features: ["🔁 Compare examples across commits", "🔎 Check output by substring or whole line", "🧭 Find runnable commands in Markdown", "🌐 Test locally in your browser"]
---

A quickstart can exit successfully and still print the wrong answer. I built Readme Replay to catch that before a reader has to report it. The CLI runs a reviewed example at two commits and checks the output.

For a tiny puzzle, open the browser demo. It shows two commands, but only one is selectable. Click “Try removing {1}” to see why. The page works locally and runs no commands.