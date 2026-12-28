---
layout: docs
title: "1.1 安装方式与界面布局"
section: "入门与基础设置"
version: MarkSketch v1.1.1
---

# 1.1 安装方式与界面布局

MarkSketch 根据用户的使用环境与偏好的购买方式，提供 **1. 官方应用商店版** 与 **2. 独立安装包直购版（Standalone · Polar 一次性买断）** 两种安装途径。**两种方式的应用功能 100% 完全一致**，仅在授权验证与更新机制上有所不同。

<section class="ms-doc-section" markdown="1">
## 两种安装与购买方式对比

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/download/download_hero_desktop.jpg' | relative_url }}" alt="两种安装与购买方式对比" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

| 项目 | 方式 1 · 官方应用商店版 | 方式 2 · 独立安装包直购版（Windows Standalone） |
| :--- | :--- | :--- |
| **分发渠道** | **Apple App Store · Microsoft Store · Google Play** | 官方网站（`mark.jiny.app`）直接下载 **macOS `.dmg` · Windows `.exe`** |
| **功能差异** | **100% 完全一致**（编辑、扩展边距批注、黑板、16:9 演示、MP4 录课、语音听写、Git、AI） | **100% 完全一致** |
| **付款与授权** | 商店应用内购买（**订阅制 Basic / Pro / Premium** + 永久会员可选） | **无订阅 · 仅提供一次性买断永久版（$79.99，Polar.sh MoR）** → 序列号激活*（含离线密钥 `MSK1-...`）* |
| **自动更新** | 由各官方应用商店后台自动更新 | 运行新版安装向导时自动检测现有安装（可选更新或卸载） |
| **适用人群** | 偏好自动更新与商店统一账号管理的用户 | 希望无订阅一次买断，或处于应用商店访问受限环境的 Windows PC 与机构 |

</div>

<article class="ms-doc-article" markdown="1">
### 方式 1 · 官方应用商店（审核上架后可直接跳转至各商店页面）

<div class="ms-doc-article-wide" markdown="1">

{% include store_badges.html local_anchor=true %}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### <a id="install-direct"></a>方式 2 · 直接下载与 Polar 一次性永久授权购买（Windows Standalone）

<div class="ms-doc-article-wide" markdown="1">

{% include standalone_download.html %}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows 独立安装包直购与 Polar 序列号激活指南

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/pricing_polar_license.jpg' | relative_url }}" alt="Windows 独立安装包直购与 Polar 序列号激活指南" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **下载安装包并运行安装向导**
   - 在上方卡片中根据您的 PC 架构下载对应安装向导并运行：
     - 常规 Intel / AMD 64 位 Windows PC：[`MarkSketch_Setup_1.1.1_x64.exe`]({{ site.data.stores.standalone.download_base }}{{ site.data.stores.standalone.win_x64_url }})（`51.6 MB`）
     - ARM64 Windows PC（Surface Pro 11 · Snapdragon X · Parallels）：[`MarkSketch_Setup_1.1.1_ARM64.exe`]({{ site.data.stores.standalone.download_base }}{{ site.data.stores.standalone.win_arm64_url }})（`47.4 MB`）
   - 安装向导支持 **8 种语言**，默认安装至 `JinyDev\MarkSketch` 目录，自动关联 `.md` / `.markdown` 文件并注册控制面板卸载项。在已安装本应用的 PC 上再次运行时，可选择 **更新/重新安装** 或 **卸载** 模式。
   - *（Windows SmartScreen 提示）* 首次运行直接分发的 `.exe` 安装包时，若出现 Windows 保护提示框，点击 **`更多信息 → 仍要运行`** 即可继续。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. **开启 30 天全功能免费试用**
   - 安装完成后无需绑定银行卡，即可自由体验全部 Premium 功能长达 30 天。
3. **在 Polar.sh（MoR）购买一次性永久授权**
   - 点击上方的 **`在 Polar 购买永久授权`** 按钮（或应用内的 **`通过 Polar 购买`** 按钮），前往 **Polar.sh** 结账页面。
   - Polar 作为官方 **Merchant of Record（MoR）** 安全处理国际银行卡支付与税务（VAT/GST）发票；付款完成后，**专属序列号将立即自动发送至您的邮箱**。
4. **在应用中激活序列号与跨 PC 迁移（解绑）**
   - 点击 MarkSketch 右上角的试用徽章（或 **`设置 → 输入序列号 / 购买`**），粘贴 **从 Polar 收到的序列号** 并点击 **`[激活序列号]`**，即可永久解锁全部 Premium 功能。
   - *（内测用户 / 亲友 / 机构发放）* 开发者签发的离线签名密钥（`MSK1-...`）同样可在该输入框中离线即时验证。
   - 更换新电脑时，只需前往 **`设置 → 授权信息 / 解绑 → 在此 PC 上解绑授权`**（或通过 **Polar 客户门户**）解除旧设备激活，再于新 PC 上重新输入即可。
{: start="2"}

{% include manual_figure.html lang="zh" key="workbench" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 1. 各平台系统要求

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="1. 各平台系统要求" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **支持系统**：macOS 14.0（Sonoma）及以上（Apple Silicon · Intel）
- **核心特性**：macOS 纯原生应用 · 内置 Git 版本控制 · Finder Quick Look · 支持 8 种语言
- **分发渠道**：**Apple App Store**（与 iPad · iPhone 统一订阅）及 DMG 直接分发版

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **支持系统**：Windows 10（19041+）/ Windows 11（`x64` · `ARM64` 原生）
- **原生技术栈**：WinUI 3 + Windows App SDK 1.6 + 系统内置 Edge WebView2（Mica 材质界面）
- **分发渠道**：**Microsoft Store** 官方 MSIX 安装包 + **独立安装包（Standalone `.exe`）直接下载与 Polar 一次性买断**

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad · iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **支持系统**：iPadOS 17.0 及以上 · iOS 17.0 及以上（通用应用）
- **核心特性**：iPadOS · iOS 纯原生应用 · Apple Pencil 防误触 · 内置 Git · 支持 8 种语言
- **分发渠道**：**Apple App Store**（与 Mac 共享一次订阅）

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **支持系统**：Android 8.0（API 26）及以上 — 直板手机 · 折叠屏 · 14 英寸平板
- **原生技术栈**：100% 纯 Java 17 + AndroidX + Material 3 + WebView
- **分发渠道**：**Google Play**（全形态设备统一适配）

> **安装即享 30 天 Premium 全功能免费试用**：在任意商店安装后，无需绑定支付方式即可畅享 30 天全部功能。试用期结束后，现有本地 `.md` 文档的只读查阅及 4 种基础导出（PDF · HTML · GitHub `.md` · 合并 `.md`）仍永久免费。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 各平台详细下载与安装步骤

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. 各平台详细下载与安装步骤" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在 Windows（Microsoft Store · .exe）与 macOS（App Store · Apple 公证 .dmg）一键安装，立即畅享 30 天全功能试用。

</div>

<article class="ms-doc-article" markdown="1">
### <a id="install-apple"></a>1. Apple App Store — macOS · iPad · iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="1. Apple App Store — macOS · iPad · iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

在 **Mac App Store** 与 **iOS/iPadOS App Store** 中以统一应用形式提供。

#### macOS 安装步骤

1. 在 Mac 上打开 **App Store** 并搜索 **`MarkSketch`**。
2. 点击 **`获取（安装）`**，通过 Apple 签名验证后将自动安装至 `应用程序（Applications）` 文件夹。
3. 首次启动后，在左侧资源管理器中点击 **`添加文件夹到工作区`（`⇧⌘O`）**，即可直接接入现有的本地 Markdown 目录或 **iCloud Drive** 文件夹。
4. *（使用直接分发版时）* Apple Silicon Mac 下载 `MarkSketch-1.1.1-Standalone-arm64.dmg`，Intel Mac 下载 `MarkSketch-1.1.1-Standalone-x86_64.dmg`（均通过 Apple 官方公证），双击打开后将 `MarkSketch.app` 拖入 `Applications` 文件夹即可完成安装。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

#### iPad · iPhone 安装步骤

1. 在 iPad 或 iPhone 的 **App Store** 中搜索 **`MarkSketch`** 并轻点 **`获取`**。
2. 安装后打开应用，默认文档库与欢迎指南会立即就绪，您可在 **应用内置文档库、设备本地外部文件夹、iCloud Drive** 三种存储空间中自由切换。
3. 若已在 Mac 上购买年度统一订阅，只需前往 **`设置 → 恢复之前购买`** 一键同步，即可在 iPad 与 iPhone 上免费解锁相同权限。

</div>
</article>

<article class="ms-doc-article" markdown="1">
### <a id="install-windows"></a>2. Microsoft Store — Windows 10 / 11（`x64` · `ARM64`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Microsoft Store — Windows 10 / 11（x64 · ARM64）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Windows 商店版通过微软官方 **MSIX 安装包** 分发，无需手动安装额外运行时，即可干净地完成安装、更新与卸载。

1. 在 Windows 开始菜单打开 **Microsoft Store** 并搜索 **`MarkSketch`**。
2. 点击 **`下载 / 安装`**，系统将自动安装匹配当前 PC 架构（`x64` Intel/AMD 或 `ARM64` Snapdragon X）的原生安装包。
3. 安装完成后将自动配置以下集成项：
   - **Windows 资源管理器文件关联**：双击 `.md`、`.markdown`、`.mkd` 文件即可直接用 MarkSketch 打开。
   - **默认文档库与 OneDrive 自动检测**：自动初始化 `文档（Documents）\MarkSketch` 默认工作区；若存在 `%OneDrive%\MarkSketch` 目录，将自动注册至工作区。
   - **调用系统内置 Edge WebView2**：充分利用 Windows 11 原生内置的 Edge WebView2 与 Mica 视觉材质，启动轻快、渲染清晰。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### <a id="install-android"></a>3. Google Play — Android 手机 · 折叠屏 · 14 英寸平板

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="3. Google Play — Android 手机 · 折叠屏 · 14 英寸平板" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Android 版不依赖 Kotlin 或 Flutter，采用 **100% 纯 Java 17 原生架构** 打造，从早期手机（Android 8.0 / Galaxy Note 8 级别）到最新折叠屏（Galaxy Z Fold）与 14 英寸大屏平板均可流畅安装运行。

1. 在手机或平板上打开 **Google Play 商店** 并搜索 **`MarkSketch`**。
2. 轻点 **`安装`**，下载后启动应用，界面会根据屏幕尺寸自动匹配最佳布局：
   - **直板手机**：单手友好的单栏资源管理器 + 顶部图标工具栏 + 左滑快速新建文档
   - **折叠屏手机**：折叠态（单栏）与展开态（双栏资源管理器 + 分屏编辑）无损自动切换
   - **14 英寸平板 / Samsung DeX**：桌面级双栏资源管理器 + 分屏编辑 + 外接键盘快捷键
3. 通过资源管理器底部操作项调用 Android 官方文件选择器（SAF），即可挂载 **设备本地文件夹** 或 **Google Drive · OneDrive** 目录/文件，直接管理云端的 `.md` 与 `.mkink` 批注文件。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 桌面端界面布局（macOS · Windows 通用 6 大区域）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_01_start.jpg' | relative_url }}" alt="3. 桌面端界面布局（macOS · Windows 通用 6 大区域）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

![MarkSketch 桌面端 6 大界面区域]({{ '/assets/img/screenshots/zh/main-preview.png' | relative_url }})

macOS 与 Windows 版本均围绕减少干扰、专注本地 Markdown 管理与写作而打造，采用 **一致的 6 大功能区域**：

</div>

<article class="ms-doc-article" markdown="1">
### 1. 顶部标题栏（窗口最上方）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. 顶部标题栏（窗口最上方）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 单击文件名即可原地重命名，并一行排布 **`保存`**（`⌘S` / `Ctrl+S`）、外部变更提醒 **`重新加载`**（`⇧⌘R` / `Ctrl+Shift+R`）、文内查找（`⌘F` / `Ctrl+F`）、AI 面板（`⌥⌘A` / `Ctrl+Shift+A`）与设置（`⌘,` / 设置图标）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. 格式工具栏（标题栏下方）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. 格式工具栏（标题栏下方）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 提供撤销（`⌘Z` / `Ctrl+Z`）、重做、H1–H3 标题、强调格式、列表、链接、图片、**Markdown2 多栏/提示框**、表格、代码块与数学公式按钮。
- 右侧末端可快速切换缩放比例、行号边栏及课堂批注模式（`⌥⌘D` / `Ctrl+D`）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 左侧极简侧轨（窗口最左侧）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. 左侧极简侧轨（窗口最左侧）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 固定放置工作区（`⌃⌘1` / `Ctrl+Shift+1`）、大纲目录树（`⌃⌘2` / `Ctrl+Shift+2`）、Git 版本控制（`⌃⌘3` / `Ctrl+Shift+3`）、编辑锁、批注与设置入口图标。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. 覆盖式动画抽屉（紧邻极简侧轨）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="4. 覆盖式动画抽屉（紧邻极简侧轨）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 工作区浏览器、层级大纲（H1–H6）与 Git 面板以平滑的覆盖动画展开或收起，最大程度减少 Preview 正文重排引起的闪烁。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. 主画布编辑区（中央）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="5. 主画布编辑区（中央）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 可在 **Preview 直接编辑（默认开启编辑锁保护）** / **Code 源码** / **1:1 分屏模式** 间自由切换，专注撰写与审阅文档。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. 底部状态栏（窗口最下方）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="6. 底部状态栏（窗口最下方）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 集成 **编辑锁胶囊按钮（只读保护 ↔ 编辑中）**、字数/字符/行数/预计阅读时间统计、自动保存状态、视图切换（`Preview / Code / 分屏`）、专注/打字机模式与 4 套主题选择。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 平板 · 折叠屏 · 手机自适应界面布局（iPad · iPhone · Android）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="4. 平板 · 折叠屏 · 手机自适应界面布局（iPad · iPhone · Android）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

根据 iPad、iPhone 与 Android 手机、折叠屏、14 英寸平板屏幕尺寸自动适配的纯原生交互界面。

![MarkSketch 平板分屏编辑与课堂批注]({{ '/assets/img/screenshots/android-tablet-split.png' | relative_url }})

</div>

<article class="ms-doc-article" markdown="1">
### iPad · 14 英寸 Android 平板（含 DeX）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · 14 英寸 Android 平板（含 DeX）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **资源管理器**：左侧文件栏与右侧实时预览并排呈现的 **双栏浏览器**。
- **编辑器**：顶部显示当前文件名，支持 **Preview / Code / 1:1 分屏**、Apple Pencil / S-Pen 硬件防误触，以及 Magic Keyboard 与外接键盘快捷键。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 折叠屏手机（如 Galaxy Z Fold）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="折叠屏手机（如 Galaxy Z Fold）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **连续性布局**：外屏折叠态呈现单栏浏览器，展开内屏后自动切换为 **双栏浏览器 + 分屏编辑**，当前编辑与滚动状态完全保留。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPhone · 直板智能手机（如 Galaxy Note）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="iPhone · 直板智能手机（如 Galaxy Note）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **单手移动端优化**：简洁单栏列表与顶部图标按钮（设置、新建文件夹、`+`），支持 **左滑快速新建文档**、左侧滑出大纲抽屉、默认编辑锁及底部胶囊一键解锁、单指书写 / 双指滚动。

[← 手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：1.2 菜单结构与 6 大工作区 →]({{ '/zh/start/getting-started/02-layout.html' | relative_url }})

</div>
</div>
</article>
</section>
