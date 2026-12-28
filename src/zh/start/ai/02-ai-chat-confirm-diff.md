---
layout: docs
title: "8.2 流式 AI 对话、5 种角色与 Confirm Diff 安全协作"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 8.2 流式 AI 对话、5 种角色与 Confirm Diff 安全协作（`⌥⌘A`）

{% include manual_figure.html lang="zh" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. 各平台 AI 协作工作区与核心能力

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="1. 各平台 AI 协作工作区与核心能力" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS（`⌥⌘A` 右侧面板）· iPad 与 iPhone（顶部 AI 按钮）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS（⌥⌘A 右侧面板）· iPad 与 iPhone（顶部 AI 按钮）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **实时流式回复与模型快切**：回答逐字流式呈现；通过面板顶部下拉框即可随时切换云端或本地模型，无需反复进入偏好设置。
- **5 种专家角色预设**：按文档类型一键切换 **通用编辑、技术文档作者、博客编辑、润色与翻译专家、课程设计师**。
- **3 级上下文范围与多 `.md` 参考文档附加**：自由选择“选中区块 / 当前整篇文档 / 自由提问”范围，并可从工作区 **额外附加其他 `.md` 文件作为参考上下文**，让回答更贴合项目背景。
- **3 种安全写入方式**：支持 **光标下方插入、文末追加、逐行 Confirm Diff 替换**。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows（`Ctrl+Shift+A` 右侧滑出抽屉）与 Android（更多 → AI 协作）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows（Ctrl+Shift+A 右侧滑出抽屉）与 Android（更多 → AI 协作）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 基于当前文档正文直接运行摘要、润色、英文翻译、课程大纲等快捷预设或自定义提示词，审阅满意后安全写入正文。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 基于选中区块的精准上下文提问

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_hero.jpg' | relative_url }}" alt="2. 基于选中区块的精准上下文提问" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. 点击顶部 AI 图标或按快捷键 **`⌥⌘A`** 打开 **AI 助手面板**。
2. 在 Preview 或 Code 编辑器中划选需要优化的段落、列表或代码块。
3. 将 AI 面板顶部的上下文范围保持为 **`选中区块`**，面板会自动关联选区字数与内容预览。
4. 点击快捷操作标签，或在底部输入框键入自定义要求发送即可。

</div>

<article class="ms-doc-article" markdown="1">
### 5 种高频快捷操作预设

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="5 种高频快捷操作预设" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **润色优化**：打磨生硬表达，改写为流畅易读的 Markdown 段落
- **提炼摘要**：将长篇内容压缩为条理清晰的项目符号要点
- **英文翻译**：按专业技术文档风格输出自然地道的英文译文

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **整理为表格**：把零散的文字说明或对比参数结构化为标准 Markdown 表格（`|`）
- **文本转 Mermaid 图表**：将流程说明或系统逻辑直接转为离线可渲染的 Mermaid 流程图或时序图

{% include manual_figure.html lang="zh" key="integrated_studio" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 逐行 Confirm Diff 对比与安全写回（零误改保障）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="3. 逐行 Confirm Diff 对比与安全写回（零误改保障）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

结合 5 种专家角色与多篇 .md 参考文档获取建议，并在逐行 Confirm Diff 对比视图中亲自审核确认后再安全写入正文。

AI 生成的任何建议都绝不会未经许可直接覆盖您的原稿：

1. 先在对话卡片中完整阅读流式生成的结果。
2. 根据需要选择 **`光标下方插入`**、**`文末追加`** 或 **`Confirm Diff 替换`**。
3. 在 **Confirm Diff 对比视图** 中，逐行对照即将删除的原文（红色）与新增改写（绿色），确认无误后再点击应用。
4. 即使写入正文后，依然可以随时通过统一撤销（**`⌘Z` / `Ctrl+Z`**）一键退回修改前的状态。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 与内置 Git 及外部 AI 编码代理的协同威力

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. 与内置 Git 及外部 AI 编码代理的协同威力" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **内置 Git `AI 生成提交信息`**：在 Git 面板（`⌃⌘3`）中由 AI 自动解读 Diff 并生成清晰的提交说明。（详见 [7.2 提交、快照恢复与分支管理]({{ '/zh/start/git/02-commits-snapshots-branches.html' | relative_url }})）
- **外部 AI 编码代理 + `重新加载`（`⇧⌘R`）**：当 VS Code、Cursor 或 Claude Code 等外部工具在修改本地 `.md` 文档时，可以将 MarkSketch 作为实时预览、批注与演示画布常驻一侧；看到橙色提醒圆点亮起后按 `⇧⌘R` 即可瞬间同步最新版。

---

[← 上一篇：8.1 AI API 密钥与本地加密安全设置]({{ '/zh/start/ai/01-api-keys-security.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：8.3 双引擎生图/SVG 与 6 种风格指南 →]({{ '/zh/start/ai/03-image-svg-styles.html' | relative_url }})

</div>
</section>
