---
name: "costperwear"
tagline: "One-file Python calculator that prices clothing decisions as cost per wear, care costs included."
author: "James Verlander"
author_github: "scrapertweeter3-prog"
github_url: "https://github.com/scrapertweeter3-prog/costperwear"
website_url: "https://www.durablepicks.com"
tags: []
date_added: "2026-12-31"
featured: false
ai_summary: "Turn wardrobe debates into tidy arithmetic: price each wear, fold in washing and repairs, and see whether that “buy it for life” pick really earns its keep."
ai_features: ["🧺 Includes care costs per wear", "⚖️ Compares two clothing candidates", "🐍 One-file Python with no dependencies", "📊 Offers JSON output and guards against invalid inputs"]
---

Buy-it-for-life arguments live or die on one number: what a garment costs per wear over its real life. costperwear makes that number mechanical. Give it a purchase price and the expected wears, add an optional care cost per wear (washing, repairs, re-proofing), and it prints the true per-wear figure. A compare mode puts a durable candidate and a cheap candidate side by side and names the winner, which is where the argument usually ends: a $300 jacket at 500 wears and modest care lands near $0.70 per wear while a $60 fast-fashion piece at 80 wears with heavier care lands near $1.00. The tool does not guess how many wears an item lasts; that estimate stays yours. Guards refuse negative prices and zero wears with exit code 2 rather than printing a made-up number.

How to get it: clone https://github.com/scrapertweeter3-prog/costperwear and run `python3 costperwear.py 300 500 --care 0.10`. Doctests pass with `python3 -m doctest costperwear.py`.

Submission checklist confirmation:
- [X] The tool is free and open source
- [X] It is not an enterprise or paid SaaS product
- [X] The repository is public
- [X] The tool works (doctests and CLI runs exercised before this filing)