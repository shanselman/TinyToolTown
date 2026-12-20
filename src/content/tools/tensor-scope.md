---
name: "Tensor Scope"
tagline: "A native Windows viewer for .safetensors models. Explore tensors, inspect values and raw bytes, dissect numeric formats, and export to NumPy—all locally, with no Python required."
author: "George Luiz Bittencourt"
author_github: "glzbcrt"
github_url: "https://github.com/glzbcrt/tensor-scope"
thumbnail: "/thumbnails/tensor-scope.webp"
tags: ["safetensor llm internals"]
language: "C#"
license: "MIT"
date_added: "2026-12-14"
featured: false
ai_summary: "Peek inside Tensor models with a native Windows viewer that makes values, bits, bytes, and metadata easy to explore. It even exports to NumPy, all locally and without Python—no tensor left behind!"
ai_features: ["🔎 Browse tensors and model statistics", "🧩 Decode numeric values down to their bits", "📦 Export tensors to NumPy", "🔒 Open large models locally and read-only"]
---

**What does it do?**

Tensor Scope is a native Windows app for exploring .safetensors model files. Browse tensors, inspect their shapes and values, compare them, and dissect individual numbers down to their bits—all locally, without Python or a machine-learning framework.

**Why did you build it?**

I built it while studying LLM internals. I wanted to look inside the model files I was learning about, inspect their actual weights, and connect abstract concepts to concrete data without writing a script for every question.

**Why is it delightful?**

It makes huge, opaque model files feel tangible. Drag in a file, explore its tensors, and zoom from billions of parameters down to the exact bits of a single number. There’s no environment to configure, nothing to upload, and no risk of changing the original file—just a fast, visual way to follow your curiosity.