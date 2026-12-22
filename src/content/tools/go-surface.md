---
name: "go-surface"
tagline: "Catch breaking Go API changes before your users do"
author: "Dariusz Porowski"
author_github: "dariuszporowski"
github_url: "https://github.com/DariuszPorowski/go-surface"
thumbnail: "/thumbnails/go-surface.webp"
website_url: "https://youtu.be/mAJevQMfZSw"
thumbnail_source: "https://i.ytimg.com/vi/mAJevQMfZSw/hqdefault.jpg"
tags: ["dariuszporowski"]
language: "Go"
license: "MIT"
theme: "terminal"
date_added: "2026-12-22"
featured: false
---

If you maintain a Go library or SDK, your tests can pass while your users' builds break. Sometimes all it takes is renaming a method.

`go-surface` compares two versions of your Go module, flags breaking API changes, and suggests the minimum SemVer bump. The Markdown report also gives you a head start on your release notes.

Run it locally, check pull requests with GitHub Actions, or use the Go library to define your own release rules.