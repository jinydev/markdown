---
layout: docs
title: "2.6 オフライン Mermaid & 統合 ![]() メディア埋め込み"
---

# 2.6 オフライン Mermaid 6 種 & 統合 `![]()` メディア埋め込み（YouTube・動画・音声）

## 1. オフライン Mermaid 6 種
インターネット不要で **フローチャート・シーケンス図・状態遷移図・マインドマップ・円グラフ・ER 図** を鮮明なベクターで描画します。

````markdown
```mermaid
flowchart LR
  Write[.md 執筆] --> Ink[.mkink 板書]
  Ink --> Slides[16:9 スライド]
  Slides --> MP4[MP4 自動結合]
```
````

## 2. 統合 `![]()` メディア埋め込み（YouTube・動画 MP4・音声 MP3 · `v1.1.1`）
標準の画像記法 `![]()` のまま、YouTube URL・外部/ローカル動画（`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`）・音声（`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`）をネイティブ HTML5 プレイヤー（ローカル Byte-Range ストリーミング対応）で直接再生できます。

```markdown
![解説動画](https://youtu.be/dQw4w9WgXcQ)
![デモ録画](./videos/demo.mp4)
![音声ガイド](./audio/guide.mp3)
```

次へ：[2.7 オフライン8種チャート & 折りたたみ (:::collapse) →](./07-charts-collapse.html)
