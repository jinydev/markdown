---
layout: docs
title: "8.3 デュアル画像／SVG 生成と6種スタイルガイド"
section: BYOK AI アシスタント
version: MarkSketch v1.1.1
---

# 8.3 デュアル画像／SVG 生成と6種スタイルガイド

講義資料や技術ブログに挿入する挿絵・概念図のために外部の画像生成ツールを行き来する必要はありません。**AI アシスタントパネル（`⌥⌘A`） → 「画像生成」タブ**（**macOS・iPad・iPhone**）から直接生成して文書へ挿入できます。生成された画像は標準の相対パス（`./img/ai_....png` または `.svg`）で保存されるため、**5大プラットフォームすべてで 100% 同一に表示**されます。

---

{% include manual_figure.html lang="jp" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. クラウド画像 ＋ オフラインベクター SVG のデュアルエンジン

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_dual_image_svg.jpg' | relative_url }}" alt="1. クラウド画像 ＋ オフラインベクター SVG のデュアルエンジン" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

クラウド画像 API の無料枠上限に達しても、自動で鮮明なオフラインベクター SVG を生成して ./img/ フォルダへ永続保存します。

- **選択テキストの自動コンテキスト連動**：本文の説明段落や構造をドラッグ選択した状態で画像生成タブを開くと、その文脈をもとにプロンプトが自動で補強されます。
- **無料枠上限（`HTTP 429`）・ローカル LLM 時の自動フォールバック**：Gemini 無料枠でクラウド画像クォータ上限に達した場合や、画像生成に非対応なローカル LLM（Ollama・LM Studio）環境でも作業が止まらず、**テキスト AI によるベクター SVG 生成エンジンへ自動切替**して鮮明なベクター図解（`.svg`）を即座に作成します。
- **パネル内プレビューカード＆安全な挿入**：生成された画像／SVG をパネル内のプレビューカードで事前確認してから、カーソル下へ挿入または文書末尾へ追加のどちらかを選んで配置できます。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 文書全体の画風を統一する6種スタイルガイドプリセット

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. 文書全体の画風を統一する6種スタイルガイドプリセット" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

**環境設定（`⌘,` / 設定） → 画像スタイルガイド** で基本の画風を1回指定しておけば、1つの文書内に何枚もの挿絵を生成しても一貫したビジュアルトーンを保てます。

</div>

<article class="ms-doc-article" markdown="1">
### 対応する6種の画風プリセット

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="対応する6種の画風プリセット" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **エディトリアルイラスト**：技術コラム、ブログアイキャッチ、講義スライド表紙向け
- **ミニマルフラットベクター**：Apple Keynote のような洗練された概念図・アイコン図解
- **テックアーキテクチャ図**：システム構成、ソフトウェアパイプライン、アイソメトリック技術図

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **温かみのある水彩**：エッセイ、人文・教育資料、柔らかな解説イラスト
- **フォトリアリスティック写真**：リアルな写真調の製品・シーン表現
- **カスタム入力**：チームのブランドカラーや質感など、独自のスタイルプロンプトを自由指定

> 特定の画像だけ別の画風にしたい場合は、「画像生成」タブの追加スタイル欄からその生成リクエストだけ一時的に上書きできます。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 自動保存（`./img/`）と Markdown2 視覚編集の連携

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="3. 自動保存（./img/）と Markdown2 視覚編集の連携" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. 「画像生成」タブに作りたい図解や挿絵の説明を入力して **「生成」** をクリックします。
2. 生成された画像は現在文書フォルダ配下の **`./img/` フォルダ** に自動保存されます。
3. プレビューカードで **「挿入」** を押すと、本文に `![説明](./img/ai_....png)` が挿入されて Preview 画面へ即座に反映されます。
4. 挿入した画像は Preview 上でクリックして **ドラッグでサイズ調整** したり、**`{w=70% center}`・`:::columns{ratio=4:6}`** の段組みレイアウトと組み合わせたりすることで、出版品質のビジュアル文書に仕上げられます（[画像サイズ・配置構文ガイド]({{ '/jp/syntax/extended/01-image-layout.html' | relative_url }})）。

---

[← 前へ：8.2 ストリーミング AI チャット・Confirm Diff 協業]({{ '/jp/start/ai/02-ai-chat-confirm-diff.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：Markdown 拡張構文ガイド →]({{ '/jp/syntax/index.html' | relative_url }})

</div>
</section>
