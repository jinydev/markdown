---
layout: docs
title: "6.4 16:9 スライド発表モードと MP4 講義録画スタジオ"
section: ライブ板書とスライド発表
version: MarkSketch v1.1.1
---

# 6.4 ワンクリック 16:9 スライド発表（`⌥⌘P`）と MP4 講義録画スタジオ（`R` / `M`）

MarkSketch（**macOS・iPad・iPhone**）では、Markdown 文書をわざわざ PowerPoint や Keynote へ作り直したり、外部の画面録画ソフトを立ち上げたりする必要はありません。**`⌥⌘P` を1回押すだけで現在読んでいる段落を含むスライドから 16:9 ワイドスクリーン発表を開始**でき、ライブ板書とあわせて **スライド別 MP4 講義動画録画・部分再録画・単一 MP4 自動結合** までアプリ内で完結できます。

<div class="my-4 py-2">
  <svg viewBox="0 0 880 190" width="100%" role="img" aria-label="MarkSketch スライド発表および講義動画録画ワークフロー：Markdown 文書から 16:9 スライド発表、ライブ板書、スライド別 MP4 録画と部分再録画、単一 MP4 自動結合" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <marker id="slideArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <rect x="12" y="24" width="194" height="140" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="28" y="50" font-size="11" font-weight="700" fill="#2563eb">STEP 1 · ⌥⌘P</text>
    <text x="28" y="74" font-size="14" font-weight="800" fill="#0f172a">ワンクリックスライド開始</text>
    <text x="28" y="98" font-size="11.5" fill="#475569">• 現在の段落スライドから開始</text>
    <text x="28" y="118" font-size="11.5" fill="#475569">• 自動 / --- / #・## 分割選択</text>
    <text x="28" y="138" font-size="11.5" fill="#475569">• 16:9 ワイドスクリーン表示</text>

    <line x1="208" y1="94" x2="232" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="236" y="24" width="202" height="140" rx="14" fill="#0f172a"/>
    <text x="252" y="50" font-size="11" font-weight="700" fill="#fbbf24">STEP 2 · LIVE INK</text>
    <text x="252" y="74" font-size="14" font-weight="800" fill="#ffffff">ライブ板書＆プレゼン</text>
    <text x="252" y="98" font-size="11.5" fill="#cbd5e1">• IME 干渉なし物理キー操作</text>
    <text x="252" y="118" font-size="11.5" fill="#cbd5e1">• レーザー・ペン・蛍光・矢印</text>
    <text x="252" y="138" font-size="11.5" fill="#93c5fd">• ピンチズーム・ロック(S)</text>

    <line x1="440" y1="94" x2="464" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="468" y="24" width="194" height="140" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
    <text x="484" y="50" font-size="11" font-weight="700" fill="#b45309">STEP 3 · R / M</text>
    <text x="484" y="74" font-size="14" font-weight="800" fill="#78350f">スライド別 MP4 録画</text>
    <text x="484" y="98" font-size="11.5" fill="#78350f">• 1080p Full HD ネイティブ録画</text>
    <text x="484" y="118" font-size="11.5" fill="#78350f">• HUD 除外の純粋ステージ</text>
    <text x="484" y="138" font-size="11.5" fill="#78350f">• 失敗スライドのみ部分再録画</text>

    <line x1="664" y1="94" x2="688" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="692" y="24" width="176" height="140" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="708" y="50" font-size="11" font-weight="700" fill="#1d4ed8">STEP 4 · MERGE</text>
    <text x="708" y="74" font-size="14" font-weight="800" fill="#0f172a">単一 MP4 自動結合</text>
    <text x="708" y="98" font-size="11.5" fill="#475569">• videos/文書名.mp4</text>
    <text x="708" y="118" font-size="11.5" fill="#475569">• 16:9 スライド PDF</text>
    <text x="708" y="138" font-size="11.5" fill="#475569">• 2x PNG 保存 (⌘S)</text>
  </svg>
</div>

---

{% include manual_figure.html lang="jp" key="slides" %}

<section class="ms-doc-section" markdown="1">
## 1. ワンクリック 16:9 スライド発表の開始（`⌥⌘P`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="1. ワンクリック 16:9 スライド発表の開始（⌥⌘P）" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 現在の段落から即開始＆3種類のスライド分割ルール

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="現在の段落から即開始＆3種類のスライド分割ルール" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 上部ツールバーの **発表** ボタン、メニュー **表示 → スライド発表モード（`⌥⌘P`）**、またはコマンドパレット（`⇧⌘K`）から起動すると、**現在画面の中央に表示している段落を含むスライド** から即座に 16:9 発表が始まります。
- 上部の分割メニューから、文書の構造に合ったスライド分割ルールを選べます。
  - **自動（標準）**：文書内に `---` 水平線があれば区切り線基準、なければ `#` / `##` 見出し基準で自動分割します。
  - **`---` 区切り線**：明示的な水平線（`---`）ごとに新規スライドを区切ります。
  - **`#・##` 見出し**：大見出し・中見出し単位で講義チャプタースライドを構成します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 矢印キーの役割分離＆自然なトラックパッド・タッチジェスチャー

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="矢印キーの役割分離＆自然なトラックパッド・タッチジェスチャー" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **スライド移動**：`←` / `→`、`Space` / `⇧Space`、`PageDown` / `PageUp`、`Home` / `End`（iPad / iPhone は左右スワイプ）でスライドを送ります。
- **長いスライドの内部スクロール**：`↑` / `↓` でスライド内部をスクロールでき（`⇧↑` / `⇧↓` で3倍速、`⌥↑` / `⌥↓` で最上部・最下部へ移動）、どのツール選択中でも2本指スクロール・ピンチ拡大・スマートズームがそのまま機能します。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **iPad Apple Pencil・Galaxy Tab S-Pen 専用板書（`v1.0.4`）**：iPad 発表画面下部 HUD（および `⋯` メニュー）の **Pencil 専用／指＋Pencil** トグルと、Android Galaxy Tab 発表・板書バーの **S-Pen 専用／指＋ペン** トグルにより、ペンと指の役割を明確に分離できます。専用モードを有効にしておけば、ペン（Apple Pencil・S-Pen）はポインター状態からでも直接筆記でき（スマートパームリジェクション、S-Pen サイドボタン即消しゴム・ホバーカーソル対応）、指ではスライドスクロール・左右ページ送り・ズーム・YouTube 再生タップを自由に操作できます。
- **スクロールロック（`S`）**：ペンや蛍光ペンで細かく書き込む際に画面が意図せず動かないよう、`S` キーでスクロールをロック／解除できます。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 日本語 IME でもそのまま効く物理キーショートカット＆ライブ板書ツール

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ink_8tools.jpg' | relative_url }}" alt="2. 日本語 IME でもそのまま効く物理キーショートカット＆ライブ板書ツール" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

発表中に日本語入力（IME）を英数へ切り替えなくても、物理キー位置基準ですべてのショートカットが確実に動作します。また、下部 HUD の各ツールボタンにカーソルを合わせると遅延なしでショートカットツールチップが表示されます。

</div>

<article class="ms-doc-article" markdown="1">
### 発表用板書ツールの切替

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ink_8tools.jpg' | relative_url }}" alt="発表用板書ツールの切替" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`V`**：標準ポインター（テキスト選択・YouTube 再生・スクロール）
- **`L`**：レーザーポインター（一時的に軌跡が残って消える赤いポインター）
- **`P`**：自由曲線ペン（現在のスライド専用ベクター板書）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`H`**：半透明蛍光ペン
- **`A`**：矢印（重要箇所の指示）
- **`E`**：消しゴム（ストローク単位削除）

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 色・太さ・元に戻す・消去

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_8tools_palm_rejection.jpg' | relative_url }}" alt="色・太さ・元に戻す・消去" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **カラー即時選択（`1` 〜 `6`）／循環切替（`X`・`⇧X`）**：数字キーまたは `X` キーで色を変更でき、ポインターや消しゴムを選択中だった場合は自動でペンツールへ切り替わってすぐ書き込めます。
- **線の太さ調整（`[` / `]`）**：`2pt` から `12pt` までリアルタイムに調整します。
- **元に戻す＆整理**：`⌫` / `Z` / `⌘Z` で元に戻す、`⇧Z` / `⇧⌘Z` でやり直し、`C` / `⇧⌫` で現在スライドの板書消去、`⇧C` / `⌘⌫` で全スライドの板書消去。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 発表補助機能＆スマート `ESC` 段階解除

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="発表補助機能＆スマート ESC 段階解除" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`G`**：全スライド一覧グリッド（目的のスライドへ一発ジャンプ）
- **`N`＆`T`**：発表者ノートパネル（`<!-- notes: ... -->` コメントを表示）と発表経過タイマー
- **`B`**：画面ブラックアウト（聴衆の注目を集めたいとき）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`K`（黒板板書モード・`v1.0.4`）**：スライド発表中に詳しい補足が必要になった際、即座に **黒板・ホワイトボード・方眼** ボードを呼び出し、マルチページ（`◀ 1/N ▶`、`+ ページ`、`←` / `→` または指スワイプ）で板書できます。黒板は 16:9 スライドステージ内に描画されるため **MP4 講義動画録画（`R`）や 2x PNG キャプチャ（`⌘S`）にも黒板の板書過程がそのまま記録**され、`K` または `ESC` で元のスライドとスライド板書へ瞬時に戻れます。
- **`F`**：フルスクリーン切替
- **`?`**：発表ショートカットチートシートのオーバーレイ表示
- **スマート `ESC` 段階解除**：発表者ノート・一覧グリッド・チートシートが開いていればまずそれらを閉じ、板書ツール使用中であればポインターへ戻り、すべてのオーバーレイが閉じた標準状態で `ESC` を押すと発表を終了します。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. キャプチャ・16:9 スライド PDF・PowerPoint（`.pptx`）エクスポート

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="3. キャプチャ・16:9 スライド PDF・PowerPoint（.pptx）エクスポート" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

16:9 発表モード HUD の PPTX ボタンを1回押すだけで、表・チャート・発表者ノートを保持した PowerPoint（.pptx）をオフライン生成できます。

</div>

<article class="ms-doc-article" markdown="1">
### 現在スライドの高解像度キャプチャ（`⌘S`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="現在スライドの高解像度キャプチャ（⌘S）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 発表中に `⌘S` を押すと、現在のスライド本文とライブ板書を合成した **2x 高解像度 PNG 画像** として即座に保存できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### PowerPoint 16:9 スライドエクスポート（`PPTX` ボタン・`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="PowerPoint 16:9 スライドエクスポート（PPTX ボタン・v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 発表画面上部 HUD の **`PPTX`** ボタン（または **ファイル → エクスポート → PowerPoint 16:9 スライド（`.pptx`）**・コマンドパレット）をクリックすると、外部変換ツールなしで 100% オフライン OpenXML `.pptx` ファイルを即座に出力できます。
- 表、8色カラー `>` 引用、オフラインチャート、`:::collapse` 折りたたみブロック、ローカル画像、発表者ノート（`<!-- notes: ... -->`）が、PowerPoint・Keynote・Google スライドで編集可能なネイティブスライドとして保持されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 16:9 複数ページスライド PDF エクスポート（Pro 以上・30日間無料体験）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="16:9 複数ページスライド PDF エクスポート（Pro 以上・30日間無料体験）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 発表画面上部または **ファイル → エクスポート → 16:9 スライド PDF** を実行すると、すべてのスライドが整った 16:9 横長ページとしてまとまった配布用 PDF が生成されます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. スライド別講義動画録画・部分再録画・単一 MP4 自動結合スタジオ（`R` / `M`・Premium）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_rerecord_merge_workflow.jpg' | relative_url }}" alt="4. スライド別講義動画録画・部分再録画・単一 MP4 自動結合スタジオ（R / M・Premium）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

スライド単位で個別に MP4 録画し、言い間違えたスライドだけ R キーで撮り直してから M キー1つで 1080p HD 講義動画へ自動結合できます。

長い講義を一発撮りで録画していて途中で言い間違えても、最初から撮り直す必要はありません。MarkSketch は **スライド単位で独立録画** し、失敗したスライドだけを撮り直して **1本の MP4 講義動画へ自動結合** できるスタジオを標準内蔵しています。

</div>

<article class="ms-doc-article" markdown="1">
### クリーンな 16:9 ネイティブ録画

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="クリーンな 16:9 ネイティブ録画" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 発表中に **`R`** キー（または下部の録画ボタン）を押すと即座に録画が始まります。
- **HUD やトースト通知を除外した純粋な 16:9 スライドステージのみをキャプチャ**し、ライブ板書・レーザーポインター・スライドスクロール・ピンチ拡大とマイク音声を H.264 / AAC `.mp4` として鮮明に記録します。
- **録画中のスライド移動による自動保存**：説明を終えて次のスライドへ進むと、現在のスライドクリップが自動で保存されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 音声・解像度・マイク選択オプション

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="音声・解像度・マイク選択オプション" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **音声ソース3種**：マイクのみ録音／マイク ＋ スライド音声（YouTube 再生音など）／無音録画
- **マイク入力デバイス選択**：内蔵マイク、USB コンデンサーマイク、AirPods など接続中の入力機器をスタジオから直接選択
- **解像度選択**：`1080p Full HD` または `720p HD`

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 録画スタジオ（`M`） — 再生確認・部分再録画・単一 MP4 結合

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_rerecord_merge_workflow.jpg' | relative_url }}" alt="録画スタジオ（M） — 再生確認・部分再録画・単一 MP4 結合" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`M`** キーで録画スタジオを開くと、全スライドの一覧と各スライドの録画状態・尺を一目で確認できます。
- **インライン再生チェック＆部分再録画**：各スライドの録画クリップをスタジオ内でそのまま再生して確認し、納得のいかないスライドだけを選んで再録画したり、個別出力・削除したりできます。
- **単一 MP4 自動結合**：録画済みスライドクリップを正確な映像・音声同期で1本の完成講義動画へ結合します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 自動フォルダ整理＆セッション横断の永続化

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="自動フォルダ整理＆セッション横断の永続化" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

録画クリップと結合済み動画は、現在開いている Markdown 文書と同じ階層の `videos/` フォルダへ自動整理されます。アプリを終了して翌日に開き直しても、既存のスライド録画データをそのまま読み込んで作業を再開できます。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```text
my_lecture_folder/
├── week01-architecture.md
├── week01-architecture.mkink
└── videos/
    ├── week01-architecture/
    │   ├── slide_001.mp4
    │   ├── slide_002.mp4
    │   └── slide_003.mp4
    └── week01-architecture.mp4   ← 単一結合済みの完成講義動画
```

> 初回録画時には OS の **画面収録（macOS）** および **マイク** の権限確認ダイアログが表示されます。一度許可すれば次回からは即座に録画を開始できます。

[← 前へ：6.3 講義・発表での活用と板書 PDF エクスポート]({{ '/jp/start/annotation/03-lecture-pdf.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：6.5 PDF 閲覧・.pdf.mkink 板書・PDF 発表 →]({{ '/jp/start/annotation/05-pdf-viewer-ink.html' | relative_url }})

</div>
</article>
</section>
