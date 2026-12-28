---
layout: docs
title: "2.1 ワークスペース（Workspace）とファイルエクスプローラー"
section: ワークスペースとファイル管理
version: MarkSketch v1.1.1
---

# 2.1 ワークスペース（Workspace）とファイルエクスプローラー（`⌃⌘1` / `Ctrl+Shift+1`）

MarkSketch は独自データベースや特定クラウドサーバーに文書を閉じ込めない **ローカルファースト（Local-First）の Markdown アプリ**です。VS Code のように、ユーザーが指定したローカルフォルダやクラウド同期フォルダ内の **純粋な `.md` ファイルをそのまま開いて管理**できるため、他のエディター・Git・バックアップツールと常に 100% 互換性を保ちます。

---

{% include manual_figure.html lang="jp" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. プラットフォーム別のローカル・クラウドワークスペース構成

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="1. プラットフォーム別のローカル・クラウドワークスペース構成" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

macOS・Windows・iPad・iPhone・Android の5大プラットフォームでローカルフォルダや iCloud・OneDrive・Google Drive をそのまま連携し、.md と .mkink を同期します。

</div>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **マルチルートフォルダ登録**：`⇧⌘O` またはエクスプローラーの右クリックから、任意のローカルフォルダを個数制限なく登録できます（Security-Scoped Bookmark により永続保存）。
- **単独ファイル起動時のワークスペース自動登録提案（`v1.1.0`）**：Finder から `.md` や `.pdf` ファイルを直接開いた際、そのフォルダがワークスペース未登録であれば1回だけ登録するか確認します。承認すれば同じフォルダと配下の文書をサイドバーからそのまま探索できます *(登録済みフォルダでは重複確認しません)*。
- **クラウド同期連携**：**iCloud Drive**・OneDrive・Dropbox・Google Drive のローカル同期フォルダをそのままワークスペースとして登録できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **標準ドキュメント領域の自動作成**：`%USERPROFILE%\Documents\MarkSketch` が初期ワークスペースとして用意され、Windows エクスプローラーからの `.md` / `.markdown` / `.mkd` / `.pdf` 起動に対応します。
- **単独ファイル起動時のワークスペース自動登録提案（`v1.1.0`）**：未登録フォルダのファイルを開いた際に親フォルダをワークスペースに追加するか1回提案し、配下のフォルダや文書を途切れなく読み進められます。
- **OneDrive 自動検出**：`%OneDrive%\MarkSketch` フォルダが存在すると自動でワークスペースに登録され、`Ctrl+Shift+O` で任意のローカル／クラウドフォルダを無制限に追加できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad・iPhone（3つの保存領域）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad・iPhone（3つの保存領域）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1. アプリ内標準ドキュメント領域**：事前設定なしですぐ書き始められる標準スペース
- **2. 端末ローカル外部フォルダ**：「この iPad 内 / この iPhone 内」の外部フォルダを連携し、アプリ削除後もファイルを保持
- **3. iCloud Drive**：Mac・iPad・iPhone 間で `.md` 文書と `.mkink` 板書データを自動同期

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android（3つの保存領域・SAF）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android（3つの保存領域・SAF）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1. アプリ内標準ドキュメント領域（`MarkSketchDocs`）**：すぐに作成・管理できる標準スペース
- **2. 端末ローカルフォルダ**：Android 公式ファイルピッカー（SAF）で内部ストレージや SD カードのフォルダを登録（アプリ削除後も保持）
- **3. クラウドストレージ（Google Drive・OneDrive・Dropbox）**：クラウドフォルダの登録または単一ファイルの直接オープンに対応

> **ワークスペース解除時の安全保証**：ルートフォルダをワークスペース一覧から削除しても、実際のディスクやクラウド上のファイルは一切削除されず、アプリへの登録リンクのみが解除されます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 高速ファイル管理・モバイルスワイプ新規作成とフォルダ移動

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. 高速ファイル管理・モバイルスワイプ新規作成とフォルダ移動" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

v1.1.1 ファイルエクスプローラー Pro：サブフォルダ作成、ワークスペース内・間のドラッグ移動（.mkink 同伴移動）、.md 自動保護リネーム、Excel / CSV 右クリック挿入に対応しています。

</div>

<article class="ms-doc-article" markdown="1">
### 1. ファイル・フォルダの作成、移動、名前変更、削除（`v1.1.1` エクスプローラー Pro）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="1. ファイル・フォルダの作成、移動、名前変更、削除（v1.1.1 エクスプローラー Pro）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **選択フォルダ基準での新規ファイル／サブフォルダ作成**：ワークスペースルートまたは下位フォルダを選択した状態で右クリックするか、エクスプローラー上部の **新規ファイル／新規フォルダアイコン** をクリックすると、選択中のフォルダ内にファイルやサブフォルダ（`chapters/week01` のようなネストパスを含む）を即座に作成できます。
- **ワークスペース内・間のドラッグ＆ドロップ移動＆移動メニュー（`.mkink` 同伴同期）**：ファイルやフォルダを **同一ワークスペース内の別フォルダはもちろん、別のワークスペースへもドラッグ＆ドロップまたは右クリック「移動...」** で安全に移動できます。循環移動（親フォルダを自身の子フォルダへ移動）は自動でブロックされ、紐づく `.mkink` / `.pdf.mkink` 板書ファイルと開いているタブのパスまで自動更新されます。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`.md` 拡張子の自動保護リネーム＆複製**：Markdown ファイルの名前を変更する際、`.md` 拡張子を自動で隠して保存時に再付与するため、誤って拡張子を消す心配がありません。右クリック **「複製」** 時には `.mkink` 板書も一緒に複製されます。
- **クイックフィルター・4種ソート・隠しファイル切替・パスコピー**：ファイル名のリアルタイム絞り込み、4種の並び替え（名前昇順／降順・更新日時順・ファイル種別順）、隠しファイル表示切替、全展開／全折りたたみ、絶対パス／相対パスコピーに対応しています。
- **ワークスペースルート右クリック → GitHub リポジトリを直接開く（`v1.1.1`）**：GitHub リモート（`origin`）が接続されたワークスペースルートを右クリックし **「GitHub — 既定のブラウザで開く」** を選ぶと、OS 標準ブラウザで該当リポジトリを直接開けます（プライベートリポジトリのログインセッションもそのまま活用可能）。
- **Excel（`.xlsx`）／CSV ファイルの右クリック表挿入（`v1.1.1`）**：エクスプローラーで `.xlsx`、`.csv`、`.tsv` ファイルを右クリックすると、現在開いている Markdown 文書へ表として即座に挿入できます。
- **OS ファイルマネージャーで開く**：デスクトップでは右クリック → **Finder で表示（macOS）** または **エクスプローラーで開く（Windows）** から実際の保存先をすぐ確認できます。

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. 左スワイプでのクイック新規文書作成（iPad・iPhone・Android）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="2. 左スワイプでのクイック新規文書作成（iPad・iPhone・Android）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

モバイルやタブレットでは、`+` ボタンを押してファイル名を考える前にすぐアイデアを書き留められます。

1. ファイル／フォルダ一覧画面で **左へスワイプ**すると、空の新規文書エディターが即座に開きます（14インチ Android タブレットでは **分割モード** で自動起動）。
2. 内容の入力や板書を終えて戻る操作をすると、**保存ダイアログ**が表示されます。
3. 本文の **先頭 `#` 見出しがファイル名として自動提案**され、保存先フォルダ（アプリ内・ローカル・iCloud / Google Drive / OneDrive）を選んでワンタップで保存できます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 全体検索・ネイティブ画像ビューアー・PDF 読み取り専用ビューアー（`v1.1.0`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="3. 全体検索・ネイティブ画像ビューアー・PDF 読み取り専用ビューアー（v1.1.0）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

{% include manual_figure.html lang="jp" key="workspace_search" %}

</div>

<article class="ms-doc-article" markdown="1">
### ワークスペース全体検索（`⇧⌘F`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="ワークスペース全体検索（⇧⌘F）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- macOS では登録済みの全ワークスペースにある Markdown 本文を横断検索し、該当行へ一発でジャンプできます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 本文ネイティブ画像ビューアー（`10% 〜 500%`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="本文ネイティブ画像ビューアー（10% 〜 500%）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- macOS エクスプローラーで画像ファイル（`png`、`jpg`、`webp`、`heic`、`svg` など）をクリックすると、編集中の文書を維持したままネイティブ画像ビューアー（倍率スライダー・ピンチズーム・市松模様背景・**「文書に挿入」** ボタン）が開きます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### PDF 読み取り専用ビューアー＆`.pdf.mkink` 板書（全プラットフォーム対応・`v1.1.0`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="PDF 読み取り専用ビューアー＆.pdf.mkink 板書（全プラットフォーム対応・v1.1.0）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- ワークスペースのファイルツリーから `.pdf` ファイルをクリックすると、原本を変更しない読み取り専用ビューアーで即座に開き、`.pdf.mkink` マルチページ板書と 16:9 PDF 発表をすぐ開始できます。詳しくは [6.5 PDF 閲覧・`.pdf.mkink` 板書・PDF 発表]({{ '/jp/start/annotation/05-pdf-viewer-ink.html' | relative_url }}) をご覧ください。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← 前へ：1.3 30日間無料体験・プランと購入の復元]({{ '/jp/start/getting-started/03-plans-restore.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：2.2 マルチタブ・最近の履歴・クイックオープン →]({{ '/jp/start/workspace/02-multitab-quickopen.html' | relative_url }})

</div>
</article>
</section>
