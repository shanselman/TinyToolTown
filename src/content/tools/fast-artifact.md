---
name: "fast-artifact"
tagline: "GitHub's upload-artifact and download-artifact, only several times faster"
author: "Zipline"
author_github: "zipline-ci"
github_url: "https://github.com/zipline-ci/fast-artifact"
website_url: "https://zipline.fast/blog/faster-artifacts"
tags: ["github-actions", "ci", "artifacts", "zip"]
language: "Rust"
license: "MIT"
date_added: "2026-12-31"
featured: false
ai_summary: "Give your GitHub artifact uploads and downloads a speed boost without reinventing your workflow. Less waiting, more shipping!"
ai_features: ["🚀 Faster uploads and downloads", "🔄 Drop-in action replacements", "📦 Standard ZIP archives", "💻 Linux and macOS support"]
---

Hey, I'm the CTO of Zipline. We run GitHub Actions jobs on fast and very cheap Linux machines, and fast-artifact is a free tool we made. Would love to see it in the town 🙂

It does what `upload-artifact` and `download-artifact` do, but it compresses on every core and sends the pieces in parallel. A 1.1 GiB Docker image went up in 5 seconds instead of 35 on a 4-CPU machine. You change one `uses` line, and what comes out is still an ordinary zip.

Nothing in this repo is paid or needs an account, and it works on GitHub's own Linux and macOS runners too.