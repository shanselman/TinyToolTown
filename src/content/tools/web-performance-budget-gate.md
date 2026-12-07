---
name: "Web Performance Budget Gate"
tagline: "A small local CLI that checks saved Lighthouse reports against route budgets"
author: "Krishnam Murarka"
author_github: "krishnammurarka"
github_url: "https://github.com/edilec/web-performance-budget-gate"
thumbnail: "/thumbnails/web-performance-budget-gate.webp"
website_url: "https://edilec.com/open-source/web-performance-budget-gate/"
thumbnail_source: "https://edilec.com/brand/social/web-performance-budget-gate-concept.jpg"
tags: ["cli", "lighthouse", "web-performance", "performance-budget"]
language: "JavaScript"
license: "MIT"
date_added: "2026-09-30"
featured: false
ai_summary: "Give saved Lighthouse reports a tidy pass-or-fail check against route-specific performance budgets. It runs locally, leaves your pages alone, and turns the results into predictable JSON—no live audits or data fetching required."
ai_features: ["📊 Checks captured Lighthouse metrics against route budgets", "🧮 Supports median, mean, and max aggregation", "🛡️ Reads local files without loading pages or fetching data", "🤖 Emits deterministic JSON with clear exit codes"]
---

Web Performance Budget Gate is a zero-dependency Node.js CLI for checking saved Lighthouse JSON against explicit route-level budgets. It gives separate outcomes for a pass, a completed budget failure, and incomplete evidence, so a missing capture cannot look like a successful check. It reads local files only; it does not run Lighthouse, fetch a live page, or measure real-user performance. The public repository includes synthetic passing and failing fixtures.

This is a free, MIT-licensed tool maintained by Edilec. I am associated with Edilec. This submission was prepared with AI assistance and checked against the public README, v1.0.0 release, and passing tests. The linked thumbnail is a conceptual illustration, not a screenshot of measured results.