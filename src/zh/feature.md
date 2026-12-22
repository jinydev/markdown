---
layout: home
title: "MarkSketch 核心功能 — Markdown 写作、手写批注、16:9 演示、MP4 录课与 AI 协作"
---

<style>
.ms-feat-hero { background: linear-gradient(135deg, #0b1120 0%, #172554 48%, #28286b 100%); color: #f8fafc; padding: 4.5rem 1.5rem 4rem; }
.ms-hero-kicker { display: inline-flex; background: rgba(251, 191, 36, 0.14); border: 1px solid rgba(251, 191, 36, 0.42); color: #fcd34d; padding: 0.35rem 1rem; border-radius: 999px; font-size: 0.82rem; font-weight: 700; }
.ms-hero-h1 { font-size: clamp(2rem, 4.2vw, 3.15rem); font-weight: 800; line-height: 1.22; color: #ffffff; }
.ms-hero-lead { font-size: 1.07rem; color: #cbd5e1; line-height: 1.75; max-width: 780px; }
.ms-btn-amber { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: #0f172a !important; font-weight: 800; border: none; }
.ms-btn-outline-light { border: 1.5px solid rgba(255, 255, 255, 0.42); color: #ffffff !important; font-weight: 600; }
.ms-band-white { background: #ffffff; padding: 4.75rem 0; }
.ms-band-slate { background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%); border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; padding: 4.75rem 0; }
.ms-eyebrow { display: inline-block; font-size: 0.76rem; font-weight: 800; letter-spacing: 0.06em; padding: 0.28rem 0.78rem; border-radius: 999px; margin-bottom: 0.85rem; }
.ms-visual-frame { border-radius: 1.25rem; overflow: hidden; border: 1px solid #cbd5e1; background: #0f172a; box-shadow: 0 24px 52px -20px rgba(15, 23, 42, 0.28); }
.ms-visual-frame img { display: block; width: 100%; height: auto; }
</style>

<section class="ms-feat-hero">
  <div class="container text-center">
    <div class="ms-hero-kicker mb-3">纯原生全能 MARKDOWN 创作与录课工作室</div>
    <h1 class="ms-hero-h1 mb-3">不止是 Markdown 编辑器。<br>写作、批注、16:9 演示与 MP4 录课一气呵成。</h1>
    <p class="ms-hero-lead mx-auto mb-4">保持本地 <code>.md</code> 文件夹零锁定，同时集成预览直接编辑、矢量批注（<code>.mkink</code>）、16:9 幻灯片、分页 MP4 录课、离线 Mermaid、内置 Git 与 BYOK AI。</p>
    <div class="d-flex flex-wrap justify-content-center gap-3 mb-5">
      <a href="{{ '/zh/pricing.html' | relative_url }}" class="btn ms-btn-amber btn-lg rounded-pill px-4">开启 30 天免费试用 →</a>
      <a href="{{ '/zh/start/' | relative_url }}" class="btn ms-btn-outline-light btn-lg rounded-pill px-4">阅读用户手册</a>
    </div>
    <div class="row justify-content-center"><div class="col-xl-11"><div class="ms-visual-frame" style="border-color: rgba(255,255,255,0.2);"><img src="{{ '/assets/img/features/feature_hero_showcase.jpg' | relative_url }}" alt="MarkSketch 全能工作室" loading="eager"></div></div></div>
  </div>
</section>

{% include home_whats_new.html %}

<section class="ms-band-white"><div class="container"><div class="row align-items-center g-5"><div class="col-lg-6"><span class="ms-eyebrow" style="background: #dbeafe; color: #1d4ed8;">01 · 高效流畅写作</span><h2 class="fw-bold text-dark mb-3">预览直接编辑 &amp; 1:1 双向同步分屏</h2><p class="text-secondary">在排版好的预览视图直接输入，或切换 1:1 滚动同步分屏；内置默认编辑锁定、带格式复制（<code>⌥⌘C</code>）与智能 HTML 转 Markdown 粘贴（<code>⇧⌥⌘V</code>）。</p></div><div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="预览直接编辑与 1:1 分屏" loading="lazy"></div></div></div></div></section>
<section class="ms-band-slate"><div class="container"><div class="row align-items-center g-5 flex-lg-row-reverse"><div class="col-lg-6"><span class="ms-eyebrow" style="background: #ffe4e6; color: #be123c;">02 · 非破坏性矢量批注</span><h2 class="fw-bold text-dark mb-3">在 Markdown 上自由批注，笔迹随文档滚动锚定</h2><p class="text-secondary">按 <code>⌥⌘D</code> 呼出 8 种精密矢量工具，全面支持 Apple Pencil / Surface Pen / S-Pen 防误触，并以独立 <code>.mkink</code> 伴生文件保存，保持原 <code>.md</code> 纯净整洁。</p><a href="{{ '/zh/annotation/' | relative_url }}" class="fw-bold text-decoration-none">探索批注与录课专题 →</a></div><div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_ink_annotation.jpg' | relative_url }}" alt="滚动同步矢量批注" loading="lazy"></div></div></div></div></section>
<section class="ms-band-white"><div class="container"><div class="row align-items-center g-5"><div class="col-lg-6"><span class="ms-eyebrow" style="background: #fef3c7; color: #92400e;">03 · MP4 课程录制工作室</span><h2 class="fw-bold text-dark mb-3">16:9 幻灯片演示 &amp; 分页 MP4 录制与自动合片</h2><p class="text-secondary">用 <code>---</code> 分页后按 <code>⌥⌘P</code> 进入全屏 16:9 演示，按 <code>R</code> 逐页录制语音和实时板书；讲错单页可随时重录该页，按 <code>M</code> 一键合成完整高清 MP4。</p></div><div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="16:9 幻灯片演示与 MP4 录制" loading="lazy"></div></div></div></div></section>
<section class="ms-band-slate"><div class="container"><div class="row align-items-center g-5 flex-lg-row-reverse"><div class="col-lg-6"><span class="ms-eyebrow" style="background: #dcfce7; color: #166534;">04 · 视觉化文档表达</span><h2 class="fw-bold text-dark mb-3">6 类离线 Mermaid 图表、YouTube 与 Markdown2</h2><p class="text-secondary">无需联网即可渲染流程图、时序图、状态图、思维导图、饼图与 ER 图，同时支持 <code>:::columns</code> 多栏、5 类 <code>:::callout</code> 强调框及内联 YouTube 播放。</p><a href="{{ '/zh/syntax/' | relative_url }}" class="fw-bold text-decoration-none">查看 Markdown2 语法指南 →</a></div><div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="离线 Mermaid 与 Markdown2" loading="lazy"></div></div></div></div></section>
<section class="ms-band-white"><div class="container"><div class="row align-items-center g-5"><div class="col-lg-6"><span class="ms-eyebrow" style="background: #f3e8ff; color: #6d28d9;">05 · 零加价 BYOK AI</span><h2 class="fw-bold text-dark mb-3">自带 API 密钥或 100% 离线本地 Ollama</h2><p class="text-secondary">直连 Gemini、OpenAI 或本地 Ollama，结合 5 种专家角色、<strong>Confirm Diff</strong> 安全审阅和云端生图 + 矢量 SVG 双引擎（6 种风格），永不因额度中断创作。</p><a href="{{ '/zh/ai/' | relative_url }}" class="fw-bold text-decoration-none">探索 AI 工作室 →</a></div><div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="BYOK AI 工作室" loading="lazy"></div></div></div></div></section>
<section class="ms-band-slate"><div class="container"><div class="row g-4"><div class="col-lg-6"><div class="ms-visual-frame mb-3"><img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="Finder 快速预览与命令面板" loading="lazy"></div><h5 class="fw-bold text-dark">Finder 快速预览 · 命令面板 · 快速打开</h5><p class="small text-secondary mb-0">在 macOS Finder 选中 <code>.md</code> 按空格即可直接渲染 Markdown2 与 Mermaid，无需启动主程序。</p></div><div class="col-lg-6"><div class="ms-visual-frame mb-3"><img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="专注模式与 4 款主题" loading="lazy"></div><h5 class="fw-bold text-dark">专注打字机模式 · 4 款主题 · 8 种界面语言</h5><p class="small text-secondary mb-0">支持标题折叠、多标签、4 套排版主题，并可不重启即时切换 8 种界面语言。</p></div></div></div></section>
<section class="ms-band-white"><div class="container"><div class="row align-items-center g-5"><div class="col-lg-6"><span class="ms-eyebrow" style="background: #d1fae5; color: #047857;">06 · 本地优先全平台生态</span><h2 class="fw-bold text-dark mb-3">内置可视化 Git &amp; 五大平台完全互通</h2><p class="text-secondary">侧边栏内置可视化 Git 版本管理，您的 <code>.md</code> 与 <code>.mkink</code> 文件在 Mac、Windows、iPad、iPhone 与 Android 之间 100% 兼容。</p><a href="{{ '/zh/git/' | relative_url }}" class="btn btn-outline-dark rounded-pill px-4 me-2 fw-semibold">探索内置 Git →</a><a href="{{ '/zh/pricing.html' | relative_url }}" class="btn btn-dark rounded-pill px-4 fw-semibold">查看价格方案</a></div><div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_local_first_ecosystem.jpg' | relative_url }}" alt="五大平台本地优先生态" loading="lazy"></div></div></div></div></section>

{% include home_screen_walkthrough.html %}
