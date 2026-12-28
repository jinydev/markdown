---
layout: docs
title: "6.4 16:9 幻灯片演示模式与 MP4 录课工作室"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 6.4 一键 16:9 幻灯片演示（`⌥⌘P`）与 MP4 录课工作室（`R` / `M`）

在 MarkSketch（**macOS · iPad · iPhone**，桌面端同步支持 Windows 演示与 PPTX 导出）中，您无需将 Markdown 反复转换到 PowerPoint 或 Keynote，也不必额外启动第三方录屏软件。只需按下 **`⌥⌘P`，即可直接从当前阅读段落所在的页面开启 16:9 宽屏演示**，并在同一应用内一站式完成实时批注、**逐页 MP4 录课、局部重录与单个 MP4 自动合成**。

<div class="my-4 py-2">
  <svg viewBox="0 0 880 190" width="100%" role="img" aria-label="MarkSketch 幻灯片演示与录课工作流：从 Markdown 一键进入 16:9 演示、实时批注、逐页 MP4 录制与重录、单文件 MP4 自动合成" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <marker id="slideArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <rect x="12" y="24" width="194" height="140" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="28" y="50" font-size="11" font-weight="700" fill="#2563eb">STEP 1 · ⌥⌘P</text>
    <text x="28" y="74" font-size="14" font-weight="800" fill="#0f172a">一键进入演示</text>
    <text x="28" y="98" font-size="11.5" fill="#475569">• 从当前段落所在页启动</text>
    <text x="28" y="118" font-size="11.5" fill="#475569">• 自动 / --- / #·## 分页</text>
    <text x="28" y="138" font-size="11.5" fill="#475569">• 16:9 宽屏演示舞台</text>

    <line x1="208" y1="94" x2="232" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="236" y="24" width="202" height="140" rx="14" fill="#0f172a"/>
    <text x="252" y="50" font-size="11" font-weight="700" fill="#fbbf24">STEP 2 · LIVE INK</text>
    <text x="252" y="74" font-size="14" font-weight="800" fill="#ffffff">实时批注与演讲</text>
    <text x="252" y="98" font-size="11.5" fill="#cbd5e1">• 输入法无关物理快捷键</text>
    <text x="252" y="118" font-size="11.5" fill="#cbd5e1">• 激光笔·画笔·荧光笔·箭头</text>
    <text x="252" y="138" font-size="11.5" fill="#93c5fd">• 捏合缩放·滚动锁定(S)</text>

    <line x1="440" y1="94" x2="464" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="468" y="24" width="194" height="140" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
    <text x="484" y="50" font-size="11" font-weight="700" fill="#b45309">STEP 3 · R / M</text>
    <text x="484" y="74" font-size="14" font-weight="800" fill="#78350f">逐页 MP4 录制</text>
    <text x="484" y="98" font-size="11.5" fill="#78350f">• 1080p Full HD 原生录制</text>
    <text x="484" y="118" font-size="11.5" fill="#78350f">• 自动剔除 HUD 纯净画面</text>
    <text x="484" y="138" font-size="11.5" fill="#78350f">• 出错页随时单独重录</text>

    <line x1="664" y1="94" x2="688" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="692" y="24" width="176" height="140" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="708" y="50" font-size="11" font-weight="700" fill="#1d4ed8">STEP 4 · MERGE</text>
    <text x="708" y="74" font-size="14" font-weight="800" fill="#0f172a">自动合成单 MP4</text>
    <text x="708" y="98" font-size="11.5" fill="#475569">• videos/文档名.mp4</text>
    <text x="708" y="118" font-size="11.5" fill="#475569">• 16:9 幻灯片 PDF / PPTX</text>
    <text x="708" y="138" font-size="11.5" fill="#475569">• 2x PNG 高清截图 (⌘S)</text>
  </svg>
</div>

---

{% include manual_figure.html lang="zh" key="slides" %}

<section class="ms-doc-section" markdown="1">
## 1. 一键开启 16:9 幻灯片演示（`⌥⌘P` / `Ctrl+Alt+P`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="1. 一键开启 16:9 幻灯片演示（⌥⌘P / Ctrl+Alt+P）" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 从当前阅读段落直接起播与 3 种分页规则

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="从当前阅读段落直接起播与 3 种分页规则" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 点击顶部工具栏的 **演示** 按钮、菜单 **视图 → 幻灯片演示模式（`⌥⌘P`）**，或通过命令面板（`⇧⌘K`）启动，系统会自动定位并从 **当前屏幕中央正在浏览的段落所属幻灯片** 开始 16:9 全屏演示。
- 通过顶部菜单可按文档结构随时切换 3 种分页方式：
  - **自动（默认）**：文档包含 `---` 分隔线时按分隔线分页，否则按 `#` / `##` 标题自动分页。
  - **`---` 分隔线**：严格按显式水平线（`---`）切分每一页幻灯片。
  - **`# · ##` 标题**：按一级/二级章节标题组织课程幻灯片。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 方向键职责分离与顺滑触控板/手势控制

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="方向键职责分离与顺滑触控板/手势控制" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **切换幻灯片**：使用 `←` / `→`、`Space` / `⇧Space`、`PageDown` / `PageUp`、`Home` / `End`（iPad/iPhone 左右滑动）流畅翻页。
- **长页内部滚动**：使用 `↑` / `↓` 在单页内容较长时上下滚动（`⇧↑` / `⇧↓` 3 倍速，`⌥↑` / `⌥↓` 直达页首/页尾）；无论处于何种工具状态，双指滚动、捏合缩放与智能缩放均随时可用。
- **iPad Apple Pencil 与 Galaxy Tab S-Pen 专属批注（`v1.0.4`）**：通过 iPad 演示底部 HUD（或 `⋯` 菜单）的 **仅限 Pencil / 手指+Pencil** 开关，以及 Android Galaxy Tab 演示批注栏的 **仅限 S-Pen / 手指+笔** 开关，实现笔指分工。启用专用模式后，手写笔即使在指针状态下也能提笔即画（支持智能防误触，S-Pen 侧键一键擦除与悬停光标），而手指则专职负责滚动、左右翻页、缩放与点击播放 YouTube 视频。
- **滚动锁定（`S`）**：使用画笔或荧光笔做精细标注时，按 `S` 键锁定页面滚动，避免手部滑动误触翻滚。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 输入法无关物理快捷键与实时批注工具

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ink_8tools.jpg' | relative_url }}" alt="2. 输入法无关物理快捷键与实时批注工具" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

演示期间即使处于中文、日文或韩文输入法状态，所有单键快捷键均基于物理键位直接生效，无需切换中英文输入法。鼠标悬停在底部 HUD 工具按钮上时，还会零延迟显示对应快捷键提示。

</div>

<article class="ms-doc-article" markdown="1">
### 演示批注工具切换

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ink_8tools.jpg' | relative_url }}" alt="演示批注工具切换" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`V`**：默认指针（选择文字 · 播放 YouTube · 滚动页面）
- **`L`**：激光笔（留下短暂尾迹后自动消散的醒目红光轨迹）
- **`P`**：自由画笔（仅作用于当前幻灯片的矢量批注）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`H`**：半透明荧光笔
- **`A`**：箭头（精准指向重点元素）
- **`E`**：橡皮擦（按笔画整条擦除）

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 颜色、线宽、撤销与清空

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_8tools_palm_rejection.jpg' | relative_url }}" alt="颜色、线宽、撤销与清空" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **快捷选色（`1`–`6`）与循环切色（`X` · `⇧X`）**：按数字键或 `X` 即可切换颜色；若当前正处于指针或橡皮擦工具，选色时会自动切换为画笔方便立刻书写。
- **实时调节线宽（`[` / `]`）**：在 `2pt` 至 `12pt` 间自由调整笔触粗细。
- **撤销与清理**：`⌫` / `Z` / `⌘Z` 撤销，`⇧Z` / `⇧⌘Z` 重做，`C` / `⇧⌫` 清空当前页批注，`⇧C` / `⌘⌫` 清空全部页面批注。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 演讲辅助功能与智能 `ESC` 逐层退出

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="演讲辅助功能与智能 ESC 逐层退出" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`G`**：全览幻灯片网格（缩略图一键跳转任意页）
- **`N` 与 `T`**：演讲者备注面板（自动读取 `<!-- notes: ... -->` 注释）与演讲计时器
- **`B`**：一键黑屏（将听众注意力迅速拉回主讲人）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`K`（演示内黑板模式 · `v1.0.4`）**：讲解中需要临时补充推导或板书时，按 `K` 即可立即在 16:9 舞台内部展开 **黑板 / 白板 / 方格纸**，支持多页板书（`◀ 1/N ▶`、`+ 页面`、`←`/`→` 或手指滑动翻页）。因为黑板渲染在 16:9 舞台内部，**MP4 录课（`R`）与 2x PNG 截图（`⌘S`）会完整记录整个黑板板书过程**；再按 `K` 或 `ESC` 即可瞬间回到原幻灯片及原批注状态。
- **`F`**：切换全屏模式
- **`?`**：唤出全套演示快捷键速查浮层
- **智能 `ESC` 阶梯式返回**：若已打开备注面板、网格总览或速查表，先按 `ESC` 关闭浮层；若正在使用批注工具，先切回默认指针；待所有浮层关闭后再次按 `ESC` 才安全退出全屏演示。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 高清截图、16:9 幻灯片 PDF 与 PowerPoint（`.pptx`）导出

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="3. 高清截图、16:9 幻灯片 PDF 与 PowerPoint（.pptx）导出" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

点击 16:9 演示模式 HUD 上的 PPTX 按钮，即可 100% 离线生成保留表格、图表与演讲者备注的 PowerPoint（.pptx）文件。

</div>

<article class="ms-doc-article" markdown="1">
### 当前页高清截图（`⌘S`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="当前页高清截图（⌘S）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 演示中按下 `⌘S`，立即将当前幻灯片正文连同实时批注合成保存为 **2x 高清 PNG 图片**。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 导出 PowerPoint 16:9 幻灯片（`PPTX` 按钮 · `v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="导出 PowerPoint 16:9 幻灯片（PPTX 按钮 · v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 点击演示顶部 HUD 的 **`PPTX`** 按钮（或 **文件 → 导出 → PowerPoint 16:9 幻灯片（`.pptx`）** / 命令面板），无需外部转换器即可 100% 离线输出标准 OpenXML `.pptx` 文件。
- 表格、8 色 `>` 引用块、离线图表、`:::collapse` 折叠块、本地图片及演讲者备注（`<!-- notes: ... -->`）都会完整保留为 PowerPoint、Keynote 与 Google Slides 可直接编辑的原生幻灯片。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 导出 16:9 多页幻灯片 PDF（Pro 及以上 · 含 30 天试用）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="导出 16:9 多页幻灯片 PDF（Pro 及以上 · 含 30 天试用）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 在演示顶部栏或 **文件 → 导出 → 16:9 幻灯片 PDF** 中执行，即可生成每页严格 16:9 横屏排版的分发用演示 PDF。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 逐页录课、局部重录与单文件 MP4 自动合成工作室（`R` / `M` · Premium）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_rerecord_merge_workflow.jpg' | relative_url }}" alt="4. 逐页录课、局部重录与单文件 MP4 自动合成工作室（R / M · Premium）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

按页独立录制 MP4 片段，哪页口误只需按 R 局部重录那一页，最后按 M 一键自动合成 1080p HD 完整课程视频。

录制长达数十分钟的课程视频时，哪怕中途说错一句话，也完全不必从头再来。MarkSketch 内置 **以幻灯片为单位的独立录课工作室**，支持出错页单独重录并 **自动无缝合成为单个 MP4 课程视频**。

</div>

<article class="ms-doc-article" markdown="1">
### 纯净 16:9 原生录制

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="纯净 16:9 原生录制" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 在演示中按下 **`R`** 键（或点击底部录制按钮）即刻开始录制。
- **自动剔除 HUD 控制条与提示弹窗，仅采集纯净的 16:9 幻灯片舞台**，连同实时批注、激光笔轨迹、页面滚动、捏合放大与麦克风语音一并编码为 H.264 / AAC `.mp4`。
- **翻页自动保存片段**：讲完当前页切向下一页时，当前页的视频片段会自动封存保存。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 音频源、分辨率与麦克风设置

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="音频源、分辨率与麦克风设置" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **3 种音频模式**：仅录制麦克风 / 麦克风 + 幻灯片系统音频（如 YouTube 播放声）/ 静音录制
- **自由选择输入设备**：在工作室中直接切换内置麦克风、USB 电容麦或 AirPods 等音频输入源
- **分辨率可选**：`1080p Full HD` 或 `720p HD`

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 录课工作室（`M`）— 回放审阅、局部重录与一键合并

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_rerecord_merge_workflow.jpg' | relative_url }}" alt="录课工作室（M）— 回放审阅、局部重录与一键合并" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 按下 **`M`** 键打开录课工作室，即可一览全部幻灯片的录制状态与时长。
- **内联回放与单页重录**：可直接在工作室内点击回放检查每一页视频；对不满意的某一页，只需选中重录、单独导出或删除即可。
- **单文件 MP4 精准音画同步合并**：点击合成即可将全部已录页面按严格音画同步拼接成一部完整的 MP4 课程视频。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 自动目录组织与跨会话持久保存

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="自动目录组织与跨会话持久保存" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

所有分页片段与最终合并成片都会自动存放在当前文档同级的 `videos/` 文件夹下；即便关闭应用隔天重新打开，原有各页录音录像依然完整载入，可随时接着录制剩余页面。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```text
我的课程文件夹/
├── week01-architecture.md
├── week01-architecture.mkink
└── videos/
    ├── week01-architecture/
    │   ├── slide_001.mp4
    │   ├── slide_002.mp4
    │   └── slide_003.mp4
    └── week01-architecture.mp4   ← 自动合成的完整单文件课程视频
```

> 首次启动录课时，系统会弹出 **屏幕录制（macOS）** 与 **麦克风** 权限请求框；授权一次后即可畅快录制。

[← 上一篇：6.3 授课演示实战与批注 PDF 导出]({{ '/zh/start/annotation/03-lecture-pdf.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：6.5 PDF 阅读、.pdf.mkink 批注与 PDF 演示 →]({{ '/zh/start/annotation/05-pdf-viewer-ink.html' | relative_url }})

</div>
</article>
</section>
