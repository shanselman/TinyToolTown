---
name: "DataSimula Test Fixture & Pairwise Bench"
tagline: "Tiny browser bench & zero-dep Python verifier for SQLite join traps, 2-way pairwise API flags & JSON Schema defects"
author: "DataSimula"
author_github: "aertas77"
github_url: "https://github.com/aertas77/datasimula-test-fixtures"
thumbnail: "/thumbnails/datasimula-test-fixture-pairwise-bench.webp"
website_url: "https://aertas77.github.io/datasimula-test-fixtures/"
thumbnail_source: "https://datasimula.com/social-preview.png"
tags: ["testing", "sqlite", "json-schema", "pairwise", "synthetic-data"]
language: "Python"
license: "MIT"
theme: "terminal"
date_added: "2026-12-18"
featured: false
ai_summary: "Pairwise testing gets a tiny, practical playground: explore tricky SQL joins, API flag combinations, and schema defects with reproducible synthetic data and a no-fuss verifier."
ai_features: ["🧪 Six deterministic CC0 fixture packs", "🌐 Interactive browser playground", "🐍 Zero-dependency Python verifier", "🎯 2-way API coverage with schema and SQL edge cases"]
---

We built this free, open-source fixture bench because realistic QA bugs rarely show up in happy-path mocks: `PRAGMA foreign_key_check` passes even when invoice headers drift from line items, single-column SQL joins silently fan out 3x on composite keys, and 8 boolean API flags take 256 tests unless reduced to a 9-request 2-way pairwise cover. You can inspect all the seeded fixtures right in the browser with zero signup, or verify every SQLite, JSON Schema, OpenAPI/MSW, and UTC telemetry invariant locally in under two seconds with standard-library Python.