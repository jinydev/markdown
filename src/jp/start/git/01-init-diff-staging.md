---
layout: docs
title: "7.1 リポジトリ初期化・Diff・変更管理"
section: 内蔵 Git ソース管理
version: MarkSketch v1.1.1
---

# 7.1 リポジトリ初期化・Diff・変更管理

{% include manual_figure.html lang="jp" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. Git パネルを開く（`⌃⌘3` / `Ctrl+Shift+3`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="1. Git パネルを開く（⌃⌘3 / Ctrl+Shift+3）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **macOS（`⌃⌘3`）・Windows（`Ctrl+Shift+3`）**：左ミニレールの **ブランチアイコン** をクリックして内蔵 Git ソース管理ドロワーを開きます。
- **iPad・iPhone**：エクスプローラー／ツールバーの Git メニューから内蔵 Git ソース管理シートを開きます *(Android はクラウド SAF 同期中心)*。
- 複数のワークスペースを登録している場合、アクティブなワークスペースの Git リポジトリ状態と変更ファイル件数をリアルタイムで確認できます。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 新規 Git リポジトリの初期化（`git init` — macOS・iPad・iPhone）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="2. 新規 Git リポジトリの初期化（git init — macOS・iPad・iPhone）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

まだ Git リポジトリではないワークスペースフォルダを選択すると、**「Git リポジトリを初期化」** 案内が表示されます *(Windows は既存の Git リポジトリフォルダを自動認識します)*。
- **「Git リポジトリを初期化」ボタンをクリック**：既定ブランチ `main` でリポジトリを作成し、不要な OS 一時ファイル（`.DS_Store`、`._*`、`Thumbs.db`）を自動除外する `.gitignore` を同時に生成します。
- **`.mkink` 板書ファイルの追跡オプション**：
  - **チェックを外す（除外）**：`.gitignore` に `*.mkink` を追加し、チームリポジトリには純粋な `.md` 原稿のみを記録します。
  - **チェックを入れる（追跡）**：板書ファイル（`.mkink`）も一緒にバージョン管理します。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 変更ファイルバッジとインライン Diff ビューアー

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="3. 変更ファイルバッジとインライン Diff ビューアー" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

M・A・U・D カラーバッジとインライン Diff ビューアーで追加・削除された文章を視覚的に確認し、ファイル単位でステージングや取り消しを行えます。

- **ステータスバッジ**：ファイルエクスプローラーおよび Git パネル一覧に、各ファイルの状態が色分けバッジで表示されます。
  - **`M`（変更済み）**：既存の追跡ファイルが編集された状態
  - **`A`（追加済み）**：新規ファイルがステージ領域へ追加された状態
  - **`U`（未追跡）**：まだ Git に登録されていない新規ファイル
  - **`D`（削除済み）**：追跡中だったファイルが削除された状態
- **インライン Diff ビューアー（macOS・iPad・iPhone）**：変更一覧からファイルをクリックすると、追加された行（**`+` 緑色**）と削除された行（**`-` 赤色**）を行単位で鮮明に比較できます。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. ステージング・アンステージング・変更の破棄（元に戻す）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_05_git_export.jpg' | relative_url }}" alt="4. ステージング・アンステージング・変更の破棄（元に戻す）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **ステージング（`+`）**：macOS・iPad・iPhone ではファイル単位の選択ステージングと一括ステージングに対応し、Windows では **「ステージ＆コミット」** で全変更をまとめてステージング・コミットできます。
- **アンステージング（`-`）**：ステージ済みのファイルを再び作業ツリーの変更一覧へ戻します。
- **変更の破棄（元に戻す — macOS）**：編集したファイルの変更を直前のコミット時点へ戻します（未追跡の新規ファイルは確認後にゴミ箱へ安全に移動）。

---

[← 前へ：6.5 PDF 閲覧・.pdf.mkink 板書・PDF 発表]({{ '/jp/start/annotation/05-pdf-viewer-ink.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：7.2 コミット・スナップショット復元・ブランチ →]({{ '/jp/start/git/02-commits-snapshots-branches.html' | relative_url }})

</div>
</section>
