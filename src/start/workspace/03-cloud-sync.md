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

## 1. Best Cloud Setup for Your Device Mix

{% include manual_visual.html img="/assets/img/features/man_cloud_sync.jpg" caption="Use iCloud Drive for Apple devices, OneDrive for mixed Windows/Mac/Android workflows, Google Drive for Android-first setups, or Built-in Git for team versioning." %}

### 1. Apple Ecosystem (Mac · iPad · iPhone) → **iCloud Drive**
- **Mac**: Press `⇧⌘O` to register `iCloud Drive/MarkSketch` (or any iCloud directory) as a workspace.
- **iPad & iPhone**: Tap `+` in the Explorer → **Connect iCloud Drive Folder** and select the exact same folder.
- **Real-World Workflow**: Draft your lecture notes with a keyboard on Mac, then walk into class with your iPad—your latest note is already open and ready for live Apple Pencil `.mkink` annotation and 16:9 slide presentation.

### 2. Mixed Windows PC + Mac + Android → **Microsoft OneDrive**
- **Windows**: MarkSketch automatically detects `%OneDrive%\MarkSketch` on setup for one-click workspace registration.
- **macOS**: Add your local OneDrive sync folder using `⇧⌘O`.
- **Android**: Tap `+` → **Connect Cloud Folder** and link OneDrive directly via Android SAF.

### 3. Android Phones · Foldables · 14" Tablets → **Google Drive**
- **Android**: Register a Google Drive directory via Android's Storage Access Framework (SAF) to continue writing seamlessly across Bar phones, Galaxy Z Fold, and 14-inch tablets.
- **Desktop Companion**: Install Google Drive for Desktop on macOS/Windows and register its local mirror folder as a MarkSketch workspace.

### 4. Developers & Technical Documentation Teams → **Built-in Git + GitHub / GitLab**
- When you need conflict-free collaboration, branch workflows, and full commit history instead of simple file sync, manage your workspace folder as a Git repository.
- See the [Built-in Git Source Control Guide]({{ '/git/' | relative_url }}) for full setup instructions.

---

## 2. Three Pro Tips to Avoid Cross-Device Sync Conflicts

### 1. Reload Immediately When the Orange Indicator Appears (`⇧⌘R`)
- After annotating on iPad and returning to your Mac, an orange indicator dot appears on the top **Reload** button as soon as iCloud syncs the change.
- Press `⇧⌘R` before typing to pull in the newest `.md` prose and `.mkink` strokes cleanly with zero conflict copies.

### 2. Always Keep Image Paths Relative (`./img/`)
- Whenever you paste or insert an image, MarkSketch saves it into `./img/` relative to the document.
- Because absolute paths like `/Users/name/...` are never written into your Markdown, images inserted on Mac render flawlessly on iPad, Windows, and Android.

### 3. Keep Every `.md` Document Paired with Its `.mkink` Sidecar
- `lecture.md` and `lecture.mkink` live side by side in the same folder.
- Because MarkSketch automatically renames and moves `.mkink` sidecars whenever you rename or move a document inside the app, organize your files from MarkSketch's built-in Explorer whenever possible.

---

[← Previous: 2.2 Multi-Tab, Recents & Quick Open]({{ '/start/workspace/02-multitab-quickopen.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 2.4 Mobile Swipe & File Move →]({{ '/start/workspace/04-mobile-swipe-move.html' | relative_url }})
