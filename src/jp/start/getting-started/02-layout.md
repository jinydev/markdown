---
layout: docs
title: "1.2 メニュー構造と6つの画面エリア"
section: ユーザーマニュアル
version: MarkSketch v1.1.1
---

# 1.2 メニュー構造と6つの画面エリア

MarkSketch を初めて起動したときに、どのボタンやパネルがどこにあり、どのような役割を持つかを把握しておくと、初日からプロのように快適に作業できます。デスクトップ（**macOS・Windows**）は6つのワークベンチエリアで構成され、モバイル・タブレット（**iPad・iPhone・Android**）は画面サイズに応じて自動適応するネイティブエクスプローラーとアイコンツールバーを備えています。

<section class="ms-doc-section" markdown="1">
## 1. デスクトップ6つの画面エリア（macOS・Windows）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_01_start.jpg' | relative_url }}" alt="1. デスクトップ6つの画面エリア（macOS・Windows）" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. 上部タイトルバー（Titlebar & Quick Actions）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. 上部タイトルバー（Titlebar & Quick Actions）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **ファイル名バッジ（インライン改名）**：現在開いている文書名をクリックすると、ダイアログを開かずにその場でファイル名を変更でき、紐づく `.mkink` 板書ファイルも自動的にリネームされます。
- **保存（`⌘S`）＆再読み込み（`⇧⌘R`）**：未保存の変更があるときに保存インジケーターが有効になり、VS Code やクラウド同期など外部でファイルが更新されると「再読み込み」ボタンにオレンジ色の通知ドットが点灯します。
- **検索・AI パネル・設定ボタン**：右側から文書内検索、AI 協業パネル（`⌥⌘A`）、環境設定（`⌘,`）をワンクリックで開けます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. 上部マルチドキュメントタブバー＆書式ツールバー

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="2. 上部マルチドキュメントタブバー＆書式ツールバー" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **マルチタブバー**：複数の `.md` 文書をブラウザタブのように並べて開き、切替・ドラッグ並び替え・個別クローズを行えます。
- **書式ツールバー**：元に戻す／やり直し、見出し（`H1〜H6`）、太字／斜体／コード、リンク、画像（`⇧⌘I`）、YouTube 埋め込み、Markdown2 段組み（`:::columns`）・5種コールアウト挿入ボタンが直感的に配置されています。
- **右端クイックトグル**：フォント拡大・縮小倍率、行番号・コード折りたたみ（`⌥⌘L`）、ライブ板書モード（`⌥⌘D`）、**ワンクリック 16:9 スライド発表（`⌥⌘P`）** ボタンが配置されています。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 左ミニレール（Activity Rail）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. 左ミニレール（Activity Rail）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

スリムな縦型アイコンレールから主要なサイドバーパネルを瞬時に切り替えられます。

- **ファイルエクスプローラー（`⌃⌘1`）**：無制限のワークスペースフォルダと配下の `.md`・画像ファイルをツリー表示で探索します。
- **階層目次ツリー（`⌃⌘2`）**：文書内の `#`〜`######` 見出しをリアルタイムの階層ツリーで表示し、クリックで該当セクションへ滑らかにジャンプします。
- **内蔵 Git ソース管理（`⌃⌘3`）**：変更ファイル数のバッジとともに、Diff・コミット・ブランチ・リモート Push / Pull を管理します。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **最近のファイル履歴（`⌃⌘4`）**：直前に作業した文書を時系列・フォルダグループ別で確認し、頻繁に開く文書を上部にピン留めできます。
- **編集ロック・板書・設定アイコン**：下部から読み取り専用保護ロック、板書モード、環境設定を即座に操作できます。

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. オーバーレイアニメーションドロワー（左右スライドパネル）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="4. オーバーレイアニメーションドロワー（左右スライドパネル）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 左側のエクスプローラー・目次・Git・最近のファイルパネルおよび右側の **BYOK AI 協業パネル** は、本文を押し出してレイアウトがちらつかないよう滑らかなオーバーレイアニメーションで開閉します。
- 執筆に完全に集中したいときは、`⌥⌘S` で左サイドバー全体を 0.1 秒で非表示にできます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. メイン本文エリア（Preview・Code・1:1 分割）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="5. メイン本文エリア（Preview・Code・1:1 分割）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 標準の **Preview 直接編集** 画面でワープロのように仕上がりを見ながらそのまま編集したり、**Code 原文** や **1:1 双方向分割モード** に切り替えて精密に調整したりできます。
- エクスプローラーで画像ファイル（`.png`、`.jpg`、`.svg`）をクリックすると、本文エリアに専用のネイティブ画像ビューアーが表示されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. 下部ステータスバー（Status Bar）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="6. 下部ステータスバー（Status Bar）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **編集ロックピル（読み取り専用／編集中）**：クリック1回で文書の保護ロックを切り替えられます。
- **リアルタイム文書統計**：単語数、文字数、行数、推定読了時間をリアルタイム表示します。
- **自動保存・モード・集中ツール・テーマ**：直近の自動保存時刻、`Preview / Code / 分割` 切替、フォーカス／タイプライターモード、4種エディトリアルテーマ選択、現在のプラン状態バッジを一目で確認できます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. デスクトップ上部メニューバーの全体構成

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="2. デスクトップ上部メニューバーの全体構成" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### `MarkSketch`（アプリメニュー）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_01_beginner.jpg' | relative_url }}" alt="MarkSketch（アプリメニュー）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **環境設定（`⌘,`）**：一般、画像保存パス、8言語切替、AI／ローカル LLM 設定、Finder 既定アプリ連携、バージョン情報を管理します。
- **MarkSketch サブスクリプション管理...**：30日間体験の残り日数、Basic / Pro / Premium / 買い切りへのアップグレード、購入の復元、オファーコードを管理します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `ファイル`（File）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="ファイル（File）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 新規文書（`⌘N`）、新規タブ（`⌘T`）、クイックファイルオープン（`⌘P`）、ファイルを開く（`⌘O`）、ワークスペースフォルダ追加（`⇧⌘O`）、保存（`⌘S`）、別名で保存（`⇧⌘S`）、ディスクから再読み込み（`⇧⌘R`）、**7種ドキュメントエクスポート（PDF・16:9 スライド PDF・PowerPoint `.pptx`・Word `.docx`・HTML・GitHub `.md`・結合 `.md`）**。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `編集`・`書式`（Edit & Format）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="編集・書式（Edit & Format）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 統合元に戻す（`⌘Z`）・やり直し（`⇧⌘Z`）、**書式付きコピー（`⌥⌘C`）**、**スマート貼り付け（`⇧⌥⌘V`）**、テキスト強調、見出し `H1〜H6`、リンク／画像／YouTube／Mermaid コードブロック、Markdown2 段組み・コールアウト、**文書分割およびインライン結合（`⌥⌘E`）**。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `表示`（View）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="表示（View）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 文書内検索（`⌘F`）、**ワークスペース全体検索（`⇧⌘F`）**、**コマンドパレット（`⇧⌘K`）**、表示モード切替（`⌥⌘1` / `2` / `3`、`⌘/`）、行番号・折りたたみ（`⌥⌘L`）、板書モード（`⌥⌘D`）、板書レイヤー表示／非表示（`⌥⌘H`）、**16:9 スライド発表開始（`⌥⌘P`）**、フォーカス（`⌥⌘F`）、タイプライター（`⇧⌘T`）、4種テーマ。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. タブレット・折りたたみ・スマートフォンの画面構成（iPad・iPhone・Android）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="3. タブレット・折りたたみ・スマートフォンの画面構成（iPad・iPhone・Android）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

モバイル・タブレットでは左スワイプでのクイック新規作成や2本指タブ切替ジェスチャーにより、デスクトップに劣らないスピードで作業できます。

</div>

<article class="ms-doc-article" markdown="1">
### 適応型1ペイン／2ペイン ネイティブレイアウト

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="適応型1ペイン／2ペイン ネイティブレイアウト" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **iPad・折りたたみ展開時（`580dp+`）・14インチ Android タブレット（`840dp+`）**：左のファイルエクスプローラーと右の文書エディターが並ぶ2ペイン分割レイアウトに自動最適化されます。
- **iPhone・バー型スマホ・折りたたみ収納時**：エクスプローラー一覧と文書エディターが見やすい1ペイン画面に切り替わり、片手でも快適に閲覧・編集できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 統一された上部アイコンツールバー

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="統一された上部アイコンツールバー" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **エクスプローラー上部**：設定、新規フォルダ、`+`（新規文書）の各アイコンがわかりやすく並んでいます。
- **文書エディター上部**：戻る／一覧、`Preview / Code / 分割` 切替、編集ロック、目次ドロワー、板書、スライド発表、その他メニュー（エクスポート・Git・AI・検索）が macOS と一貫した操作感で動作します。

[← 前へ：1.1 インストール方法と画面構成]({{ '/jp/start/getting-started/01-install.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：1.3 30日間無料体験・プランと購入の復元 →]({{ '/jp/start/getting-started/03-plans-restore.html' | relative_url }})

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 実際の画面で見る 4つの主要レイアウト（日本語 UI）

<article class="ms-doc-article" markdown="1">
### A. メインワークスペース（ファイル一覧・リアルタイム目次・Preview 直接編集）

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch 日本語メイン画面]({{ '/assets/img/screenshots/jp/main-preview.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### B. 1:1 双方向分割同期（Markdown コード ＋ リアルタイムプレビュー）

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch 日本語 1:1 分割画面]({{ '/assets/img/screenshots/jp/split-sync.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### C. 文書上のライブベクター板書モード（8種ツール ＋ `.mkink`）

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch 日本語板書モード画面]({{ '/assets/img/screenshots/jp/annotation-ink.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### D. 左 内蔵 Git ソース管理 ＋ 右 BYOK AI アシスタント

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch 日本語 Git & AI 画面]({{ '/assets/img/screenshots/jp/git-ai-studio.png' | relative_url }})

</div>
</article>
</section>
