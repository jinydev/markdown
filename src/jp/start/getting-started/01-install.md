---
layout: docs
title: "1.1 インストール方法と画面構成"
section: 導入と基本設定
version: MarkSketch v1.1.1
---

# 1.1 インストール方法と画面構成

MarkSketch はご利用の環境やお好みの購入方法に合わせて、**1. 公式アプリストア方式**と **2. スタンドアロン版直接購入方式（Windows Standalone・Polar 買い切り）** の2通りの導入方法を提供しています。**どちらの方法でもアプリの機能は100%同一**であり、ライセンス認証とアップデート方法のみが異なります。

## 2つのインストール・購入方式の比較

| 項目 | 方法 1：公式アプリストア方式 | 方法 2：直接購入方式（Windows Standalone） |
| :--- | :--- | :--- |
| **配布チャネル** | **Apple App Store・Microsoft Store・Google Play** | 公式サイト（`mark.jiny.app`）から **macOS `.dmg`・Windows `.exe` を直接ダウンロード** |
| **機能の違い** | **100%同一**（編集・拡張余白板書・黒板・16:9 発表・MP4 録画・音声入力・Git・AI） | **100%同一** |
| **決済・ライセンス** | ストア内課金（**サブスクリプション Basic / Pro / Premium** ＋ 買い切りプランから選択可能） | **サブスクリプションなし・1回払いの永久ライセンス専用（`$79.99`、Polar.sh MoR）** → シリアルキーで有効化 *(オフラインキー `MSK1-...` 対応)* |
| **自動アップデート** | 各公式アプリストアがバックグラウンドで自動更新 | 新バージョンのインストーラー起動時に既存環境を自動検出し、更新または削除を選択可能 |
| **おすすめの方** | 自動アップデートやストア統合アカウントを重視される方 | サブスクリプションなしで買い切りたい方、またはストア利用が制限された Windows PC・法人環境 |

### 方法 1：公式アプリストア（各ストアページへ直接移動）
{% include store_badges.html local_anchor=true %}

### <a id="install-direct"></a>方法 2：直接ダウンロードと Polar 買い切りライセンス購入（Windows Standalone）
{% include standalone_download.html %}

---

### Windows スタンドアロン版の直接購入・Polar シリアルキー有効化ガイド

1. **インストーラーのダウンロードと実行**
   - 上記の案内から、お使いの PC アーキテクチャに合ったインストーラーをダウンロードして実行します。
     - 一般的な Intel / AMD 64ビット Windows PC：[`MarkSketch_Setup_1.1.1_x64.exe`]({{ '/downloads/windows/MarkSketch_Setup_1.1.1_x64.exe' | relative_url }})（`51.6 MB`）
     - ARM64 Windows PC（Surface Pro 11・Snapdragon X・Parallels など）：[`MarkSketch_Setup_1.1.1_ARM64.exe`]({{ '/downloads/windows/MarkSketch_Setup_1.1.1_ARM64.exe' | relative_url }})（`47.4 MB`）
   - インストールウィザードは **8言語** に対応しており、`JinyDev\MarkSketch` フォルダへインストールされ、`.md` / `.markdown` ファイルの関連付けとコントロールパネルからのアンインストールが自動登録されます。すでにインストール済みの PC で再実行すると、**アップデート／再インストール**または**アンインストール**を選択できます。
   - *(Windows SmartScreen について)* 直接配布版 `.exe` の初回実行時に Windows 保護画面が表示された場合は、**「詳細情報」→「実行」** をクリックして続行してください。
2. **30日間の全機能無料体験を開始**
   - インストール直後から、クレジットカード登録なしで30日間、Premium の全機能を自由にお試しいただけます。
3. **Polar.sh（MoR）で1回払いの永久ライセンスを購入**
   - 上部の **「Polar で永久ライセンスを購入」** ボタン（またはアプリ内の **「Polar で購入」** ボタン）から **Polar.sh** の決済ページへ進みます。
   - Polar は公式の **Merchant of Record（MoR）** として国内外のカード決済および税務（VAT / GST）インボイス発行を安全に処理します。決済完了後、**専用のシリアルキーがメールで即座に自動送付**されます。
4. **アプリでのシリアルキー有効化と PC 移行（認証解除）**
   - MarkSketch 右上の体験バッジ（または **設定 → シリアルキー入力／購入**）を開き、**Polar から届いたシリアルキー**を貼り付けて **「シリアルキーを有効化」** をクリックすると、すべての Premium 機能が永久に開放されます。
   - *(ベータテスター・関係者・法人向け)* 開発元から発行されたオフライン署名キー（`MSK1-...`）も同じ入力欄からインターネット接続なしで即座に認証できます。
   - 新しい PC へ移行する際は、**設定 → ライセンス情報／解除 → この PC のライセンスを解除**（または **Polar カスタマーポータル**）から旧 PC の認証を解除したうえで、新しい PC に再入力してください。

---

{% include manual_figure.html lang="jp" key="workbench" %}

## 1. プラットフォーム別システム要件

### macOS
- **対応 OS**：macOS 14.0（Sonoma）以降（Apple Silicon・Intel）
- **特長**：macOS 純粋ネイティブアプリ・内蔵 Git ソース管理・Finder Quick Look・8言語対応
- **配布チャネル**：**Apple App Store**（iPad・iPhone 統合サブスクリプション）および Apple 公証済み DMG 直接配布版

### Windows
- **対応 OS**：Windows 10（19041 以降）／Windows 11（`x64`・`ARM64` ネイティブ）
- **ネイティブ構成**：WinUI 3 ＋ Windows App SDK 1.6 ＋ OS 内蔵 Edge WebView2（Mica UI）
- **配布チャネル**：**Microsoft Store** 公式 MSIX パッケージ ＋ **スタンドアロン版（`.exe`）直接ダウンロード＆Polar 買い切り**

### iPad・iPhone
- **対応 OS**：iPadOS 17.0 以降・iOS 17.0 以降（Universal アプリ）
- **特長**：iPadOS・iOS 純粋ネイティブアプリ・Apple Pencil パームリジェクション・内蔵 Git・8言語対応
- **配布チャネル**：**Apple App Store**（Mac と1回の購入で統合利用）

### Android
- **対応 OS**：Android 8.0（API 26）以降 — バー型スマホ・折りたたみ端末・14インチタブレット
- **ネイティブ構成**：100% 純粋 Java 17 ＋ AndroidX ＋ Material 3 ＋ WebView
- **配布チャネル**：**Google Play**（全フォームファクター統合）

> **インストール直後から30日間 Premium 全機能無料体験**：すべてのストアおよび配布版で、インストール直後から決済情報の登録なしで30日間すべての機能を100%自由に体験できます。体験期間終了後も、ローカルの `.md` 閲覧（読み取り専用）および4種の基本エクスポート（文書 PDF・単体 HTML・GitHub `.md`・結合 `.md`）は永久無料でご利用いただけます。

---

## 2. プラットフォーム別の詳細ダウンロード・インストール手順

{% include manual_visual.html img="/assets/img/features/platform_02_windows.jpg" caption="Windows（Microsoft Store・.exe）および macOS（App Store・Apple 公証 .dmg）からワンクリックで導入し、30日間すべての機能を体験できます。" %}

### Apple App Store（macOS・iPad・iPhone） {#install-apple}

**Mac App Store** と **iOS / iPadOS App Store** で1つの統合アプリとして提供されます。

#### macOS のインストール手順
1. Mac で **App Store** アプリを開き、**`MarkSketch`** を検索します。
2. **「入手（インストール）」** をクリックすると、Apple の署名検証を経て自動的に `アプリケーション（Applications）` フォルダへインストールされます。
3. 初回起動後、左エクスプローラーから **ワークスペースにフォルダを追加（`⇧⌘O`）** をクリックし、既存のローカル Markdown フォルダや **iCloud Drive** フォルダを登録してすぐに使い始められます。
4. *(直接配布版をご利用の場合)* Apple Silicon Mac は `MarkSketch-1.1.1-Standalone-arm64.dmg`、Intel Mac は `MarkSketch-1.1.1-Standalone-x86_64.dmg`（Apple 公式公証済み）を開き、`MarkSketch.app` を `Applications` フォルダへドラッグしてインストールできます。

#### iPad・iPhone のインストール手順
1. iPad または iPhone の **App Store** で **`MarkSketch`** を検索し、**「入手」** をタップします。
2. インストール後にアプリを開くと、標準ドキュメント領域とウェルカムガイドがすぐ利用でき、**1. アプリ内ドキュメント領域・2. 端末ローカル外部フォルダ・3. iCloud Drive** の3つの保存先を自由に選べます。
3. すでに Mac で統合サブスクリプションまたは買い切りプランを購入済みの場合は、**設定 →「購入を復元」** を1回タップするだけで、iPad・iPhone でも追加費用なしに即座に同期されます。

---

### Microsoft Store（Windows 10 / 11・x64 / ARM64） {#install-windows}

Windows 版は Microsoft 公式の **MSIX パッケージ**で配布されるため、外部ランタイムを手動導入する必要なくクリーンにインストール・更新・削除できます。

1. Windows スタートメニューから **Microsoft Store** を開き、**`MarkSketch`** を検索します。
2. **「ダウンロード／インストール」** をクリックすると、PC アーキテクチャ（`x64` Intel / AMD または `ARM64` Snapdragon X）に最適なネイティブパッケージが自動導入されます。
3. インストール完了後、以下の連携が自動的に構成されます。
   - **Windows エクスプローラーのファイル関連付け**：`.md`、`.markdown`、`.mkd` ファイルをダブルクリックすると MarkSketch で直接開けます。
   - **既定フォルダ＆OneDrive 自動検出**：`ドキュメント（Documents）\MarkSketch` が自動で用意され、`%OneDrive%\MarkSketch` フォルダが存在する場合は自動的にワークスペースへ登録されます。
   - **OS 内蔵 Edge WebView2 活用**：Windows 11 標準搭載の Edge WebView2 と Mica UI を活かし、軽快かつ鮮明に動作します。

---

### Google Play（Android スマホ・折りたたみ・14インチタブレット） {#install-android}

Android 版は Kotlin や Flutter を使わず **100% 純粋 Java 17 ネイティブ**で開発されており、従来のスマートフォン（Android 8.0 / Galaxy Note 8 クラス）から最新の折りたたみ端末（Galaxy Z Fold）・14インチ大画面タブレットまで軽快に動作します。

1. スマートフォンまたはタブレットで **Google Play ストア**を開き、**`MarkSketch`** を検索します。
2. **「インストール」** をタップして導入後、アプリを起動すると画面サイズに合わせてレイアウトが自動最適化されます。
   - **バー型スマートフォン**：片手操作に適した1ペインエクスプローラー＋上部アイコンツールバー＋左スワイプ新規作成
   - **折りたたみスマートフォン**：折りたたみ時（1ペイン）⇔ 展開時（2ペインエクスプローラー＋分割編集）を作業状態を保ったまま自動切替
   - **14インチタブレット／Samsung DeX**：デスクトップ級の2ペインエクスプローラー＋分割編集＋外付けキーボードショートカット
3. エクスプローラー下部アクションから、**端末ローカルフォルダ**や **Google Drive・OneDrive** のフォルダ／ファイルを Android 公式ファイルピッカー（SAF）で連携すれば、クラウド上の `.md` と `.mkink` 板書をそのまま管理できます。

---

## 3. デスクトップ画面構成（macOS・Windows 共通の6エリア）

![MarkSketch デスクトップ6大画面構成]({{ '/assets/img/screenshots/jp/main-preview.png' | relative_url }})

macOS 版と Windows 版は、余計な視覚的ノイズを抑えローカル Markdown 管理と執筆に集中できるよう、**共通の6エリア構成**で設計されています。

### 1. 上部タイトルバー（ウィンドウ最上部）
- クリックによるファイル名インライン変更、**保存**（`⌘S` / `Ctrl+S`）、外部変更検知の **再読み込み**（`⇧⌘R` / `Ctrl+Shift+R`）、文書内検索（`⌘F` / `Ctrl+F`）、AI パネル（`⌥⌘A` / `Ctrl+Shift+A`）、設定（`⌘,` / 設定アイコン）を1行に集約しています。

### 2. 書式ツールバー（タイトルバー下部）
- 元に戻す（`⌘Z` / `Ctrl+Z`）・やり直し、H1〜H3、強調書式、リスト、リンク、画像、**Markdown2 段組み／コールアウト**、表、コード、数式をすばやく挿入できます。
- 右端では拡大・縮小、行番号ガター、ライブ板書モード（`⌥⌘D` / `Ctrl+D`）をワンクリックで切り替えられます。

### 3. 左ミニレール（ウィンドウ左端）
- ワークスペース（`⌃⌘1` / `Ctrl+Shift+1`）、目次ツリー（`⌃⌘2` / `Ctrl+Shift+2`）、Git ソース管理（`⌃⌘3` / `Ctrl+Shift+3`）、編集ロック、板書、設定アイコンを固定配置しています。

### 4. オーバーレイアニメーションドロワー（ミニレール横）
- ワークスペースエクスプローラー・階層目次（H1〜H6）・Git パネルが滑らかなオーバーレイアニメーションで開閉し、Preview 本文の再配置によるちらつきを最小限に抑えます。

### 5. メイン本文エリア（中央）
- **Preview 直接編集（初期状態の編集ロック保護付き）**／**Code 原文**／**1:1 分割モード**を切り替えながら集中して執筆できます。

### 6. 下部ステータスバー（ウィンドウ最下部）
- **編集ロックピル（読み取り専用 ⇔ 編集中）**、単語数・文字数・行数・推定読了時間、自動保存ステータス、表示モード切替（`Preview / Code / 分割`）、フォーカス／タイプライターモード、4種テーマ選択を備えています。

---

## 4. タブレット・折りたたみ・スマートフォン適応型レイアウト（iPad・iPhone・Android）

{% include manual_visual.html img="/assets/img/features/man_mobile_swipe.jpg" caption="iPad・iPhone・Android スマホ・折りたたみ・14インチタブレットの画面サイズに自動適応する純粋ネイティブ UI を提供します。" %}

![MarkSketch タブレット分割編集とライブ板書]({{ '/assets/img/screenshots/android-tablet-split.png' | relative_url }})

### iPad・14インチ Android タブレット（DeX 対応）
- **エクスプローラー**：左サイドバーと右リアルタイムプレビューが並ぶ **2ペインエクスプローラー** を備えています。
- **エディター**：上部にファイル名を表示し、**Preview / Code / 1:1 分割**、Apple Pencil・S-Pen パームリジェクション、Magic Keyboard・外付けキーボードショートカットに対応します。

### 折りたたみスマートフォン（Galaxy Z Fold など）
- **シームレスな画面連続性**：閉じたカバー画面では1ペインエクスプローラー、開いた大画面では **2ペインエクスプローラー＋分割編集** へ作業状態を失わずに即座に切り替わります。

### iPhone・バー型スマートフォン（Galaxy Note など）
- **片手操作に最適化**：見やすい1ペイン一覧と上部アイコンボタン（設定、新規フォルダ、`+`）、**左スワイプでのクイック新規作成**、左スライド目次ドロワー、既定の編集ロック＆下部ピルのワンタップ解除、1本指筆記／2本指スクロールに対応しています。

---

[← マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：1.2 メニュー構造と6つの画面エリア →]({{ '/jp/start/getting-started/02-layout.html' | relative_url }})
