---
layout: docs
title: "8.1 API Keys & Local LLM Security"
---

# 8.1 BYOK API Keys & Local LLM (Ollama) Setup

MarkSketch follows a **Bring Your Own Key (BYOK)** model: you connect directly to your preferred AI provider with zero middleman fees or MarkSketch token markups.

---

{% include manual_figure.html lang="en" key="settings" %}

## Supported Providers
- **Google Gemini**: Connect your Google AI Studio API key for fast, high-context drafting and image generation.
- **OpenAI**: Connect your OpenAI API key to use GPT models directly.
- **Local LLM (Ollama)**: Point MarkSketch to your local Ollama endpoint (default `http://localhost:11434`) to run open models **100% offline with zero data leaving your computer**.

{% include manual_figure.html lang="en" key="ai_drawer" %}

## Secure Credential Storage
API keys are saved exclusively in your native OS security vault (Keychain / DPAPI / Keystore) and transmitted solely between your device and the AI endpoint you choose.

---

Next: [8.2 Streaming AI Chat & Confirm Diff →]({{ '/start/ai/02-ai-chat-confirm-diff.html' | relative_url }})
