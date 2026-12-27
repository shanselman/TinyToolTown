---
name: "Spec Probe"
tagline: "Three sample tests pass. Can you find the one failing pair out of 65,536?"
author: "Xyzophic"
author_github: "xyzophic"
github_url: "https://github.com/Xyzophic/spec-probe"
thumbnail: "/thumbnails/spec-probe.webp"
website_url: "https://spec-probe.ofdlubgxtombtzzr.chatgpt.site/#retry"
thumbnail_source: "https://raw.githubusercontent.com/Xyzophic/spec-probe/main/playground/proof.png"
tags: ["web", "testing", "specifications", "developer tools", "puzzles"]
language: "JavaScript (playground), Python (CLI)"
license: "MIT"
theme: "newspaper"
date_added: "2026-12-21"
featured: false
ai_summary: "Find the failing pair hiding among 65,536 possibilities! This local checker spots gaps between written rules and intended behavior before they sneak into your code."
ai_features: ["🔍 Exhaustive byte-pair checks", "🦀 Rust and Rattle support", "🧮 Optional Z3 integer models", "🏠 Local checks with no account"]
---

I built this playground to explore the gap between a written rule and what its author intended. Predict a counterexample, compare every pair of 8-bit inputs, then try repairing the rule. The check runs locally in a browser, including when you write your own example.