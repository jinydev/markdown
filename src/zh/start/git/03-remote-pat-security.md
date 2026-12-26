---
layout: docs
title: "7.3 GitHub 远程同步与 PAT 令牌获取配置指南"
---

# 7.3 GitHub 远程同步与 PAT 令牌获取配置指南

将 MarkSketch 连接到 GitHub，即可在 **macOS 和 Windows** 之间通过加密 HTTPS 安全备份并同步 Markdown 文档。即使是首次配置的新手，按以下步骤也只需 **2 分钟** 即可完成。

---

{% include manual_figure.html lang="zh" key="integrated_studio" %}

## 为什么需要 PAT 令牌而不是账户密码？

出于安全政策，GitHub 已停止在 Git HTTPS Push/Pull 中直接使用登录密码。您只需在 GitHub 生成一次专用的 **Personal Access Token（个人访问令牌，PAT）** 并填入 MarkSketch，即可安全同步。

| 令牌类型 | 前缀 | 权限范围 | 适用人群 |
| :--- | :--- | :--- | :--- |
| **Classic 令牌** *（新手推荐）* | `ghp_...` | 您的全部仓库（公开与私有） | 希望快速同步多个文档仓库的用户 |
| **Fine-grained 令牌** *（最小权限）* | `github_pat_...` | 仅限指定的特定仓库 | 仅希望授权 1~2 个特定仓库的高级用户 |

---

## 第 1 步：在 GitHub 获取 PAT 令牌

打开 MarkSketch 左侧 **Git 面板**，点击顶部的 **远程 / GitHub 登录设置** 按钮。

### 方式 A：新手推荐 — Classic 令牌（`ghp_...`）

1. 点击设置窗口中的 **`在 GitHub 登录并创建令牌 (repo)`** 链接（直达：[创建 Classic 令牌](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo)）。
2. 在浏览器中登录您的 GitHub 账号（含双重验证）。
3. 页面已自动填好 **Note（备注）** 并勾选 **`repo`** 权限。
4. 在 **Expiration（有效期）** 中选择期限（如 `90 days` 或 `No expiration`）。
5. 滚动到底部点击绿色的 **`Generate token`**，立即复制显示的 **`ghp_...`** 字符串。

> ⚠️ **重要提示：** 令牌**仅在创建后的当前页面显示一次**。关闭页面后无法再次查看，请立刻复制并粘贴到 MarkSketch（如不慎遗失，删除旧令牌重新生成即可）。

### 方式 B：按仓库精细授权 — Fine-grained 令牌（`github_pat_...`）

1. 点击设置窗口中的 **`Fine-grained 令牌`** 链接（直达：[创建 Fine-grained 令牌](https://github.com/settings/personal-access-tokens/new)）。
2. 填写 **Token name** 与 **Expiration**（默认 `7 days`，建议改为 `90 days` 等），在 **Repository access** 中选择 **`All repositories`** 或 **`Only select repositories`**。
3. 点击 **Permissions** 框右上角的 **`+ Add permissions`** 按钮 *（默认为 `Repositories 0`，必须手动添加写入权限）*。
4. 勾选 **`Contents`**，并将新增的 **`Contents`** 权限下拉框改为 **`Read and write`**（`Metadata` 会自动设为 `Read-only`）。
5. 点击 **`Generate token`** 并复制 **`github_pat_...`** 令牌。

---

## 第 2 步：在 MarkSketch 中粘贴并验证

1. 返回 MarkSketch 的 **GitHub 登录与远程仓库设置** 窗口。
2. 将复制的令牌粘贴到 **Personal Access Token (PAT)** 输入框中（**GitHub 用户名**可留空，验证后自动填入）。
3. 点击 **`登录并验证权限`** 按钮。
4. 验证通过后，系统会自动填入 **GitHub 用户名**、**提交作者姓名/邮箱**，并加载**您的 GitHub 仓库列表**。

---

## 第 3 步：连接远程仓库（`origin`）并测试

1. 从下拉菜单 **我的 GitHub 仓库** 中直接选择目标仓库，或手动粘贴 HTTPS 地址（例如 `https://github.com/username/my-notes.git`）。
   - *（若粘贴了 `git@github.com:...` 格式的 SSH 地址，可点击下方按钮一键转换为 HTTPS）*
2. 点击 **`实时连接测试 (HTTPS + 权限检查)`** 确认连接和写入权限正常。
3. 点击右下角 **`加密保存`** 完成配置。

---

## 第 4 步：日常 Pull / Push 与安全机制

- **一键同步**：通过 Git 面板顶部的 **Pull**（拉取）和 **Push**（推送）按钮同步更改，分支栏中的 **`↑N` / `↓N`** 会实时显示领先/落后提交数。
- **本地加密安全**：PAT 绝不会以明文写入项目目录或 `.git/config`。**macOS** 使用 `0600` 权限的 **AES-256-GCM** 加密存储；**Windows** 使用绑定当前用户的 **DPAPI** 加密存储。

---

## 常见问题排查

- **401 认证失败**：请确认粘贴的是 PAT（而非账号密码）、前后没有多余空格且令牌未过期。
- **403 推送被拒绝**：Classic 令牌需勾选 **`repo`**；Fine-grained 令牌需选中目标仓库并通过 **`+ Add permissions`** 添加 **`Contents: Read and write`**（若显示 `Repositories 0` 则推送会报 `403`）。
- **SSH 地址无法连接**：MarkSketch 使用 HTTPS + PAT 认证，请改用 `https://github.com/user/repo.git`。

---

下一步：[8.1 API 密钥与本地 LLM 安全设置 →]({{ '/zh/start/ai/01-api-keys-security.html' | relative_url }})
