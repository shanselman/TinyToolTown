---
name: "zunk"
tagline: "A tiny terminal coding agent whose loop you can rewrite without recompiling."
author: "Briar Systems"
author_github: "octalide"
github_url: "https://github.com/briar-systems/zunk"
thumbnail: "/thumbnails/zunk.webp"
website_url: "https://zunk.dev"
thumbnail_source: "https://raw.githubusercontent.com/briar-systems/zunk/main/doc/image/zunk-dark.png"
tags: ["terminal", "cli", "coding agent", "developer tools", "extensions"]
language: "Mach"
license: "MIT"
theme: "neon"
date_added: "2027-01-02"
featured: false
---

I built zunk because I wanted a small, fast coding agent I could take apart, right down to the loop that decides what happens next. I wanted to switch model providers, give the agent plenty of context about my project and see exactly what it was getting. Type `/context` to inspect and edit what the model sees, or run `zunk eject loop my/loop` to get a copy of the agent loop you can change yourself. It ships as one binary and works with local models as well as hosted providers.