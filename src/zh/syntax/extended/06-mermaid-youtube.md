---
layout: docs
title: "2.6 离线 Mermaid 图表（6 种）与统一 ![]() 媒体嵌入"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 2.6 离线 Mermaid 图表（6 种）与统一 `![]()` 媒体嵌入（YouTube · MP4 · MP3）

撰写技术方案与课程讲义时，架构图和音视频素材不可或缺。MarkSketch 原生内置 **不依赖网络与 CDN 的 100% 离线 Pure Native Mermaid 矢量渲染引擎**，并推出 **仅凭标准 `![]()` 语法即可统一嵌入图片、YouTube、视频（MP4）与音频（MP3）的内联播放体系**。

<section class="ms-doc-section" markdown="1">
## 1. 离线 Pure-Native Mermaid 矢量图表（6 种）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="1. 离线 Pure-Native Mermaid 矢量图表（6 种）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

无需任何 JavaScript CDN 或互联网连接，只要编写 ```` ```mermaid ```` 代码块，MarkSketch 核心引擎便会直接将其渲染为锐利清晰的矢量 SVG 图表。

</div>

<article class="ms-doc-article" markdown="1">
### 支持的 6 种核心图表类型

<div class="ms-doc-article-wide" markdown="1">

#### 1. 流程图（`flowchart TD` / `flowchart LR`）

使用节点与连线清晰表达业务流程、条件分支与系统流水线：

````markdown
```mermaid
flowchart TD
    A[撰写 Markdown] --> B{需要现场演示?}
    B -->|是| C[16:9 幻灯片演示 ⌥⌘P]
    B -->|否| D[导出 PDF · PPTX · DOCX]
    C --> E[逐页 MP4 录制与自动合并]
```
````

#### 2. 时序图（`sequenceDiagram`）

沿时间轴直观展示客户端、应用引擎与本地磁盘之间的交互顺序：

````markdown
```mermaid
sequenceDiagram
    participant User as 作者
    participant App as MarkSketch
    participant Disk as 本地文件夹
    User->>App: Preview 直接编辑
    App->>Disk: 自动保存纯 .md 文件
    User->>App: 课堂批注 (⌥⌘D)
    App->>Disk: 无损写入 .mkink 伴随文件
```
````

#### 3. 状态图（`stateDiagram-v2`）

清晰梳理文档生命周期、任务流转或订单状态迁移：

````markdown
```mermaid
stateDiagram-v2
    [*] --> 起草中
    起草中 --> 审核中
    审核中 --> 已发布
    审核中 --> 起草中
    已发布 --> [*]
```
````

#### 4. 思维导图（`mindmap`）

以层级树状分支整理课程大纲、知识体系或头脑风暴创意：

````markdown
```mermaid
mindmap
  root((MarkSketch))
    编辑写作
      Preview 直接编辑
      多文档标签页
    课堂演示
      滚动同步批注
      16:9 幻灯片演示
      MP4 录课工作室
    可视化表达
      离线 Mermaid
      8 种离线图表与媒体嵌入
```
````

#### 5. 饼图（`pie`）

一目了然呈现各项比例与构成占比：

````markdown
```mermaid
pie title 课程内容时间分配
    "核心概念精讲" : 45
    "实战代码演示" : 35
    "答疑与总结" : 20
```
````

#### 6. 实体关系图（`erDiagram`）

直观呈现数据表结构与核心实体之间的关联关系：

````markdown
```mermaid
erDiagram
    WORKSPACE ||--o{ DOCUMENT : contains
    DOCUMENT ||--o| MKINK : annotates
    DOCUMENT ||--o{ SLIDE_CLIP : records
```
````

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Preview 原地编辑与离线导出保留

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="Preview 原地编辑与离线导出保留" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview 即时编辑**：将鼠标悬停在渲染好的图表上，右上角会出现 **编辑** 按钮，点击即可原地修改 Mermaid 源码并实时刷新图形。
- **离线 HTML · PDF 完整保留**：导出独立 HTML（`⇧⌘E`）、文档 PDF（`⇧⌘P`）或 16:9 幻灯片 PDF 时，无需网络即可将高清矢量 SVG 完整内嵌保存。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 统一 `![]()` 媒体嵌入 — YouTube · 视频（MP4）· 音频（MP3）（`v1.1.1`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="2. 统一 ![]() 媒体嵌入 — YouTube · 视频（MP4）· 音频（MP3）（v1.1.1）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

从 `v1.1.1` 起，不再需要记忆五花八门的私有媒体标签——**只用最标准的 `![]()` 语法，就能统一嵌入图片、YouTube 链接、外部/本地视频与外部/本地音频** *（macOS · Windows · iOS · Android 全平台支持）*。

</div>

<article class="ms-doc-article" markdown="1">
### 一套语法覆盖 4 类媒体

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- 1. 标准图片 -->
![系统架构图](./img/architecture.png)

<!-- 2. YouTube 视频（16:9 封面卡片 → 点击内联播放） -->
![](https://youtu.be/dQw4w9WgXcQ)
![系统架构核心演示](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)

<!-- 3. 本地 / 外部视频（原生 HTML5 <video> 播放器 + 本地 Byte-Range 流式播放） -->
![课程演示片段](./videos/demo.mp4)
![演讲实录](https://example.com/lecture.webm)

<!-- 4. 本地 / 外部音频（原生 HTML5 <audio> 播放器 + 本地 Byte-Range 流式播放） -->
![英语发音精讲](./audio/pronunciation.mp3)
![研讨会录音](./audio/session01.m4a)
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 支持的音视频格式与本地 Byte-Range 流式加载

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="支持的音视频格式与本地 Byte-Range 流式加载" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **视频（`<video controls>`）**：`.mp4`、`.webm`、`.mov`、`.m4v`、`.ogv`（同时支持外部 `https://` 链接与本地相对路径 `./videos/...`）
- **音频（`<audio controls>`）**：`.mp3`、`.wav`、`.m4a`、`.ogg`、`.aac`、`.flac`、`.opus`（同时支持外部链接与本地相对路径 `./audio/...`）
- **本地 Byte-Range 流式传输**：播放本地视频或音频时，底层通过 HTTP `206 Partial Content` Byte-Range 分片流式响应，**哪怕是超大体积的 MP4/MP3 也能秒开播放、任意拖动进度条零卡顿**。
- **Preview 与 16:9 幻灯片内联播放**：无需跳出到外部播放器或浏览器，直接在文档阅读界面与 16:9 演示舞台内部即可点击播放。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 快速插入弹窗（`▶` 按钮 · `格式 → 插入 YouTube 视频...`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="快速插入弹窗（▶ 按钮 · 格式 → 插入 YouTube 视频...）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. 点击顶部格式工具栏的 **`▶`（插入 YouTube）** 按钮、菜单 **格式 → 插入 YouTube 视频...**，或在命令面板（`⇧⌘K`）中触发。
2. 若剪贴板已复制 YouTube 链接，输入框会 **自动识别并预填**。
3. 可选填自定义标题与 **起播时间点（`?t=90`、`1m30s` 等）**，确认后立即生成美观的 16:9 封面卡片。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 旧版向下兼容写法

<div class="ms-doc-article-wide" markdown="1">

```markdown
@[youtube](https://youtu.be/dQw4w9WgXcQ)
@[youtube: 系统架构核心演示](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
@youtube(https://youtu.be/dQw4w9WgXcQ)
```

```html
<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" title="YouTube video"></iframe>
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 隐私增强播放与 GitHub 兼容导出

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="隐私增强播放与 GitHub 兼容导出" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **文档与幻灯片内联播放**：点击 YouTube 16:9 封面卡片时，默认通过隐私增强域名（`youtube-nocookie.com`）在文档或 16:9 演示画布内原地播放。
- **GitHub 兼容自动转换**：执行 **文件 → 导出 → GitHub 兼容标准 Markdown（`.md`）** 时，YouTube 嵌入自动转换为可点击缩略图卡片链接，音视频则自动整理为标准兼容链接格式：

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
[![系统架构核心演示](https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg)](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
```

[← 上一篇：2.5 荧光高亮、离线数学公式与 Frontmatter]({{ '/zh/syntax/extended/05-highlight-math-yaml.html' | relative_url }}) | [扩展语法概览]({{ '/zh/syntax/extended/' | relative_url }}) | [下一篇：2.7 离线 8 种矢量图表与折叠手风琴 →]({{ '/zh/syntax/extended/07-charts-collapse.html' | relative_url }})

</div>
</article>
</section>
