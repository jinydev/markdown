---
layout: docs
title: "8.1 AI API 密钥、本地 LLM 配置与各平台加密安全"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 8.1 AI API 密钥、本地 LLM 配置与各平台加密安全

MarkSketch 采用透明、无中转的 **BYOK（Bring Your Own Key）** 架构，绝不强制捆绑额外 AI 月费，也不经过任何第三方代理服务器。在 **macOS · iPad · iPhone · Windows · Android 全平台** 上，您的 API 密钥都经过系统级加密保存在本机，直接与 AI 服务商或本地 LLM 通信。

---

{% include manual_figure.html lang="zh" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. 支持的 AI 服务商、本地 LLM 与实时模型列表

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="1. 支持的 AI 服务商、本地 LLM 与实时模型列表" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

无中转服务器直连 Gemini 与 OpenAI API，也可一键切换数据零外泄的 100% 离线本地 Ollama 与 LM Studio。

打开设置界面（**macOS `⌘,` → AI · 本地 LLM 标签页** · **iPad/iPhone/Windows/Android 设置**）即可登记所需服务商与 API 密钥。macOS · iPad · iPhone 还支持 **在线拉取实时模型列表**，并可在 AI 面板顶部下拉菜单中不打开设置窗口就实时切换模型。

</div>

<article class="ms-doc-article" markdown="1">
### Google Gemini API

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="Google Gemini API" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **默认文本模型**：`gemini-3.5-flash-lite` *（支持旧版默认模型自动迁移）*
- **默认图像模型**：`gemini-nano-banana-3` *（支持云端生图，触及免费额度 429 限流时自动无缝回退至文本 AI 矢量 SVG 生成）*
- **核心优势**：流式输出极快，擅长中文/多语种文档总结、提炼、翻译与概念图制作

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

- **默认文本模型**：`gpt-4o-mini` · `gpt-4.1`
- **默认图像模型**：`gpt-image-1`
- **核心优势**：复杂指令遵循能力强，擅长结构化 Markdown 排版与数据表格生成

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 本地 LLM（Ollama · LM Studio）与自定义 OpenAI 兼容 API

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="本地 LLM（Ollama · LM Studio）与自定义 OpenAI 兼容 API" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **支持模型**：自由选用 `llama3.2`、`qwen2.5`、`deepseek-r1`、`gemma3` 等任意本地服务模型
- **核心优势**：**API 费用为 0、100% 离线与内网数据安全**，同样完整支持流式 AI 对话与离线矢量 SVG 图表生成。*（若从 iPad/iPhone 连接同一局域网内 Mac/PC 上运行的 Ollama，请允许系统的“本地网络”访问权限。）*

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

{% include manual_figure.html lang="zh" key="ai_drawer" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 各平台本地加密安全存储机制

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="2. 各平台本地加密安全存储机制" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

为杜绝 API 密钥被意外提交到 Markdown 工作区或 Git 仓库，所有平台均将密钥存放在 **与文档目录彻底隔离的应用专属加密区域**：

</div>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **AES-256-GCM 加密**：以每次写入独立随机 Nonce 与完整性校验标签，密文保存在应用私有目录（仅所有者可读 `0600` 权限）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad · iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **AES-256-GCM + 系统级文件保护**：加密存储于应用沙盒私有空间。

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

- **Windows 用户账户绑定加密（DPAPI）**：仅限当前 Windows 登录账户解密，即使文件被复制到其他电脑也无法还原。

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

- **本地 AES-256-GCM 加密**：加密存储于应用私有安全存储区。

> 全平台仅在发起 API 请求的瞬间于内存短暂解密密钥，开发者服务器绝不收集或中转您的 API 密钥与任何文档正文。

[← 上一篇：7.3 远程仓库（GitHub）关联与 PAT 加密认证]({{ '/zh/start/git/03-remote-pat-security.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：8.2 流式 AI 对话、5 种角色与 Confirm Diff 协作 →]({{ '/zh/start/ai/02-ai-chat-confirm-diff.html' | relative_url }})

</div>
</div>
</article>
</section>
