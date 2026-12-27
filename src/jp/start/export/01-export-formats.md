---
layout: docs
title: "5.1 7種類のエクスポート（PDF・PPTX・DOCX・HTML・MD）"
---

# 5.1 7種類のエクスポート（PDF・PPTX・DOCX・HTML・Markdown）

{% include manual_figure.html lang="jp" key="slides" %}

## 永久無料の 4 種基本エクスポート
1. **単一結合 `.md`**：分割した複数章を 1 つの `.md` へ結合して書き出します。
2. **GitHub 互換 `.md`**：`:::collapse`（→ `<details><summary>`）や Markdown2 記法を標準 GitHub Markdown へクリーン変換します。
3. **単体 HTML**：スタイル・Mermaid・8 種ベクターチャートを内包したオフライン `.html` を出力します。
4. **文書 PDF**：印刷品質のベクター PDF を書き出します（`.mkink` 板書の焼き込み選択可）。

{% include manual_figure.html lang="jp" key="annotation" %}

## Office・プレゼン出力（`.pptx`・`.docx`・16:9 スライド PDF）
5. **PowerPoint 16:9 スライド（`.pptx` · `v1.1.1`）**：完全オフライン OpenXML エンジンにより、ファイル → エクスポート、コマンドパレット、または発表 HUD の **`PPTX`** ボタンから出力。表・多色引用・チャート・折りたたみ・ローカル画像・発表者ノートを保持します。
6. **Microsoft Word（`.docx` · `v1.1.1`）**：完全オフライン OpenXML 出力。Word 標準見出しスタイル（`Heading1`–`Heading6`）、表、クリック可能なハイパーリンク、多色引用、チャートデータ表、マルチカラム、埋め込み画像を保持します。
7. **16:9 スライド PDF（Pro / Premium / 買い切り）**：`---` で区切った Markdown をそのまま 16:9 配布資料 PDF として書き出します。

---

次へ：[6.1 板書モードと8種類のベクターツール →]({{ '/jp/start/annotation/01-tools-8types.html' | relative_url }})
