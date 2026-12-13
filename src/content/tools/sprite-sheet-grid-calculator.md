---
name: "Sprite Sheet Grid & Extrusion Calculator"
tagline: "Compute exact power-of-two sprite atlas dimensions, UV strides, and bleed extrusion with zero signup."
author: "nyyhao"
author_github: "nyyhao"
github_url: "https://github.com/nyyhao/gddb-sprite-vram-cli"
website_url: "https://gamedevdb.com/free-tools/sprite-sheet-grid-calculator"
tags: ["gamedev", "sprites", "pixel-art", "calculator", "cli"]
language: "JavaScript"
license: "MIT"
date_added: "2026-12-03"
featured: false
ai_summary: "Sprite-sheet math without the spreadsheet headache: get precise atlas dimensions, UVs, and bleed padding so your pixels stay crisp and your game assets behave."
ai_features: ["📐 Exact power-of-two atlas sizing", "🎯 UV origins and stride constants", "🛡️ Padding and bleed extrusion calculations", "🎮 Godot 4 and Phaser 3 slicing configs"]
---

Sprite Sheet Grid & Extrusion Calculator computes packed sprite atlas dimensions, optimal power-of-two (POT) column layouts, packing efficiency, and shader UV step/origin coordinates right in the browser with no account required.

Built to stop doing hand-math for border margins, shape padding, and 1–4 px edge extrusion when avoiding sub-pixel tile seam bleeding in Godot, Phaser, or custom shaders. Includes a companion zero-dependency MIT CLI and single-header C++17 library (`gddb-sprite-vram-cli`) covering RGBA8, 8-bit indexed, 2bpp Game Boy, 4bpp GBA, and 1-bit Playdate sprite sheets.
