---
layout: docs
title: "2.4 モバイルスワイプ新規作成と安全なファイル移動"
section: ワークスペースとファイル管理
version: MarkSketch v1.1.1
---

# 2.4 モバイルスワイプ新規作成と安全なファイル移動

移動中にアイデアが浮かんだとき、「どのフォルダにどんなファイル名で保存するか」を先に考えていると発想が途切れてしまいます。
iPad・iPhone・Android 版 MarkSketch では、**まず書いてから保存する左スワイプ下書き作成**と、**`.mkink` 板書ごと安全に移動できるファイル・フォルダ移動**機能を提供しています。

---

{% include manual_figure.html lang="jp" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. 左スワイプで 0.5 秒の新規文書作成

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="1. 左スワイプで 0.5 秒の新規文書作成" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

ファイル一覧で左へスワイプすれば 0.5 秒で新規文書が開き、2本指の左右スワイプで開いているタブ間を滑らかに移動できます。

</div>

<article class="ms-doc-article" markdown="1">
### 操作手順

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="操作手順" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **エクスプローラー一覧で左へスワイプ**：ファイル一覧画面の空きスペースまたはリスト上を右から左へスワイプします。
2. **空のエディターが即座にオープン**：ファイル名を尋ねられることなく、編集ロック解除済みのクリーンな新規 Markdown エディターがすぐ開きます（14インチ Android タブレットでは 1:1 分割モードで起動）。
3. **自由にアイデアを記入**：見出し（`# 本日の打ち合わせメモ`）と本文をそのまま書き留めます。
4. **終了時のスマート保存ダイアログ**：戻るボタン（`←`）で編集画面を離れるか別ファイルを開こうとすると、保存ダイアログが自動で表示されます。
   - **先頭 `#` 見出しをファイル名に自動提案**：文書1行目の `#` 見出しを読み取り、ファイル名欄へ自動で入力します。
   - **保存先を選択**：アプリ内・端末ローカル・iCloud Drive / Google Drive / OneDrive から保存先フォルダを選んで保存でき、不要な一時メモであればそのまま破棄できます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 2本指の左右スワイプで開いている文書タブを切替（`v1.0.4`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="2. 2本指の左右スワイプで開いている文書タブを切替（v1.0.4）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

iPhone・iPad・Android で複数タブを開いているとき、上部タブバーをタップしなくても **画面を2本指で左右にスワイプ**するだけで瞬時にタブを切り替えられます。
- **2本指で左スワイプ**：次の文書タブへ移動（ループ対応）
- **2本指で右スワイプ**：前の文書タブへ移動（ループ対応）
- **Preview・Code モード共通対応**：軽快な触覚フィードバックとともに切り替わり、2本指での **ピンチズーム**、**縦スクロール**、**拡張余白筆記の横スクロール** と干渉しないよう自動で判別して動作します。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. ファイル・フォルダの安全な移動（`.mkink` 板書も同伴移動）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. ファイル・フォルダの安全な移動（.mkink 板書も同伴移動）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

ファイルやフォルダを別フォルダへ移動する際、紐づく .mkink・.pdf.mkink 板書サイドカーファイルも一緒に安全移動されます。

</div>

<article class="ms-doc-article" markdown="1">
### なぜ MarkSketch 内で移動すべきなのか

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="なぜ MarkSketch 内で移動すべきなのか" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

OS 標準のファイルアプリで `.md` ファイルだけを移動すると、対になっている板書ファイル（`.mkink`）が元のフォルダに残ってしまい、手書きメモが分離してしまいます。MarkSketch の移動機能を使えば、**文書と `.mkink` 板書をセットで安全に移動**できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### プラットフォーム別の移動手順

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="プラットフォーム別の移動手順" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **iPad・iPhone**：ファイルまたはフォルダを **長押し（コンテキストメニュー） → 「移動...」** を選び、移動先ワークスペースとサブフォルダをタップします。
- **Android**：ファイルまたはフォルダ項目を **長押し／`⋮` メニュー → 「移動」** を選び、移動先フォルダを指定します。
- **macOS・Windows**：エクスプローラーで右クリックまたはドラッグ＆ドロップで整理でき、名前変更時にも `.mkink` のファイル名が自動同期されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 移動時の自動安全ガード

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="移動時の自動安全ガード" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 移動先に **同名のファイル** がすでに存在する場合は、誤上書きを防ぐため警告を表示するか安全な連番を付与して処理します。
- **循環移動ブロック**：フォルダを自身の配下サブフォルダへ移動してしまう誤操作は自動的にブロックされます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 外部ファイルアプリから「MarkSketch で開く」（iPad・iPhone・Android）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="4. 外部ファイルアプリから「MarkSketch で開く」（iPad・iPhone・Android）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- iPhone / iPad の **ファイルアプリ（Files）** や Android ファイルマネージャー、メッセンジャー、メール添付ファイルで `.md` を選び **共有 → MarkSketch で開く** をタップすると、アプリ起動と同時に編集可能な状態で読み込まれます。
- 保存時は元のファイル位置へ安全に書き戻されるため、不要なコピーファイルが増える心配がありません。

---

[← 前へ：2.3 クラウド同期戦略]({{ '/jp/start/workspace/03-cloud-sync.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：3.1 Preview 直接編集・Code・1:1 分割同期 →]({{ '/jp/start/editing/01-editing-modes.html' | relative_url }})

</div>
</section>
