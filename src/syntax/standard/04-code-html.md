---
layout: docs
title: "1.4 Code Blocks & Raw HTML"
---

# 1.4 Fenced Code Blocks & Raw HTML

## Syntax-Highlighted Fenced Code
Specify any language identifier after triple backticks for native syntax highlighting and one-click Copy buttons:

````markdown
```swift
struct Note {
    let title: String
    let tags: [String]
}
```
````

## Inline Raw HTML
Standard inline HTML tags such as `<kbd>⌥⌘P</kbd>`, `<details>`, `<summary>`, and `<br>` render smoothly inside Preview and Standalone HTML exports.
