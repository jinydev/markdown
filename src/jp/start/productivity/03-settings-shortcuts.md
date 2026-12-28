---
layout: docs
title: "4.3 環境設定・8言語リアルタイム切替・全ショートカット一覧"
section: 生産性とシステム連携
version: MarkSketch v1.1.1
---

# 4.3 環境設定・8言語リアルタイム切替・全ショートカット一覧

{% include manual_figure.html lang="jp" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. 環境設定（`⌘,` / 設定） — 6タブ体系＆8言語リアルタイム切替（`v1.1.1`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_06_ai_global.jpg' | relative_url }}" alt="1. 環境設定（⌘, / 設定） — 6タブ体系＆8言語リアルタイム切替（v1.1.1）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

macOS の環境設定（`⌘,`）は共通の **`GitHub・Git`** タブを含む6つの専用タブで体系化されており、**日本語・英語・韓国語・中国語（簡体字）・中国語（繁体字）・ドイツ語・フランス語・スペイン語の8言語** をアプリ再起動なしでリアルタイム切替（UI・ウェルカムガイド・Finder 拡張に同時反映）できます。

</div>

<article class="ms-doc-article" markdown="1">
### 1. 一般・画像タブ

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="1. 一般・画像タブ" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **言語選択（8言語リアルタイム切替）**・**4種エディトリアルテーマ**（`Paper Light`、`Midnight Dark`、`Warm Sepia`、`GitHub Clean`）・**フォントサイズ**（`13pt 〜 26pt`）
- **自動保存（Auto-Save）**：プラットフォーム別最適間隔（**macOS** 3〜60秒・既定5秒／**Windows** 0.9秒／**iPad・iPhone** 1.2秒／**Android** 1.5秒）
- **画像保存パス設定（macOS）**：貼り付け・ドラッグ・AI 生成画像の相対／絶対パスおよびフォルダ名設定（既定 `./img/`）
- **編集ロック＆スタイラスパームリジェクション**：標準の読み取り専用ロックおよび **Apple Pencil（iPad）**・**Surface Pen（Windows）**・**S-Pen（Android）** 専用トグル

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Finder・既定アプリタブ（macOS）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="2. Finder・既定アプリタブ（macOS）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`.md` 既定アプリ関連付け**：Finder で Markdown ファイルをダブルクリックした際に MarkSketch で直接開くよう登録します。
- **Finder Quick Look＆右クリック新規作成拡張**：スペースバープレビュー（`MarkSketchQuickLook`）と右クリック「新規 Markdown 文書」拡張の有効状態を確認できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. AI・ローカル LLM タブ

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="3. AI・ローカル LLM タブ" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **BYOK API キー暗号化保管**：Gemini（`gemini-3.5-flash-lite` / `gemini-nano-banana-3`）、OpenAI（`gpt-4o-mini` / `gpt-4.1` / `gpt-image-1`）、Custom OpenAI 互換ローカル LLM（Ollama / LM Studio）のキーを OS ネイティブ暗号化（**Apple CryptoKit AES-256-GCM**・**Windows DPAPI**・**Android AES-256-GCM**）で保管し、ライブモデル一覧を取得します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. 画像スタイルガイドタブ（macOS）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="4. 画像スタイルガイドタブ（macOS）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- AI 挿絵・図解生成時に一貫した画風・背景・配色・フォント規則を適用するスタイルガイドテンプレートと、クラウド／SVG デュアルエンジン設定を管理します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. GitHub・Git 共通タブ（`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="5. GitHub・Git 共通タブ（v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- すべてのワークスペースで共通利用できる **GitHub Personal Access Token（PAT）**（AES-256-GCM / Windows DPAPI 暗号化保管）、GitHub アカウント検証、既定のコミット作成者（`user.name` / `user.email`）を一元管理します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. アプリ情報・自動アップデート通知・お問い合わせ（`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/changelog/changelog_v111_hero.jpg' | relative_url }}" alt="6. アプリ情報・自動アップデート通知・お問い合わせ（v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **公式サイト連動の自動アップデート確認**：`mark.jiny.app/version.json` を定期的に確認し、新バージョンが公開されると上部アップデート通知バナーが表示され、下部ステータスバーのバージョンバッジが **グレーから赤背景・白文字へ点滅** します。アプリ情報タブからいつでも手動 **「アップデートを確認」** を実行できます。
- **メンバーシップ＆公式問い合わせ窓口**：30日間無料体験・Basic / Pro / Premium・買い切りプランの状態確認、購入の復元、公式サポートメール **`support@jiny.app`** へのリンクを備えています。
- **書式ツールバーのホバーツールチップ（`v1.1.1`）**：書式ツールバーのすべてのボタンにカーソルを合わせる（モバイルでは長押し）と、機能名とショートカットがツールチップで即座に表示されます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. プラットフォーム別 全ショートカット一覧

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="2. プラットフォーム別 全ショートカット一覧" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

{% include manual_figure.html lang="jp" key="command_palette" %}

{% include manual_figure.html lang="jp" key="quick_open" %}

</div>

<article class="ms-doc-article" markdown="1">
### 2.1 ファイル・タブ・高速移動・保存・検索

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_shortcuts.jpg' | relative_url }}" alt="2.1 ファイル・タブ・高速移動・保存・検索" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **新規 Markdown 文書／読み取りモード `+` 即新規タブ／タブを閉じる（`v1.0.4`）**：上部タブバー **`+`** ボタン（全プラットフォーム共通 — 読み取り専用状態でも即編集可能な新タブを生成・iPhone / iPad 常時表示）・`⌘N`・`⌘T`・`⌘W`（Mac・iPad）・`Ctrl+N`・`Ctrl+T`・`Ctrl+W`（Windows）・`Ctrl+N`（Android）
- **タブ並び替え（`v1.0.4`）**：タブの **ドラッグ＆ドロップ**（iPad・iPhone 長押しドラッグ／Windows マウスドラッグ＆右クリックで左右移動・他タブを閉じる／Android ドラッグ）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **開いているタブの高速切替（`v1.0.4`）**：**`⌘+←` / `⌘+→`**（Mac・iPad 外付けキーボード）・**`Ctrl+←` / `Ctrl+→`**（Windows・Android 外付けキーボード / DeX）・**2本指左右スワイプ**（iPhone・iPad・Android タッチ）
- **キーボードでの文書スクロール（`v1.0.4`）**：読み取り専用・板書モード（Preview・Code 共通）で **`↑`/`↓`/`←`/`→`**（上下および左右拡張余白スクロール）・**`PageUp`/`PageDown`**・**`Home`/`End`**・**`Space`/`Shift+Space`** *(macOS 板書モードの `Space+ドラッグ` パンは維持)* ／編集中カーソル維持スクロール（Preview・Code・分割共通）：**`Ctrl+↑`/`↓`**（Windows・Android）・**`⌘+↑`/`↓`**・**`⌥⌘↑`/`↓`** および `PageUp`/`PageDown`（Mac・iPad 外付けキーボード）
- **クイックファイルオープン（Fuzzy）／コマンドパレット（`>`・`#`）**：`⌘P` / `⇧⌘K`（Mac）
- **ファイルを開く**：`⌘O`（Mac）・`Ctrl+O`（Windows）
- **ワークスペースにフォルダ追加**：`⇧⌘O`（Mac）・`Ctrl+Shift+O`（Windows）・エクスプローラー `+ フォルダ`（Android）
- **保存／別名で保存**：`⌘S` / `⇧⌘S`（Mac）・`Ctrl+S` / `Ctrl+Shift+S`（Windows）・`Ctrl+S`（Android）
- **ディスクから再読み込み（外部変更の反映）**：`⇧⌘R`（Mac）・`Ctrl+Shift+R`（Windows）・引っ張って更新（モバイル）
- **元に戻す／やり直し**：`⌘Z` / `⇧⌘Z`（Mac）・`Ctrl+Z` / `Ctrl+Y`（Windows）・`Ctrl+Z` / `Ctrl+Shift+Z`（Android）
- **文書内検索＆置換**：`⌘F`（Mac）・`Ctrl+F`（Windows）
- **ワークスペース全体検索**：`⇧⌘F`（Mac）
- **環境設定を開く**：`⌘,`（Mac）・上部 設定アイコン（Windows・iPad・iPhone・Android）

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2.2 書式・編集・コピー／貼り付け・リンク移動

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="2.2 書式・編集・コピー／貼り付け・リンク移動" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **書式付きコピー（HTML＋RTF＋平文）／スマート貼り付け（HTML→GFM）**：`⌥⌘C` / `⇧⌥⌘V`（Mac）
- **文書内リンクを開く（外部 URL・`#slug`・ローカル `.md` タブ）**：`⌘+クリック`（Mac Preview・Code）／`Ctrl+クリック`（Windows 編集中）
- **太字／斜体**：`⌘B` / `⌘I`（Mac）・`Ctrl+B` / `Ctrl+I`（Windows・Android）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **取り消し線／インラインコード**：`⇧⌘X` / `⌘E`（Mac）・書式ツールバー / `Ctrl+E`（Windows Preview）
- **見出し 1 〜 見出し 6（`#` 〜 `######`）**：`⌘1` 〜 `⌘6`（Mac）・`Ctrl+1` 〜 `Ctrl+6`（Windows Preview）・`Ctrl+1` 〜 `Ctrl+3`（Android）
- **リンク挿入**：`⌘K`（Mac）・`Ctrl+K`（Windows Preview・Android）
- **画像・動画（MP4）・音声（MP3）・YouTube 統合 `![]()` 挿入／コードブロック／オフライン 8種チャート／折りたたみ（`:::collapse`）／Excel・CSV 表／8色 `>` 引用ブロック（`v1.1.1`）**：`⇧⌘I` / `⌥⌘K` / 専用 Chart ツールバー・引用カラーメニュー・表メニュー（Excel / CSV インポート）（全プラットフォーム）
- **選択ブロックを別 `.md` ファイルへ分離**：`⌥⌘E`（Mac）

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2.3 表示・ロック・パネル・板書・スライド発表＆録画・エクスポート

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="2.3 表示・ロック・パネル・板書・スライド発表＆録画・エクスポート" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **編集ロック／解除トグル（読み取り専用保護）**：ロックボタン・`⌘L`（Mac）・`Ctrl+L`（Windows・Android）
- **Preview / Code / 分割モード**：`⌥⌘1` / `⌥⌘2` / `⌥⌘3`（Mac）・`Ctrl+Alt+1` / `2` / `3`（Windows）・上部モード切替（モバイル／タブレット）
- **Preview ⇔ Code 高速切替**：`⌘/`（Mac）・`Ctrl+/`（Windows Preview）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **ワークスペース／目次／Git／最近の履歴パネル**：`⌃⌘1` / `⌃⌘2` / `⌃⌘3` / `⌃⌘4`（Mac）・`Ctrl+Shift+1` / `2` / `3`（Windows）・左スライド目次（モバイル／タブレット）
- **左サイドバー全体トグル**：`⌥⌘S`（Mac）・上部エクスプローラー切替（Windows）
- **AI アシスタントパネルトグル**：`⌥⌘A`（Mac）・`Ctrl+Shift+A`（Windows）・その他 → AI 協業（Android）
- **行番号ガタートグル**：`⌥⌘L`（Mac）・書式バー行番号トグル（Windows）
- **ライブ板書モード／板書レイヤー表示トグル**：`⌥⌘D` / `⌥⌘H`（Mac）・`Ctrl+D` / 板書バー目アイコン（Windows）・`Ctrl+D` / ペンアイコン（Android）
- **16:9 スライド発表開始＆録画スタジオ・PPTX 出力（Mac・Windows）**：発表開始 `⌥⌘P`（Mac）/ `Ctrl+Alt+P`（Windows）、発表中録画 `R`、録画スタジオ `M`、発表 HUD **`PPTX`** ボタン（16:9 PowerPoint オフライン出力）、ツール `V`・`L`・`P`・`H`・`A`・`E`、カラー `1`〜`6` / `X`、太さ `[` / `]`、スクロールロック `S`、一覧グリッド `G`、発表者ノート `N`、タイマー `T`、ブラックアウト `B`、黒板 `K`、2x PNG `⌘S`、チートシート `?`
- **拡大／縮小／100% リセット**：`⌘+` / `⌘-` / `⌘0`（Mac）・書式バー `-` / `+` / `Ctrl+0`（Windows）・ピンチズーム（モバイル／タブレット）
- **フォーカスモード／タイプライターモード**：`⌥⌘F` / `⇧⌘T`（Mac）・`Ctrl+Alt+F` / `Ctrl+Shift+T`（Windows）
- **7種ドキュメントエクスポート（結合 `.md`・GitHub `.md`・HTML・文書 PDF・PowerPoint `.pptx`・Word `.docx`・16:9 スライド PDF）**：`⇧⌘M` / `⇧⌘E` / `⇧⌘P`（Mac）・ファイル／その他メニュー → エクスポート（全プラットフォーム 100% オフライン）

[← 前へ：4.2 Finder Quick Look と OS 連携]({{ '/jp/start/productivity/02-os-quicklook.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：5.1 7種のドキュメントエクスポート →]({{ '/jp/start/export/01-export-formats.html' | relative_url }})

</div>
</article>
</section>
