---
layout: docs
title: "8.3 双引擎图片/SVG 生成与 6 种风格指南"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 8.3 双引擎图片/SVG 生成与 6 种风格指南

为课程讲义或技术博客配插画与概念图时，无需频繁切换到外部绘图工具。直接打开 **AI 助手面板（`⌥⌘A`）→ `生成图片` 标签页**（**macOS · iPad · iPhone**），即可就地生成并插入正文。所有生成结果均以标准相对路径（`./img/ai_....png` 或 `.svg`）落盘，在 **五大平台任意设备上都能 100% 原样显示**。

---

{% include manual_figure.html lang="zh" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. 云端生图 + 离线矢量 SVG 双引擎机制

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_dual_image_svg.jpg' | relative_url }}" alt="1. 云端生图 + 离线矢量 SVG 双引擎机制" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

即使触及云端图像 API 免费额度上限，也会自动回退为高清离线矢量 SVG 并永久保存至 ./img/ 目录。

- **选中文本自动注入上下文**：先在正文中划选说明段落或架构描述，再切换至“生成图片”标签页，系统会自动结合选中上下文丰富绘图提示词。
- **免费额度限流（`HTTP 429`）与本地 LLM 自动回退**：当 Gemini 免费层触发云端生图限流，或当前使用的是不支持生图的本地 LLM（Ollama · LM Studio）时，流程绝不会中断，而是 **自动切换至文本 AI 矢量 SVG 生成引擎**，即时绘制清晰的矢量架构图与概念图（`.svg`）。
- **面板内预览卡片与安全插入**：先在面板内的预览卡片中确认生成效果，再选择“光标下方插入”或“文末追加”将其安全嵌入文档。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 统一全篇视觉基调的 6 种风格指南预设

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. 统一全篇视觉基调的 6 种风格指南预设" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在 **偏好设置（`⌘,` / 设置）→ 图片风格指南** 中设定一次默认画风，即便整篇文档需要生成多张配图，也能保持高度一致的视觉质感。

</div>

<article class="ms-doc-article" markdown="1">
### 内置 6 种画风预设

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="内置 6 种画风预设" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **编辑部插画风（Editorial Illustration）**：适合技术专栏、博客头图与课程封面
- **极简扁平矢量（Minimal Flat Vector）**：宛如 Apple Keynote 般清爽利落的概念图与图标插画
- **技术架构图（Tech Architecture Diagram）**：适合系统架构、软件流水线与等距科技视觉图

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **温暖水彩（Warm Watercolor）**：适合随笔散文、人文教育讲义与柔和解说配图
- **写实摄影（Photorealistic）**：贴近真实摄影质感的产品与场景画面
- **自定义风格（Custom）**：自由录入团队品牌主色、材质与光影等专属风格提示词

> 若某一张配图希望临时换用其他画风，直接在 `生成图片` 标签页的额外风格输入框中覆写本次请求即可。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 自动保存（`./img/`）与 Markdown2 视觉排版联动

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="3. 自动保存（./img/）与 Markdown2 视觉排版联动" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. 在 `生成图片` 标签页输入画面描述并点击 **生成**。
2. 生成完成的图片会自动保存至当前文档同级的 **`./img/` 文件夹**。
3. 在预览卡片中点击插入，正文自动写入 `![说明](./img/ai_....png)` 并在 Preview 视图中即时呈现。
4. 在 Preview 中点击图片 **拖拽手柄即可自由缩放尺寸**，再配合 **`{w=70% center}` 与 `:::columns{ratio=4:6}`** 多栏排版，轻松打造杂志级图文文档。（详见 [图片尺寸与对齐语法]({{ '/zh/syntax/extended/01-image-layout.html' | relative_url }})）

---

[← 上一篇：8.2 流式 AI 对话、5 种角色与 Confirm Diff 协作]({{ '/zh/start/ai/02-ai-chat-confirm-diff.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：进阶语法指南 →]({{ '/zh/syntax/' | relative_url }})

</div>
</section>
