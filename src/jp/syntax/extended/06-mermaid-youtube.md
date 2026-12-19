---
layout: docs
title: "2.6 オフライン Mermaid・YouTube 埋め込み"
---

# 2.6 オフライン Mermaid 6 種・YouTube インライン埋め込み

## オフライン Mermaid 6 種
インターネット不要で **フローチャート・シーケンス図・状態遷移図・マインドマップ・円グラフ・ER 図** を鮮明なベクターで描画します。

````markdown
```mermaid
flowchart LR
  Write[.md 執筆] --> Ink[.mkink 板書]
  Ink --> Slides[16:9 スライド]
  Slides --> MP4[MP4 自動結合]
```
````

## YouTube インライン埋め込み
文書や 16:9 スライド内に YouTube 動画を埋め込み、別アプリへ切り替えずにその場で再生しながら解説できます。
