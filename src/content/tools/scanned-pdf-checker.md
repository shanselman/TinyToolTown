---
name: "Scanned PDF checker"
tagline: "Shows which pages of your PDF files have no text layer. Runs in your browser."
author: "Kaspars Jurjāns"
author_github: "jurjans"
github_url: "https://github.com/jurjans/scanned-pdf-checker"
thumbnail: "/thumbnails/scanned-pdf-checker.webp"
website_url: "https://ksj.lv/en/sharepoint-tools/scanned-pdf-checker/"
thumbnail_source: "https://raw.githubusercontent.com/jurjans/scanned-pdf-checker/39b9391de82998712e96c8c5e4601f0f8ddb4de6/docs/thumbnail.png"
tags: ["pdf", "ocr", "documents", "sharepoint", "browser"]
language: "JavaScript"
license: "MIT"
theme: "minimal"
date_added: "2026-12-31"
featured: false
ai_summary: "Spot scanned pages hiding in your PDFs before they vanish from search! This browser-based checker finds missing text layers without uploading your files."
ai_features: ["🔍 Page-by-page text checks", "🧩 Mixed file detection", "🛠️ Approximate broken text detection", "🔒 Local browser processing"]
---

A scanned PDF is often only a picture of text, so search finds nothing on that page, and an assistant that reads the text of a PDF without OCR finds nothing either. Drop up to 20 PDF files on this page and it tells you, file by file, which pages have no text, which files mix real text and scans, and where the text layer looks broken. It does not fix anything; it shows you where OCR is needed. The files are read in the browser with Mozilla's pdf.js, which is included in the repo, and nothing is uploaded (the repo has a test that checks the page makes no request outside its own folder). I'm Kaspars from SIA KSJ. It was built with AI assistance and tested in headless Chrome with 17 invented PDF files.