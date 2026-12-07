---
name: "aiservingcost"
tagline: "One-file Python calculator that prices an AI API serving bill: per-request cost, cache discount, and the monthly number."
author: "James Verlander"
author_github: "scrapertweeter3-prog"
github_url: "https://github.com/scrapertweeter3-prog/ai-serving-cost"
website_url: "https://pastagi.com"
tags: ["ai", "llm", "calculator", "cost"]
language: "Python"
license: "MIT"
date_added: "2026-10-28"
featured: false
ai_summary: "Turn token counts and API rates into a clear per-request price and monthly bill, with cache savings included. A tiny Python calculator that makes AI serving costs a lot less mysterious."
ai_features: ["💸 Calculates input, output, and per-request fees", "🧊 Shows cache discounts and savings", "📅 Projects monthly bills from daily volume", "🔄 Compares cache shares and exports JSON"]
---

API pricing pages quote dollars per million tokens, but the bill arrives per request, and the cached share of input traffic moves that number around. This file takes input and output token counts, the two per-million rates, a cache share, and a per-request fee, then prints the cost per request, the monthly bill at your volume, and what the cached share is worth in dollars. The --compare flag runs two cache shares side by side (a tie exits 1 so a CI gate can catch it), --json feeds scripts, and negative token counts are refused at the flag. Standard library only, offline, nothing leaves the machine. Defaults run to $0.029 a request, $17,400 a month at 20,000 requests a day, with $5,400 of that absorbed by the cache. I run PastAGI, where the bill teardown behind these numbers is written up.