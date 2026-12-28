---
layout: docs
title: "7.2 コミット・AI コミットメッセージ・スナップショット復元・ブランチ"
section: 内蔵 Git ソース管理
version: MarkSketch v1.1.1
---

# 7.2 コミット・AI コミットメッセージ・スナップショット復元・ブランチ

{% include manual_figure.html lang="jp" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. コミット作成と AI コミットメッセージ生成

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="1. コミット作成と AI コミットメッセージ生成" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Git パネル上部のコミットメッセージ欄に変更内容の要約を入力します（**macOS・Windows・iPad・iPhone** 共通対応）。
2. **AI コミットメッセージ自動提案（macOS・iPad・iPhone・Premium）**：**「AI メッセージ生成」** ボタンを押すと、現在のステージ（または作業ツリー）の Diff を AI が解析し、要点を押さえたコミットメッセージを自動生成します *(環境設定で AI API キーまたはローカル LLM の登録が必要)*。
3. **「コミット」**（Windows は **「ステージ＆コミット」**）ボタンをクリックしてスナップショットを記録します。
4. **作成者情報の自動処理**：macOS / iPadOS はリモート・認証設定の作成者情報または既定値（`MarkSketch User`）を使用し、Windows はローカルの `git config user.name / email` を使用します。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 過去コミットのスナップショット閲覧とワンクリック復元（macOS）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_snapshot_time.jpg' | relative_url }}" alt="2. 過去コミットのスナップショット閲覧とワンクリック復元（macOS）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

過去のコミットタイムラインをクリックして当時の原文を即座に確認し、ワンクリックで任意の時点のスナップショットへ安全に復元できます。

文書を大幅に書き換えたあとで以前の段落や全文が必要になった場合でも、タイムマシンのように安全に復元できます *(iPad・iPhone は最近のコミット履歴閲覧に対応)*。

1. Git パネル下部の **最近のコミット履歴** 一覧から確認したい過去コミットをクリックします。
2. **スナップショットビューアーシート** が開き、そのコミットで変更されたファイル一覧と、その時点の Markdown 原文全体を確認できます。
3. 内容を確認したうえで **「復元」** ボタンを押すと該当時点の内容へ安全に戻せ、復元直前の状態も元に戻す（`⌘Z`）で保護されます。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. ブランチ管理（切替・新規ブランチ作成 — macOS）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="3. ブランチ管理（切替・新規ブランチ作成 — macOS）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

長文原稿の改訂版や実験的な下書きを作成する際、原本（`main`）を汚さずに別ブランチで作業できます *(Windows・iPad・iPhone は現在のアクティブブランチ表示に対応)*。

- **ブランチ切替**：Git パネル上部のブランチドロップダウンから別のローカルブランチを選択して即座に切り替えます。
- **新規ブランチ作成**：ブランチメニューの **「新規ブランチを作成...」** からブランチ名（例：`draft/chapter2`）を入力すると、現在のコミットを基点に新ブランチを作成してそのまま切り替えます。
- 作業ツリーに競合の恐れがある未保存変更が残っている場合は、データ保護のため安全に案内を表示します。

---

[← 前へ：7.1 リポジトリ初期化・Diff・変更管理]({{ '/jp/start/git/01-init-diff-staging.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：7.3 リモート連携と PAT セキュリティ認証 →]({{ '/jp/start/git/03-remote-pat-security.html' | relative_url }})

</div>
</section>
