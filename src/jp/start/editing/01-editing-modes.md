---
layout: docs
title: "3.1 Preview 直接編集・Code・1:1 分割同期"
section: 文書編集と書式
version: MarkSketch v1.1.1
---

# 3.1 Preview 直接編集・Code・1:1 分割同期

MarkSketch は Markdown 初心者でも 1 分で使いこなせ、熟練の開発者も原文を精密に制御できるよう、**3つの編集モード**と **1:1 双方向リアルタイム同期** を備えています。

---

{% include manual_figure.html lang="jp" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. 3つの表示・編集モード

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="1. 3つの表示・編集モード" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Preview 直接編集モード（標準） — `⌥⌘1` / `Ctrl+Alt+1`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="1. Preview 直接編集モード（標準） — ⌥⌘1 / Ctrl+Alt+1" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 出版物のような美しいレンダリング画面を見ながら、**段落・見出し・リスト・チェックボックス・表をクリックして直接編集**できます。
- チェックリスト（`- [ ]`）はプレビュー画面のチェックボックスをクリックするだけで、原文の `[ ]` ⇔ `[x]` が自動的に切り替わります。
- ライブ板書（`.mkink`）は Preview（または分割モードの Preview ペイン）上でそのまま書き込めます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Code 原文モード — `⌥⌘2` / `Ctrl+Alt+2`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. Code 原文モード — ⌥⌘2 / Ctrl+Alt+2" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 純粋な Markdown 原文や Markdown2 拡張構文（`:::columns`、`:::tip`、`{w=70% center}`、`$$数式$$`）を1文字単位で精密に制御したいときに使います。
- モバイル・タブレットでは、Code モード下部に頻出の Markdown 記号（`#`、`**`、`` ` ``、`- [ ]`、`>`）をワンタップで入力できる補助キーボードバーが表示されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 1:1 分割モード（Code ＋ Preview） — `⌥⌘3` / `Ctrl+Alt+3`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. 1:1 分割モード（Code ＋ Preview） — ⌥⌘3 / Ctrl+Alt+3" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 左側に Code 原文、右側にリアルタイム Preview を並べて表示し、入力と同時に仕上がりを確認できます。
- **双方向ソース行スクロール同期（macOS）**：左の Code をスクロールしても、右の Preview をスクロールしても、ソース行番号を精密に追跡して反対側が滑らかに追従します。
- **中央分割比率の記憶**：マウスで分割境界線を調整しておくと、次回起動時もお好みの比率を保持します。

> **最もよく使うショートカット**：**`⌘/`（Mac）** または **`Ctrl+/`（Windows）** を押すと、Preview ⇔ Code を瞬時にトグルできます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 統合元に戻す（`⌘Z`）＆やり直し（`⇧⌘Z`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. 統合元に戻す（⌘Z）＆やり直し（⇧⌘Z）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Preview モードで編集した直後に Code モードへ切り替えて編集しても、**1つの統合履歴**として記録されるため一貫して元に戻せます（macOS 最大 150 段階、iPad / iPhone 80 段階、Android 100 段階）。
- **板書モード時の自動切替**：ライブ板書モード（`⌥⌘D`）がオンの間は、`⌘Z` を押すと本文テキストではなく **直前に描いた板書ストローク** を取り消します。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. シーン別おすすめモード活用法（プロワークフロー）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="3. シーン別おすすめモード活用法（プロワークフロー）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

下書き執筆は Preview 直接編集、精密な構文チェックは 1:1 分割同期（⌥⌘3）、長文の細かい編集は Code モードと、目的に合わせて瞬時に切り替えられます。

</div>

<article class="ms-doc-article" markdown="1">
### 下書き執筆・アイデア整理

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_01_beginner.jpg' | relative_url }}" alt="下書き執筆・アイデア整理" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview モード（`⌥⌘1`）＋ フォーカスモード（`⌥⌘F`）**：Markdown 記号に気を取られず、文章の流れに集中して一気に書き進められます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 段組みレイアウト・Mermaid 図解・数式の仕上げ

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="段組みレイアウト・Mermaid 図解・数式の仕上げ" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1:1 分割モード（`⌥⌘3`）**：左で Mermaid コードや `:::columns` 構文を調整しながら、右のレンダリング結果を 0.1 秒単位でリアルタイム検収できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 講義・プレゼン・資料閲覧

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_02_educator.jpg' | relative_url }}" alt="講義・プレゼン・資料閲覧" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview モード ＋ 編集ロック**：誤入力を防ぎながら安心してスクロール・板書（`⌥⌘D`）でき、そのまま **`⌥⌘P`** で 16:9 スライド発表へ移行できます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 無料 OS 内蔵の音声入力（`⌥⌘M` / `Ctrl+Alt+M`・`v1.0.4`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="4. 無料 OS 内蔵の音声入力（⌥⌘M / Ctrl+Alt+M・v1.0.4）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

外部の AI サービスや有料 API キーなしで、**各 OS に標準搭載されている音声認識エンジン**を使い、話すだけで Markdown 文書を素早く作成できます。

- **起動方法**：
  - **Windows**：上部ツールバーの **音声入力** ボタン、メニュー **編集 → 音声入力**、または **`Ctrl+Alt+M`**（Windows 標準の音声言語パックがない PC でも、フローティングバーの **`Win+H`** ボタンから Windows システム音声入力を即起動可能）
  - **macOS**：上部ツールバーの **マイク** ボタン、メニュー **編集 → 音声入力**、または **`⌥⌘M`**（Apple オンデバイス音声認識を優先利用）
  - **iPad・iPhone**：エディター上部の **マイク** ボタン、または `⋯` その他メニュー／コマンドパレット
  - **Android**：書式ツールバーの **音声入力** ボタン、上部その他メニュー、または外付けキーボード **`Ctrl+Alt+M`**
- **安全なカーソル挿入＆多言語切替**：
  - 発話中の認識テキストは下部の **フローティングライブ字幕バー** にリアルタイム表示され、文が確定するか **停止** を押すと Preview / Code エディターの現在カーソル位置へ安全に挿入されます。
  - フローティングバーから **`日本語`・`English`・`한국어`** など認識言語を即座に切り替えられ、長文も途切れずに連続入力できます。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 5. Markdown 文書間リンク移動＆新規タブ自動オープン（`v1.0.4`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="5. Markdown 文書間リンク移動＆新規タブ自動オープン（v1.0.4）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

エクスプローラー・Finder・ファイルアプリから開いた Markdown 文書内に、別の Markdown 文書へのリンク（`[ガイド](./guide.md)`、`[親文書](../index.md)`、`[特定セクション](./guide.md#install)`）がある場合、クリックだけで文書間を自在に行き来できます。

- **読み取りモード vs 編集モードの挙動**：
  - **読み取り専用モード**：リンクを **1回クリック／タップ** するだけで即座に移動します（切替ショートカット：Windows / Android `Ctrl+L`・macOS `⌘L`）。
  - **編集モード**：通常のクリック／タップは **リンク文字を編集する** ためのカーソル配置となり、**`Ctrl + クリック`**（Windows / Android）または **`⌘ + クリック`**（macOS / iPadOS）でリンク先を開きます。
- **新規タブで開く＆重複タブ自動防止**：
  - リンク先の `.md` 文書がまだ開いていない場合は **新しいタブとして追加** されるため、元の文書を失わずに参照できます。
  - すでにタブとして開いている文書であれば **重複して開かず既存のタブへ即座にフォーカス** します（編集中の内容もそのまま保持）。

---

[← 前へ：2.4 モバイルスワイプ新規作成と安全なファイル移動]({{ '/jp/start/workspace/04-mobile-swipe-move.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：3.2 保存・自動保存・編集ロック・再読み込み →]({{ '/jp/start/editing/02-save-lock-reload.html' | relative_url }})

</div>
</section>
