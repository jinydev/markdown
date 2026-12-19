---
layout: docs
title: "Privacy Policy"
---

# MarkSketch Privacy Policy

**Effective Date**: December 2026  
**Developer**: JinyDev (`https://mark.jiny.app`)

MarkSketch is built from the ground up with a **Local-First, Privacy-First** architecture. We believe your notes, lectures, and code belong solely on your own devices.

---

## 1. Zero Document Collection
- **No Account Required**: MarkSketch does not require user registration, login, or a JinyDev cloud account.
- **No Telemetry or Document Upload**: Your Markdown files (`.md`), annotations (`.mkink`), images, and recorded MP4 lectures are stored exclusively in folders you choose on your device and are never uploaded to JinyDev servers.
- **No Analytics SDKs or Ad Trackers**: MarkSketch contains zero third-party advertising trackers or behavioral analytics SDKs.

---

## 2. Sensitive Credentials & OS Security Vaults
When you opt in to optional integrations, credentials are stored strictly on your device using native OS encryption:
- **BYOK AI API Keys** (Gemini, OpenAI) and **Git Personal Access Tokens (PAT)**: Stored in **macOS / iOS Keychain**, **Windows DPAPI**, or **Android Keystore**. They are never sent to JinyDev.

---

## 3. Optional User-Initiated Network Requests
MarkSketch works 100% offline for writing, rendering (including offline Mermaid diagrams), annotation, presentation, and MP4 recording. Network access occurs only when you explicitly use an online feature:
- **In-App Purchases**: Handled directly and securely by Apple App Store, Microsoft Store, or Google Play. JinyDev never sees your credit card or payment details.
- **BYOK AI Requests**: Sent directly from your device to the AI provider endpoint you configured (Gemini, OpenAI, or your local Ollama host).
- **Remote Git Sync**: Connects directly to the Git remote URL you configure (e.g., GitHub, GitLab) using HTTPS + your stored PAT.
- **Embedded YouTube Videos**: Loaded only when a document contains a YouTube link and you view or play it.

---

## 4. Permissions Requested
MarkSketch requests OS permissions strictly when needed for the corresponding feature:
- **File / Folder Access**: To read and save your chosen local or cloud-synced `.md` workspaces.
- **Microphone & Screen Recording** *(optional)*: Requested only when you start recording a narrated MP4 lecture. Audio and video are saved directly to your local folder.

---

## 5. Contact
If you have any questions about privacy or data handling, contact [info@jinyphp.com](mailto:info@jinyphp.com) or visit our [Support Center]({{ '/support.html' | relative_url }}).
