---
layout: docs
title: "2.6 Offline Mermaid & Unified Media Embeds"
---

# 2.6 Offline 6-Type Mermaid Diagrams & Unified `![]()` Media Embeds (YouTube · Video MP4 · Audio MP3)

## 1. Offline 6-Type Mermaid Diagrams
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

## 2. Unified `![]()` Media Embeds — YouTube · Video MP4 · Audio MP3 (`v1.1.1`)
Use the **exact same standard Markdown `![]()` syntax** for images, YouTube links, external/local video, and external/local audio across macOS, Windows, iOS, and Android:

```markdown
<!-- Standard image -->
![Architecture](./img/architecture.png)

<!-- YouTube inline player card (privacy-enhanced youtube-nocookie.com) -->
![](https://youtu.be/dQw4w9WgXcQ)
![System Walkthrough](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)

<!-- Native HTML5 Video (.mp4, .webm, .mov, .m4v, .ogv) -->
![Lecture Demo](./videos/demo.mp4)
![Remote Clip](https://example.com/session.webm)

<!-- Native HTML5 Audio (.mp3, .wav, .m4a, .ogg, .aac, .flac, .opus) -->
![Pronunciation Guide](./audio/lesson01.mp3)
![Voice Memo](./audio/interview.m4a)
```

### Supported Media Formats & Local Byte-Range Streaming
- **Video**: `.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv` — rendered as native HTML5 `<video controls>` players inline in documents and 16:9 slides.
- **Audio**: `.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus` — rendered as native HTML5 `<audio controls>` players.
- **Local Byte-Range Streaming**: Local video and audio files are served with HTTP `206 Partial Content` Byte-Range support, enabling smooth scrubbing and instant seeking even on large local MP4/MP3 files.
- **GitHub-Compatible Export**: YouTube embeds automatically convert into clickable thumbnail links (`[![title](thumbnail)](url)`) when exporting to GitHub-Compatible `.md`.

---

[← Previous: 2.5 Highlight, Math & Frontmatter](./05-highlight-math-yaml.html) | [Extended Overview](./index.html) | [Next: 2.7 Offline 8-Type Charts & Collapsible Accordions →](./07-charts-collapse.html)
