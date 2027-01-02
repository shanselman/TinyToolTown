---
name: "GCTray"
tagline: "Tiny macOS menu bar app that tells you when your gcloud login expires (420 KB)"
author: "Dominik Roszkowski"
author_github: "orestesgaolin"
github_url: "https://github.com/orestesgaolin/gctray"
thumbnail: "/thumbnails/gctray.webp"
tags: ["macos", "menu-bar", "gcloud", "google-cloud", "authentication"]
language: "Swift"
license: "MIT"
date_added: "2027-01-02"
featured: false
---

GCTray sits in the macOS menu bar and checks whether your gcloud CLI sessions still work: every gcloud configuration, plus Application Default Credentials if you have them. When a session needs a new login, it shows a notification with a **Log in in browser** button that runs the gcloud login flow.

I built it because my gcloud sessions kept expiring and I only found out when a command failed.

It checks every 5 minutes by default, after the Mac wakes from sleep, and when you unlock the screen. Network errors only turn the icon orange, so being offline does not cause a "login required" notification.

It is written in Swift with no third-party dependencies, and the built app is about 420 KB. There is no prebuilt download: you build and install it with one script (requires macOS 14+ and Swift 6).