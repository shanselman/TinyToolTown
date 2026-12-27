---
name: "SysHistoryViewer"
tagline: "Tiny Windows system history recorder: drag back through time to see what was hogging your CPU and memory"
author: "Priyan Rajeevan"
author_github: "priyanr"
github_url: "https://github.com/priyanr/SysHistoryViewer"
thumbnail: "/thumbnails/syshistoryviewer.webp"
thumbnail_source: "https://raw.githubusercontent.com/priyanr/SysHistoryViewer/main/screenshot.png"
tags: ["windows", "system-monitor", "performance", "cpu", "memory"]
language: "C"
license: "MIT"
date_added: "2026-12-24"
featured: false
ai_summary: "This tiny Windows history recorder lets you scrub through past CPU and memory spikes, revealing exactly which processes were hogging resources."
ai_features: ["🚀 Records every second in a super-light one-exe app", "🕹️ Scrubs CPU and memory graphs to inspect any moment", "🔥 Spots hot moments and follows process activity", "🎨 Supports dark mode, DPI scaling, and no-admin operation"]
---

A very low-memory system history recorder and viewer for Windows, written in plain C against Win32 and GDI. One small exe, no runtime, no installer. Record while something is slow, then drag through time to see what was busy.

- Record: overall CPU and memory, plus CPU and memory of every process, once a second.
- Analyze: CPU and memory graphs over time, coloured from green to red. Drag along them and the process list shows that moment.
- Jump between hot spots, or click a process to draw its own CPU and memory lines.
- Light on the machine it measures: about 2 MB of private memory and under 0.1% CPU while recording.
- Small files: about 1.1 MB an hour with 390 processes.
- No admin rights needed. Processes are only read, never opened or changed.
- Dark/light theme follows Windows; per-monitor DPI aware.