---
layout: docs
title: "7.3 Remote Sync & Secure PAT Authentication"
---

# 7.3 Remote Sync & Secure PAT Authentication

Back up your Markdown library to GitHub, GitLab, or a private Git server over encrypted HTTPS.

---

{% include manual_figure.html lang="en" key="integrated_studio" %}

## Connecting a Remote Repository
1. Open the **Git Sidebar → Remote Settings**.
2. Paste your HTTPS repository URL (for example, `https://github.com/username/my-notes.git`).
3. Enter your Git username and a **Personal Access Token (PAT)** with repository read/write scope.

## OS-Level Credential Security
Your PAT is never written into plain text config files. MarkSketch stores it inside your operating system's encrypted vault (**macOS/iOS Keychain**, **Windows DPAPI**, or **Android Keystore**).

## Push, Pull & Fetch
Use the one-click **Pull** and **Push** toolbar actions to keep your Mac, Windows PC, iPad, and GitHub repository synchronized effortlessly.

---

Next: [8.1 API Keys & Local LLM Security →]({{ '/start/ai/01-api-keys-security.html' | relative_url }})
