---
layout: docs
title: "2.6 オフライン Mermaid ダイアグラム＆統合 ![]() メディア埋め込み（YouTube・動画・音声）"
section: 拡張 Markdown2 記法
version: MarkSketch v1.1.1
---

# 2.6 オフライン Mermaid ダイアグラム（6種）＆統合 `![]()` メディア埋め込み（YouTube・MP4・MP3）

技術ドキュメントや講義資料の作成において、構成図や参考動画・音声の組み込みは欠かせません。MarkSketch は **インターネットや CDN なしで 100% オフライン描画される純粋ネイティブ Mermaid ベクターエンジン** と、**標準 `![]()` 記法1つで画像・YouTube・動画（MP4）・音声（MP3）をすべてインライン再生できる統合メディア埋め込み** を標準搭載しています。

<section class="ms-doc-section" markdown="1">
## 1. オフライン Pure-Native Mermaid ベクターダイアグラム（6種）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="1. オフライン Pure-Native Mermaid ベクターダイアグラム（6種）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

外部 JavaScript CDN やネットワーク接続なしで ` ```mermaid ` コードブロックを記述するだけで、MarkSketch コアエンジンが鮮明なベクター SVG 図解として即座にレンダリングします。

</div>

<article class="ms-doc-article" markdown="1">
### 対応する6種類のダイアグラム

<div class="ms-doc-article-wide" markdown="1">

#### 1. フローチャート（`flowchart TD` / `flowchart LR`）

業務フロー、分岐ロジック、システムパイプラインをノードと矢印で表現します。

````markdown
```mermaid
flowchart TD
    A[Markdown 執筆] --> B{発表が必要か？}
    B -->|はい| C[16:9 スライド発表 ⌥⌘P]
    B -->|いいえ| D[PDF・HTML エクスポート]
    C --> E[スライド別 MP4 録画＆自動結合]
```
````

#### 2. シーケンス図（`sequenceDiagram`）

クライアント・サーバー・データベース間のリクエストとレスポンス順序を時系列で可視化します。

````markdown
```mermaid
sequenceDiagram
    participant User as 執筆者
    participant App as MarkSketch
    participant Disk as ローカルフォルダ
    User->>App: Preview 直接編集
    App->>Disk: 純粋 .md 自動保存
    User->>App: ライブ板書 (⌥⌘D)
    App->>Disk: 非破壊 .mkink 保存
```
````

#### 3. 状態遷移図（`stateDiagram-v2`）

文書・タスク・注文などの状態遷移を直感的に整理します。

````markdown
```mermaid
stateDiagram-v2
    [*] --> 下書き作成
    下書き作成 --> レビュー中
    レビュー中 --> 公開完了
    レビュー中 --> 下書き作成
    公開完了 --> [*]
```
````

#### 4. マインドマップ（`mindmap`）

講義カリキュラムやブレインストーミングのアイデアを階層的な枝で展開します。

````markdown
```mermaid
mindmap
  root((MarkSketch))
    執筆
      Preview 直接編集
      マルチドキュメントタブ
    講義
      スクロール連動板書
      スライド発表
      MP4 録画スタジオ
    可視化
      オフライン Mermaid
      統合メディア埋め込み
```
````

#### 5. 円グラフ（`pie`）

比率や構成割合を一目で示す円グラフを描画します。

````markdown
```mermaid
pie title 講義資料の構成比率
    "基本概念の解説" : 45
    "ハンズオン演習コード" : 35
    "質疑応答とまとめ" : 20
```
````

#### 6. ER 図（`erDiagram`）

データベーステーブルやエンティティ間のリレーションを構造化して表現します。

````markdown
```mermaid
erDiagram
    WORKSPACE ||--o{ DOCUMENT : contains
    DOCUMENT ||--o| MKINK : annotates
    DOCUMENT ||--o{ SLIDE_CLIP : records
```
````

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Preview インライン編集＆エクスポート保持

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="Preview インライン編集＆エクスポート保持" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview 即座編集**：描画された図解にカーソルを合わせると右上に **編集** ボタンが表示され、クリックしてその場で Mermaid コードを修正・即時反映できます。
- **オフライン HTML・PDF エクスポート**：単体 HTML（`⇧⌘E`）、文書 PDF（`⇧⌘P`）、16:9 スライド PDF へ出力する際も、外部ネットワークなしでベクター SVG のまま鮮明に収録されます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 統合 `![]()` メディア埋め込み — YouTube・動画（MP4）・音声（MP3）（`v1.1.1`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="2. 統合 ![]() メディア埋め込み — YouTube・動画（MP4）・音声（MP3）（v1.1.1）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

`v1.1.1` からは特殊な専用構文を覚えなくても、**標準 Markdown の画像記法 `![]()` 1つで画像・YouTube リンク・外部／ローカル動画・外部／ローカル音声をすべて埋め込めます** *(macOS・Windows・iOS・Android 全プラットフォーム対応)*。

</div>

<article class="ms-doc-article" markdown="1">
### 1つの記法に統一された4種メディア

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- 1. 標準画像 -->
![アーキテクチャ図](./img/architecture.png)

<!-- 2. YouTube 動画（16:9 ポスターカード → インライン再生） -->
![](https://youtu.be/dQw4w9WgXcQ)
![システム構成コアデモ](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)

<!-- 3. ローカル／外部動画（ネイティブ HTML5 <video> プレーヤー ＋ ローカル Byte-Range ストリーミング） -->
![講義デモクリップ](./videos/demo.mp4)
![発表録画](https://example.com/lecture.webm)

<!-- 4. ローカル／外部音声（ネイティブ HTML5 <audio> プレーヤー ＋ ローカル Byte-Range ストリーミング） -->
![英語発音解説](./audio/pronunciation.mp3)
![ゼミ音声録音](./audio/session01.m4a)
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 対応メディア拡張子とローカルストリーミング

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="対応メディア拡張子とローカルストリーミング" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **動画（`<video controls>`）**：`.mp4`、`.webm`、`.mov`、`.m4v`、`.ogv`（外部 `https://` URL およびローカル相対パス `./videos/...` の双方に対応）
- **音声（`<audio controls>`）**：`.mp3`、`.wav`、`.m4a`、`.ogg`、`.aac`、`.flac`、`.opus`（外部 URL およびローカル相対パス `./audio/...` の双方に対応）
- **ローカル Byte-Range ストリーミング**：ローカルの動画・音声ファイルを HTTP `206 Partial Content` Byte-Range ストリーミングで配信するため、**大容量の MP4・MP3 でもシークバー移動や即時再生が途切れず滑らかに動作**します。
- **Preview ＆ 16:9 スライド発表でのインライン再生**：別のプレーヤーアプリやブラウザへ切り替えず、文書本文や 16:9 発表画面の中でそのまま再生できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### クイック挿入ダイアログ（YouTube 挿入ボタン・`書式 → YouTube 動画を挿入...`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="クイック挿入ダイアログ（YouTube 挿入ボタン・書式 → YouTube 動画を挿入...）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. 上部書式ツールバーの **YouTube 挿入** ボタン、メニュー **書式 → YouTube 動画を挿入...**、またはコマンドパレット（`⇧⌘K`）から起動します。
2. クリップボードに YouTube URL がコピーされていれば、URL 入力欄へ **自動入力** されます。
3. 必要に応じて表示タイトルや **開始時刻（`?t=90`、`1m30s` 等）** を指定して挿入すると、文書内にすっきりとした 16:9 ポスターカードが配置されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 従来の下位互換記法

<div class="ms-doc-article-wide" markdown="1">

```markdown
@[youtube](https://youtu.be/dQw4w9WgXcQ)
@[youtube: システム構成コアデモ](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
@youtube(https://youtu.be/dQw4w9WgXcQ)
```

```html
<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" title="YouTube video"></iframe>
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### プライバシー重視のインライン再生＆GitHub 互換自動変換

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="プライバシー重視のインライン再生＆GitHub 互換自動変換" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **文書・スライド内インライン再生**：YouTube 16:9 ポスターカードをクリックすると、プライバシー強化ドメイン（`youtube-nocookie.com`）により文書内または 16:9 スライド発表画面内でそのまま再生されます。
- **GitHub 互換標準 Markdown 自動変換**：**ファイル → エクスポート → GitHub 互換標準 Markdown（`.md`）** を実行すると、YouTube 埋め込みはクリック可能なサムネイルリンクへ、動画／音声埋め込みは互換リンク形式へ自動変換されます。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
[![システム構成コアデモ](https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg)](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
```

[← 前へ：2.5 蛍光ペン・オフライン数式・Frontmatter・GitHub 互換変換]({{ '/jp/syntax/extended/05-highlight-math-yaml.html' | relative_url }}) | [拡張記法の概要]({{ '/jp/syntax/extended/index.html' | relative_url }}) | [次へ：2.7 オフライン 8種ベクターチャート＆折りたたみアコーディオン →]({{ '/jp/syntax/extended/07-charts-collapse.html' | relative_url }})

</div>
</article>
</section>
