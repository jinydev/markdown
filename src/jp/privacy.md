---
layout: docs
title: "プライバシーポリシー（Privacy Policy）"
---

# MarkSketch プライバシーポリシー

**施行日**：2026年12月  
**開発者**：JinyDev（`https://mark.jiny.app`）

MarkSketch は **ローカル優先・プライバシー最優先** のアーキテクチャで設計されています。

---

## 1. 個人データおよび文書の非収集
- **アカウント登録不要**：JinyDev アカウントの作成やログインは不要です。
- **文書の外部送信なし**：`.md` 文書・`.mkink` 板書・画像・MP4 講義動画はすべてユーザーが指定した端末フォルダにのみ保存され、JinyDev サーバーへアップロードされることはありません。
- **広告・行動追跡トラッカーゼロ**：サードパーティの広告 SDK や行動分析トラッカーを一切含みません。

---

## 2. 認証情報の安全な保護
BYOK AI 用の API キーおよび Git 用の Personal Access Token（PAT）は、OS 標準の暗号化保管領域（**macOS/iOS Keychain・Windows DPAPI・Android Keystore**）にのみ保存され、JinyDev へ送信されることはありません。

---

## 3. ユーザー操作に基づくネットワーク通信
執筆・プレビュー・オフライン Mermaid 描画・板書・MP4 録画は 100% オフラインで動作します。通信は以下の明示的な機能利用時にのみ発生します。
- **アプリ内課金**：Apple App Store・Microsoft Store・Google Play が直接安全に処理します。
- **BYOK AI リクエスト**：ユーザーが設定した Gemini・OpenAI・またはローカル Ollama へ直接送信されます。
- **リモート Git 同期**：ユーザーが設定したリモートリポジトリへ直接 HTTPS 通信します。
- **YouTube 埋め込み**：文書内に YouTube 埋め込みが含まれ再生した際にのみ読み込みます。

---

## 4. お問い合わせ
プライバシーに関するご質問は [info@jinyphp.com](mailto:info@jinyphp.com) または [サポートセンター]({{ '/jp/support.html' | relative_url }}) までご連絡ください。
