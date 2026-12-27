---
layout: docs
title: "7.3 Remote Sync (GitHub) & PAT Security Setup Guide"
---

# 7.3 Remote Sync (GitHub) & PAT Security Setup Guide

Connect MarkSketch to GitHub to back up and synchronize your Markdown documents across **macOS and Windows** over encrypted HTTPS. Even if you have never configured GitHub authentication before, this step-by-step guide takes **under 2 minutes**.

---

{% include manual_figure.html lang="en" key="integrated_studio" %}

## Why Do I Need a Personal Access Token (PAT)?

For security, GitHub does not allow your regular account password for Git HTTPS Push/Pull operations. Instead, you create an app-specific key called a **Personal Access Token (PAT)** on GitHub and sign in once inside MarkSketch.

| Token Type | Prefix | Scope | Best For |
| :--- | :--- | :--- | :--- |
| **Classic PAT** *(Recommended for beginners)* | `ghp_...` | All your GitHub repositories (public & private) | Quick setup across multiple note/project repositories |
| **Fine-grained PAT** *(Strict least-privilege)* | `github_pat_...` | Only selected repositories | Restricting access to 1–2 specific repositories |

> 💡 **New to GitHub tokens?** Start with **Option A (Classic PAT)** — MarkSketch pre-fills the note and required `repo` scope automatically.

---

## STEP 1. Generate a GitHub Personal Access Token (PAT)

Open **Settings (`⌘,` / `⚙️`) → `GitHub · Git` Shared Tab (`v1.1.1`)**, or click the **Remote Link icon (🔗)** at the top of the Git Sidebar.

> 💡 **Shared `GitHub · Git` Settings Tab (`v1.1.1`)**: Configure your encrypted PAT and default Git commit author once in Settings to share credentials cleanly across all registered workspaces.

### Option A. Recommended for Beginners — Classic PAT (`ghp_...`)

1. Click **`Sign In on GitHub & Create Token (repo)`** inside the MarkSketch dialog *(on Windows: **`Classic PAT 발급 열기`** / Classic PAT link)*.
   - Direct link: [Create GitHub Classic Token (`repo` scope)](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo)
2. Sign in to GitHub in your browser (including 2FA if enabled).
3. Verify the pre-filled settings:
   - **Note**: `MarkSketch Mac` or `MarkSketch`
   - **Select scopes**: **`repo`** is already checked *(full read/write access for public & private repos)*
4. Choose an **Expiration** period (e.g., `90 days`, `1 year`, or `No expiration`).
5. Scroll to the bottom and click the green **`Generate token`** button.
6. Copy the generated **`ghp_...`** string immediately using the copy icon.

> ⚠️ **Important:** GitHub displays your token **only once**. If you close the page before copying it, simply delete the old token and generate a new one.

---

### Option B. Single-Repository Access — Fine-grained PAT (`github_pat_...`)

1. Click **`Fine-grained Token`** inside the MarkSketch dialog.
   - Direct link: [Create GitHub Fine-grained Token](https://github.com/settings/personal-access-tokens/new)
2. Enter a **Token name** (e.g., `MarkSketch`) and choose an **Expiration** *(default is `7 days`; `90 days` or `Custom` is recommended)*.
3. Under **Repository access**, select **`All repositories`** or **`Only select repositories`** and pick the repository you want to sync.
4. In the **Permissions** box, click **`+ Add permissions`** on the top-right *(it starts at `Repositories 0`, so you must add write permission manually)*.
5. Check **`Contents`**, then change its access dropdown to **`Read and write`** *(GitHub automatically adds `Metadata: Read-only`)*.
6. Click **`Generate token`** and copy the **`github_pat_...`** token.

---

## STEP 2. Sign In & Verify Permissions in MarkSketch

1. Return to MarkSketch's **GitHub Sign-In & Remote Settings** dialog.
2. Paste your copied token (`ghp_...` or `github_pat_...`) into the **Personal Access Token (PAT)** field. *(Leave **GitHub Username** blank — it fills automatically.)*
3. Click **`Sign In & Verify Permissions`**.
4. Once verified, MarkSketch automatically fills:
   - Your **GitHub Username**
   - Default **Commit Author Name & Email** (if empty)
   - Live **Permission status** and your **GitHub repository list**

---

## STEP 3. Connect Remote (`origin`) & Test Live Connection

If you don't have a GitHub repository yet, create an empty one first at [github.com/new](https://github.com/new).

1. Set the **Remote Repository URL (`origin`)**:
   - **Quick Picker**: Select your repository from the **My GitHub Repositories** dropdown after signing in.
   - **Manual URL**: Copy the **HTTPS** URL from your GitHub repo's **`<> Code`** button (e.g., `https://github.com/username/my-notes.git`) and paste it. *(If you paste an SSH URL like `git@github.com:...`, click the one-click **Convert SSH URL to HTTPS** button.)*
2. Click **`Test Live Connection (HTTPS + Permissions)`** to confirm connectivity and write access.
3. Review **Commit Author (`user.name` / `user.email`)** and click **`Save Encrypted`**.

---

## STEP 4. Daily Sync: Pull & Push

- **Pull**: Fetch and apply the latest commits from `origin` before editing.
- **Commit & Push**: Stage changed files, enter a commit message, click **Commit**, then click **Push** to upload to GitHub.
- Track sync status at a glance via the **`↑N`** (ahead) and **`↓N`** (behind) badges in the Git branch bar.
- **Open GitHub Repository in Default Browser (`v1.1.1`)**: Click the **`github.com/...` remote URL** inside the Git sidebar — or right-click a GitHub-connected workspace root → **GitHub — Open in Default Browser** — to open commits, branches, and PRs directly in your system browser (with full private repository session support).

---

## Security Architecture (AES-256-GCM & DPAPI)

- **Never stored in your workspace or `.git/config`**: Your PAT is kept completely outside your project folder so publishing a repository can never leak credentials.
- **macOS**: Encrypted with **AES-256-GCM** inside an owner-only (`0600`) private file and decrypted only in memory during HTTPS sync.
- **Windows**: Protected with user-bound **Windows DPAPI** encryption and integrated securely with Git HTTPS.

---

## Troubleshooting (FAQ)

- **`401 Bad credentials`**: Make sure you pasted a PAT (`ghp_...` / `github_pat_...`) without leading/trailing spaces — not your GitHub password — and that the token has not expired.
- **`403 Permission denied` on Push**: For Classic tokens, verify **`repo`** is checked. For Fine-grained tokens, verify **Repository access** includes the repo and **`+ Add permissions` → `Contents`** is added as **`Read and write`** *(if `Repositories 0`, Sign-In succeeds but Push fails with `403`)*.
- **SSH URL (`git@github.com:...`) doesn't connect**: MarkSketch uses HTTPS + PAT. Switch to `https://github.com/user/repo.git` or click **Convert SSH URL to HTTPS**.

---

Next: [8.1 API Keys & Local LLM Security →]({{ '/start/ai/01-api-keys-security.html' | relative_url }})
