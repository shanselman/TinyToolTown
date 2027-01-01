---
name: "Clean a SharePoint link"
tagline: "Turns a long SharePoint address into a short, direct link. Runs in your browser."
author: "Kaspars Jurjāns"
author_github: "jurjans"
github_url: "https://github.com/jurjans/clean-sharepoint-link"
thumbnail: "/thumbnails/clean-a-sharepoint-link.webp"
website_url: "https://ksj.lv/en/sharepoint-tools/clean-sharepoint-link/"
thumbnail_source: "https://raw.githubusercontent.com/jurjans/clean-sharepoint-link/3d9af0b88abf2468e6d87767e2803b56db1a06d6/docs/thumbnail.png"
tags: ["sharepoint", "microsoft-365", "onedrive", "links", "browser"]
language: "JavaScript"
license: "MIT"
theme: "minimal"
date_added: "2026-12-31"
featured: false
ai_summary: "SharePoint links getting longer than a Monday? This browser-side cleaner trims the clutter into a direct, email-ready link without sending it anywhere."
ai_features: ["✂️ Trims view clutter into direct links", "🔒 Runs in your browser and stores nothing", "🧭 Decodes paths and handles Outlook Safe Links"]
---

Copy the address of a SharePoint folder from the browser and you get a long line with AllItems.aspx, an encoded id and view parameters. This one-file page reads the path that is already inside that address and gives you a short, direct link to the same folder or file, the readable path, and the names of the parameters it removed. It also unwraps links that Outlook Safe Links or Teams wrapped. It is not a URL shortener: it creates nothing and stores nothing, and the page makes no network request with your link (the repo has a test for that). When a link cannot be cleaned, such as a sharing link with a code in place of the path, it says so and tells you what to copy instead. I'm Kaspars from SIA KSJ. It was built with AI assistance and tested in headless Chrome with 35 fictional links.