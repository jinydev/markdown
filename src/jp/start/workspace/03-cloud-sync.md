---
layout: docs
title: "2.3 クラウド同期戦略（iCloud・OneDrive・Google Drive）"
section: ワークスペースとファイル管理
version: MarkSketch v1.1.1
---

# 2.3 クラウド同期戦略（iCloud・OneDrive・Google Drive）

MarkSketch は独自のクラウドサーバーにデータを囲い込むのではなく、すでにお使いの **標準クラウドドライブフォルダをそのままワークスペースとして連携する** ローカルファースト同期方式を採用しています。
そのため **クラウド同期の月額追加料金は0円** で、原本の `.md`・`.mkink` 板書・`./img/` 画像フォルダが5大デバイス間で 100% そのまま同期されます。

---

{% include manual_figure.html lang="jp" key="workbench" %}

## 1. 端末の組み合わせ別おすすめクラウド構成

{% include manual_visual.html img="/assets/img/features/man_cloud_sync.jpg" caption="Apple エコシステムは iCloud Drive、Windows 混在環境は OneDrive、Android 中心は Google Drive または内蔵 Git リポジトリで競合なく同期できます。" %}

### 1. Apple エコシステム中心（Mac・iPad・iPhone） → **iCloud Drive**
- **Mac**：`⇧⌘O` から `iCloud Drive/MarkSketch`（または任意の iCloud フォルダ）をワークスペースに登録します。
- **iPad・iPhone**：エクスプローラー `+` → **「iCloud Drive フォルダを連携」** で同じフォルダを接続します。
- **実践ワークフロー**：Mac のキーボードで講義資料を執筆し、教室で iPad を開けば先ほど保存した文書がそのまま同期されているため、Apple Pencil で板書（`.mkink`）しながら 16:9 スライド発表を進められます。

### 2. Windows PC ＋ Mac ＋ Android の混在環境 → **Microsoft OneDrive**
- **Windows**：MarkSketch 導入時に `%OneDrive%\MarkSketch` フォルダを自動検出し、ワンクリックで接続できます。
- **macOS**：Mac 版 OneDrive の同期フォルダを `⇧⌘O` でワークスペースに追加します。
- **Android**：エクスプローラー `+` → **クラウドフォルダ連携** から OneDrive と接続してそのまま編集できます。

### 3. Android スマホ・折りたたみ・14インチタブレット中心 → **Google Drive**
- **Android**：システムファイルピッカー（SAF）を通じて Google Drive フォルダをワークスペースに登録すれば、バー型スマホ、Galaxy Fold、14インチタブレットのどこからでも続きを書けます。
- **デスクトップ連携**：Mac や Windows に Google Drive デスクトップ版を導入し、ローカルミラーフォルダをワークスペースに追加すれば完全に同期されます。

### 4. 開発者・技術文書チームでの共同作業 → **内蔵 Git ＋ GitHub / GitLab**
- クラウドのファイル競合を避け、ブランチやコミット履歴まで厳密に管理したい場合は、ワークスペースフォルダを Git リポジトリとして管理するのが最適です。
- 詳しい手順は [内蔵 Git ソース管理ガイド]({{ '/jp/git/index.html' | relative_url }}) をご覧ください。

---

## 2. 複数端末での同時作業で競合を防ぐ3つのコツ

### 1. 外部変更ドットが点灯したらすぐ「再読み込み」（`⇧⌘R`）
- iPad で手書きメモを保存した後に Mac へ戻ると、Mac 上部の **「再読み込み」** ボタンにオレンジ色の通知ドットが自動点灯します。
- 編集を始める前に `⇧⌘R` で最新の `.md` と `.mkink` 板書を読み込んでおけば、ファイル競合を起こさずスムーズに作業を続けられます。

### 2. 画像パスは常に相対パス（`./img/`）を維持
- MarkSketch に画像を貼り付けると、文書直下の `./img/` フォルダへ自動保存され相対パスで記述されます。
- OS 依存の絶対パス（`/Users/name/...`）を使わないため、Mac で挿入した画像も iPad・Windows・Android でリンク切れなく 100% 同一に表示されます。

### 3. 文書と `.mkink` 板書ファイルは必ず同じフォルダに保管
- `lecture.md` と `lecture.mkink` は同一フォルダ内にペアで保存されます。
- MarkSketch 内でファイル名を変更したり移動したりすると `.mkink` も自動追従するため、ファイル整理は極力 MarkSketch のエクスプローラー内で行うことをおすすめします。

---

[← 前へ：2.2 マルチタブ・最近の履歴・クイックオープン]({{ '/jp/start/workspace/02-multitab-quickopen.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：2.4 モバイルスワイプ新規作成と安全なファイル移動 →]({{ '/jp/start/workspace/04-mobile-swipe-move.html' | relative_url }})
