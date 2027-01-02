---
name: "Mac Sys Monitor"
tagline: "Your Mac's vital signs in the menu bar and the notch, with a \"Why is my Mac slow?\" button"
author: "Khalid BOURZAYQ"
author_github: "kbourzayq"
github_url: "https://github.com/kbourzayq/mac-sys-monitor"
thumbnail: "/thumbnails/mac-sys-monitor.webp"
website_url: "https://kbourzayq.github.io/mac-sys-monitor/"
thumbnail_source: "https://raw.githubusercontent.com/kbourzayq/mac-sys-monitor/main/docs/images/dashboard.jpg"
tags: ["macos", "menu-bar", "system-monitor", "notch", "cpu"]
language: "Swift"
license: "MIT"
theme: "ocean"
date_added: "2027-01-02"
featured: false
---

Mac Sys Monitor shows what your Mac is doing, from the menu bar or the notch: CPU, memory, apps, temperature, fans, power, network, disk and battery.

I built it to answer "why is my Mac slow?" without digging through several tools. One button gives a plain answer, and you can click a spike in the Dashboard to see which apps caused it. It also finds which process uses a file or a port, and cleans up disk space (it asks first and moves things to the Trash).

It's a native Swift app with no third-party packages, no account and no tracking. A reading it can't get shows "—" with the reason, never a made-up number.

It's a beta for Apple Silicon and macOS 14 or later, so far tested on one Mac (M5). It isn't signed with an Apple developer certificate. Reports from other Macs are welcome!