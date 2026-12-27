---
name: "pdf-redaction-audit"
tagline: "Zero-dependency Node.js CLI that audits PDF files locally for hidden unredacted text and metadata"
author: "Ezra Winslow"
author_github: "pdffields"
github_url: "https://github.com/pdffields/pdf-redaction-audit"
tags: ["cli", "pdf", "security", "privacy", "audit"]
language: "JavaScript"
license: "MIT"
date_added: "2026-12-24"
featured: false
ai_summary: "Redaction leaks can hide in more places than a black box suggests. This zero-dependency Node.js auditor checks PDFs locally for leftover text, old revisions, and sneaky metadata before you share them."
ai_features: ["🔍 Flags unapplied redaction annotations", "🕰️ Finds older PDF revisions", "🕵️ Checks metadata and overlay annotations"]
---

Zero-dependency MIT-licensed Node.js CLI that inspects PDF files locally for hidden unredacted text underneath black-box overlays, orphaned metadata, incremental save history, and embedded form layers before publishing or sharing. Built as a tiny, focused, 100% local CLI with zero external dependencies. Run locally via: git clone https://github.com/pdffields/pdf-redaction-audit && node pdf-redaction-audit/cli.mjs sample.pdf