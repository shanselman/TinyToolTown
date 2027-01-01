---
name: "nu-port (NuGet Portfolio)"
tagline: "nu-port: a .NET tool that tracks NuGet package downloads over time"
author: "Pedro Silva"
author_github: "darthpedro"
github_url: "https://github.com/d20Tek/cli-tools/tree/main/src/D20Tek.NuGet.Portfolio"
website_url: "https://www.nuget.org/packages/nu-port"
tags: ["cli", "nuget", "nuget packages", "package tracking", "package downloads"]
language: "C#"
license: "MIT"
date_added: "2027-01-01"
featured: false
ai_summary: "Turn your NuGet downloads into a living portfolio! Track daily snapshots and spot trends, top gainers, and which versions are catching on."
ai_features: ["📈 Daily download history and trends", "🗂️ Organize packages into collections", "🔎 Compare gains by package and version", "📤 Export history to CSV or JSON"]
---

NuGet.org shows your total downloads, but not how they change from day to day. So I built nu-port.

nu-port is a free .NET command-line tool that takes a daily snapshot of your packages' download counts and keeps the history in a local SQLite database. From there you can see:

• A dashboard of every package with its daily and weekly gains
• Week, month, and year trend views
• A version table showing how fast each release is picked up
• Per-package charts of daily downloads
• CSV and JSON export of your history

Setup takes a couple of minutes. Import your packages by owner, run "nu-port schedule install", and it runs on its own every day on Windows, Linux, or macOS.

Install it with:
dotnet tool install -g nu-port

https://www.nuget.org/packages/nu-port