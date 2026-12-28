---
layout: docs
title: "8.1 AI API Keys, Local LLM & OS Encryption"
section: User Manual
version: MarkSketch v1.1.1
---

# 8.1 AI API Keys, Local LLM Setup & Per-OS Encryption Security

MarkSketch uses a pure **BYOK (Bring Your Own Key)** architecture with zero middleman servers and zero forced AI subscription markups. Across **macOS, iPad, iPhone, Windows, and Android**, your API keys stay encrypted locally on your device and communicate directly with your chosen AI provider or local LLM server.

---

{% include manual_figure.html lang="en" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. Supported AI Providers, Local LLMs & Live Model Discovery

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="1. Supported AI Providers, Local LLMs & Live Model Discovery" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Connect Gemini or OpenAI directly with your own key ($0 middleman fee), or switch instantly to 100% offline local Ollama and LM Studio with zero data leaving your device.

Configure your preferred provider and API key in Settings (**macOS `⌘,` → AI & Local LLM tab** · **iPad / iPhone / Windows / Android Settings**). macOS, iPad, and iPhone also support **live model list fetching**, letting you switch models right from the AI drawer header without reopening Settings.

</div>

<article class="ms-doc-article" markdown="1">
### Google Gemini API

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="Google Gemini API" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Default Text Model**: `gemini-3.5-flash-lite` *(automatically migrates legacy defaults)*
- **Default Image Model**: `gemini-nano-banana-3` *(cloud raster generation with automatic Vector SVG fallback if free-tier HTTP 429 limits are reached)*
- **Strengths**: Fast streaming latency and strong summarization, structuring, translation, and diagramming.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### OpenAI API

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/ai/promo_ai_hero.jpg' | relative_url }}" alt="OpenAI API" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Default Text Models**: `gpt-4o-mini` · `gpt-4.1`
- **Default Image Model**: `gpt-image-1`
- **Strengths**: High instruction fidelity, structured Markdown editing, and table generation.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Local LLMs (Ollama · LM Studio) & Custom OpenAI-Compatible Endpoints

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="Local LLMs (Ollama · LM Studio) & Custom OpenAI-Compatible Endpoints" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Supported Models**: Run open models such as `llama3.2`, `qwen2.5`, `deepseek-r1`, and `gemma3` locally.
- **Strengths**: **$0 API cost and 100% offline / air-gapped privacy**—complete with live streaming chat and offline Vector SVG diagram generation *(when connecting from iPad/iPhone to a Mac/PC Ollama instance on the same Wi-Fi, allow Local Network permission)*.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

{% include manual_figure.html lang="en" key="ai_drawer" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Per-Platform Encrypted Credential Storage

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="2. Per-Platform Encrypted Credential Storage" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

To ensure API keys can never accidentally leak into your Markdown workspace folder or a Git commit, every platform stores credentials inside an **app-private encrypted vault completely isolated from your document directories**:

</div>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **AES-256-GCM Encryption**: Stored inside a private app-only directory (`0600` owner-only permissions) with a fresh random nonce and integrity tag on every save.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad & iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad & iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **AES-256-GCM + iOS Data Protection**: Encrypted inside the app's private sandbox storage.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Windows DPAPI (User-Bound Encryption)**: Decryptable only by the active Windows user account, keeping credentials safe even if copied elsewhere.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Local AES-256-GCM Encryption**: Protected inside Android's private encrypted app storage.

> Across every platform, API keys are decrypted strictly in memory only at request time—MarkSketch **never transmits your API keys or document contents to JinyDev servers**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Previous: 7.3 Remote Sync (GitHub) & PAT Security]({{ '/start/git/03-remote-pat-security.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 8.2 Streaming AI Chat & Confirm Diff →]({{ '/start/ai/02-ai-chat-confirm-diff.html' | relative_url }})

</div>
</article>
</section>
