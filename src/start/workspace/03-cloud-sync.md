---
layout: docs
title: "2.3 Cloud Sync Strategy"
---

# 2.3 Cloud Sync Strategy (iCloud · OneDrive · Google Drive)

Because MarkSketch stores plain `.md` files and lightweight `.mkink` JSON sidecars directly inside standard folders, you can sync across every device using the cloud storage you already trust.

---

{% include manual_figure.html lang="en" key="workbench" %}

## Apple Ecosystem (Mac · iPad · iPhone)
Store your workspace folder inside **iCloud Drive**. Edits, images, and `.mkink` lecture ink sync natively across Mac, iPad, and iPhone with zero configuration.

## Mixed macOS + Windows + Android Workflows
- **OneDrive**: Ideal when pairing Windows PCs with Mac, iPad, and Android. MarkSketch for Windows automatically detects your OneDrive directory, and MarkSketch for Android connects via the native Storage Access Framework (SAF).
- **Google Drive**: Works seamlessly across macOS/Windows desktop sync clients and Android's native Drive provider.
- **Built-in Git**: For technical manuals, team collaboration, or versioned courses, sync via GitHub or GitLab directly from the MarkSketch Git sidebar.

---

Next: [2.4 Mobile Swipe & File Move →]({{ '/start/workspace/04-mobile-swipe-move.html' | relative_url }})
