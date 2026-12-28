---
layout: docs
title: "2.3 云盘同步策略（iCloud · OneDrive · Google Drive）"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 2.3 云盘同步策略（iCloud · OneDrive · Google Drive）

MarkSketch 坚持本地优先（Local-First）理念，不将文档封闭在私有云服务器上，而是 **直接挂载您日常使用的标准云盘同步文件夹作为工作区**。
因此 **云端同步月费为 0 元**，原始 `.md` 文档、`.mkink` 批注文件与 `./img/` 图片文件夹都能在五大平台设备间 100% 原样同步。

---

{% include manual_figure.html lang="zh" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. 按设备组合推荐的最佳云同步方案

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="1. 按设备组合推荐的最佳云同步方案" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Apple 全家桶推荐 iCloud Drive，Windows 混合办公推荐 OneDrive，Android 为主推荐 Google Drive，技术团队则可使用内置 Git 实现零冲突协作。

</div>

<article class="ms-doc-article" markdown="1">
### 1. Apple 生态为主（Mac · iPad · iPhone）→ **iCloud Drive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="1. Apple 生态为主（Mac · iPad · iPhone）→ iCloud Drive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Mac**：使用 `⇧⌘O` 将 `iCloud Drive/MarkSketch`（或任意 iCloud 目录）注册为工作区。
- **iPad · iPhone**：在资源管理器中点击 `+` → **`关联 iCloud Drive 文件夹`**，指向同一目录即可。
- **实战工作流**：在 Mac 上用键盘高效编写讲义，走进教室打开 iPad 时最新文档已自动同步就绪，立即拿起 Apple Pencil 批注（`.mkink`）并开启 16:9 幻灯片演示。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Windows PC + Mac + Android 混合环境 → **Microsoft OneDrive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Windows PC + Mac + Android 混合环境 → Microsoft OneDrive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Windows**：安装 MarkSketch 时会自动检测 `%OneDrive%\MarkSketch` 文件夹，一键即可接入。
- **macOS**：通过 `⇧⌘O` 将 Mac 版 OneDrive 本地同步文件夹添加到工作区。
- **Android**：点击资源管理器 `+` → **关联云端文件夹**，对接 OneDrive 直接打开并编辑。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Android 手机 · 折叠屏 · 14 英寸平板为主 → **Google Drive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="3. Android 手机 · 折叠屏 · 14 英寸平板为主 → Google Drive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Android**：借助系统文件选择器（SAF）挂载 Google Drive 文件夹，在直板手机、折叠屏与 14 英寸平板间无缝接力写作。
- **桌面端联动**：在 Mac / Windows 安装 Google Drive 桌面客户端，将本地镜像文件夹添加为工作区即可完美同步。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. 开发者与技术文档团队协作 → **内置 Git + GitHub / GitLab**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. 开发者与技术文档团队协作 → 内置 Git + GitHub / GitLab" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 若希望彻底告别云盘文件冲突，并保留完整的分支与提交历史，可直接以 Git 仓库管理工作区文件夹。
- 详细配置请参阅 [内置 Git 版本控制指南]({{ '/zh/git/' | relative_url }})。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 多设备协作避免文件冲突的 3 条专业建议

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="2. 多设备协作避免文件冲突的 3 条专业建议" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. 看到外部变更提示点，先执行 `重新加载`（`⇧⌘R`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. 看到外部变更提示点，先执行 重新加载（⇧⌘R）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 在 iPad 上批注保存后回到 Mac，Mac 顶部的 **`重新加载`** 按钮会自动亮起橙色提醒圆点。
- 开始继续编辑前先按下 `⇧⌘R` 载入磁盘最新的 `.md` 与 `.mkink` 批注，即可避免覆盖冲突、顺畅衔接。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. 图片引用始终保持相对路径（`./img/`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="2. 图片引用始终保持相对路径（./img/）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 在 MarkSketch 中粘贴或插入图片时，默认自动保存到文档同级的 `./img/` 相对目录中。
- 因为不使用依赖特定设备的绝对路径（如 `/Users/name/...`），在 Mac 插入的图片同步到 iPad、Windows、Android 后依然 100% 正常显示，不会裂图。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 文档与 `.mkink` 批注文件必须同目录存放

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="3. 文档与 .mkink 批注文件必须同目录存放" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- `lecture.md` 与 `lecture.mkink` 成对保存在同一文件夹中。
- 在 MarkSketch 内部重命名或移动文档时，`.mkink` 会自动跟随处理；因此建议优先在 MarkSketch 资源管理器内整理文件。

[← 上一篇：2.2 多标签页、最近记录与快速打开]({{ '/zh/start/workspace/02-multitab-quickopen.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：2.4 移动端左滑新建与安全移动 →]({{ '/zh/start/workspace/04-mobile-swipe-move.html' | relative_url }})

</div>
</div>
</article>
</section>
