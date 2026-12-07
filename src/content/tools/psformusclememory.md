---
name: "PSforMuscleMemory"
tagline: "Bring familiar cmd.exe shortcuts to PowerShell—with a preview before you run them."
author: "Scott Hanselman"
author_github: "shanselman"
github_url: "https://github.com/shanselman/PSforMuscleMemory"
tags: ["windows", "developer-tools"]
language: "PowerShell"
license: "MIT"
date_added: "2026-12-03"
featured: false
ai_summary: "Bring your cmd.exe muscle memory along for the PowerShell ride, with familiar shortcuts translated before they run. The first Enter previews the translation; the next executes it, so there are fewer surprises and more smooth sailing."
ai_features: ["⌨️ Familiar cmd.exe shortcuts in PowerShell", "👀 Preview translations before running", "🛡️ WhatIf protection for translated file operations", "🌱 Expand environment variables in shortcut arguments"]
---

PSforMuscleMemory helps people who are used to cmd.exe feel at home in PowerShell. Type a supported shortcut such as `cd %temp%`: the first Enter shows the PowerShell equivalent, and the next Enter runs it. Ordinary PowerShell commands still run on the first Enter. Commands that could change files preview the operation with `-WhatIf` before anything runs. Requires PowerShell 7.2+ and PSReadLine 2.2+ in an interactive terminal.