---
layout: docs
title: "6.2 滚动同步与 .mkink 无损存储"
---

# 6.2 滚动同步与 `.mkink` 伴生文件

批注锚定于文档左上角坐标 `(0, 0)` 并随滚动同步，单独保存为轻量 JSON `.mkink`，完全不污染原始 `.md`。

- **左右留白扩展书写与小屏横向滚动（`v1.0.4`）**：在桌面端（Windows · macOS）、iPad、Android 平板及展开态折叠屏（如 Galaxy Z Fold）上，正文左右留白区域也会自动扩展为可书写画布；在窄窗口、iPhone 或手机小屏查看含留白批注的文档时会自动启用横向滚动，避免任何批注被裁切。

{% include manual_figure.html lang="zh" key="annotation" %}
