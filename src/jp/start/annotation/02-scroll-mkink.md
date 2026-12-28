---
layout: docs
title: "6.2 スクロール・拡大連動と .mkink 非破壊保存"
section: ライブ板書とスライド発表
version: MarkSketch v1.1.1
---

# 6.2 スクロール・拡大連動と `.mkink` 非破壊保存

{% include manual_figure.html lang="jp" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. 文書座標系との 1:1 スクロール・拡大連動

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_ink_annotation.jpg' | relative_url }}" alt="1. 文書座標系との 1:1 スクロール・拡大連動" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

一般的な画面注釈ツールはモニターの上に透明ウィンドウを被せる仕組みのため、文書を少しでもスクロールしたり拡大したりすると手書きの位置が文字からずれてしまいます。

MarkSketch の板書レイヤーは **Markdown レンダリング文書の内部座標系に直接バインド** されています。
- **スクロール連動**：文書を上下に自由にスクロールしても、下線・矢印・テキストメモが該当の文章やコード行にピタリと固定されたまま追従します。
- **拡大・縮小連動**：講義中に文字サイズを拡大・縮小しても（macOS `⌘+` / `⌘-` / `⌘0`、Windows ズームボタン / `Ctrl+0`、モバイルピンチズーム）、板書が同じ比率と位置のまま鮮明に保たれます。
- **左右拡張余白筆記＆ワイドプレビュー（`v1.0.4` → `v1.1.0`）**：
  - ワイドモニターやフルスクリーン表示で本文の可読幅（`1020px`）をゆったり広げたうえ、本文上だけでなく **文書左右の余白全体が筆記可能な拡張キャンバス** として自動開放されます。デスクトップ（Windows・macOS）、**iPad**、**Galaxy Tab**、**展開した Galaxy Z Fold** のように左右余白が広い画面では、本文の脇に注釈・矢印・補足メモを自由に書き込めます。
  - すべての座標は本文左上 `(0, 0)` 原点基準で保存（左余白は負の `x`、右余白は本文幅を超える `x`）されるため、ウィンドウ幅を変えたり別デバイスで開いたりしても本文と手書きが 1:1 で正確に揃います。
  - 余白筆記が含まれる文書を **狭いウィンドウ、iPhone、Galaxy スマホ、閉じた Z Fold** などの小画面で開くと **横スクロール** が自動で有効になり、見切れなく全体を確認できます。余白筆記がない通常文書では不要な横スクロールバーは表示されません。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 原本非破壊の `.mkink` サイドカーファイル保存

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. 原本非破壊の .mkink サイドカーファイル保存" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

原本の .md 文書は1文字も汚さず、透明ベクター板書レイヤーだけを独立した .mkink サイドカーファイルに保存してスクロールと 1:1 で固定します。

MarkSketch は板書データを Markdown ファイル（`.md`）内部に混在させません。

```text
my_lecture_project/
├── 01_architecture.md        ← 純粋な標準 Markdown（板書で一切汚染されない）
├── 01_architecture.mkink     ← Markdown 板書ベクターデータ（v1）
├── 01_architecture.pdf       ← 原本 PDF（読み取り専用・v1.1.0）
├── 01_architecture.pdf.mkink ← PDF マルチページ板書ベクターデータ（v2・競合なし）
└── img/
    └── diagram.png
```

- **自動保存＆自動復元**：書き込んだり消したりすると同じフォルダの `<文書名>.mkink` へ自動保存され、次回その文書を開いた際にそのまま復元されます。
- **空ファイルの自動クリーンアップ**：文書上の板書をすべて消去すると、不要になった `.mkink` ファイルがディスクから自動で整理されます。
- **移動・名前変更・削除の同伴処理**：
  - すべてのプラットフォームで文書を移動または改名すると、紐づく `.mkink` ファイルも新しいパス・ファイル名へ自動で追従します。
  - 文書削除時にも対になる `.mkink` ファイルが安全に整理されます。
- **5大プラットフォーム間のクラウド引き継ぎ**：iCloud Drive、OneDrive、Google Drive、Git フォルダに `.md` と `.mkink` を一緒に置いておけば、**iPad（Apple Pencil）や Galaxy Tab（S-Pen）で書き込んだ内容を Mac・Windows デスクトップで開いてそのまま発表・PDF 出力** できます。
- **安全なフォールバック保存**：書き込み権限が制限された単独ファイル起動時でも、アプリ内部の保護ストレージへ安全に板書を保存します。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 板書レイヤーの表示／非表示トグル（`⌥⌘H`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_hero.jpg' | relative_url }}" alt="3. 板書レイヤーの表示／非表示トグル（⌥⌘H）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- 板書データを消去せずに保持したまま、**画面上だけ一時的に板書を隠したり再表示したり** できます。
- **ショートカット**：**`⌥⌘H`**（または書式ツールバーの板書表示アイコン、メニュー **表示 → 板書レイヤーを表示**）
- 新しく講義を始めるときに手書きを隠したクリーンな状態で説明を始め、復習時に過去の板書を再表示するといった使い方に非常に便利です。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 内蔵 Git と `.mkink` の併用

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. 内蔵 Git と .mkink の併用" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

内蔵 Git パネル（`⌃⌘3`）で新規リポジトリを初期化する際、**`.mkink` 板書ファイルを除外（`.gitignore`）** するオプションを選択できます。
- **個人メモ用途（除外をおすすめ）**：`.gitignore` に `*.mkink` を追加し、チームの Git リポジトリには純粋な `.md` 原稿のみをコミットします。
- **講義資料・チーム共有用途（追跡をおすすめ）**：`.mkink` も Git 管理対象に含めることで、板書の変更履歴までコミット・復元し、複数端末で同期できます。

---

[← 前へ：6.1 板書の開始と8種ベクターツール]({{ '/jp/start/annotation/01-tools-8types.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：6.3 講義・発表での活用と板書 PDF エクスポート →]({{ '/jp/start/annotation/03-lecture-pdf.html' | relative_url }})

</div>
</section>
