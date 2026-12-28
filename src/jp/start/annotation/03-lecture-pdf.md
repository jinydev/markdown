---
layout: docs
title: "6.3 講義・発表での実践活用と板書 PDF エクスポート"
section: ライブ板書とスライド発表
version: MarkSketch v1.1.1
---

# 6.3 講義・発表での実践活用と PDF エクスポート

{% include manual_figure.html lang="jp" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. デスクトップ・タブレットでのライブ講義おすすめワークフロー

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_02_educator.jpg' | relative_url }}" alt="1. デスクトップ・タブレットでのライブ講義おすすめワークフロー" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### デスクトップ（macOS・Windows）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="デスクトップ（macOS・Windows）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **サイドバーを折りたたむ（`⌥⌘S` / エクスプローラー切替）**：講義画面に本文だけを広く映すため、左サイドバーをすっきりと閉じます。
2. **見やすい倍率に調整（`⌘+` / ズーム `+`）**：画面共有や録画解像度に合わせて文字サイズを 110〜130% に調整します。
3. **重要なコード・数式の上でリアルタイム板書（`⌥⌘D` / `Ctrl+D`）**：
   - 大切な文章は **蛍光ペン** でハイライトし、コードの流れやアーキテクチャ上には **矢印・図形** でわかりやすく図解します。
   - 文書をスクロールしても手書きが該当段落に固定されたまま残るため、振り返り時にもそのまま活用できます。
4. **受講生向けの復習用 PDF を即配布**：講義終了直後、板書を表示した状態で PDF エクスポートすれば、手書き解説入りの復習資料がすぐ完成します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### タブレットでのペン講義（iPad Apple Pencil・Galaxy Tab S-Pen・Surface Pen）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_8tools_palm_rejection.jpg' | relative_url }}" alt="タブレットでのペン講義（iPad Apple Pencil・Galaxy Tab S-Pen・Surface Pen）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- タブレットをプロジェクター・Zoom・画面ミラーリングへ接続したうえで、**編集ロック（読み取り専用）** 状態のままペン板書をオンにすれば、手のひらによる誤操作なし（パームリジェクション）で自在に書き込みながら講義できます。
- 講義後は OS 共有シートからの PDF 出力、またはクラウド同期後のデスクトップ PDF エクスポートですぐに配布できます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 板書入り PDF vs 板書なしの原本 PDF

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. 板書入り PDF vs 板書なしの原本 PDF" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

授業終了後は、板書を一緒に印刷した復習用 PDF と、書き込みのない綺麗な配布用 PDF をボタン1つで出し分けられます。

MarkSketch の **文書 PDF エクスポート（`⇧⌘P`）** は、現在画面の **板書レイヤー表示（`⌥⌘H`）** 状態をそのまま反映します。

</div>

<article class="ms-doc-article" markdown="1">
### 板書を含めた講義復習用 PDF

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="板書を含めた講義復習用 PDF" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 板書レイヤー表示を **オン（`⌥⌘H` 表示状態）** にしたまま PDF エクスポート（`⇧⌘P`）を実行すると、手書き・蛍光ペン・矢印まで含めて高解像度出力されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 書き込みのない綺麗な配布用原本 PDF

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="書き込みのない綺麗な配布用原本 PDF" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 板書レイヤー表示を **一時的にオフ（`⌥⌘H` 非表示状態）** にして PDF エクスポートを実行すれば、板書データを消去せずにクリーンな原本 PDF だけを書き出せます。
- **印刷向けの明るい背景にするコツ**：ダークテーマ（`Midnight Dark`）で講義した場合は、PDF 出力の直前に下部ステータスバーから **`Paper Light`** または **`GitHub Clean`** へ切り替えると、印刷に適した白背景の PDF を作成できます。
- エクスポートの詳細オプションは [5.1 7種のドキュメントエクスポート]({{ '/jp/start/export/01-export-formats.html' | relative_url }}) をご覧ください。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. チームコードレビュー・技術ミーティングでの活用ヒント

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="3. チームコードレビュー・技術ミーティングでの活用ヒント" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Markdown2 段組みレイアウト ＋ 板書の組み合わせ**：左にスクリーンショットや現行コード、右に改善後コードを `:::columns{divider}` で並べて表示し、矢印と四角形で変更ポイントを差しながらレビューできます。
- **原本を傷つけないレビューメモ**：ミーティング中に書き込んだ注釈は `.mkink` に分離保存されるため、レビュー終了後に原本 `.md` を清掃する手間がかかりません。

---

[← 前へ：6.2 スクロール・拡大連動と .mkink 非破壊保存]({{ '/jp/start/annotation/02-scroll-mkink.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：6.4 16:9 スライド発表と MP4 講義録画スタジオ →]({{ '/jp/start/annotation/04-slides-mp4.html' | relative_url }})

</div>
</section>
