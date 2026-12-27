---
name: "Image MCP Server"
tagline: "Ask your AI assistant to find the perfect image."
author: "Justin Stuart"
author_github: "justinmstuart"
github_url: "https://github.com/justinmstuart/image-mcp"
thumbnail: "/thumbnails/image-mcp-server.webp"
thumbnail_source: "https://raw.githubusercontent.com/justinmstuart/image-mcp/main/docs/demo.png"
tags: ["mcp", "ai", "images", "unsplash", "dotnet"]
language: "C#"
license: "MIT"
date_added: "2026-12-21"
featured: false
ai_summary: "Need the perfect image? This MCP server lets your AI assistant search Unsplash and bring back photo details in one handy hop—visual inspiration, minus the tab safari."
ai_features: ["🔎 Search Unsplash photos with natural-language queries", "🖼️ Fetch image URLs and photo details", "✍️ Get descriptions and alt text", "🤖 Connect image search to MCP-compatible assistants"]
---

Image MCP Server is a tiny Model Context Protocol server that gives AI assistants one focused `search_images` tool backed by the Unsplash API. Connect it to Claude, Cline, or any MCP-compatible client, ask for a photo, and get back image URLs, descriptions, and alt text right in the conversation. It installs with a single `dotnet tool install --global image-mcp` command, can also be run as a one-shot CLI, and keeps responses lean by returning only the `regular` and `thumb` URLs by default. I built it so asking an assistant for a quick image doesn't turn into a detour through web search.