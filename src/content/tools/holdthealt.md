---
name: "HoldTheAlt"
tagline: "Hold Alt, speak, let go: offline dictation for Windows (38 MB)"
author: "Adam Gdoura"
author_github: "adamgdoura6"
github_url: "https://github.com/adamgdoura6/holdthealt"
thumbnail: "/thumbnails/holdthealt.webp"
website_url: "https://adamgdoura6.github.io/holdthealt/"
thumbnail_source: "https://raw.githubusercontent.com/adamgdoura6/holdthealt/main/docs/holdthealt.png"
tags: ["windows", "dictation", "speech-to-text", "offline", "privacy"]
language: "Rust"
license: "GPL-3.0"
date_added: "2027-01-02"
featured: false
---

HoldTheAlt is dictation tool for Windows that stays on your PC. Hold the Alt key, speak, let go, and the text appears at your cursor. Words show up while you are still speaking. It is totally free and open source

I built it because I wanted an open-source Windows version that works really well and recognizes even the dialects. Speech recognition is by tinyasr (SOTA) and runs on your PC, with no account and no cloud. Audio is never saved.

It supports 75 languages. English, Russian and Ukrainian are included, and the others download once when you choose them. You can add your own word list. Alt+Tab still works as usual.

It is an early version and the installer is not signed yet, so Windows may show a warning.