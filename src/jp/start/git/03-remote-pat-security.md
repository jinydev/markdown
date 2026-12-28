---
layout: docs
title: "7.3 リモートリポジトリ（GitHub）連携と PAT セキュリティ認証"
section: 内蔵 Git ソース管理
version: MarkSketch v1.1.1
---

# 7.3 リモートリポジトリ（GitHub）連携と PAT セキュリティ認証

GitHub のリモートリポジトリと連携すると、**macOS・Windows** の複数端末間で Markdown 文書と板書履歴を安全にバックアップ・同期できます *(iPad・iPhone はローカル Git バージョン管理中心、Android はクラウド SAF 同期を推奨)*。

GitHub 連携が初めての方でも、以下の手順に沿って進めれば **2分以内** に設定を完了できます。

---

{% include manual_figure.html lang="jp" key="integrated_studio" %}

<section class="ms-doc-section" markdown="1">
## なぜ GitHub パスワードではなく「トークン（PAT）」を使うのか

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="なぜ GitHub パスワードではなく「トークン（PAT）」を使うのか" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

GitHub はセキュリティポリシー上、通常のログインパスワードを Git クライアント（HTTPS Push / Pull）で直接使用することを禁止しています。代わりにアプリ専用の鍵となる **Personal Access Token（PAT）** を GitHub で発行し、MarkSketch へ登録します。

| トークン種別 | 先頭文字列 | 権限範囲 | おすすめの対象 |
| :--- | :--- | :--- | :--- |
| **Classic トークン** *(初心者におすすめ)* | `ghp_...` | 自分の全 GitHub リポジトリ（公開・非公開） | 複数の文書リポジトリを手軽にすぐ連携したい場合 |
| **Fine-grained トークン** *(高度なセキュリティ)* | `github_pat_...` | 指定した特定リポジトリのみ許可 | 特定のプロジェクト1〜2件だけに最小権限を付与したい場合 |

> **初めて設定される方へ**：最も手順が少なく迷いにくい **方法 A（Classic トークン）** をおすすめします。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 1. GitHub でトークン（PAT）を発行する

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="STEP 1. GitHub でトークン（PAT）を発行する" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

まず **環境設定（`⌘,` / 設定） → `GitHub・Git` 共通タブ（`v1.1.1`）** を開くか、左サイドバーの **Git アイコン（ソース管理）** 上部にある **リモート連携アイコン** をクリックして設定ウィンドウを開きます。

> **共通 `GitHub・Git` 設定タブ（`v1.1.1`）**：環境設定の `GitHub・Git` タブに PAT と既定コミット作成者を1回登録しておけば、登録済みのすべてのワークスペースで共通利用してすぐ Push / Pull できます。

</div>

<article class="ms-doc-article" markdown="1">
### 方法 A：初心者におすすめ — Classic トークン1分発行（`ghp_...`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="方法 A：初心者におすすめ — Classic トークン1分発行（ghp_...）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. MarkSketch 設定画面上部の **「GitHub ブラウザログイン後にトークンを発行（repo 権限）」** リンクをクリックします。
   - *(Windows では **「Classic PAT 発行を開く」** ボタンをクリックします。)*
   - 直接アクセスリンク：[GitHub Classic トークン発行ページを開く](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo)
2. ブラウザが開いたら GitHub アカウントでサインインします *(2段階認証が有効な場合は認証コードを入力します)*。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. ページが開くと以下の項目が **自動入力された状態** になっています。
   - **Note（トークンメモ）**：`MarkSketch Mac` または `MarkSketch`
   - **Select scopes（権限）**：**`repo`** にあらかじめチェック済み *(プライベートリポジトリを含む読み書き権限)*
4. **Expiration（有効期限）** を希望の期間に設定します *(例：`90 days`、`1 year`、または `No expiration`)*。
5. ページ最下部までスクロールし、緑色の **`Generate token`** ボタンをクリックします。
6. 画面に生成された **`ghp_`** から始まる長い文字列の横にある **コピーアイコン** をクリックしてクリップボードへコピーします。
{: start="3"}

> **ご注意ください**：発行されたトークンはセキュリティ上、**生成直後の画面で一度しか表示されません**。タブを閉じたり再読み込みしたりすると二度と確認できないため、必ずその場でコピーして STEP 2 へ進んでください *(誤って閉じた場合は既存トークンを削除し、新しく発行し直してください)*。

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 方法 B：特定リポジトリのみ許可 — Fine-grained トークン発行（`github_pat_...`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="方法 B：特定リポジトリのみ許可 — Fine-grained トークン発行（github_pat_...）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

特定の1〜2リポジトリだけにアクセス権を限定したい場合に使用します。

1. MarkSketch 設定画面上部の **「Fine-grained トークン発行」** リンクをクリックします。
   - 直接アクセスリンク：[GitHub Fine-grained トークン発行ページを開く](https://github.com/settings/personal-access-tokens/new)
2. **Token name** に `MarkSketch` など分かりやすい名前を入力し、**Expiration（有効期限）** を選択します *(初期値は `7 days` のため、`90 days` または `Custom` で余裕を持たせることをおすすめします)*。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. **Repository access** で **`All repositories`** または **`Only select repositories`** を選び、連携するリポジトリを指定します。
4. 下部 **Permissions** ボックス右上の **`+ Add permissions`** ボタンをクリックします *(初期状態は `Repositories 0` のため必ず手動追加してください)*。
5. 一覧から **`Contents`** にチェックを入れ、追加された **`Contents`** の右側ドロップダウンを **`Read and write`** に変更します *(この際 `Metadata` は自動で `Read-only` として追加されます)*。
6. ページ最下部の **`Generate token`** をクリックし、発行された **`github_pat_...`** 文字列をコピーします。
{: start="3"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 2. MarkSketch へトークンを貼り付けてアカウント自動検証

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="STEP 2. MarkSketch へトークンを貼り付けてアカウント自動検証" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

環境設定の共通 GitHub・Git タブに暗号化登録した PAT で全リポジトリを Push・Pull でき、リモート URL のクリックで標準ブラウザから GitHub をすぐ開けます。

1. MarkSketch の **GitHub サインイン・リモートリポジトリ設定** ウィンドウへ戻ります。
2. **`Personal Access Token (PAT)`** 入力欄に、先ほどコピーしたトークン（`ghp_...` または `github_pat_...`）を貼り付けます。
   - 入力欄右側の表示切替アイコンをクリックすると、トークンが正しく貼り付いているか目視確認できます。
   - **`GitHub ユーザー名` 欄は空欄のままで問題ありません**。下の検証ボタンを押すと自動入力されます。
3. **「GitHub サインイン＆権限確認」** ボタンをクリックします。
4. 数秒後に認証完了（緑表示）となり、以下の項目が **自動で入力・取得** されます。
   - **GitHub ユーザー名** の自動入力
   - **既定コミット作成者名／メールアドレス** の自動入力 *(未入力の場合)*
   - **権限ステータスの確認**（`repo` または `Fine-grained` 書き込み権限の有無）
   - **自分の GitHub リポジトリ一覧** の自動取得

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 3. リモートリポジトリ（`origin`）接続＆実接続テスト

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="STEP 3. リモートリポジトリ（origin）接続＆実接続テスト" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

まだ GitHub 上にリポジトリを作成していない場合は、先に [github.com/new](https://github.com/new) で新規リポジトリ（公開または非公開）を作成しておいてください。

1. **リモートリポジトリ URL（`origin`）** を指定する：
   - **最も簡単な方法（リポジトリ選択）**：サインイン成功後に表示される **「自分の GitHub リポジトリ」** メニューから接続先を選ぶと HTTPS URL が自動入力されます。
   - **直接入力する方法**：GitHub リポジトリ画面の緑色 **`<> Code` → `HTTPS`** タブからコピーした URL（例：`https://github.com/username/my-notes.git`）を貼り付けます。
   - *(ヒント：`git@github.com:...` のような SSH URL を貼り付けた場合は **「SSH URL を HTTPS へ変換」** ボタンが表示され、ワンクリックで変換できます。)*
2. **「実接続テスト（HTTPS ＋ 権限確認）」** ボタンをクリックし、リポジトリへのアクセスと書き込み権限が正常か確認します。
3. 下部の **コミット作成者情報（`user.name` / `user.email`）** を確認し、右下の青い **「暗号化して保存」** をクリックすれば設定完了です。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 4. 日常の同期操作：Pull ＆ Push

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="STEP 4. 日常の同期操作：Pull ＆ Push" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

設定が完了すれば、ターミナルコマンドを使わずにボタン操作だけで同期できます。

- **Pull（リモート変更の取得）**：他端末で編集した内容を取り込む際は上部 **Pull** ボタンを押します。履歴が分岐して手動確認が必要な場合はわかりやすい案内が表示されます。
- **Commit ＆ Push（リモートへバックアップ）**：変更ファイルをステージング（`+`）してコミットメッセージを入力し **Commit** した後、上部 **Push** ボタンを押すと GitHub へ即座に反映されます *(初回プッシュ時はアップストリームブランチも自動設定されます)*。
- **同期ステータスバッジ**：上部ブランチバーの **`↑N`**（未プッシュのコミット数）と **`↓N`**（未取得のコミット数）で同期状況を一目で把握できます。
- **外部ブラウザで GitHub リポジトリを直接開く（`v1.1.1`）**：Git サイドバーに表示された **`github.com/...` リモート URL** をクリックするか、ファイルエクスプローラーで GitHub 連携済みワークスペースルートを右クリックして **「GitHub — 既定のブラウザで開く」** を選ぶと、OS 標準ブラウザでコミット履歴・Issue・PR を即座に開けます（プライベートリポジトリのブラウザログインセッションもそのまま活用可能）。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## セキュリティの保護方式（AES-256-GCM・DPAPI）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="セキュリティの保護方式（AES-256-GCM・DPAPI）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **作業フォルダおよび `.git/config` への平文保存を一切禁止**：登録した PAT が Markdown 作業フォルダや `.git/config` に平文で書き込まれることは決してないため、リポジトリを公開・共有してもトークンが漏洩しません。
- **macOS**：アプリ専用の非公開セキュリティファイル（所有者限定権限 `0600`）に **AES-256-GCM** で暗号化保管され、Push / Pull 実行時のみメモリ上で一時復号して HTTPS 認証を行います。
- **Windows**：現在の Windows ユーザーアカウントでのみ復号可能な **Windows DPAPI** 暗号化ストレージへ保管され、導入済みの `git.exe` と安全に連携します。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## よくある質問とトラブルシューティング（FAQ）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="よくある質問とトラブルシューティング（FAQ）" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Q1. `401 Bad credentials` または認証失敗エラーが出ます。

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="Q1. 401 Bad credentials または認証失敗エラーが出ます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 通常の GitHub パスワードを入力しているか、トークンコピー時に前後へ空白文字が混入しているか、トークンの有効期限が切れています。
- STEP 1 に戻って新規トークンを発行し、再度貼り付けて **「GitHub サインイン＆権限確認」** を実行してください。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q2. サインインは成功するのに `Push` 時に `403 Permission denied` エラーが出ます。

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Q2. サインインは成功するのに Push 時に 403 Permission denied エラーが出ます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- トークンにリポジトリの **書き込み権限** が不足しています。
  - **Classic トークン**：発行時に **`repo`** にチェックが入っているか確認してください。
  - **Fine-grained トークン**：**Repository access** が `All repositories` または対象リポジトリを含んでいるか、また **Permissions → `+ Add permissions`** から **`Contents`** を追加して **`Read and write`** に設定しているか確認してください（`Repositories 0` のままだとサインインは通っても Push 時に `403` エラーとなります）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q3. `git@github.com:username/repo.git` を入力したら接続できません。

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Q3. git@github.com:username/repo.git を入力したら接続できません。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- MarkSketch は面倒な SSH 鍵管理なしで誰でもすぐ使えるよう **HTTPS ＋ PAT 認証** を採用しています。
- `https://github.com/username/repo.git` 形式で入力するか、入力欄の下に表示される **「SSH URL を HTTPS へ変換」** ボタンをクリックしてください。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q4. 発行したトークンを紛失した、または別の PC で再設定したいです。

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Q4. 発行したトークンを紛失した、または別の PC で再設定したいです。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 既存トークンの文字列は再表示できません。GitHub の **Settings → Developer settings → Personal access tokens** から新しいトークンを発行して設定し、不要になった旧トークンは削除（`Delete` / `Revoke`）して安全に管理してください。

[← 前へ：7.2 コミット・スナップショット復元・ブランチ]({{ '/jp/start/git/02-commits-snapshots-branches.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：8.1 AI API キー・ローカル LLM とセキュリティ設定 →]({{ '/jp/start/ai/01-api-keys-security.html' | relative_url }})

</div>
</div>
</article>
</section>
