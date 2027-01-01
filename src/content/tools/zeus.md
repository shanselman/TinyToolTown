---
name: "Zeus"
tagline: "Single-binary C11 compiler with opt-in Safe C 2.0 checks and zero-SDK cross-compilation"
author: "Murat G"
author_github: "morew4rd"
github_url: "https://github.com/zeuslang/zeus"
thumbnail: "/thumbnails/zeus.webp"
website_url: "https://zeuslang.org"
thumbnail_source: "https://zeuslang.org/logo.png"
tags: ["c", "compiler", "cross-compile", "wasm", "cli"]
language: "C"
license: "MIT"
theme: "terminal"
date_added: "2027-01-01"
featured: false
---

Zeus is a fast, single-binary ISO C11 compiler written in C with zero external dependencies. It adds opt-in Safe C 2.0 static and runtime checks (spatial bounds, nullability, ownership, thread safety — all macro-erasable back to standard ISO C11 so code still builds cleanly with Clang, GCC, or MSVC) and ships built-in Mach-O, ELF64, PE32+, and WebAssembly linkers so you can cross-compile to macOS, Linux, Windows, and WASM without Xcode, MSVC, or cross-GCC.

You can also run it directly in your browser (including 60fps WASM32 canvas demos, IR/disassembly inspection, and native binary downloads) at https://lab.zeuslang.org.