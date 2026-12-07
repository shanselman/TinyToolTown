---
name: "ServiceManager"
tagline: "Manage console applications and scheduled jobs as Windows services, with local and remote control."
author: "Florian Zevedei"
author_github: "majmccloud"
github_url: "https://github.com/MajMcCloud/ServiceManager"
thumbnail: "/thumbnails/servicemanager.webp"
thumbnail_source: "https://raw.githubusercontent.com/MajMcCloud/ServiceManager/main/Screens/Mainwindow.png"
tags: ["windows", "dotnet", "winforms", "windows-service", "console-applications"]
language: "C#"
license: "MIT"
date_added: "2026-12-04"
featured: false
ai_summary: "Turn console apps and cron-style jobs into manageable Windows services, with local or remote controls at your fingertips. Keep an eye on them with live console output and handy notifications—less babysitting, more doing."
ai_features: ["🛠️ Manage console apps as Windows services", "🌐 Control services locally or remotely", "👀 View live console input and output", "🔔 Get notifications through webhooks, email, syslog, and more"]
---

ServiceManager runs long-lived console applications and cron-style jobs as manageable Windows services. Configure startup and shutdown behavior, dependencies, logging, and live console input/output, then control services locally or remotely over named pipes or TCP. Its notification system lets you choose which events each provider receives, with six built-in options: script hooks, SMTP email, Syslog over UDP or TCP, Telegram, customizable webhooks, and the Windows Event Log. Webhooks can also connect to services such as Slack, Discord, n8n, or Node-RED. Built with C# and standard WinForms controls.