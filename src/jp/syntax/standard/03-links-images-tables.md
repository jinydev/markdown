---
layout: docs
title: "1.3 リンク・基本画像・テーブル（GFM Table）・Excel/CSV 表自動挿入"
section: 標準 Markdown 記法
version: MarkSketch v1.1.1
---

# 1.3 リンク・基本画像・テーブル（GFM Table）

<section class="ms-doc-section" markdown="1">
## 1. インラインリンク（`[テキスト](URL)`） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. インラインリンク（[テキスト](URL)） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

角括弧に表示テキスト、丸括弧にリンク先 URL または相対ファイルパスを記述します。

```markdown
[MarkSketch GitHub リポジトリ](https://github.com/jinydev/markquill_for_mac)
```

[MarkSketch GitHub リポジトリ](https://github.com/jinydev/markquill_for_mac)

- **ショートカット**：`⌘K`（Windows / Android は `Ctrl+K`、書式ツールバーのリンクアイコン）
- **セキュリティ（XSS 防御）**：`javascript:` および `vbscript:` スキームのリンクはレンダリング時に自動でブロック（`#`）されます。
- **補足**：参照形式リンク（`[リンク][id]`）および山括弧自動リンク（`<https://...>`）は非対応のため、インラインリンク形式をご利用ください。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 基本画像（`![代替テキスト](パス)`） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. 基本画像（![代替テキスト](パス)） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

リンク記法の先頭に感嘆符（`!`）を付けて画像を挿入します。

```markdown
![代替テキスト](./img/sample.png)
![外部画像](https://example.com/logo.png)
![]()
```

- **ショートカット＆貼り付け**：`⇧⌘I` で画像ファイルを選択するか、クリップボードの画像を **`⌘V`（`Ctrl+V`）で貼り付ける** と、文書配下の `./img/` フォルダへ自動保存され相対パスが挿入されます。
- **空画像プレースホルダー**：パスが空の `![]()` を記述しておくと、Preview 上でワンクリックから画像ファイルを選べるプレースホルダーバッジとして表示されます。
- **ローカルパスの安全な読み込み**：`./img/...` 相対パスは MarkSketch 内部のカスタムスキーム（`markquill-local://`）で安全にレンダリングされます。
- **サイズ・配置・キャプション調整**：画像の幅、左／中央／右揃え、アスペクト比（`16:9`）、枠線・影・キャプションを指定したい場合は、拡張記法の [2.1 画像サイズ・配置・比率・キャプション]({{ '/jp/syntax/extended/01-image-layout.html' | relative_url }}) をご覧ください。
- **統合 `![]()` メディア埋め込み（`v1.1.1`）**：同じ `![]()` 記法に YouTube URL、外部／ローカル動画（`.mp4`、`.webm`、`.mov`、`.m4v`、`.ogv`）、音声（`.mp3`、`.wav`、`.m4a`、`.ogg`、`.aac`、`.flac`、`.opus`）を指定すると、ネイティブ HTML5 プレーヤーとローカル Byte-Range ストリーミングで直接再生できます。詳しくは [2.6 オフライン Mermaid ＆ 統合メディア埋め込み]({{ '/jp/syntax/extended/06-mermaid-youtube.html' | relative_url }}) をご覧ください。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. テーブル（GFM Tables） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3. テーブル（GFM Tables） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

パイプ（`|`）とハイフン（`-`）で表を作成し、ヘッダー直下の区切り行でコロン（`:`）の位置により列の揃えを指定します。

- **`:---`（または `---`）**：左揃え（既定）
- **`:---:`**：中央揃え
- **`---:`**：右揃え

```markdown
| 機能 | ショートカット | 揃えの例 |
|:---|:---:|---:|
| 保存 | `⌘S` | 100% |
| 元に戻す | `⌘Z` | 150段階 |
| 再読み込み | `⇧⌘R` | リアルタイム検知 |
```

**実際のレンダリング結果：**

| 機能 | ショートカット | 揃えの例 |
|:---|:---:|---:|
| 保存 | `⌘S` | 100% |
| 元に戻す | `⌘Z` | 150段階 |
| 再読み込み | `⇧⌘R` | リアルタイム検知 |

- 表のセル内でも **太字**、*斜体*、`インラインコード`、リンクなどのインライン書式を自由に利用できます。

</div>

<article class="ms-doc-article" markdown="1">
### 3.1 オフライン Excel（`.xlsx`）・CSV・TSV → Markdown 表自動挿入（`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3.1 オフライン Excel（.xlsx）・CSV・TSV → Markdown 表自動挿入（v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

パイプ記号（`|`）を手打ちせず、既存の Excel や CSV データを 100% オフラインで Markdown テーブルへ変換して即座に挿入できます *(macOS・Windows・iOS・Android 全プラットフォーム対応)*。

1. 上部書式ツールバーの **表アイコン** をクリック → **「Excel (.xlsx) / CSV ファイルから表を挿入...」** を選択します *(左ファイルエクスプローラーで `.xlsx`、`.csv`、`.tsv` ファイルを右クリックして直接挿入することも可能です)*。
2. **シート選択**（`.xlsx` マルチシート対応）、**1行目を表ヘッダーとして使用**、**数値列の自動右揃え（`---:`）**、**最大挿入行数** を調整しながらリアルタイムプレビューを確認します。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. **「表を挿入」** をクリックすると、現在のカーソル位置へ適切にエスケープされた（`|` → `\|`、セル内改行 → `<br>`）GFM Markdown テーブルが自動挿入されます。
   - Windows Excel 出力の **Shift-JIS / CP949 / EUC-KR CSV** や **UTF-8 BOM 付き CSV** も文字化けなく自動判別します。
{: start="3"}

[← 前へ：1.2 リスト・チェックリスト・引用]({{ '/jp/syntax/standard/02-lists-quotes.html' | relative_url }}) | [基本記法の概要]({{ '/jp/syntax/standard/index.html' | relative_url }}) | [次へ：1.4 コードブロック・Raw HTML →]({{ '/jp/syntax/standard/04-code-html.html' | relative_url }})

</div>
</article>
</section>
