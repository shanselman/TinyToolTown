---
name: "loadbearer"
tagline: "Benchmark and grade your machine's performance against a reference baseline"
author: "Iain Smith"
author_github: "issinoho"
github_url: "https://github.com/issinoho/loadbearer"
website_url: "https://loadbearer.issinoho.com"
tags: ["benchmark", "system-assessment", "performance", "cli", "testing"]
language: "Rust"
license: "MIT"
date_added: "2026-08-31"
featured: false
ai_summary: "Give your machine a proper performance checkup with benchmarks for CPU, memory, disk, network, and GPU, all graded against a reference baseline. Compare systems, watch performance under sustained load, and enjoy live progress in the terminal—or pipe results into scripts."
ai_features: ["🧪 Benchmarks key system components", "🏆 Grades results against a reference baseline", "🔥 Tests performance under sustained load", "📊 Compare machines with TUI or JSON output"]
---

A command-line system-assessment tool that benchmarks CPU, memory, disk, network, and GPU performance, scoring each component against an embedded reference baseline and grading the machine on an S-to-F scale. Point it at two machines and `loadbearer compare` tells you which is stronger, by how much, and why. It also has a sustained-load test that shows how much performance a machine keeps once it heats up, and can re-grade a saved result against a different baseline without re-running anything. One self-contained binary, no runtime, no network calls. Windows and Linux.