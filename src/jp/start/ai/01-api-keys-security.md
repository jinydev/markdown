---
layout: docs
title: "8.1 AI API キー・ローカル LLM 設定と OS 別暗号化セキュリティ"
section: BYOK AI アシスタント
version: MarkSketch v1.1.1
---

# 8.1 AI API キー・ローカル LLM 設定と OS 別暗号化セキュリティ

MarkSketch は中継サーバーや別枠の AI 月額課金を一切強制しない **BYOK（Bring Your Own Key）** 設計です。**macOS・iPad・iPhone・Windows・Android の全プラットフォーム**で、ご自身の API キーを端末内に暗号化保管し、AI プロバイダーのサーバーまたはローカル LLM と直接通信します。

---

{% include manual_figure.html lang="jp" key="settings" %}

## 1. 対応 AI プロバイダー・ローカル LLM とライブモデル一覧

{% include manual_visual.html img="/assets/img/ai/promo_ai_byok_ollama.jpg" caption="中継サーバーなしで Gemini・OpenAI API キーを直結でき、データ外部送信0バイトの 100% オフラインローカル Ollama・LM Studio へも即座に切り替えられます。" %}

設定画面（**macOS `⌘,` → AI・ローカル LLM タブ**／**iPad・iPhone・Windows・Android 設定**）から希望の接続先と API キーを登録します。macOS・iPad・iPhone では **ライブモデル一覧の取得** に対応しており、AI パネル上部のドロップダウンから設定画面を開かずにリアルタイムでモデルを切り替えられます。

### Google Gemini API
- **既定テキストモデル**：`gemini-3.5-flash-lite` *(旧バージョンの既定値からの自動マイグレーション対応)*
- **既定画像モデル**：`gemini-nano-banana-3` *(クラウド画像生成 ＋ 無料枠 429 上限時のテキスト AI ベクター SVG 自動フォールバック対応)*
- **特長**：高速なストリーミング応答速度で、日本語文書の要約・推敲・翻訳・図解作成に優れています。

### OpenAI API
- **既定テキストモデル**：`gpt-4o-mini`・`gpt-4.1`
- **既定画像モデル**：`gpt-image-1`
- **特長**：高い指示追従性と、構造化された Markdown・表の生成に強みを持ちます。

### ローカル LLM（Ollama・LM Studio）＆ Custom OpenAI 互換 API
- **対応モデル**：`llama3.2`、`qwen2.5`、`deepseek-r1`、`gemma3` などローカルサーバー上のモデルを自由に選択可能
- **特長**：**API 利用料 0 円・完全オフライン／社内ネットワーク環境** でも、ストリーミング AI チャットとオフラインベクター SVG 図解生成をそのまま利用できます *(iPad / iPhone から同一 Wi-Fi 上の Mac / PC の Ollama へ接続する際は、ローカルネットワーク権限を許可してください)*。

---

{% include manual_figure.html lang="jp" key="ai_drawer" %}

## 2. プラットフォーム別のローカル暗号化保管構造

API キーが Markdown ワークスペースフォルダや Git リポジトリへ誤って混入・流出しないよう、全プラットフォームで **作業フォルダから完全に分離されたアプリ専用暗号化領域** に保管されます。

### macOS
- **AES-256-GCM 暗号化**：アプリ専用の非公開ディレクトリ内にある暗号化ファイル（所有者限定権限 `0600`）へ、保存ごとにランダム Nonce と認証タグを付与して保管します。

### iPad・iPhone
- **AES-256-GCM ＋ デバイスファイル保護**：アプリサンドボックス内の非公開ストレージへ暗号化保管します。

### Windows
- **Windows ユーザーアカウント紐付け暗号化（DPAPI）**：現在の Windows ユーザーアカウントでのみ復号できるため、別 PC へファイルがコピーされても安全です。

### Android
- **ローカル AES-256-GCM 暗号化**：アプリ専用の保護ストレージ領域に暗号化保管します。

> すべてのプラットフォームにおいて、API リクエスト送信時のみメモリ上で一時復号して使用し、開発元サーバーへ API キーや文書本文を送信することは一切ありません。

---

[← 前へ：7.3 リモート連携と PAT セキュリティ認証]({{ '/jp/start/git/03-remote-pat-security.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：8.2 ストリーミング AI チャット・Confirm Diff 協業 →]({{ '/jp/start/ai/02-ai-chat-confirm-diff.html' | relative_url }})
