---
name: "ezauth"
tagline: "Drop-in Go authentication: email/password, OAuth2, passkeys, MFA, RBAC, and an admin panel"
author: "Josue Kouka"
author_github: "josuebrunel"
github_url: "https://github.com/josuebrunel/ezauth"
website_url: "https://josuebrunel.github.io/ezauth/"
tags: ["authentication", "auth", "jwt", "oauth2", "passkeys"]
language: "Go"
license: "MIT"
date_added: "2027-01-01"
featured: false
---

ezauth is a simple, MIT-licensed authentication library and standalone service for Go. It covers email/password login, JWT sessions with refresh-token rotation, OAuth2/OIDC providers, magic links, SMS OTP, WebAuthn passkeys, TOTP MFA, password reset, and account lockout, plus practical admin and operations features like RBAC, organizations, scoped API keys, audit logs, hooks, and a built-in admin panel. It works with SQLite, PostgreSQL, and MySQL, and can be embedded in an existing Go app or run as its own service. I built it to make auth setup quick without dragging in a heavy framework, and it's delightful because one Go package gives you a full login system, embedded migrations, middleware, Swagger docs, and a standalone binary.