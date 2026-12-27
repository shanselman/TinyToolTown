---
name: "Position Size Calculator"
tagline: "Ordinary floats shrink 1,272 of 2,520 EURUSD lot sizes by 0.01. One offline HTML file fixes it"
author: "FibAlgo"
author_github: "fibalgo"
github_url: "https://github.com/FibAlgo/position-size-calculator"
thumbnail: "/thumbnails/position-size-calculator.webp"
thumbnail_source: "https://raw.githubusercontent.com/FibAlgo/position-size-calculator/main/images/page.png"
tags: ["offline", "cli", "calculator", "finance", "trading"]
language: "JavaScript"
license: "MIT"
date_added: "2026-12-24"
featured: false
ai_summary: "Those tiny float bugs can turn a valid lot size 0.01 too small, but exact whole-number and fraction math keeps every trade calculation honest. It works offline and asks for prices instead of tricky pip assumptions."
ai_features: ["🔢 Exact BigInt and fraction math prevents float rounding errors", "📏 Entry and stop prices avoid confusing pip sizes", "🌐 Single-file offline HTML plus Python access", "🪙 Multi-market contracts with broker-step rounding"]
---

With ordinary floating-point numbers, 1,272 out of 2,520 common EURUSD trade plans come out 0.01 lot too small. $5 of risk with entry 1.07 and stop 1.069 is exactly 0.05 lots, yet `1.07 - 1.069` evaluates to `0.001000000000000112`, so rounding down loses a step to 0.04 lots.

This calculator uses whole numbers (BigInt in JavaScript, Fraction/Decimal in Python) instead of ordinary floats. Download one self-contained HTML file and open it with a double click — nothing to install, and its Content-Security-Policy blocks every outgoing request. There is also a zero-dependency Python 3.10+ module and CLI for scripts and trading bots, and broker contract sizes live in a separate `contracts.json` (1 lot of NAS100 is $1/point at some brokers and $100/point at others).

Covers gold (XAUUSD), forex pairs including USD/JPY and crosses, bitcoin (BTCUSD), and indices (NAS100, US30) across 40+ account currencies, in English and Simplified Chinese. Both HTML and Python are tested against the same 34 fixed cases and 3,000 random plans so every answer matches. Calculation tool only, not investment advice.