---
layout: docs
title: "6.3 授课演示实战与批注 PDF 导出"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 6.3 授课演示实战与批注 PDF 导出

{% include manual_figure.html lang="zh" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. 桌面端与平板端现场授课推荐工作流

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_02_educator.jpg' | relative_url }}" alt="1. 桌面端与平板端现场授课推荐工作流" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 桌面端（macOS · Windows）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="桌面端（macOS · Windows）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **收起侧边栏（`⌥⌘S` / 资源管理器开关）**：一键隐藏左侧面板，让听众视线全部聚焦在宽敞的正文画布上。
2. **调整演示字号（`⌘+` / 缩放 `+`）**：根据投屏或录屏分辨率将页面放大至 110%–130%，确保后排观众或手机端学员也能轻松看清。
3. **在核心代码与公式上实时批注（`⌥⌘D` / `Ctrl+D`）**：
   - 用 **荧光笔** 高亮关键句子，用 **箭头与图形** 梳理代码执行路径与系统架构。
   - 翻页滚动时笔迹紧跟对应段落，课后复习依然清晰可读。
4. **下课秒发带板书的复习 PDF**：课程刚一结束，在批注显示状态下直接导出 PDF，一份附带完整课堂板书的复习讲义即刻出炉。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 平板手写笔授课（iPad Apple Pencil · Galaxy Tab S-Pen · Surface Pen）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_8tools_palm_rejection.jpg' | relative_url }}" alt="平板手写笔授课（iPad Apple Pencil · Galaxy Tab S-Pen · Surface Pen）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 将平板连接投影仪、Zoom 或屏幕镜像后，在 **编辑锁（只读保护）** 状态下开启手写笔批注，即可在硬件防误触保护下像纸质讲义一样流畅板书授课。
- 课后通过系统共享菜单直接导出 PDF，或经由云盘同步回桌面端输出精排 PDF 分发给学员。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 带批注复习版 PDF vs 无笔迹纯净原稿 PDF

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. 带批注复习版 PDF vs 无笔迹纯净原稿 PDF" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

课后只需切换批注图层显隐，即可一键分别导出含课堂板书的复习版 PDF 与纯净分发版原稿 PDF。

MarkSketch 的 **文档 PDF 导出（`⇧⌘P`）** 会实时遵循当前的 **批注图层显示状态（`⌥⌘H`）**：

</div>

<article class="ms-doc-article" markdown="1">
### 包含课堂板书的复习版 PDF

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="包含课堂板书的复习版 PDF" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 保持批注图层 **开启（`⌥⌘H` 眼睛图标点亮）** 时执行 PDF 导出（`⇧⌘P`），画面上的手写笔记、荧光笔高亮与箭头标注会完整印入 PDF。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 纯净无笔迹的发放版原稿 PDF

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="纯净无笔迹的发放版原稿 PDF" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 将批注图层 **暂时隐藏（`⌥⌘H` 眼睛图标关闭）** 后执行 PDF 导出，既不会删掉任何 `.mkink` 笔迹数据，又能立即输出干净整洁的原稿 PDF。
- **纸质打印亮色主题建议**：如果授课时使用的是深色主题（`Midnight Dark`），导出打印用 PDF 前可在底部状态栏临时切换为 **`Paper Light`** 或 **`GitHub Clean`**，即可获得省墨清晰的白底 PDF。
- 更多导出格式与选项详见 [5.1 7 种格式文档导出]({{ '/zh/start/export/01-export-formats.html' | relative_url }})。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 团队代码评审与技术会议实战技巧

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="3. 团队代码评审与技术会议实战技巧" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Markdown2 多栏布局 + 实时批注组合**：利用 `:::columns{divider}` 将旧代码或截图放在左栏、优化方案放在右栏，评审时用矩形和箭头精准圈出改动要点，沟通效率倍增。
- **不破坏原稿的评审批注**：会议中留下的所有圈画批注仅写入 `.mkink` 伴随文件，会后完全无需清理原始 `.md` 文档。

---

[← 上一篇：6.2 滚动同步与 .mkink 无损存储]({{ '/zh/start/annotation/02-scroll-mkink.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：6.4 16:9 幻灯片演示与 MP4 录课工作室 →]({{ '/zh/start/annotation/04-slides-mp4.html' | relative_url }})

</div>
</section>
