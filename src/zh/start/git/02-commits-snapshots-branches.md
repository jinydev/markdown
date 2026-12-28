---
layout: docs
title: "7.2 提交、AI 提交信息、快照恢复与分支管理"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 7.2 提交、AI 提交信息、快照恢复与分支管理

{% include manual_figure.html lang="zh" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. 撰写提交与 `AI 生成提交信息`

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="1. 撰写提交与 AI 生成提交信息" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. 在 Git 面板顶部的提交信息输入框中概括本次修改内容（**macOS · Windows · iPad · iPhone** 均支持）。
2. **AI 自动推荐提交信息（macOS · iPad · iPhone · Premium）**：点击 **`AI 生成消息`** 按钮，AI 将自动分析当前暂存区（或工作区）的 Diff 改动，生成直击要点的规范提交信息。*（需先在偏好设置中配置 AI API 密钥或本地 LLM）*
3. 点击 **`提交`**（Windows 为 **`暂存并提交`**）保存本次版本快照。
4. **自动处理提交作者信息**：macOS/iPadOS 自动读取全局 `GitHub · Git` 设置或远程仓库配置中的作者信息（默认 `MarkSketch User`），Windows 则读取本地 `git config user.name/email`。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 浏览历史提交快照与一键恢复（macOS）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_snapshot_time.jpg' | relative_url }}" alt="2. 浏览历史提交快照与一键恢复（macOS）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

点击历史提交时间线即时预览旧版原文，并一键安全回滚到任意历史快照状态。

对长文做大幅改写后，如果想要找回早先某段文字或整篇旧版内容，可以像时光机一样安全回溯：*（iPad · iPhone 支持浏览近期提交历史列表。）*

1. 在 Git 面板底部的 **近期提交历史** 中点击任意过往提交记录。
2. 弹出 **快照查看器面板**，列出该次提交涉及的全部文件以及对应时间点的完整 Markdown 原文。
3. 核对确认后点击 **恢复** 按钮，即可将文档安全恢复到该快照内容；恢复前的现场状态同样保留在统一撤销栈（`⌘Z`）中，随时可反悔。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 分支管理（切换分支与新建分支 — macOS）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="3. 分支管理（切换分支与新建分支 — macOS）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

当需要撰写长篇书稿的新修订版或实验性大改草稿时，可以另开分支独立推进，毫不影响主分支（`main`）的稳定稿件。*（Windows · iPad · iPhone 支持展示当前活动分支名。）*

- **切换分支**：点击 Git 面板顶部的分支下拉菜单，选择任意本地分支立即切换。
- **创建新分支**：在分支菜单中点击 **`新建分支...`**，输入分支名称（如 `draft/chapter2`），基于当前提交创建并自动切换过去。
- 若工作区中存在可能引发冲突的未保存更改，系统会主动拦截并给出清晰提示，保护文稿安全。

---

[← 上一篇：7.1 仓库初始化、Diff 对比与变更管理]({{ '/zh/start/git/01-init-diff-staging.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：7.3 远程仓库关联与 PAT 加密认证 →]({{ '/zh/start/git/03-remote-pat-security.html' | relative_url }})

</div>
</section>
