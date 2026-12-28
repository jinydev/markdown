---
layout: docs
title: "2.3 Cloud Sync Strategy (iCloud · OneDrive · Google Drive)"
section: User Manual
version: MarkSketch v1.1.1
---

# 2.3 Cloud Sync Strategy (iCloud · OneDrive · Google Drive)

Rather than locking your notes inside a proprietary sync service, MarkSketch adopts a **Local-First sync strategy**: register any standard cloud-synced folder directly as a workspace. You pay **$0 in extra cloud sync subscriptions**, and your plain `.md` files, `.mkink` vector ink, and `./img/` assets stay 100% identical across all 5 platforms.

---

{% include manual_figure.html lang="en" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. Best Cloud Setup for Your Device Mix

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="1. Best Cloud Setup for Your Device Mix" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Use iCloud Drive for Apple devices, OneDrive for mixed Windows/Mac/Android workflows, Google Drive for Android-first setups, or Built-in Git for team versioning.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Apple Ecosystem (Mac · iPad · iPhone) → **iCloud Drive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="1. Apple Ecosystem (Mac · iPad · iPhone) → iCloud Drive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Mac**: Press `⇧⌘O` to register `iCloud Drive/MarkSketch` (or any iCloud directory) as a workspace.
- **iPad & iPhone**: Tap `+` in the Explorer → **Connect iCloud Drive Folder** and select the exact same folder.
- **Real-World Workflow**: Draft your lecture notes with a keyboard on Mac, then walk into class with your iPad—your latest note is already open and ready for live Apple Pencil `.mkink` annotation and 16:9 slide presentation.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Mixed Windows PC + Mac + Android → **Microsoft OneDrive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Mixed Windows PC + Mac + Android → Microsoft OneDrive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Windows**: MarkSketch automatically detects `%OneDrive%\MarkSketch` on setup for one-click workspace registration.
- **macOS**: Add your local OneDrive sync folder using `⇧⌘O`.
- **Android**: Tap `+` → **Connect Cloud Folder** and link OneDrive directly via Android SAF.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Android Phones · Foldables · 14" Tablets → **Google Drive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="3. Android Phones · Foldables · 14&quot; Tablets → Google Drive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Android**: Register a Google Drive directory via Android's Storage Access Framework (SAF) to continue writing seamlessly across Bar phones, Galaxy Z Fold, and 14-inch tablets.
- **Desktop Companion**: Install Google Drive for Desktop on macOS/Windows and register its local mirror folder as a MarkSketch workspace.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Developers & Technical Documentation Teams → **Built-in Git + GitHub / GitLab**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. Developers & Technical Documentation Teams → Built-in Git + GitHub / GitLab" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- When you need conflict-free collaboration, branch workflows, and full commit history instead of simple file sync, manage your workspace folder as a Git repository.
- See the [Built-in Git Source Control Guide]({{ '/git/' | relative_url }}) for full setup instructions.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Three Pro Tips to Avoid Cross-Device Sync Conflicts

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="2. Three Pro Tips to Avoid Cross-Device Sync Conflicts" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Reload Immediately When the Orange Indicator Appears (`⇧⌘R`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Reload Immediately When the Orange Indicator Appears (⇧⌘R)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- After annotating on iPad and returning to your Mac, an orange indicator dot appears on the top **Reload** button as soon as iCloud syncs the change.
- Press `⇧⌘R` before typing to pull in the newest `.md` prose and `.mkink` strokes cleanly with zero conflict copies.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Always Keep Image Paths Relative (`./img/`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="2. Always Keep Image Paths Relative (./img/)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Whenever you paste or insert an image, MarkSketch saves it into `./img/` relative to the document.
- Because absolute paths like `/Users/name/...` are never written into your Markdown, images inserted on Mac render flawlessly on iPad, Windows, and Android.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Keep Every `.md` Document Paired with Its `.mkink` Sidecar

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="3. Keep Every .md Document Paired with Its .mkink Sidecar" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- `lecture.md` and `lecture.mkink` live side by side in the same folder.
- Because MarkSketch automatically renames and moves `.mkink` sidecars whenever you rename or move a document inside the app, organize your files from MarkSketch's built-in Explorer whenever possible.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Previous: 2.2 Multi-Tab, Recents & Quick Open]({{ '/start/workspace/02-multitab-quickopen.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 2.4 Mobile Swipe & File Move →]({{ '/start/workspace/04-mobile-swipe-move.html' | relative_url }})

</div>
</article>
</section>
