---
name: "KINETIK DOCX Check"
tagline: "Catch a four-line code block that Word might squeeze onto one line."
author: "KINETIK"
author_github: "sai-parivar"
github_url: "https://github.com/sai-parivar/kinetik-docx-check"
thumbnail: "/thumbnails/kinetik-docx-check.webp"
thumbnail_source: "https://raw.githubusercontent.com/sai-parivar/kinetik-docx-check/main/assets/line-break-check.png"
tags: ["docx", "cli", "word", "document-generation", "line-breaks"]
language: "Python"
license: "MIT"
theme: "forest"
date_added: "2026-12-21"
featured: false
ai_summary: "Catch sneaky Word line-break glitches before they flatten your code blocks or addresses. This tiny checker runs locally, so your DOCX stays yours."
ai_features: ["🔎 Checks DOCX for suspicious raw newlines", "📴 Runs offline in your browser or Python", "📊 Returns a compact JSON result"]
---

I built this after seeing generated Word files lose line breaks in code blocks, addresses and JSON table cells. Run one command on a local DOCX to flag raw newlines, out-of-order table properties and stray footnote markers. You can gate an export job with the exit code. The checker is free, runs offline and never changes or uploads the file.