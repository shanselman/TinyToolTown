---
name: "Explorer Git Repos"
tagline: "Bulk-register local Git repositories with Windows 11’s File Explorer version-control settings."
author: "Scott Hanselman"
author_github: "shanselman"
github_url: "https://github.com/shanselman/ExplorerGitRepos"
thumbnail: "/thumbnails/explorer-git-repos.webp"
thumbnail_source: "https://raw.githubusercontent.com/shanselman/ExplorerGitRepos/main/docs/file-explorer-version-control.png"
tags: ["windows", "git", "productivity"]
language: "PowerShell"
license: "MIT"
date_added: "2026-12-03"
featured: false
ai_summary: "Tame repository sprawl in a single PowerShell run: register local Git folders with Windows 11’s File Explorer version-control settings, without changing your repos. Less clicking, more branch-peeking right from Explorer!"
ai_features: ["📂 Bulk-register repositories from a parent folder", "👀 Preview changes with WhatIf", "🧹 Add only missing repositories", "🛡️ No changes to Git config or source files"]
---

A focused PowerShell utility for people with lots of Git checkouts: point it at a parent folder and it registers the repositories directly inside with Windows 11’s File Explorer + version control settings. It doesn’t clone repositories, change Git configuration, or touch source files. Run it with `-WhatIf` first to preview changes; it works as a normal user and saves a backup and registration manifest beside the script. Requires a Windows 11 build with the File Explorer version-control setting available.