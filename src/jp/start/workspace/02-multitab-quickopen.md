---
layout: docs
title: "2.2 マルチタブ・最近の履歴・クイックオープン（⌘P）"
section: ワークスペースとファイル管理
version: MarkSketch v1.1.1
---

# 2.2 マルチタブ・最近の履歴・クイックオープン（`⌘P`）

作業中の文書が5件、10件と増えても、毎回フォルダツリーを探し回る必要はありません。MarkSketch のマルチタブ、ドラッグ並び替え、最近のファイル履歴、そして超高速ファジー（Fuzzy）クイックオープンを活用すれば、文書移動のスピードが劇的に向上します。

---

{% include manual_figure.html lang="jp" key="quick_open" %}

<section class="ms-doc-section" markdown="1">
## 1. マルチドキュメントタブバー（`⌘T`・`+`・ドラッグ並び替え・`⌘/Ctrl+←/→`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="タブのドラッグ並び替え、右端の + ボタンによる読み取り専用からの即時新規タブ作成、⌘/Ctrl+←・→ や2本指スワイプによる瞬時のタブ切替を直感的に行えます。" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

タブのドラッグ並び替え、右端の + ボタンによる読み取り専用からの即時新規タブ作成、⌘/Ctrl+←・→ や2本指スワイプによる瞬時のタブ切替を直感的に行えます。

</div>

<article class="ms-doc-article" markdown="1">
### 複数文書を同時に参照・編集する

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="各タブはアンドゥ履歴・スクロール位置・カーソル・.mkink 板書状態を独立して保持します。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

各タブはアンドゥ履歴・スクロール位置・カーソル・.mkink 板書状態を独立して保持します。

- 資料を左のタブ、執筆中の講義案や技術仕様書を右のタブに開いたまま、クリックまたはキーボードショートカットで瞬時に往復できます。
- **独立した状態の保持**：各タブは独自の **元に戻す（Undo）履歴、スクロール位置、カーソル位置、板書レイヤー（`.mkink`）状態** を個別に記憶します。別タブを確認して戻っても、先ほどの行と作業文脈がそのまま保たれます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 読み取りモードからの `+` ワンクリック新規タブ作成＆常時タブバー（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="読み取り専用ロック中でも右端の + ボタンで編集可能な新しいタブを即座に開きます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

読み取り専用ロック中でも右端の + ボタンで編集可能な新しいタブを即座に開きます。

- **読み取り専用（ロック）状態からでも即座に新規執筆**：閲覧中や編集ロックが有効な状態でも、上部タブバー右側の **`+`** ボタンをクリック（またはタップ）すると、**編集ロックが解除された空の新規文書タブ**が開き、そのまま入力できるようフォーカスが合います。
- **iPhone・iPad の常時タブバー**：iPhone や iPad でも文書が1件だけ開いている状態や空の画面で上部タブバーの `+` ボタンが常時表示されるため、サイドバーを開かず即座に新規メモを始められます。
- **未保存下書きの自動保護**：新規タブを開く際に既存タブへ未保存の変更があっても安全に保持され、タブを閉じる際（`⌘W` / `Ctrl+W`）に未保存の変更があれば保存確認ダイアログが表示されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### ドラッグ＆ドロップでのタブ並び替え＆コンテキストメニュー（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="タブのドラッグ並び替えや右クリックメニュー（左右移動・他のタブを閉じる）で整理できます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

タブのドラッグ並び替えや右クリックメニュー（左右移動・他のタブを閉じる）で整理できます。

- **iPad・iPhone**：上部タブバーのタブを **長押しして左右にドラッグ**すると、リアルタイムで順序を入れ替えられます。
- **Windows（WinUI 3）**：タブを **マウスでドラッグ＆ドロップ**して任意の位置（末尾を含む）へ移動でき、タブを **右クリック**すると **左へ移動・右へ移動・他のタブをすべて閉じる** メニューを利用できます。タブが多くなってもアクティブタブへ自動で横スクロールします。
- **Android**：上部タブバーでタブを長押しドラッグまたはメニューから手軽に並び替えられます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### タブの開閉・ショートカット高速切替（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_shortcuts.jpg' | relative_url }}" alt="マウスを使わずキーボードだけで新規タブ作成、閉じる操作、前後のタブ移動を瞬時に行えます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

マウスを使わずキーボードだけで新規タブ作成、閉じる操作、前後のタブ移動を瞬時に行えます。

- **新規の空タブを開く**：上部 **`+`** ボタン ・ `⌘T`（macOS・iPad 外付けキーボード） ・ `Ctrl+T`（Windows）
- **現在のタブを閉じる**：`⌘W`（macOS・iPad）／`Ctrl+W`（Windows）
- **前／次のタブへ切替**：macOS・iPad 外付けキーボードは **`⌘ + ← / →`**、Windows・Android・DeX は **`Ctrl + ← / →`**
- **エクスプローラー連動**：`.md` をクリックすると、開いている文書なら該当タブへジャンプし、未開なら新タブで開きます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### モバイル2本指スワイプでのタブ切替（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="iPhone・iPad・Android で画面上を2本指で左右にスワイプして開いているタブを軽快に切り替えます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

iPhone・iPad・Android で画面上を2本指で左右にスワイプして開いているタブを軽快に切り替えます。

- **直感的なスワイプ方向**：2本指で **左スワイプ → 次のタブ**、**右スワイプ → 前のタブ** へ瞬時に移動します。
- **誤操作を防ぐ精密認識**：Preview・Code モード共通で対応し、ピンチズーム・縦スクロール・余白横スクロールと競合しません。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### ハードウェアキーボードでの文書スクロール（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="閲覧・板書モードだけでなく編集中も入力カーソルを維持したまま滑らかに上下スクロールできます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

閲覧・板書モードだけでなく編集中も入力カーソルを維持したまま滑らかに上下スクロールできます。

- **読み取り専用・板書モード**：`↑`/`↓`/`←`/`→`、`PageUp`/`PageDown`、`Home`/`End`、`Space`/`Shift+Space` で Preview・Code 画面を滑らかにスクロールできます *(macOS 板書モードの `Space+ドラッグ` パン操作も維持)*。
- **編集中（Preview・Code・分割共通）**：**`Ctrl + ↑ / ↓`**（Windows・Android）または **`⌘ + ↑ / ↓`**・**`⌥⌘ + ↑ / ↓`**（macOS・iPad 外付けキーボード）でカーソル位置を保ったまま上下スクロールします。

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 2. 最近のファイル履歴（`⌃⌘4`）と上部ピン留め

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="最近使ったファイル（⌃⌘4）で時系列表示とフォルダ別表示を切り替え、毎日開く重要文書はピンで最上部に固定できます。" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

最近使ったファイル（⌃⌘4）で時系列表示とフォルダ別表示を切り替え、毎日開く重要文書はピンで最上部に固定できます。

ワークスペースフォルダが複数ある場合でも、「昨夜編集していた文書はどのフォルダだったか」と探す手間がなくなります。

</div>

<article class="ms-doc-article" markdown="1">
### 時系列表示 vs フォルダグループ表示

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_recent_view_toggle.jpg' | relative_url }}" alt="上部のトグルスイッチで時系列一覧とフォルダ別グループ表示をワンクリック切替できます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

上部のトグルスイッチで時系列一覧とフォルダ別グループ表示をワンクリック切替できます。

- 左ミニレールの **時計アイコン（`⌃⌘4`）** をクリックすると、最近開いた文書が新しい順に表示されます。
- 上部のトグルで **時系列リスト** と **ワークスペースフォルダ別グループ表示** を切り替えられます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### よく使う文書の上部ピン（Pin）固定

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="毎日開く文書のピンアイコンを押すと、最近使ったファイル一覧の最上部に常時固定されます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

毎日開く文書のピンアイコンを押すと、最近使ったファイル一覧の最上部に常時固定されます。

- 毎日開く `TODO.md`、今学期のメイン講義資料、プロジェクト目次などの横にある **ピンアイコン** をクリックすると、最近の履歴の最上部に固定表示されます。
- 文書名を変更したりフォルダ移動したりしても、履歴が自動で最新パスを追従します。

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 3. 超高速ファジー（Fuzzy）クイックオープン（`⌘P`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="⌘P クイック開くの検索バー1つで、①あいまいファイル検索、② # 見出しジャンプ、③ > コマンドパレットの3モードを即座に切り替えられます。" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

⌘P クイック開くの検索バー1つで、①あいまいファイル検索、② # 見出しジャンプ、③ > コマンドパレットの3モードを即座に切り替えられます。

VS Code や本格的な IDE に慣れた方に特におすすめの機能です。キーボードから手を離さず、全ワークスペースの文書を 0.1 秒で開けます。

</div>

<article class="ms-doc-article" markdown="1">
### 部分一致のファジー検索で瞬時にヒット

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="⌘P でファイル名の一部を断片的に入力するだけで最適な文書が瞬時に最上位へ絞り込まれます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

⌘P でファイル名の一部を断片的に入力するだけで最適な文書が瞬時に最上位へ絞り込まれます。

- `⌘P` を押してファイル名の一部だけを入力します。たとえば `04-slides-mp4.md` を開く際に `04 mp4` や `sli rec` のように飛び飛びのキーワードを入れても、ファジー検索エンジンが最も近い候補を最上位に表示します。
- `↑` / `↓` キーで選び `Enter` を押せば、即座にその文書がタブで開きます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 同じ検索欄から `#` 見出しジャンプ＆`>` コマンド実行も可能

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="同じ ⌘P 検索バーで # を打てば見出しジャンプ、> を打てばコマンドパレットへ即切替できます。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

同じ ⌘P 検索バーで # を打てば見出しジャンプ、> を打てばコマンドパレットへ即切替できます。

`⌘P` の入力欄の先頭に記号を1文字入力するだけでモードが切り替わります。
- **`#` を入力（現在文書の見出しジャンプ）**：`#` に続けて見出しのキーワードを入力すると、長い文書内の特定の `H1〜H6` セクションへ瞬時にスクロールします。
- **`>` を入力（コマンドパレットへ切替）**：`>` を入力すると即座に **コマンドパレット（`⇧⌘K`）** モードに切り替わり、テーマ変更、スライド発表開始、Mermaid 挿入、エクスポートなどあらゆるアプリ操作を実行できます。

> **おすすめの習慣**：フォルダツリーをスクロールして探す前に、まず **`⌘P`** を押してみてください。3日ほど習慣づけるだけで文書作業の体感速度が2倍以上になります。

</div>
</div>
</article>

</section>

---

[← 前へ：2.1 ワークスペースとファイルエクスプローラー]({{ '/jp/start/workspace/01-workspace-explorer.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：2.3 クラウド同期戦略 →]({{ '/jp/start/workspace/03-cloud-sync.html' | relative_url }})
