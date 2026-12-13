---
name: "Sudoku Solver Tutor"
tagline: "A Windows Sudoku tutor that explains the logic behind every move."
author: "Brian Denicola"
author_github: "briandenicola"
github_url: "https://github.com/briandenicola/sudoku-solver"
tags: ["sudoku", "education", "puzzles", "windows", "desktop"]
language: "C#"
license: "MIT"
date_added: "2026-12-10"
featured: false
ai_summary: "Turn Sudoku into a logic lesson as you generate, scan, or enter puzzles and follow every move with clear, pattern-by-pattern explanations."
ai_features: ["🧠 17+ solving techniques", "👁️ Local photo scanning", "🔍 Step-by-step visual highlights", "💬 Context-aware Ollama Q&A"]
---

I built Sudoku Solver Tutor to help teach my kids how to solve sudoku puzzles. It is a focused Windows desktop app that walks through solutions step by step, explaining how each solving pattern was found rather than just filling in the answers.

Generate a puzzle, enter one manually, or extract a grid from a photo using local OpenCV and a CNN digit-recognition model. Step forward and backward through the solution, with highlighted cells and detailed explanations that make the reasoning easier to follow. Optional Q&A chat uses a local Ollama server.

The app is free, MIT-licensed, and built with C# and WPF. Photo extraction requires an ONNX digit-recognition model; Ollama is only needed for the chat feature.