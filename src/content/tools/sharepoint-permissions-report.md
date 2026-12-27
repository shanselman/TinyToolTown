---
name: "SharePoint Permissions Report"
tagline: "Who can open what in SharePoint, in one CSV file. Read only."
author: "Kaspars Jurjāns"
author_github: "jurjans"
github_url: "https://github.com/jurjans/sharepoint-permissions-report"
thumbnail: "/thumbnails/sharepoint-permissions-report.webp"
website_url: "https://ksj.lv/en/sharepoint-tools/sharepoint-permissions-report/"
thumbnail_source: "https://raw.githubusercontent.com/jurjans/sharepoint-permissions-report/16023d61993a73291c29198831a578a010bf3b9d/docs/console-summary.png"
tags: ["sharepoint", "microsoft-365", "permissions", "audit", "cli"]
language: "PowerShell"
license: "MIT"
theme: "terminal"
date_added: "2026-12-24"
featured: false
ai_summary: "Get a clear-eyed view of who can open what in SharePoint, all neatly gathered in one read-only CSV. A handy little permissions flashlight before you turn on AI search or assistants."
ai_features: ["📄 Reports access across sites, lists, and libraries", "🔍 Finds uniquely permissioned folders and files", "👥 Shows people, groups, guests, and sharing links", "🛡️ Read-only reporting keeps permissions untouched"]
---

Before you switch on AI search or an AI assistant in Microsoft 365, it helps to know who can open what. This PowerShell script reads the permissions of the SharePoint sites you name and writes one CSV file: sharing links with the kind of link, grants to Everyone, guests, and, with one switch, every folder, file or item with its own permissions. It only reads and changes nothing. I'm Kaspars from SIA KSJ. It was built with AI assistance and tested on a developer tenant, where the CSV rows matched a separate REST read of the same site. A free browser page then turns the CSV into a summary you can print, and the file stays in your browser.