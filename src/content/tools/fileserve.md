---
name: "FileServe"
tagline: "A self-hosted file server for a small team that lives in your system tray and serves a browser portal."
author: "Allan Ritchie"
author_github: "aritchie"
github_url: "https://github.com/ShinySoftware/ShinyFileServe"
thumbnail: "/thumbnails/fileserve.webp"
website_url: "https://shinysoftware.github.io/ShinyFileServe/"
release_url: "https://github.com/ShinySoftware/ShinyFileServe/releases/latest"
tags: ["file-server", "self-hosted", "docker", "dotnet", "maui"]
language: "C#"
license: "MIT"
date_added: "2026-12-04"
featured: false
---

FileServe turns a folder on your computer into a file server for your team. It runs from the system tray on macOS, Windows or Linux, or headless in Docker on a NAS, and everyone else just uses a browser: nothing to install on their end.

Publish folders to groups with their own permissions and quotas, see who's signed in and what's moving right now, and keep an audit log of every action. Big uploads pick up where they left off after a dropped connection, and it serves HTTPS on a certificate it makes for itself. The same server can also host a private NuGet feed and npm registry.

The desktop app has no screens of its own; it's a window onto its own server. It runs on .NET MAUI, with the macOS and Linux heads from [maui-labs](https://github.com/dotnet/maui-labs), and the server is [Shiny .NET](https://www.shinylib.net) all the way down: HttpServer, DocumentDb, notifications and more.
