---
layout: docs
title: "3.2 保存・自動保存・編集ロック・再読み込み"
section: 文書編集と書式
version: MarkSketch v1.1.1
---

# 3.2 保存・自動保存・編集ロック・再読み込み（`⇧⌘R`）

MarkSketch はすべての文書を **ローカルフォルダまたはクラウド同期フォルダ内の純粋な `.md` ファイル** として保存します。独自データベースを持たないため、保存した瞬間から VS Code・Cursor・Git・iCloud・OneDrive のどこからでも最新内容を確認できます。

---

{% include manual_figure.html lang="jp" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. 標準の編集ロック（読み取り専用保護）モード

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. 標準の編集ロック（読み取り専用保護）モード" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

閲覧中の誤削除を防ぐ編集ロックと、同名ファイルの上書きを防ぐ自動連番保存（v1.1.1）が大切な文書を安全に保護します。

文書を読んだり、タブレットでスクロール・発表したりしているときに、誤って文字を消してしまったりソフトウェアキーボードが意図せず表示されたりするストレスを根本から防ぎます。

</div>

<article class="ms-doc-article" markdown="1">
### 閲覧は安全に、編集はワンクリックで

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="閲覧は安全に、編集はワンクリックで" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **既定の閲覧状態（読み取り専用）**：既存文書を開くと編集ロックがオンの状態で開くため、安心してスクロール・目次移動・検索・発表を行えます。
- **即座にロック解除（編集中）**：下部ステータスバーの **ロックピル**、上部／左側の **鍵アイコン**、または **`Ctrl+L`**（Windows・Android 外付けキーボード）を押すだけで編集モードに切り替わります。
- **再ロック時の自動保存**：編集を終えて再びロックをかけると、未保存の変更が自動的にディスクへ保存されます。
- *(新規作成直後の扱い)* `+` ボタンや左スワイプで新しく作成したばかりの文書は、すぐ書き始められるよう編集ロックが解除された状態で開きます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. インラインファイル名変更・手動保存・自動保存

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="2. インラインファイル名変更・手動保存・自動保存" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 上部タイトルバーでのインライン改名（`.md` 自動保護・`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="上部タイトルバーでのインライン改名（.md 自動保護・v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- デスクトップ左上の **ファイル名バッジ** をクリックすると、別ダイアログを開かずにその場でファイル名を変更できます。
- Markdown（`.md`）ファイルは編集入力欄で `.md` を自動的に隠し、確定時に `.md` を自動付与するため、拡張子を消してしまうミスを防げます。
- ファイル名を変更すると、同じフォルダ内にある対の **`.mkink` 板書ファイルも自動的にリネーム**されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 新規文書保存時の同名ファイル自動連番付与 — 上書き防止（`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="新規文書保存時の同名ファイル自動連番付与 — 上書き防止（v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 新規文書を初めて保存する際（`⌘S` / `Ctrl+S`、タイトルバー改名、エクスプローラー新規ファイル作成）、保存先フォルダに同じファイル名がすでに存在していても **既存ファイルを上書きせず、`ファイル名 2.md`、`ファイル名 3.md` のように連番を自動付与して保存**します。
- `Report 2026.md` のようにタイトル自体に年号が含まれる場合は `Report 2026 2.md` として年号を保持し、すでに `議事録.md` と `議事録 2.md` がある場合は自然に `議事録 3.md` と命名されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 手動保存と自動保存（Auto-Save）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_local_first_ecosystem.jpg' | relative_url }}" alt="手動保存と自動保存（Auto-Save）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **手動保存**：`⌘S` / `Ctrl+S`（別名で保存：`⇧⌘S` / `Ctrl+Shift+S`）。
- **プラットフォーム別の自動保存**（`⌘,` / 設定でオン・オフおよび間隔を調整可能）：
  - **macOS**：3秒〜60秒（既定 5 秒）周期の自動保存。下部ステータスバーに最終保存時刻を表示
  - **Windows**：入力停止後 0.9 秒のデバウンス自動保存
  - **iPad・iPhone**：入力停止後 1.2 秒のデバウンス自動保存および画面遷移時の自動保存
  - **Android**：入力停止後 1.5 秒のデバウンス自動保存および画面遷移時の自動保存

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 外部エディター・クラウド同期と連携する「再読み込み」（`⇧⌘R` / `Ctrl+Shift+R`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. 外部エディター・クラウド同期と連携する「再読み込み」（⇧⌘R / Ctrl+Shift+R）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

VS Code、Cursor、ターミナルでの Git Pull、あるいは他端末の iCloud Drive / OneDrive 同期によってディスク上のファイルが更新された際、安全に最新内容を取り込める機能です。

</div>

<article class="ms-doc-article" markdown="1">
### 自動変更検知と安全な反映

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="自動変更検知と安全な反映" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **オレンジ色の通知ドット**：外部からファイルが変更されると、上部の **「再読み込み」** ボタンにオレンジ色の通知ドットが自動点灯します。
- **再読み込みの実行（`⇧⌘R` / `Ctrl+Shift+R`）**：
  - ローカルに未保存の変更がなければ、ディスク上の最新 `.md`・`.mkink` 板書・画像を即座に再読み込みします。
  - 未保存の変更が残っている場合は、誤って上書きされないよう確認ダイアログを表示します。
  - macOS では再読み込み直前の状態も元に戻す履歴に残るため、必要に応じて **`⌘Z`** で復元できます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. スクリーンショット＆画像の自動保存（`./img/`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="4. スクリーンショット＆画像の自動保存（./img/）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- 編集画面にスクリーンショットやクリップボード画像を **`⌘V`（`Ctrl+V`）で貼り付ける**か、ツールバーの画像ボタン（`⇧⌘I`）から挿入すると、現在文書フォルダ配下の **`./img/`** にファイルが自動保存され、相対パス `![説明](./img/ファイル名.png)` が挿入されます。
- 画像保存フォルダ名やパス規則は、`⌘,` の環境設定からプロジェクト方針に合わせて変更できます。
- 本文に `![]()` と入力しておくと、クリックして画像ファイルをすぐ選択できるプレースホルダーカードが表示されます。

---

[← 前へ：3.1 Preview 直接編集・Code・1:1 分割同期]({{ '/jp/start/editing/01-editing-modes.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：3.3 集中ツール・コード折りたたみ・4種テーマ →]({{ '/jp/start/editing/03-focus-folding-themes.html' | relative_url }})

</div>
</section>
