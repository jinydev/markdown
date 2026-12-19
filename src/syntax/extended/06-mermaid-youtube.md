---
layout: docs
title: "2.6 Offline Mermaid & YouTube Embeds"
---

# 2.6 Offline 6-Type Mermaid Diagrams & Inline YouTube Embeds

## Offline 6-Type Mermaid Diagrams
MarkSketch renders 6 core Mermaid diagram families **100% offline** with crisp native vector typography — no internet connection or CDN required:
1. **Flowchart** (`flowchart TD` / `LR`)
2. **Sequence Diagram** (`sequenceDiagram`)
3. **State Diagram** (`stateDiagram-v2`)
4. **Mindmap** (`mindmap`)
5. **Pie Chart** (`pie`)
6. **Entity-Relationship Diagram** (`erDiagram`)

````markdown
```mermaid
flowchart LR
  Write[Write .md] --> Ink[Sketch .mkink]
  Ink --> Slides[16:9 Slides]
  Slides --> MP4[Auto-Merge MP4]
```
````

## Inline YouTube Embeds
Paste a YouTube link in a Markdown2 embed block to play reference videos directly inside your document or live 16:9 lecture slides without switching windows.
