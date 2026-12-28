---
layout: docs
title: "8.2 ストリーミング AI チャット・5種ロール・Confirm Diff 協業"
section: BYOK AI アシスタント
version: MarkSketch v1.1.1
---

# 8.2 ストリーミング AI チャット・5種ロール・Confirm Diff 協業（`⌥⌘A`）

{% include manual_figure.html lang="jp" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. プラットフォーム別の AI 協業画面と主要機能

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="1. プラットフォーム別の AI 協業画面と主要機能" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS（`⌥⌘A` 右パネル）・iPad / iPhone（上部 AI ボタン）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS（⌥⌘A 右パネル）・iPad / iPhone（上部 AI ボタン）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **リアルタイムストリーミング応答＆ライブモデル切替**：回答が1文字ずつ即座にストリーミング表示され、パネル上部のドロップダウンから設定画面を開かずにクラウド／ローカルモデルをリアルタイムで切り替えられます。
- **5種の専門家ロールプリセット**：**一般編集者・テクニカルライター・ブログ編集者・校正／翻訳者・講義設計者** から、文書の目的に最適な役割を選べます。
- **3段階のコンテキスト範囲＆参照 `.md` 文書添付**：選択ブロック／現在文書全体／自由質問の範囲指定に加え、ワークスペース内の **別 `.md` ファイルを参照資料として追加添付** し、正確な文脈を伝えられます。
- **3つの安全な反映モード**：**カーソル下へ挿入・文書末尾へ追加・行単位 Confirm Diff 置換** に対応しています。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows（`Ctrl+Shift+A` 右スライドドロワー）＆ Android（その他 → AI 協業）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows（Ctrl+Shift+A 右スライドドロワー）＆ Android（その他 → AI 協業）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 現在開いている文書本文をもとに、要約・推敲・英訳・講義アウトラインなどのプリセットや自由プロンプトを実行し、内容を確認してから安全に文書へ挿入できます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 選択ブロックの文脈をもとに質問する

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_hero.jpg' | relative_url }}" alt="2. 選択ブロックの文脈をもとに質問する" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. 上部の AI アイコンをクリック、またはショートカット **`⌥⌘A`** で **AI アシスタントパネル** を開きます。
2. Preview または Code エディター上で、推敲・整理したい段落・リスト・コードブロックをドラッグ選択します。
3. AI パネル上部のコンテキスト範囲を **「選択ブロック」** にしておくと、選択文字数とプレビューが自動で紐付きます。
4. クイックアクションプリセットチップをクリックするか、下部入力欄へ自由に指示を入力します。

</div>

<article class="ms-doc-article" markdown="1">
### 5種のクイックアクションプリセット

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="5種のクイックアクションプリセット" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **推敲**：不自然な表現を自然で読みやすい Markdown 文章へブラッシュアップ
- **要約**：長文の要点だけを箇条書きで簡潔に整理
- **英語翻訳**：自然な英文テクニカルドキュメント調へ翻訳

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **表に整理**：文章で羅列された比較項目や仕様を見やすい Markdown 表（`|`）へ構造化
- **テキスト → Mermaid 図解**：説明文をそのままオフライン Mermaid フローチャート／シーケンス図へ変換

{% include manual_figure.html lang="jp" key="integrated_studio" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 行単位 Confirm Diff 比較と安全な反映（誤上書き防止）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="3. 行単位 Confirm Diff 比較と安全な反映（誤上書き防止）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

5種の専門家ロールと複数 .md 参照で回答を受け取り、行単位の Confirm Diff 比較画面で承認した内容だけを安全に本文へ反映します。

AI が生成した文章が、ユーザーの確認なしに文書へ無断上書きされることはありません。

1. チャットカードでストリーミング完了後の提案内容をまず確認します。
2. **「カーソル下へ挿入」**、**「文書末尾へ追加」**、または **「Confirm Diff 置換」** の中から希望の反映方法を選択します。
3. **Confirm Diff ビュー** では削除される元の文章（赤）と新しく入る文章（緑）を行単位で並べて比較でき、承認したときだけ安全に反映されます。
4. 反映後も、統合元に戻す（**`⌘Z` / `Ctrl+Z`**）でいつでも直前の状態へ戻せます。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 内蔵 Git や外部 AI エージェントとの協業シナジー

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. 内蔵 Git や外部 AI エージェントとの協業シナジー" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **内蔵 Git「AI コミットメッセージ生成」**：Git パネル（`⌃⌘3`）で Diff を AI が解析し、的確なコミットメッセージを自動提案します（[7.2 コミットと AI メッセージ]({{ '/jp/start/git/02-commits-snapshots-branches.html' | relative_url }})）。
- **外部 AI コーディングエージェント ＋ 「再読み込み」（`⇧⌘R`）**：VS Code、Cursor、Claude Code などがローカルの `.md` ファイルを編集している間、MarkSketch をリアルタイム Preview・板書・発表ビューアーとして開いておき、オレンジ色の通知ドットが点いたら `⇧⌘R` で即座に最新版を反映できます。

---

[← 前へ：8.1 AI API キー・ローカル LLM とセキュリティ設定]({{ '/jp/start/ai/01-api-keys-security.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：8.3 デュアル画像／SVG 生成と6種スタイルガイド →]({{ '/jp/start/ai/03-image-svg-styles.html' | relative_url }})

</div>
</section>
