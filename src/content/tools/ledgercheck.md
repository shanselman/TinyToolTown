---
name: "LedgerCheck"
tagline: "Find the extra $3 in a five-row ledger, entirely offline."
author: "BaseSlip"
author_github: "choterry77777-ux"
github_url: "https://github.com/choterry77777-ux/ledger-check"
thumbnail: "/thumbnails/ledgercheck.webp"
website_url: "https://cholab.kr/work/en/"
thumbnail_source: "https://cholab.kr/work/share-en.png"
tags: ["csv", "json", "cli", "offline", "reconciliation"]
language: "Python"
license: "MIT"
theme: "ocean"
date_added: "2026-12-28"
featured: false
ai_summary: "Give your ledger a little detective work! Find duplicate entries and calculate the correct total without sending your data anywhere."
ai_features: ["🔍 Flags duplicate IDs", "💸 Accounts for refunds", "📄 Reads CSV and JSON", "🔒 Works offline"]
---

An export says $20, but one $3 credit appears twice. A separate $3 refund is real. LedgerCheck uses stable entry IDs to tell them apart and shows how the balance gets to $17. Try the matching CSV and JSON examples, then the conflicting record that makes it stop instead of guessing. The Python script uses only the standard library and includes English and Korean guides. Its tests cover all 120 ways to order the five rows.