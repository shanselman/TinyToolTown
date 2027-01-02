---
name: "Hedge"
tagline: "A web server and reverse proxy with HTTP/3 in a 1.6 MB Linux download."
author: "Briar Systems"
author_github: "octalide"
github_url: "https://github.com/briar-systems/hedge"
tags: ["web server", "reverse proxy", "http3", "static sites", "cli"]
language: "Mach"
license: "MIT"
theme: "forest"
date_added: "2027-01-02"
featured: false
---

I built Hedge to serve files and put a reverse proxy in front of an app with one binary and one TOML file. You can serve a whole site from a folder, send just /api to another process, and reload the configuration without cutting off requests in flight. It’s written in Mach all the way down to HTTP, QUIC and TLS. If your app is written in Mach too, you can build it right into the server.