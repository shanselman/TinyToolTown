---
name: "proteincost"
tagline: "One-file Python calculator that prices a protein source by cost per usable gram, raw and digestibility-adjusted, with the weekly number at your dose."
author: "James Verlander"
author_github: "scrapertweeter3-prog"
github_url: "https://github.com/scrapertweeter3-prog/proteincost"
website_url: "https://www.hackedself.com"
tags: ["nutrition", "health", "calculator", "cost"]
language: "Python"
license: "MIT"
date_added: "2026-12-10"
featured: false
ai_summary: "Turn grocery prices into protein math: see what each usable gram really costs, including digestibility, and what your daily dose adds up to each week. Your budget just got a nutrition degree."
ai_features: ["🥚 Raw and digestibility-adjusted cost per gram", "📅 Weekly cost at your protein target", "🛒 Ranked table of 14 foods", "📊 Compare prices or export JSON"]
---

Grocery prices quote the package, but the thing you are actually buying is grams of protein your body can use, and the two rankings do not match. This file takes a package price, the protein grams inside, and an optional digestibility score, then prints the raw cost per gram, the adjusted cost per usable gram, and the weekly spend at your daily protein target. The --table flag runs a fourteen-food list at discount-tier shelf prices where milk beats chicken breast per dollar of protein, --compare pits two price/gram pairs head to head (a tie exits 1 so a CI gate can catch it), --json feeds scripts, and a zero price or an out-of-range score is refused at the flag. Standard library only, offline, nothing leaves the machine. Defaults run to dry lentils at $0.020 per usable gram, about $21 a week at 150 g a day, against $36.75 for the same grams from chicken breast. I run HackedSelf, where the cost-per-gram audit behind these numbers is written up.