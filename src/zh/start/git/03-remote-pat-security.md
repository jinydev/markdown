---
layout: docs
title: "7.3 远程仓库（GitHub）关联与 PAT 加密认证"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 7.3 远程仓库（GitHub）关联与 PAT 加密认证

关联 GitHub 远程仓库后，即可在多台 **macOS · Windows** 设备之间安全备份并同步 Markdown 文档与批注历史。*（iPad · iPhone 以本地 Git 版本管理为主，Android 推荐使用云盘 SAF 同步）*

即便是第一次配置 GitHub 远程同步的新手，按照下面四个步骤操作，**2 分钟内** 即可顺利完成。

---

{% include manual_figure.html lang="zh" key="integrated_studio" %}

<section class="ms-doc-section" markdown="1">
## 为什么要用“令牌（PAT）”而不是 GitHub 登录密码？

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="为什么要用“令牌（PAT）”而不是 GitHub 登录密码？" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

出于安全政策要求，GitHub 已禁止在 Git 客户端（HTTPS Push/Pull）中直接使用账户登录密码，而是改用专为第三方应用签发的 **Personal Access Token（PAT，个人访问令牌）** 注册到 MarkSketch 中。

| 令牌类型 | 前缀标识 | 权限范围 | 推荐场景 |
| :--- | :--- | :--- | :--- |
| **Classic 令牌** *（新手推荐）* | `ghp_...` | 账号下全部 GitHub 仓库（公开与私有） | 希望快速便捷地关联多个文档仓库 |
| **Fine-grained 令牌** *（精细安全）* | `github_pat_...` | 仅限手动指定的个别仓库 | 仅开放 1–2 个特定项目仓库的最小权限控制 |

> **第一次配置？** 强烈推荐流程最简单、最不易出错的 **方法 A（Classic 令牌）**。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 1. 在 GitHub 生成个人访问令牌（PAT）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="STEP 1. 在 GitHub 生成个人访问令牌（PAT）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

首先打开 **偏好设置（`⌘,` / 设置）→ `GitHub · Git` 全局标签页（`v1.1.1`）**，或点击左侧 **Git 版本控制** 面板顶部的 **远程配置图标** 打开设置窗口。

> **全局共享的 `GitHub · Git` 设置页（`v1.1.1`）**：只需在偏好设置的 `GitHub · Git` 标签页中一次性录入 PAT 与默认提交作者，所有已挂载的工作区仓库即可全局共用，直接 Push / Pull。

</div>

<article class="ms-doc-article" markdown="1">
### 方法 A. 新手推荐 — 1 分钟生成 Classic 令牌（`ghp_...`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="方法 A. 新手推荐 — 1 分钟生成 Classic 令牌（ghp_...）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. 点击 MarkSketch 设置窗顶部的 **`在浏览器登录 GitHub 并生成令牌（repo 权限）`** 链接。
   - *（Windows 版点击 **`打开 Classic PAT 生成页面`** 按钮。）*
   - 直达链接：[打开 GitHub Classic 令牌生成页](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo)
2. 在打开的浏览器中登录您的 GitHub 账号。*（如开启了两步验证，请完成验证。）*

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. 页面中以下配置已经 **为您自动填好**：
   - **Note（备注名）**：`MarkSketch Mac` 或 `MarkSketch`
   - **Select scopes（权限勾选）**：已自动勾选 **`repo`** *（包含私有仓库在内的读写权限）*
4. 在 **Expiration（有效期）** 中按需选择期限*（例如 `90 days`、`1 year` 或 `No expiration`）*。
5. 滚动到页面最底部，点击绿色 **`Generate token`** 按钮。
6. 点击屏幕上以 **`ghp_`** 开头的长字符串右侧的 **复制按钮**，将其复制到剪贴板。
{: start="3"}

> **重要提醒！** 出于安全考虑，刚生成的令牌 **仅在当前页面显示一次**。一旦关闭或刷新页面就无法再次查看，请务必立即复制并进入 STEP 2。*（若不慎关闭，直接删除旧令牌重新生成即可。）*

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 方法 B. 仅授权特定仓库 — 生成 Fine-grained 令牌（`github_pat_...`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="方法 B. 仅授权特定仓库 — 生成 Fine-grained 令牌（github_pat_...）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

适用于只想开放某 1–2 个指定仓库读写权限的进阶安全需求：

1. 点击 MarkSketch 设置窗顶部的 **`生成 Fine-grained 令牌`** 链接。
   - 直达链接：[打开 GitHub Fine-grained 令牌生成页](https://github.com/settings/personal-access-tokens/new)
2. 在 **Token name** 输入易于识别的名称（如 `MarkSketch`），并设置 **Expiration（有效期）**。*（默认仅 `7 days`，建议调整为 `90 days` 或自定义更长周期。）*

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. 在 **Repository access** 中选择 **`All repositories`** 或 **`Only select repositories`** 并勾选需要同步的仓库。
4. 点击下方 **Permissions** 框右上角的 **`+ Add permissions`** 按钮。*（默认处于 `Repositories 0` 无权限状态，务必手动添加！）*
5. 在列表中找到并勾选 **`Contents`**，然后将 **`Contents`** 右侧下拉框修改为 **`Read and write`**。*（此时 `Metadata` 会自动附加为 `Read-only`。）*
6. 滚动至底部点击 **`Generate token`**，复制生成的 **`github_pat_...`** 字符串。
{: start="3"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 2. 在 MarkSketch 粘贴令牌并自动核验账号

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="STEP 2. 在 MarkSketch 粘贴令牌并自动核验账号" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在偏好设置全局 GitHub·Git 标签页加密保存 PAT，即可跨仓库 Push·Pull，点击远程地址还能直达外部浏览器查看 GitHub。

1. 返回 MarkSketch 的 **GitHub 登录与远程仓库配置** 窗口。
2. 在 **`Personal Access Token (PAT)`** 输入框中粘贴刚才复制的令牌（`ghp_...` 或 `github_pat_...`）。
   - 点击输入框右侧的 **眼睛图标** 可明文核对粘贴是否完整。
   - **`GitHub 用户名` 一栏无需手动填写**，点击下方验证按钮后会自动回填。
3. 点击 **`登录 GitHub 并验证权限`** 按钮。
4. 稍候片刻看到绿色验证通过提示后，以下信息会 **自动填充**：
   - **GitHub 用户名** 自动获取
   - **默认提交作者姓名 / 邮箱** 自动补齐*（若原先为空）*
   - **权限状态校验**（确认具备 `repo` 或 `Fine-grained` 写入权限）
   - **我的 GitHub 仓库列表** 自动加载

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 3. 绑定远程仓库（`origin`）与真实连通性测试

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="STEP 3. 绑定远程仓库（origin）与真实连通性测试" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

若尚未在 GitHub 创建仓库，可先前往 [github.com/new](https://github.com/new) 新建一个公开或私有仓库。

1. 指定 **远程仓库 URL（`origin`）**：
   - **最省心方式（直接选择）**：验证通过后，从 **`我的 GitHub 仓库`** 下拉菜单中挑选目标仓库，自动填入 HTTPS 地址。
   - **手动粘贴方式**：前往 GitHub 仓库页面点击绿色 **`<> Code` → `HTTPS`** 复制地址（如 `https://github.com/username/my-notes.git`）并粘贴。
   - *（小提示：如果不小心粘贴了 `git@github.com:...` 形式的 SSH 地址，下方会自动出现 **`将 SSH URL 转换为 HTTPS`** 按钮，一键即可转换。）*
2. 点击 **`真实连接测试（HTTPS + 权限核验）`** 按钮，确认仓库访问与写入权限全部正常。
3. 核对底部的 **提交作者信息（`user.name` / `user.email`）** 后，点击右下角蓝色 **`加密保存`** 按钮即大功告成。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 4. 日常同步：Pull 与 Push

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="STEP 4. 日常同步：Pull 与 Push" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

配置完成后，无需敲击任何终端命令，点几下按钮即可顺畅同步：

- **Pull（拉取远程更新）**：需要同步其他设备提交的内容时，点击顶部 **Pull** 按钮。若出现历史分叉需要人工处理，系统会给出清晰指引。
- **Commit & Push（提交并推送到远程）**：暂存（`+`）已修改文件、输入提交信息并点击 **Commit**，再点击顶部 **Push** 即刻同步至 GitHub。*（首次推送会自动关联上游追踪分支。）*
- **同步计数徽章**：顶部状态条上的 **`↑N`**（待推送本地提交数）与 **`↓N`**（待拉取远程提交数）让同步状态一目了然。
- **在外部浏览器直达 GitHub 仓库（`v1.1.1`）**：点击 Git 侧边栏中的 **`github.com/...` 远程地址**，或在文件资源管理器中右键点击已关联 GitHub 的工作区根目录选择 **`GitHub — 在默认浏览器中打开`**，即可在系统默认外部浏览器直接查看提交记录、Issues 与 PR（自动复用私有仓库登录态）。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 令牌安全性如何保障？（AES-256-GCM · DPAPI）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="令牌安全性如何保障？（AES-256-GCM · DPAPI）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **绝不明文落盘至工作区或 `.git/config`**：您输入的 PAT 绝不会以明文形式写入 Markdown 工作文件夹或 `.git/config`，即使公开或分享仓库目录也不会泄露密钥。
- **macOS**：采用 **AES-256-GCM** 加密保存在应用专属私有安全文件（仅所有者可读 `0600` 权限）中，仅在执行 Push/Pull 时于内存短暂解密完成 HTTPS 认证。
- **Windows**：保存在与当前 Windows 账户绑定的 **Windows DPAPI** 加密存储中，并与系统安装的 `git.exe` 安全交互。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 常见问题与排错指南（FAQ）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="常见问题与排错指南（FAQ）" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Q1. 提示 `401 Bad credentials` 或认证失败怎么办？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="Q1. 提示 401 Bad credentials 或认证失败怎么办？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 常见原因包括误填了普通 GitHub 登录密码、复制令牌时前后带入了空格，或令牌已过期。
- 请返回 STEP 1 重新生成令牌并重新粘贴，点击 **`登录 GitHub 并验证权限`** 进行核验。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q2. 登录验证成功，但执行 `Push` 时报 `403 Permission denied`？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Q2. 登录验证成功，但执行 Push 时报 403 Permission denied？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 这表示令牌缺少仓库的 **写入权限**：
  - **Classic 令牌**：请确认生成时勾选了 **`repo`** 权限项。
  - **Fine-grained 令牌**：请确认 **Repository access** 已覆盖目标仓库（`All repositories` 或选定该仓库），并且在 **Permissions → `+ Add permissions`** 中添加了 **`Contents`** 并设为 **`Read and write`**。（若保持默认的 `Repositories 0`，虽然能通过账号登录检查，但 Push 时会触发 `403`。）

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q3. 填入了 `git@github.com:username/repo.git` 却无法连接？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Q3. 填入了 git@github.com:username/repo.git 却无法连接？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 为免去繁琐的 SSH 密钥配置，MarkSketch 统一采用开箱即用的 **HTTPS + PAT 认证**。
- 请改用 `https://github.com/username/repo.git` 格式，或直接点击输入框下方弹出的 **`将 SSH URL 转换为 HTTPS`** 按钮。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q4. 忘记了旧令牌或需要在另一台电脑重新配置？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Q4. 忘记了旧令牌或需要在另一台电脑重新配置？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- GitHub 不会再次明文展示旧令牌。请前往 GitHub 的 **Settings → Developer settings → Personal access tokens** 生成新令牌填入，并及时删除/吊销（`Delete` / `Revoke`）不再使用的旧令牌。

[← 上一篇：7.2 提交、快照恢复与分支管理]({{ '/zh/start/git/02-commits-snapshots-branches.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：8.1 AI API 密钥与本地加密安全设置 →]({{ '/zh/start/ai/01-api-keys-security.html' | relative_url }})

</div>
</div>
</article>
</section>
