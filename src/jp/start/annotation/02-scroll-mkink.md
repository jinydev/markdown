---
layout: docs
title: "6.2 スクロール連動と .mkink 非破壊保存"
---

# 6.2 スクロール連動と `.mkink` 非破壊保存

描いたすべてのストロークは文書座標にアンカー固定されるため、長いノートをスクロールしても板書が対象段落と一緒に追従します。

- **非破壊サイドカー**：`lecture.md` の板書は同フォルダの `lecture.mkink`（軽量 JSON）に分離保存され、元の Markdown を一切汚しません。
- **左右余白への拡張筆記と横スクロール（`v1.0.4`）**：デスクトップ（Windows・macOS）、iPad、Android タブレット、開いた折りたたみ端末（Galaxy Z Fold 等）では本文左右の余白全体にも自由に筆記できます。狭いウィンドウや iPhone・スマートフォンで余白メモ付き文書を開く場合は横スクロールが自動で有効になり、見切れずに閲覧できます。
- **5プラットフォーム互換**：iCloud・OneDrive・Google Drive・Git で同期すれば、Mac で描いた板書をそのまま iPad や Windows で続きから編集できます。

---

次へ：[6.3 講義・発表活用と板書付き PDF →]({{ '/jp/start/annotation/03-lecture-pdf.html' | relative_url }})

{% include manual_figure.html lang="jp" key="annotation" %}
