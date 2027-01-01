---
name: "promptblast"
tagline: "One-file Python class that maps an LLM prompt change's blast radius and prints the minimum retest order, closest consumers first."
author: "James Verlander"
author_github: "scrapertweeter3-prog"
github_url: "https://github.com/scrapertweeter3-prog/pk-prompt-blast"
website_url: "https://www.poketdev.com"
tags: ["llm", "testing", "developer-tools", "prompt-engineering"]
language: "Python"
license: "MIT"
date_added: "2026-12-28"
featured: false
ai_summary: "When a prompt changes, this little Python helper maps its blast radius and tells you what to retest first—so downstream surprises don’t sneak into your LLM pipeline."
ai_features: ["💥 Maps prompt dependencies and blast radius", "🧭 Orders retests closest consumers first", "🔁 Cycle-tolerant breadth-first traversal", "🪶 One file, standard library only"]
---

A prompt edit in a pipeline rarely invalidates every test downstream, but most teams rerun everything anyway because nothing tracks who consumes whose output. promptblast registers which prompts feed which, then answers the two questions that matter when one prompt changes: how far the change reaches (blast_radius returns the affected set) and what to retest first (retest_set walks the graph breadth-first, closest consumers first). A cycle in the graph never hangs a run and an unknown id returns empty instead of raising, so messy hand-edited graphs are safe to point at it. Standard library only, one file, no dependencies, offline. Maintained by Poket Dev; a sibling Elixir implementation lives in the pastagi-ex repo on the same account.