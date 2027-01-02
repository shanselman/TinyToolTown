---
name: "CC Babysitter"
tagline: "A babysitter for your Claude Code sessions: keeps them alive, awake and reachable while you're away"
author: "Pejman Ebrahimi"
author_github: "pejmanebrahimi"
github_url: "https://github.com/pejmanebrahimi/ccbabysitter"
thumbnail: "/thumbnails/cc-babysitter.webp"
website_url: "https://ccbabysitter.dev"
thumbnail_source: "https://raw.githubusercontent.com/pejmanebrahimi/ccbabysitter/main/docs/images/page-dark.png"
tags: ["claude-code", "cli", "developer-tools", "remote-control", "macos"]
language: "Go"
license: "MIT"
date_added: "2027-01-02"
featured: false
---

You turn on Remote Control in Claude Code, leave the computer, and plan to keep giving orders from your phone. Then the app updates itself and doesn't come back, or the computer restarts, and your session is gone. This kept happening to me, so I built a babysitter.

Press Babysit on a session and CC Babysitter keeps the computer awake. If the session's app dies, the same session carries on in the background with Remote Control on, so you can still reach it from your phone. On a Linux server, babysat sessions survive SSH drops and reboots, no tmux needed.

One local page shows every Claude Code session on the machine, whether it runs in a terminal, in the background, in Claude Desktop or in VS Code, and an Activity panel explains every step the babysitter took. Your agents can use it too: `ccbabysitter babysit self`. It's a small Go program for macOS, Windows and Linux, and it only touches the sessions you choose.