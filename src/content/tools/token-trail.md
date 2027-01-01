---
name: "Token Trail"
tagline: "An educational language model inference server built with C and CUDA, featuring generation, embeddings, scoring, and decisions, with ETW/NVTX telemetry and a Windows Model Monitor."
author: "George Luiz Bittencourt"
author_github: "glzbcrt"
github_url: "https://github.com/glzbcrt/token-trail"
thumbnail: "/thumbnails/token-trail.webp"
tags: ["language-models", "decision-models", "inference", "ai"]
language: "C#, C"
license: "MIT"
date_added: "2027-01-01"
featured: false
---

Token Trail is a learning tool for understanding how language models work. Its inference server is implemented in C with CUDA, using NVTX and ETW to make inference observable. The accompanying Model Monitor lets you watch requests and explore the inference process in real time.

When I first started working with AI, it felt like magic: I would ask a question, wait a little, and get an answer. My curiosity about what happened in between led me to create Token Trail, a tool for exploring exactly how language model inference works.