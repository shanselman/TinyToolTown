---
name: "llm-judge-agreement"
tagline: "A tiny Python CLI that asks whether your AI judge agrees with humans."
author: "Volans Aquilae"
author_github: "volansaquilae"
github_url: "https://github.com/volansaquilae/llm-judge-agreement"
website_url: "https://pypi.org/project/llm-judge-agreement/"
tags: ["cli", "statistics", "testing", "llm", "evaluation"]
language: "Python"
license: "MIT"
date_added: "2026-12-28"
featured: false
ai_summary: "Give your AI judge a reality check before it gets release-gating privileges: this tiny CLI compares its calls with human labels and shows where it shines—or misses the mark."
ai_features: ["📊 Measures failure-catching TPR and pass-friendly TNR with 95% intervals", "🤝 Reports raw agreement and Cohen’s kappa", "🛠️ Corrects pass rates for judge-only rows", "🚦 Sets quality bars and plugs into CI"]
---

Feed it a CSV with human and judge pass/fail labels, and it prints the confusion matrix, true-positive and true-negative rates with Wilson confidence intervals, and Cohen’s kappa. The neat bit is that a judge with high overall agreement may still miss genuine failures; the CLI makes that visible and can return an exit code for CI. Python 3.9+, no dependencies, no model calls or API key. Try `pip install llm-judge-agreement` and `llm-judge-agreement --demo` with synthetic data.

Disclosure: this is Volans Aquilae’s own MIT-licensed project; the company also offers separate paid engineering services. This particular CLI is standalone, free, and has no paid tier. This project submission was prepared with an AI assistant on the publisher’s behalf. Please review it for fit; no claim of external adoption.