---
layout: docs
title: "3.4 富文本复制、智能粘贴与链接"
---

# 3.4 富文本复制、智能粘贴与 `⌘+点击`

- **富文本复制（`⌥⌘C`）**：带样式粘贴至 Word、邮件或 Notion。
- **智能粘贴（`⇧⌥⌘V`）**：自动把网页 HTML 转为整洁 Markdown。
- **`⌘+点击`**：打开外链、页内标题或以新标签打开本地相对 `.md`。

{% include manual_figure.html lang="zh" key="split_sync" %}

## `v1.0.4` 相对/云端 `.md` 链接与权限/编码自动恢复
- 只读模式下单击或轻点相对路径链接（`./sub/doc.md`）即可在新标签中直接打开。
- 支持 **iCloud (`.icloud`) 自动下载触发**、**Android SAF 目录重授权并自动重试**、**Windows OneDrive 按需文件重试**、**NFC/NFD 文件名规范匹配**以及 **UTF-8 / UTF-16 / CP949 / EUC-KR / Shift-JIS 自动解码**。
