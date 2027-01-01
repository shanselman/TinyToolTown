---
name: "StripeFlow"
tagline: "One MIT-licensed Go library and CLI for Stripe subscriptions, webhooks, billing portal, and usage limits"
author: "Josue Kouka"
author_github: "josuebrunel"
github_url: "https://github.com/josuebrunel/stripeflow"
tags: ["stripe", "billing", "subscriptions", "webhooks", "cli"]
language: "Go"
license: "MIT"
date_added: "2027-01-01"
featured: false
---

StripeFlow is a pluggable Go library and CLI that handles Stripe billing integration for Go applications: Checkout and Customer Portal sessions, verified idempotent webhook processing, subscription state and middleware, product/price catalogue syncing, and per-user usage tracking. It works with PostgreSQL, MySQL, and SQLite, ships embedded Goose migrations, and has zero framework dependencies beyond the standard library and `database/sql`. I built it to remove the repetitive glue code around Stripe subscriptions and let Go developers drop billing into any `net/http` app. It's delightful because the whole lifecycle, from provisioning products to protecting routes, is covered by one small MIT-licensed package plus a CLI.