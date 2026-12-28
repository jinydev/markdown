---
layout: docs
title: "1.1 Install & Screen Layout (5 Platforms)"
section: User Manual
version: MarkSketch v1.1.1
---

# 1.1 Install & Screen Layout (App Stores & Direct Purchase)

MarkSketch offers two installation and licensing options tailored to your environment and preferred purchase model: **Option 1: Official App Stores** and **Option 2: Direct Download One-Time Purchase (Windows Standalone via Polar MoR)**. **Both editions deliver 100% identical native features**—only license activation and update delivery differ.

<section class="ms-doc-section" markdown="1">
## Comparing the Two Installation & Purchase Options

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/download/download_hero_desktop.jpg' | relative_url }}" alt="Comparing the Two Installation & Purchase Options" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

| Category | Option 1 · Official App Stores | Option 2 · Direct Purchase (Windows Standalone) |
| :--- | :--- | :--- |
| **Distribution Channel** | **Apple App Store · Microsoft Store · Google Play** | Direct download of **macOS `.dmg` · Windows `.exe`** from the official website (`mark.jiny.app`) |
| **Feature Parity** | **100% Identical** (editing, extended-margin ink, chalkboard, 16:9 slides, MP4 recording, dictation, Git, AI) | **100% Identical** |
| **Billing & License** | Store in-app purchase (**Basic / Pro / Premium subscriptions** + optional Lifetime) | **No subscriptions · One-time lifetime license only (`$79.99`, Polar.sh MoR)** → serial key activation *(also supports offline keys `MSK1-...`)* |
| **Updates** | Automatic background updates via each official App Store | Running a newer setup wizard automatically detects your existing install (Update / Repair / Uninstall) |
| **Recommended For** | Users who prefer automatic store updates and unified store accounts | Users who want a one-time lifetime license without subscriptions, or Windows PCs / institutions with restricted store access |

</div>

<article class="ms-doc-article" markdown="1">
### Option 1 · Official App Stores (Direct Store Pages Once Live)

<div class="ms-doc-article-wide" markdown="1">

{% include store_badges.html local_anchor=true %}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### <a id="install-direct"></a>Option 2 · Direct Download &amp; Polar One-Time Lifetime License (Windows Standalone)

<div class="ms-doc-article-wide" markdown="1">

{% include standalone_download.html %}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows Standalone Direct Purchase & Polar Serial Key Guide

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/pricing_polar_license.jpg' | relative_url }}" alt="Windows Standalone Direct Purchase & Polar Serial Key Guide" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Download the Installer & Run the Setup Wizard**
   - Choose the installer matching your PC architecture from the section above:
     - Standard Intel / AMD 64-bit Windows PC: [`MarkSketch_Setup_1.1.1_x64.exe`]({{ site.data.stores.standalone.download_base }}{{ site.data.stores.standalone.win_x64_url }}) (`51.6 MB`)
     - ARM64 Windows PC (Surface Pro 11 · Snapdragon X · Parallels): [`MarkSketch_Setup_1.1.1_ARM64.exe`]({{ site.data.stores.standalone.download_base }}{{ site.data.stores.standalone.win_arm64_url }}) (`47.4 MB`)
   - The setup wizard supports **8 languages**, installs into `JinyDev\MarkSketch`, registers `.md` / `.markdown` file associations, and adds standard Windows Control Panel uninstall support. Re-running the wizard on an installed PC lets you choose **Update / Reinstall** or **Uninstall**.
   - *(Windows SmartScreen Notice)* If Windows Defender SmartScreen appears on first launch of a direct `.exe` installer, click **More info → Run anyway** to proceed.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. **Start Your 30-Day Full Premium Free Trial**
   - Immediately after installation, explore every Premium capability freely for 30 days with no credit card required.
3. **Purchase a One-Time Lifetime License on Polar.sh (MoR)**
   - Click **Buy Lifetime License via Polar** above (or **Buy via Polar** inside MarkSketch) to open the **Polar.sh** checkout page.
   - As an official **Merchant of Record (MoR)**, Polar securely handles global card payments and VAT/GST tax invoices, and automatically emails your personal serial key immediately upon completion.
4. **Activate Your Serial Key & Transfer Between PCs**
   - Click the trial badge at the top right of MarkSketch (or open **Settings → Enter Serial Key / Purchase**), paste your Polar serial key, and click **Activate Serial Key** to unlock all Premium features permanently.
   - *(Beta Testers / Direct / Institutional Keys)* Developer-issued offline signed keys (`MSK1-...`) verify instantly in the same input field with no internet connection required.
   - Moving to a new PC? Open **Settings → License Info / Deactivate → Deactivate on This PC** (or use the **Polar Customer Portal**) to release your current device slot before activating on the new machine.
{: start="2"}

{% include manual_figure.html lang="en" key="workbench" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 1. System Requirements by Platform

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="1. System Requirements by Platform" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Supported OS**: macOS 14.0 (Sonoma) or later (Apple Silicon & Intel)
- **Highlights**: Pure native macOS app, Built-in Git source control, Finder Quick Look, and 8 UI languages
- **Distribution**: **Apple App Store** (unified purchase across Mac, iPad, and iPhone) and notarized `.dmg` direct builds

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

- **Supported OS**: Windows 10 (19041+) / Windows 11 (`x64` & `ARM64` native)
- **Native Stack**: WinUI 3 + Windows App SDK 1.6 + built-in Edge WebView2 (Mica UI)
- **Distribution**: Official **Microsoft Store** MSIX package + **Direct Standalone `.exe` installer & Polar one-time purchase**

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad & iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad & iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Supported OS**: iPadOS 17.0 or later · iOS 17.0 or later (Universal App)
- **Highlights**: Pure native iPadOS/iOS app, Apple Pencil palm rejection, Built-in Git, and 8 UI languages
- **Distribution**: **Apple App Store** (unified with macOS under a single purchase)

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

- **Supported OS**: Android 8.0 (API 26) or later — Bar smartphones, foldables, and 14-inch tablets
- **Native Stack**: 100% pure Java 17 + AndroidX + Material 3 + WebView
- **Distribution**: **Google Play** (unified across all form factors)

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **30-Day Unrestricted Premium Trial on First Launch**: Every store install includes a full 30-day Premium trial with no payment card required. Even after the trial ends, read-only viewing of your local `.md` files and all 4 core exports (Document PDF, Standalone HTML, GitHub `.md`, Merged `.md`) remain free forever.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Detailed Download & Setup by Platform

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Detailed Download & Setup by Platform" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Install with one click on Windows (Microsoft Store or .exe) and macOS (App Store or Apple-notarized .dmg) and enjoy a full 30-day Premium trial.

</div>

<article class="ms-doc-article" markdown="1">
### <a id="install-apple"></a>1. Apple App Store — macOS · iPad · iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="1. Apple App Store — macOS · iPad · iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Provided as a single universal app across the **Mac App Store** and **iOS/iPadOS App Store**.

#### Installing on macOS

1. Open the **App Store** on your Mac and search for **MarkSketch**.
2. Click **Get** to verify Apple code signing and install automatically into `/Applications`.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. On first launch, click **Add Folder to Workspace (`⇧⌘O`)** in the left explorer to connect any existing local Markdown directory or **iCloud Drive** folder.
4. *(Direct Standalone DMG)* Open `MarkSketch-1.1.1-Standalone-arm64.dmg` (Apple Silicon) or `MarkSketch-1.1.1-Standalone-x86_64.dmg` (Intel)—both Apple-notarized—and drag `MarkSketch.app` into your `Applications` folder.
{: start="3"}

#### Installing on iPad & iPhone

1. Open the **App Store** on your iPad or iPhone, search for **MarkSketch**, and tap **Get**.
2. Launch the app to find a ready-to-use default folder and welcome guide. You can freely work across **three storage spaces**: **(1) App Internal Library, (2) Local On-Device Folders, and (3) iCloud Drive**.
3. If you already purchased on Mac, tap **Settings → Restore Purchases** to unlock your tier across iPad and iPhone at zero extra cost.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### <a id="install-windows"></a>2. Microsoft Store — Windows 10 / 11 (`x64` & `ARM64`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Microsoft Store — Windows 10 / 11 (x64 & ARM64)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

The Windows Store edition ships as an official signed **MSIX package** for clean installation, automatic updates, and zero leftover files on uninstall.

1. Open the **Microsoft Store** from the Windows Start menu and search for **MarkSketch**.
2. Click **Download / Install** to automatically install the native package for your architecture (`x64` Intel/AMD or `ARM64` Snapdragon X).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. Once installed, MarkSketch automatically configures:
   - **Windows Explorer File Associations**: Double-clicking `.md`, `.markdown`, or `.mkd` files opens them directly in MarkSketch.
   - **Default Library & OneDrive Auto-Detection**: Creates `Documents\MarkSketch` automatically and detects `%OneDrive%\MarkSketch` when present.
   - **OS-Native Edge WebView2 & Mica UI**: Uses Windows 11's built-in Edge WebView2 and Mica styling for crisp rendering and a lightweight footprint.
{: start="3"}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### <a id="install-android"></a>3. Google Play — Android Phones · Foldables · 14" Tablets

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="3. Google Play — Android Phones · Foldables · 14&quot; Tablets" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Built in **100% pure native Java 17** with no Kotlin or Flutter runtime overhead, MarkSketch runs smoothly from classic Android 8.0 phones (Galaxy Note 8 class) up to modern foldables (Galaxy Z Fold) and 14-inch tablets.

1. Open **Google Play** on your phone or tablet and search for **MarkSketch**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Tap **Install** and open the app—the layout adapts automatically to your display:
   - **Bar Smartphones**: One-handed single-pane explorer, clean top icon toolbar, and swipe-left instant new document.
   - **Foldable Phones**: Seamless state-preserving transition between folded single-pane mode and unfolded dual-pane explorer + split editing.
   - **14-Inch Tablets / Samsung DeX**: Desktop-grade dual-pane explorer, 1:1 split editing, and hardware keyboard shortcuts.
3. From the explorer's bottom action bar, connect **On-Device Local Folders** or **Google Drive / OneDrive** via Android's official Storage Access Framework (SAF) to edit `.md` files and `.mkink` annotations in place.
{: start="2"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Desktop Screen Layout (6 Core Zones on macOS & Windows)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_01_start.jpg' | relative_url }}" alt="3. Desktop Screen Layout (6 Core Zones on macOS & Windows)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

![MarkSketch Desktop 6-Zone Screen Layout]({{ '/assets/img/screenshots/en/main-preview.png' | relative_url }})

Both macOS and Windows share the same **6 distraction-free workbench zones** focused on local Markdown management and writing:

</div>

<article class="ms-doc-article" markdown="1">
### 1. Top Titlebar

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Top Titlebar" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Clickable inline filename rename, **Save (`⌘S` / `Ctrl+S`)**, external-change **Reload (`⇧⌘R` / `Ctrl+Shift+R`)**, in-document Find (`⌘F` / `Ctrl+F`), AI Drawer (`⌥⌘A` / `Ctrl+Shift+A`), and Settings (`⌘,` / Settings icon) on one clean bar.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Formatting Toolbar (Below Titlebar)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Formatting Toolbar (Below Titlebar)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Undo (`⌘Z` / `Ctrl+Z`) and Redo, H1–H3, emphasis, lists, links, images, **Markdown2 columns/callouts**, tables, code, and math equations.
- On the right end: zoom controls, line-number gutter, and Live Annotation Mode (`⌥⌘D` / `Ctrl+D`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Left Mini Rail

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. Left Mini Rail" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Fixed icon rail for Workspaces (`⌃⌘1` / `Ctrl+Shift+1`), Outline Tree (`⌃⌘2` / `Ctrl+Shift+2`), Built-in Git (`⌃⌘3` / `Ctrl+Shift+3`), Edit Lock, Annotation, and Settings.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Animated Overlay Drawer

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="4. Animated Overlay Drawer" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Smoothly opens and closes the Workspace Explorer, Hierarchical Outline (`H1`–`H6`), and Git panel without jarring Preview text reflow.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Main Document Canvas

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="5. Main Document Canvas" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Switch seamlessly among **Preview Direct Edit (with default Edit Lock protection)**, **Raw Code**, and **1:1 Split Sync**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. Bottom Status Bar

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="6. Bottom Status Bar" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Displays the **Edit Lock pill (`Read-Only` ↔ `Editing`)**, live word/character/line counts and reading time, auto-save status, view-mode switcher (`Preview / Code / Split`), Focus/Typewriter modes, and the 4 editorial themes.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Adaptive Tablet, Foldable & Smartphone Layout (iPad · iPhone · Android)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="4. Adaptive Tablet, Foldable & Smartphone Layout (iPad · iPhone · Android)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Pure native adaptive UI automatically tailors itself for iPad, iPhone, Android phones, foldables, and 14-inch tablets.

![MarkSketch Tablet Split Editing and Live Annotation]({{ '/assets/img/screenshots/android-tablet-split.png' | relative_url }})

</div>

<article class="ms-doc-article" markdown="1">
### iPad & 14-Inch Android Tablets (Including Samsung DeX)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad & 14-Inch Android Tablets (Including Samsung DeX)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Explorer**: Dual-pane layout pairing the left file sidebar with a live document preview on the right.
- **Editor**: Displays the active filename in the top bar with **Preview / Code / 1:1 Split**, Apple Pencil & S-Pen palm rejection, and Magic Keyboard / hardware keyboard shortcuts.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Foldable Smartphones (Galaxy Z Fold, etc.)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Foldable Smartphones (Galaxy Z Fold, etc.)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Continuity Layout**: Switches seamlessly from a single-pane cover display to a **dual-pane explorer + split editor** when unfolded without losing scroll position or edits.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPhone & Bar Smartphones (Galaxy Note, etc.)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="iPhone & Bar Smartphones (Galaxy Note, etc.)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **One-Handed Mobile Design**: Clean single-pane list with top icon actions (Settings, New Folder, `+`), **swipe-left quick new document**, slide-out Outline drawer, default Edit Lock with one-tap bottom pill unlock, and 1-finger drawing / 2-finger scrolling.

[← Manual Home]({{ '/start/' | relative_url }}) | [Next: 1.2 Menu Structure & 6 Workspace Areas →]({{ '/start/getting-started/02-layout.html' | relative_url }})

</div>
</div>
</article>
</section>
