---
name: "Launch readiness"
tagline: "Looks at your home page the way a stranger, a chat app and a search engine get it"
author: "LaunchYay"
author_github: "launchyay"
github_url: "https://github.com/LaunchYay/launch-readiness"
thumbnail: "/thumbnails/launch-readiness.webp"
website_url: "https://launchyay.com"
tags: ["cli", "launch", "open graph", "seo"]
language: "Python"
license: "MIT"
theme: "terminal"
date_added: "2026-12-31"
featured: false
ai_summary: "This handy launch checker previews how your page appears to strangers, chat apps, and search crawlers, helping you spot share-stopping glitches before launch day."
ai_features: ["🔍 Checks title, description, social image, robots rules and canonical URLs", "🧭 Audits text, headings, phone view, language, favicon and internal links", "🛠️ Labels fixes as MEND, LOOK or OK with actionable findings", "🚦 Produces build-friendly JSON and exit codes for CI pipelines"]
---

On the day of a launch most people meet a product as a link: in a chat, a list, a search result. What they see there comes from a few lines in the page's head, and you can't judge that in your own browser. This one Python file measures it: the title, the share picture and its real size, a forgotten noindex, a canonical on a test address, how much text is there without scripts, broken links of your own, and words left from a template.

It says MEND, LOOK or OK, works on a local server too, only reads, and needs nothing but Python's standard library.