---
layout: docs
title: "7.3 GitHub リモート連携と PAT トークン発行・設定ガイド"
---

# 7.3 GitHub リモート連携と PAT トークン発行・設定ガイド

MarkSketch を GitHub と連携すると、**macOS・Windows** 間で Markdown 文書を安全にバックアップ・同期できます。初めて GitHub 連携を設定する方でも、以下の手順に沿って **約 2 分** で完了できます。

---

{% include manual_figure.html lang="jp" key="integrated_studio" %}

## なぜパスワードではなく PAT（トークン）が必要なのですか？

GitHub のセキュリティ方針により、通常のアカウントパスワードでは Git HTTPS の Push / Pull ができません。代わりにアプリ専用の鍵である **Personal Access Token（PAT）** を発行し、MarkSketch に一度だけ登録します。

| トークンの種類 | 先頭文字列 | 権限範囲 | おすすめの用途 |
| :--- | :--- | :--- | :--- |
| **Classic トークン** *（初心者おすすめ）* | `ghp_...` | すべてのリポジトリ（公開・非公開） | 複数の文書リポジトリを手軽に連携したい場合 |
| **Fine-grained トークン** *（最小権限）* | `github_pat_...` | 指定したリポジトリのみ | 特定のリポジトリだけに権限を限定したい場合 |

---

## STEP 1. GitHub で PAT トークンを発行する

MarkSketch 左側の **Git サイドバー** を開き、上部の **リモート / GitHub サインイン設定** ボタンをクリックします。

### 方法 A：初心者おすすめ — Classic トークン（`ghp_...`）

1. 設定画面の **`GitHub にサインインしてトークン作成 (repo)`** リンクをクリックします。
   - 直接リンク：[GitHub Classic トークン作成ページ](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo)
2. ブラウザで GitHub にサインインします（2要素認証を含む）。
3. **Note** と **`repo`** チェックボックスが自動入力されていることを確認します。
4. **Expiration（有効期限）** を選択します（例：`90 days` または `No expiration`）。
5. ページ下部の緑色ボタン **`Generate token`** をクリックし、表示された **`ghp_...`** をすぐにコピーします。

> ⚠️ **注意：** トークンは**発行直後の画面に一度だけ**表示されます。ページを閉じると再表示できないため、必ずすぐにコピーして MarkSketch に貼り付けてください。

### 方法 B：特定リポジトリ限定 — Fine-grained トークン（`github_pat_...`）

1. 設定画面の **`Fine-grained トークン`** リンク（[作成ページ](https://github.com/settings/personal-access-tokens/new)）を開きます。
2. **Token name** と **Expiration**（初期値は `7 days` のため `90 days` 等を推奨）を設定し、**Repository access** で **`All repositories`** または **`Only select repositories`** を選びます。
3. 下部の **Permissions** ボックス右上にある **`+ Add permissions`** ボタンをクリックします *（初期状態は `Repositories 0` のため必ず追加が必要です）*。
4. 一覧から **`Contents`** にチェックを入れ、追加された **`Contents`** の権限を **`Read and write`** に変更します（`Metadata` は自動で `Read-only` になります）。
5. **`Generate token`** を押し、表示された **`github_pat_...`** をコピーします。

---

## STEP 2. MarkSketch でトークンを検証する

1. MarkSketch の設定画面に戻り、**Personal Access Token (PAT)** 欄にトークンを貼り付けます（ユーザー名欄は空欄のままで構いません）。
2. **`サインインして権限を確認`** ボタンをクリックします。
3. 検証に成功すると、**GitHub ユーザー名**・**コミット作成者情報**・**自分のリポジトリ一覧** が自動で読み込まれます。

---

## STEP 3. リモートリポジトリ（`origin`）接続と接続テスト

1. **マイ GitHub リポジトリ** のドロップダウンから接続先を選ぶか、`https://github.com/username/my-notes.git` のような **HTTPS URL** を貼り付けます。
   - *（`git@github.com:...` の SSH URL を貼った場合は、表示される HTTPS 変換ボタンでワンクリック変換できます）*
2. **`実際の接続テスト (HTTPS + 権限確認)`** をクリックして通信と書き込み権限を確認します。
3. 右下の **`暗号化して保存`** をクリックして完了です。

---

## STEP 4. 日常の同期とセキュリティ

- **Pull / Push**：Git パネル上部の **Pull**・**Push** ボタンで同期でき、ブランチバーの **`↑N` / `↓N`** バッジで未同期コミット数を確認できます。
- **暗号化保管**：PAT は作業フォルダや `.git/config` には一切平文保存されず、**macOS は AES-256-GCM（権限 `0600`）**、**Windows はユーザー専用 DPAPI** で安全に暗号化されます。

---

## よくあるトラブル（FAQ）

- **401 認証エラー**：通常パスワードではなく PAT を貼り付けたか、前後に空白が入っていないか、有効期限切れでないか確認してください。
- **403 Push 拒否エラー**：Classic は **`repo`** チェック、Fine-grained は対象リポジトリ選択と **`+ Add permissions` → `Contents: Read and write`** の追加が必要です（`Repositories 0` のままだと `403` になります）。
- **トークンを忘れた場合**：GitHub の *Settings → Developer settings → Personal access tokens* で古いトークンを削除し、新しく発行してください。

---

次へ：[8.1 API キーとローカル LLM の安全設定 →]({{ '/jp/start/ai/01-api-keys-security.html' | relative_url }})
