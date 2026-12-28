---
layout: docs
title: "6.5 PDF 閲覧・.pdf.mkink マルチページ板書・16:9 PDF 発表"
section: ライブ板書とスライド発表
version: MarkSketch v1.1.1
---

# 6.5 PDF 読み取り専用ビューアー・`.pdf.mkink` マルチページ板書・16:9 PDF 発表（`v1.1.0`）

MarkSketch **v1.1.0**（macOS・Windows・iPadOS / iOS・Android の全4プラットフォーム）からは、プロジェクトフォルダ内の **論文・教科書・発表資料 `.pdf` ファイル** を外部ビューアーへ切り替えずにアプリ内で直接開いて閲覧でき、**原本 PDF を一切変更しない非破壊 `.pdf.mkink` マルチページ板書**と **16:9 PDF プレゼンテーション発表** まで1つのワークフローで完結できます。

> **設計ポリシー（読み取り専用・原本保護）**：MarkSketch の中核は Markdown 執筆スタジオです。そのため PDF 編集機能（テキスト削除やページ結合等）は持たず、**原本 `.pdf` ファイルは一切書き換えない読み取り専用として安全に保護**します。すべての下線・蛍光ペン・メモは別サイドカーファイル（`.pdf.mkink`）へベクター形式で保存されます。

<section class="ms-doc-section" markdown="1">
## 1. PDF ファイルの開き方と読み取り専用ビューアー

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="1. PDF ファイルの開き方と読み取り専用ビューアー" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### PDF を開く4つの方法

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="PDF を開く4つの方法" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **ワークスペースエクスプローラー**：左ファイルツリー内の `.pdf` ファイル（赤い PDF バッジアイコン）をクリックして直接開く
2. **Markdown 文書内のリンク**：講義ノート `.md` 内に `[参考文献](./papers/paper01.pdf)` のように記述した相対パスリンクをクリック
3. **開くショートカット（`⌘O` / `Ctrl+O`）**：ファイル選択ダイアログから `.pdf` ファイルを選択
4. **OS ファイルマネージャーから開く**：macOS Finder・Windows エクスプローラー・iOS / iPadOS ファイルアプリ・Android ファイルマネージャーから「MarkSketch で開く」を選択 *(デスクトップで単独 `.pdf` を開いた場合、その親フォルダをワークスペースへ自動登録するか1回提案)*

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### PDF 専用上部コントロールバー（8言語リアルタイム対応）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_06_ai_global.jpg' | relative_url }}" alt="PDF 専用上部コントロールバー（8言語リアルタイム対応）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **読み取り専用バッジ（読み取り専用）**：PDF タブでは Markdown 書式ツールバーや `Code` / `分割` モードが自動非表示になり、編集ロックが強制されます。
- **ページ移動（`◀ 現在 / 全体 ▶`）**：連続スクロールまたはボタンで目的のページへ即座に移動できます。
- **目次（目次・macOS・iPad / iPhone・Android）**：PDF 内蔵アウトライン（しおりツリー）をポップオーバーで開き、論文の章・節へワンクリックジャンプできます。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **文書内検索（`⌘F`・macOS・iPad / iPhone）**：PDF 本文テキストを検索し、一致箇所へ即座に移動します。
- **倍率調整（`-`・`%`・`+`・`幅に合わせる`）**：拡大・縮小およびウィンドウ幅への自動フィットに対応します。
- **板書入り PDF コピーのエクスポート（`⇪`）**：原本 PDF には一切触れず、現在の `.pdf.mkink` 板書を合成した配布用コピー（`<ファイル名>_annotated.pdf`）を別名で書き出します。
- **外部アプリで開く（`↗`）**：OS 標準の PDF ビューアー（プレビュー・Edge・Acrobat 等）へ即座に引き渡せます。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 原本非破壊の `.pdf.mkink` v2 マルチページ板書

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. 原本非破壊の .pdf.mkink v2 マルチページ板書" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

原本 PDF ファイルを一切傷つけず、ページごとのベクター板書を .pdf.mkink サイドカーへ分離保存して全4プラットフォーム間で 100% 同一に引き継げます。

Markdown 文書は単一の縦スクロールページのため `<文書名>.mkink`（v1）を用いますが、PDF は複数ページで構成され、同一フォルダ内に同名の `.md` と `.pdf` が共存することもあります。これを明確に分離するため **`.pdf.mkink` v2 フォーマット** を採用しました。

```text
research_seminar/
├── 01_paper_summary.md            ← Markdown 文書
├── 01_paper_summary.mkink         ← Markdown 用板書（v1）
├── 01_paper_summary.pdf           ← 原本 PDF（絶対に書き換わらない）
└── 01_paper_summary.pdf.mkink     ← PDF 用マルチページ板書（v2・競合なし）
```

</div>

<article class="ms-doc-article" markdown="1">
### `.pdf.mkink` v2 の主な特長

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt=".pdf.mkink v2 の主な特長" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **ページ別正規化座標（`0.0 〜 1.0`）**：各ページ（`"0"`, `"1"`, `"2"` ...）の左上原点基準の比率座標でベクターストロークを保存します。解像度やズーム倍率が変わっても、**macOS・Windows・iPad・iPhone・Android の5大デバイス間でファイルを共有しても、下線や蛍光ペンの位置が 1px のズレもなく揃います**。
- **スタイラス専用板書＆8種ベクターツール**：iPad **Apple Pencil**、Galaxy Tab **S-Pen**、Windows **Surface Pen** の専用モードにそのまま対応し、上部の **板書** ボタンを押せば従来の板書ツールバー（ペン・乗算ブレンド蛍光ペン・直線・矢印・四角形・楕円・テキストメモ・消しゴム、`Shift` 角度／正比スナップ、元に戻す／やり直し／全消去）をそのまま使えます。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **自動保存＆ファイル操作の同伴同期**：書き込んだ瞬間に `.pdf.mkink` へ自動保存され、ワークスペース上で PDF ファイルの名前変更・移動・削除を行うと紐づく `.pdf.mkink` も同時に処理されます。すべての板書を消去すると空の `.pdf.mkink` は自動削除されます。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 16:9 PDF プレゼンテーションモード（`⌥⌘P` / 発表）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="3. 16:9 PDF プレゼンテーションモード（⌥⌘P / 発表）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

PDF プレゼンテーションモードではページの横幅に合わせてくっきり拡大され、上下スクロールとライブ板書が同時に機能します。

論文ゼミ、PDF 教材を使った講義、スライド PDF 発表に向けて、PDF でも Markdown と同じ **16:9 プレゼンテーションスタジオ** を即座に起動できます。

</div>

<article class="ms-doc-article" markdown="1">
### 1ページ ＝ 1スライド＆スマート横幅フィットスクロール

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="1ページ ＝ 1スライド＆スマート横幅フィットスクロール" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **縦長文書（A4 論文・2段組み論文・教材 PDF）**：16:9 画面で文字が小さくならないよう **ページ横幅に 100% フィットして大きく拡大表示** し、トラックパッド・マウスホイール・`↑` / `↓` キーで **滑らかに上下スクロール** しながら解説できます。
- **横長スライド PDF（16:9 発表資料）**：画面に隙間なく中央フィットして表示されます。
- **既存の `.pdf.mkink` 板書自動表示 ＋ ライブ板書レイヤー**：事前に仕込んだ `.pdf.mkink` の下線や蛍光ペンは背景レイヤーとして一緒にスクロールし、発表中に即興で描くレーザーポインター・ペン・蛍光ペン・矢印もスクロール位置へ 1:1 で連動します。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **発表スタジオツールの共通利用**：
  - **`←` / `→`・`Space`**：前／次のページ移動（現在閲覧中の PDF ページから即開始）
  - **`G`**：全ページサムネイルグリッドから目的のページへ一発ジャンプ
  - **`K`**：独立した **黒板・ホワイトボード・方眼** ボードモードへ切替
  - **`R` / `M`（macOS）**：PDF 論文発表のスクロール・ライブ板書・黒板解説まで **1080p / 4K MP4 講義動画** として録画・自動結合

[← 前へ：6.4 16:9 スライド発表と MP4 講義録画スタジオ]({{ '/jp/start/annotation/04-slides-mp4.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：7.1 内蔵 Git リポジトリ初期化と変更管理 →]({{ '/jp/start/git/01-init-diff-staging.html' | relative_url }})

</div>
</article>
</section>
