---
layout: docs
title: "3.4 書式付きコピー・スマート貼り付け・リンク"
---

# 3.4 書式付きコピー・スマート貼り付け・`⌘+クリック`

- **書式付きコピー（`⌥⌘C`）**：見出し・太字・表などの見た目を保ったまま Word・メール・Notion へ貼り付けられます。
- **スマート貼り付け（`⇧⌥⌘V`）**：Web ページからコピーした HTML をきれいな Markdown 構文へ自動変換して貼り付けます。
- **`⌘+クリック` 移動**：外部 URL はブラウザで開き、見出しアンカーや相対パスの `.md` ファイルは MarkSketch 内のタブへシームレスに遷移します。


## `v1.0.4` 相対/クラウド `.md` リンクと権限・文字コード自動復旧
- 読み取り専用モードでは相対パス（`./sub/doc.md`）を1クリック／タップで新規タブ起動できます。
- **iCloud（`.icloud`）自動ダウンロード**・**Android SAF フォルダ権限再取得＆自動再試行**・**Windows OneDrive 自動再試行**・**NFC/NFD ファイル名正規化照合**および **UTF-8 / UTF-16 / CP949 / EUC-KR / Shift-JIS 自動判定**に対応しました。

---

次へ：[4.1 コマンドパレットと全文検索 →]({{ '/jp/start/productivity/01-command-palette-search.html' | relative_url }})

{% include manual_figure.html lang="jp" key="split_sync" %}
