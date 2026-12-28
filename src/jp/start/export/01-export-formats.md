---
layout: docs
title: "5.1 7種のドキュメントエクスポート（PDF・PPTX・DOCX・HTML・MD）"
section: エクスポートと共有
version: MarkSketch v1.1.1
---

# 5.1 7種のドキュメントエクスポート（Export）

**MarkSketch** は執筆した Markdown 文書を用途や共有相手に合わせて、**結合単一 `.md`・GitHub 互換標準 `.md`・単体 HTML・文書 PDF・16:9 スライド PDF・PowerPoint 16:9 スライド（`.pptx`）・Microsoft Word（`.docx`）** の7形式で出力できます *(macOS・Windows・iOS・Android 全プラットフォームで 100% オフライン内蔵エンジン動作)*。

- **永久無料の4種基本エクスポート**：文書 PDF・単体 HTML・GitHub 互換 `.md`・結合単一 `.md` は、**30日間無料体験やサブスクリプション終了後（読み取り専用状態）でも永久無料**で制限なく利用できます。
- **オフィス・プレゼン出力（`.pptx`・`.docx`・16:9 スライド PDF）**：外部 CLI（pandoc・LibreOffice 等）やインターネット接続不要の 100% オフライン純粋 OpenXML エンジンにより、Microsoft PowerPoint・Keynote・Google スライド・Word・Pages・Google ドキュメントでそのまま編集できるファイルを生成します。

> **実行場所**：
> - **macOS・Windows**：上部メニューバー → **ファイル（File） → エクスポート（Export）** または **コマンドパレット（`⇧⌘K` / `Ctrl+Shift+P`）**
> - **16:9 スライド発表 HUD**：発表画面上部の **`PPTX`** ボタンをクリックして現在のスライドデッキを即座に `.pptx` 保存
> - **iPad・iPhone・Android**：編集画面上部の共有／その他（`⋯`）メニュー → **エクスポート**

---

{% include manual_figure.html lang="jp" key="slides" %}

<section class="ms-doc-section" markdown="1">
## 1. 用途別 7種エクスポート形式の早見ガイド

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="1. 用途別 7種エクスポート形式の早見ガイド" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1つの .md 原本から、PowerPoint（.pptx）・Word（.docx）・文書 PDF・16:9 スライド PDF・単体 HTML・GitHub .md・結合 .md の7形式を 100% オフライン出力できます。

</div>

<article class="ms-doc-article" markdown="1">
### 1. 結合された単一 Markdown（`.md`・`⇧⌘M`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="1. 結合された単一 Markdown（.md・⇧⌘M）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **既定ファイル名**：`<文書名>_combined.md`
- **おすすめ用途**：複数ファイルへ分割管理している子 `.md` 文書を、MarkSketch 拡張構文のまま1つのファイルへ統合してバックアップ・共有したいとき。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. GitHub 互換標準 Markdown（`.md`・全プラットフォーム）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="2. GitHub 互換標準 Markdown（.md・全プラットフォーム）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **既定ファイル名**：`<文書名>_github.md`
- **おすすめ用途**：GitHub の `README.md`・Wiki・Notion・一般的な Markdown ビューアーへレイアウト崩れなく公開したいとき。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 単体 HTML 文書（`.html`・全プラットフォーム／`⇧⌘E`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. 単体 HTML 文書（.html・全プラットフォーム／⇧⌘E）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **既定ファイル名**：`<文書名>.html`
- **おすすめ用途**：現在のエディトリアルテーマのままブラウザで閲覧できる Web 資料・社内告知・ポートフォリオを配布したいとき。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. 文書 PDF（`.pdf`・全プラットフォーム／`⇧⌘P`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="4. 文書 PDF（.pdf・全プラットフォーム／⇧⌘P）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **既定ファイル名**：`<文書名>.pdf`
- **おすすめ用途**：受講生や同僚へ固定レイアウト（ライブ板書・オフライン Mermaid・8種ベクターチャート込み）で印刷・配布したいとき。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. 16:9 スライド PDF（`.pdf`・Pro 以上）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="5. 16:9 スライド PDF（.pdf・Pro 以上）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **既定ファイル名**：`<文書名>_slides.pdf`
- **おすすめ用途**：スライド発表モード（`⌥⌘P`）の 16:9 横長スライド構成をそのまま複数ページの配布資料 PDF として書き出したいとき。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. PowerPoint 16:9 スライド（`.pptx`・`v1.1.1` 全プラットフォーム完全オフライン）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="6. PowerPoint 16:9 スライド（.pptx・v1.1.1 全プラットフォーム完全オフライン）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **既定ファイル名**：`<文書名>.pptx`
- **おすすめ用途**：Markdown の発表構成を Microsoft PowerPoint・Apple Keynote・Google スライド・LibreOffice Impress で直接編集・共同作業・提出したいとき。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 7. Microsoft Word 文書（`.docx`・`v1.1.1` 全プラットフォーム完全オフライン）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="7. Microsoft Word 文書（.docx・v1.1.1 全プラットフォーム完全オフライン）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **既定ファイル名**：`<文書名>.docx`
- **おすすめ用途**：報告書・論文・提案書・講義案を Microsoft Word・Apple Pages・Google ドキュメント・LibreOffice Writer で編集可能な標準文書として提出・共有したいとき。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. PowerPoint 16:9 スライドエクスポート（`.pptx`・`v1.1.1`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="2. PowerPoint 16:9 スライドエクスポート（.pptx・v1.1.1）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

外部変換ツール（pandoc・LibreOffice）なしで、純粋 OpenXML エンジンが表・チャート・画像・発表者ノートを保持した PowerPoint 16:9 スライドを生成します。

外部変換ツール（pandoc・LibreOffice・Python）やインターネット接続なしで、**100% オフライン純粋 OpenXML エンジン**が 16:9 ワイドスクリーン（`.pptx`）ファイルを生成します。PowerPoint・Keynote・Google スライドで修復警告なしに開け、テキストや図形を自由に編集できます。

</div>

<article class="ms-doc-article" markdown="1">
### 実行方法（3つの導線）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="実行方法（3つの導線）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **ファイル → エクスポート → PowerPoint 16:9 スライド（`.pptx`）**
2. **コマンドパレット（`⇧⌘K` / `Ctrl+Shift+P`）** で `PowerPoint` または `PPTX` を検索して実行
3. **16:9 スライド発表モード（`⌥⌘P`）上部 HUD の `PPTX` ボタン** をクリック

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### そのまま保持される Markdown 要素

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="そのまま保持される Markdown 要素" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **スライド分割＆テーマパレット**：`---` / `#` / `##` / 自動分割ルールと選択中 4種テーマのカラーパレットを反映
- **GFM 表＆コードブロック**：ネイティブ PowerPoint の表オブジェクトおよびコードボックスへきれいに変換
- **8色カラー `>` 引用ブロック＆`:::collapse` 折りたたみブロック**：色別アクセントカードと構造化コンテンツブロックとして保持

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **オフラインチャート（` ```chart `）＆ローカル画像**：チャートデータ要約およびローカル画像（`ppt/media/` 埋め込み）を自動同梱
- **発表者ノート（`<!-- notes: ... -->`）**：PowerPoint ネイティブの発表者ノート領域（`notesSlides`）へそのまま記録

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Microsoft Word 文書エクスポート（`.docx`・`v1.1.1`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="3. Microsoft Word 文書エクスポート（.docx・v1.1.1）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

外部ソフトやネットワークなしで、**100% オフライン純粋 OpenXML エンジン**が標準 `.docx` パッケージを構築します。Microsoft Word・Apple Pages・Google ドキュメント・LibreOffice Writer でネイティブ書式のまま開いて編集できます。

</div>

<article class="ms-doc-article" markdown="1">
### 実行方法（2つの導線）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="実行方法（2つの導線）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **ファイル → エクスポート → Microsoft Word 文書（`.docx`）**
2. **コマンドパレット（`⇧⌘K` / `Ctrl+Shift+P`）** で `Word` または `DOCX` を検索して実行

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### そのまま保持される Markdown 要素

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="そのまま保持される Markdown 要素" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **ネイティブ Word 見出しアウトラインスタイル（`Heading1`–`Heading6`）**：Word のナビゲーションウィンドウ（見出し一覧）や自動目次（TOC）がそのまま機能するよう H1〜H6 をネイティブスタイルへマッピング
- **インライン書式＆クリック可能なハイパーリンク**：太字、斜体、取り消し線、蛍光マーカー、インラインコード、数式、クリック可能な外部ハイパーリンク（`https://`、`mailto:`）に対応
- **GFM 表＆箇条書き／番号付き／チェックリスト**：ヘッダー背景色と列揃えを反映したネイティブ `<w:tbl>` 表、Word リスト番号体系、`☑` / `☐` チェックリスト

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **8色カラー `>` 引用ブロック・段組みレイアウト（`:::columns`）・折りたたみ（`:::collapse`）**：色別ボーダー付きボックス、段組みテーブル、構造化セクションへ変換
- **オフラインチャート（` ```chart `）データ表への自動変換**：文書内の8種チャートデータを読みやすいネイティブ Word データ表として自動整理
- **ローカル画像の原寸比率埋め込み＆子文書自動結合**：ローカル画像を元の縦横比のまま `word/media/` へ埋め込み、`![タイトル](./sub.md)` の子文書参照も自動でインライン結合します。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 結合された単一 Markdown エクスポート（`⇧⌘M`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_05_git_export.jpg' | relative_url }}" alt="4. 結合された単一 Markdown エクスポート（⇧⌘M）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

複数の子ファイルへ分割管理しているモジュラー型 Markdown 文書（`![タイトル](./sections/01_intro.md)`）を、1つの `.md` ファイルへ展開して保存します。

- 文書内のすべての `![タイトル](./path.md)` 参照を再帰的にたどって本文へ自動結合します。
- 子文書に含まれる重複 YAML Frontmatter（`--- ... ---`）を自動で除去し、循環参照（`A → B → A`）を安全にブロックします。
- コードブロック内のサンプル記述には手を触れず、Markdown2 拡張構文をそのまま保持します。
- 元の親ファイルや子 `.md` ファイルは一切変更せず、新規ファイルのみを作成します。

---

{% include manual_figure.html lang="jp" key="annotation" %}

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 5. GitHub 互換標準 Markdown エクスポート

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="5. GitHub 互換標準 Markdown エクスポート" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

MarkSketch の **Markdown2 拡張構文** や **子文書インクルード** で構成した文書を、GitHub・Notion・汎用 Markdown ビューアーでも崩れない標準 Markdown ＋ 互換 HTML へ自動変換します。

</div>

<article class="ms-doc-article" markdown="1">
### 自動変換ルール

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="自動変換ルール" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **子文書インクルード（`![タイトル](./sub.md)`）** → 子本文を再帰展開して単一文書へ結合
- **折りたたみアコーディオン（`:::collapse` / `:::details`）** → GitHub 標準 `<details><summary>タイトル</summary> ... </details>` HTML ブロックへ自動変換
- **段組みレイアウト（`:::columns` ＋ `|||`）** → 標準 HTML の2段／3段テーブルレイアウトへ自動変換

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **コールアウト強調ボックス（`:::callout{tip}`・短縮 `:::tip`）** → GitHub 公式 Alerts 記法（`> [!TIP]`、`> [!NOTE]`、`> [!WARNING]` 等）へ変換
- **YouTube および `![]()` メディア埋め込み** → GitHub 上でクリック可能なサムネイル／メディアリンクへ自動変換
- **拡張画像（`{w=60% center caption="図1"}`）** → 標準中央揃え `<p align="center"><img ...></p>` タグへ変換
- **コードブロック内のサンプル記法** → 原本そのまま保持

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 6. 単体 HTML（`⇧⌘E`）・文書 PDF（`⇧⌘P`）・16:9 スライド PDF

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="6. 単体 HTML（⇧⌘E）・文書 PDF（⇧⌘P）・16:9 スライド PDF" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 単体 HTML 文書（`⇧⌘E`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="単体 HTML 文書（⇧⌘E）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 選択中のエディトリアルテーマ（`Paper Light`、`Midnight Dark`、`Warm Sepia`、`GitHub Clean`）の CSS と、オフライン Mermaid・8種ベクターチャート SVG をすべて内蔵した単体 HTML5 ファイルとして保存します。
- 編集用カーソル・リサイズハンドル・行番号などの UI 要素は自動除去され、美しい配布用 Web 文書が出力されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 文書 PDF（`⇧⌘P`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="文書 PDF（⇧⌘P）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 選択中のテーマ、Markdown2 段組み・折りたたみ、8色カラー `>` 引用、オフライン Mermaid・8種ベクターチャート、MathML 数式、表を高解像度ベクター PDF として書き出します。
- **ライブ板書（`.mkink`）の同梱／除外切替**：板書レイヤー表示（`⌥⌘H`）をオンにした状態で `⇧⌘P` を実行すると手書きの蛍光ペン・矢印・メモも含めて出力され、オフにすれば本文のみのクリーンな PDF を保存できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 16:9 スライド PDF（Pro 以上・30日間無料体験）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="16:9 スライド PDF（Pro 以上・30日間無料体験）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- `---` 区切り線と見出し構造に基づいて分割された 16:9 スライドデッキを一括で複数ページの発表 PDF として保存でき、発表モード（`⌥⌘P`）内から実行すればライブ板書も一緒に収められます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 7. よくある質問（FAQ）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/pricing_trial_ownership.jpg' | relative_url }}" alt="7. よくある質問（FAQ）" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Q1. エクスポートを実行すると元の `.md` ファイルは書き換わりますか？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Q1. エクスポートを実行すると元の .md ファイルは書き換わりますか？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

いいえ。7種類すべてのエクスポートは常に指定先へ新規ファイルを作成し、原本の `.md` や `.mkink` ファイルには一切変更を加えません。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q2. `.pptx` や `.docx` の出力に Microsoft Office や pandoc のインストールは必要ですか？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="Q2. .pptx や .docx の出力に Microsoft Office や pandoc のインストールは必要ですか？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

いいえ。MarkSketch 内部に純粋ネイティブ OpenXML パッケージングエンジンを内蔵しているため、Microsoft Office・pandoc・LibreOffice の導入やインターネット接続なしで、100% オフラインで即座に出力できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q3. 無料体験やサブスクリプションが終了しても文書をエクスポートできますか？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/pricing_trial_ownership.jpg' | relative_url }}" alt="Q3. 無料体験やサブスクリプションが終了しても文書をエクスポートできますか？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

はい。MarkSketch がローカル文書をロックすることはありません。4種の基本エクスポート（文書 PDF・単体 HTML・GitHub 互換 `.md`・結合単一 `.md`）は、体験・サブスクリプション終了後も永久無料で制限なくお使いいただけます。

[← 前へ：4.3 環境設定・8言語・全ショートカット一覧]({{ '/jp/start/productivity/03-settings-shortcuts.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：6.1 板書の開始と8種ベクターツール →]({{ '/jp/start/annotation/01-tools-8types.html' | relative_url }})

</div>
</div>
</article>
</section>
