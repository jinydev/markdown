---
layout: docs
title: "4.2 Finder Quick Look・右クリック新規作成・OS 統合"
section: 生産性とシステム連携
version: MarkSketch v1.1.1
---

# 4.2 Finder Quick Look・右クリック新規作成・OS 統合

MarkSketch は OS と深く統合された純粋ネイティブアプリです。アプリ本体を起動していない状態でも、**Finder・Windows エクスプローラー・iOS ファイルアプリ** から Markdown 文書をそのままプレビュー・新規作成・編集できます。

---

{% include manual_figure.html lang="jp" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. macOS Finder Quick Look（`Space` キー即座プレビュー）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="1. macOS Finder Quick Look（Space キー即座プレビュー）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

macOS Finder で .md ファイルを選んで Space キーを押すだけで、アプリを起動せずに Markdown2・チャート・Mermaid・.mkink 板書まで鮮明にプレビューできます。

macOS 標準の Finder では `.md` ファイルで `Space` を押しても装飾なしのプレーンテキスト原文しか表示されません。MarkSketch の Quick Look 拡張機能を有効にすれば、Finder が高品質な Markdown ビューアーに早変わりします。

</div>

<article class="ms-doc-article" markdown="1">
### Finder 上でそのまま表示される要素

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="Finder 上でそのまま表示される要素" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **標準 Markdown ＋ Markdown2 拡張構文**：段組みカード（`:::columns`）、コールアウト強調ボックス、画像サイズ／配置、KaTeX 数式までそのままレンダリングされます。
- **100% オフライン Mermaid ダイアグラム**：コード文字列ではなく完成したベクター SVG 図として描画されます。
- **対の `.mkink` ライブ板書オーバーレイ**：文書上に書き込んだ蛍光ペンや矢印の手書きメモまで Finder プレビューに重ねて表示されます。
- **システムライト／ダークモード自動適応**：macOS の外観設定に合わせて見やすいテーマで自動レンダリングされます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 有効化の確認方法

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="有効化の確認方法" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- MarkSketch を1回起動するとシステムへ自動登録されます。もし Finder で従来のテキストプレビューが出る場合は、**macOS システム設定 → 一般 → ログイン項目と機能拡張 → クイックルック（Quick Look）** で **MarkSketch** がオンになっているかご確認ください。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Finder フォルダ右クリック「新規 Markdown 文書」＆既定アプリ登録

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="2. Finder フォルダ右クリック「新規 Markdown 文書」＆既定アプリ登録" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Markdown（`.md`）の既定エディターへワンクリック登録

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Markdown（.md）の既定エディターへワンクリック登録" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. MarkSketch の **`⌘,`（環境設定） → Finder・既定アプリ** タブを開きます。
2. **「MarkSketch を .md の既定アプリに設定」** をクリックすると、以降 Finder で任意の `.md` ファイルをダブルクリックした際にすぐ MarkSketch で開くようになります。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Finder フォルダの右クリックから新規 `.md` ファイルを直接作成

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Finder フォルダの右クリックから新規 .md ファイルを直接作成" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- macOS サービス（Services）連携により、Finder の任意のフォルダ上で **右クリック → サービス → `New Markdown Document (MarkSketch)`** を選ぶと、そのフォルダ内に新規 `.md` ファイルが作成され即座に MarkSketch の編集画面が開きます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Windows エクスプローラー＆モバイルファイルアプリ統合

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="3. Windows エクスプローラー＆モバイルファイルアプリ統合" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Windows 10 / 11（Microsoft Store・Standalone `.exe`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows 10 / 11（Microsoft Store・Standalone .exe）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- インストールと同時に `.md`・`.markdown`・`.mkd` ファイルの関連付けが自動登録され、エクスプローラーからダブルクリックで即座に開けます。
- `%OneDrive%\MarkSketch` フォルダを自動検出し、ワンクリックでワークスペースへ連携できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad・iPhone ファイルアプリ＆Android ファイルマネージャー

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad・iPhone ファイルアプリ＆Android ファイルマネージャー" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- iOS / iPadOS の **ファイルアプリ（Files）** や Android ファイルマネージャーで `.md` ファイルをタップまたは **「MarkSketch で開く」** を選択すると、元の保存パスのまま MarkSketch で開いて直接編集・保存できます。

[← 前へ：4.1 コマンドパレットとワークスペース全体検索]({{ '/jp/start/productivity/01-command-palette-search.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：4.3 環境設定・8言語・全ショートカット一覧 →]({{ '/jp/start/productivity/03-settings-shortcuts.html' | relative_url }})

</div>
</div>
</article>
</section>
