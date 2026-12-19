---
layout: docs
title: "8.1 API キーとローカル LLM の安全設定"
---

# 8.1 BYOK API キーとローカル LLM（Ollama）設定

MarkSketch はご自身の API キーやローカルモデルを直接つなぐ **BYOK** 方式です。
- **Google Gemini / OpenAI**：公式 API キーを OS 暗号化ストレージへ安全に保存しダイレクト接続。
- **ローカル Ollama**：`http://localhost:11434` に接続し、機密文書を一切外部送信せず完全オフラインで AI 執筆できます。

---

次へ：[8.2 ストリーミング AI チャットと Confirm Diff →]({{ '/jp/start/ai/02-ai-chat-confirm-diff.html' | relative_url }})

{% include manual_figure.html lang="jp" key="settings" %}
