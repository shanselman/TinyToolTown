---
name: "pods.exe"
tagline: "A headphone switch smaller than LICENSE"
author: "Travis McDevitt"
author_github: "travis-mcdevitt"
github_url: "https://github.com/travis-mcdevitt/pods.exe"
thumbnail: "/thumbnails/pods-exe.webp"
thumbnail_source: "https://raw.githubusercontent.com/travis-mcdevitt/pods.exe/main/pods/assets/pods-tray.png"
tags: ["windows", "tiny", "system-tray", "utility", "fun"]
language: "machine code"
license: "MIT"
theme: "minimal"
date_added: "2026-12-14"
featured: false
ai_summary: "This tiny headphone switch makes Bluetooth audio hopping a one-click affair, with a handy tray icon to keep your tunes on the right ears."
ai_features: ["🎧 One-click connect and disconnect", "📶 Tray icon shows connection status", "🔋 Hover for headphone name and battery level", "⌨️ Set a shortcut to switch from anywhere"]
---

Changing Windows audio output to my airpods is something I do several times a day. Usually, it takes three clicks and a few seconds while the action center animates and bluetooth devices load.

Pods.exe puts my headphone status and connect/disconnect right in the system tray where I want it - and nothing else.

There's both a recommended version written in rust and an "experimental"  -tiny version that's a bit more fun.

pods-tiny is, at submission, 732 bytes and keeps the essential features. It was created by first building a minimal version in assembly and then revising the binary in machine code directly.  The machine code "compiles" with a build script that strips the code comments and fails if the binary is larger than the MIT license.