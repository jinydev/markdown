---
layout: docs
title: "7.3 Remote Sync (GitHub) & PAT Security Setup Guide"
section: User Manual
version: MarkSketch v1.1.1
---

# 7.3 Remote Sync (GitHub) & PAT Security Setup Guide

Connecting MarkSketch to a GitHub remote lets you back up and synchronize Markdown documents and annotation history securely across **macOS and Windows** over encrypted HTTPS *(iPad and iPhone focus on local Git version control; Android recommends cloud SAF sync)*.

Even if you have never configured GitHub authentication before, follow these steps to finish in **under 2 minutes**.

---

{% include manual_figure.html lang="en" key="integrated_studio" %}

<section class="ms-doc-section" markdown="1">
## Why Use a Personal Access Token (PAT) Instead of a Password?

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Why Use a Personal Access Token (PAT) Instead of a Password?" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

For account security, GitHub prohibits using your regular login password for Git HTTPS Push/Pull operations. Instead, you generate a dedicated **Personal Access Token (PAT)** on GitHub and save it encrypted inside MarkSketch.

| Token Type | Prefix | Permission Scope | Best For |
| :--- | :--- | :--- | :--- |
| **Classic Token** *(Recommended for beginners)* | `ghp_...` | All your GitHub repositories (public & private) | Fast setup across multiple note and project repositories |
| **Fine-grained Token** *(Least-privilege security)* | `github_pat_...` | Only repositories you explicitly choose | Restricting access to 1–2 specific repositories |

> **First time setting up GitHub?** Start with **Option A (Classic Token)**—it is the simplest and least error-prone path.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 1. Generate a GitHub Personal Access Token (PAT)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="STEP 1. Generate a GitHub Personal Access Token (PAT)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Open **Settings (`⌘,` / Settings icon) → Shared `GitHub · Git` Tab (`v1.1.1`)**, or click the **Remote Link icon** at the top of the left Git Sidebar.

> **Shared `GitHub · Git` Settings Tab (`v1.1.1`)**: Register your encrypted PAT and default commit author once in Settings to share credentials cleanly across every workspace you open.

</div>

<article class="ms-doc-article" markdown="1">
### Option A. Recommended for Beginners — 1-Minute Classic Token (`ghp_...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Option A. Recommended for Beginners — 1-Minute Classic Token (ghp_...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Click **`Sign In on GitHub & Create Token (repo scope)`** at the top of the MarkSketch setup dialog *(on Windows, click **Open Classic PAT Page**)*.
   - Direct link: [Open GitHub Classic Token Creation Page (`repo` scope)](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo)
2. Sign in to GitHub in your browser *(complete 2FA if enabled)*.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. Confirm the pre-filled fields:
   - **Note**: `MarkSketch Mac` or `MarkSketch`
   - **Select scopes**: **`repo`** is already checked *(full read/write access including private repositories)*
4. Choose your preferred **Expiration** *(e.g., `90 days`, `1 year`, or `No expiration`)*.
5. Scroll to the bottom and click the green **`Generate token`** button.
6. Click the **Copy** icon next to the new **`ghp_...`** token string.
{: start="3"}

> **Important:** For security, GitHub shows your newly created token **only once**. Copy it immediately before closing or refreshing the page and move straight to STEP 2 *(if you accidentally close the tab, delete that token and generate a fresh one)*.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Option B. Single-Repository Scope — Fine-Grained Token (`github_pat_...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Option B. Single-Repository Scope — Fine-Grained Token (github_pat_...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Use this option when you want to grant access to only one or two specific repositories:

1. Click **`Create Fine-grained Token`** at the top of the MarkSketch setup dialog.
   - Direct link: [Open GitHub Fine-Grained Token Page](https://github.com/settings/personal-access-tokens/new)
2. Enter a clear **Token name** (such as `MarkSketch`) and choose an **Expiration** *(defaults to `7 days`; `90 days` or `Custom` is recommended)*.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. Under **Repository access**, select **`All repositories`** or **`Only select repositories`** and pick the target repository.
4. Click **`+ Add permissions`** in the top-right corner of the **Permissions** panel *(it starts at `Repositories 0`, so you must add write permission explicitly)*.
5. Check **`Contents`**, then set its access dropdown on the right to **`Read and write`** *(GitHub adds `Metadata: Read-only` automatically)*.
6. Scroll down, click **`Generate token`**, and copy the **`github_pat_...`** token string.
{: start="3"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 2. Paste Your Token in MarkSketch & Auto-Verify Your Account

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="STEP 2. Paste Your Token in MarkSketch & Auto-Verify Your Account" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Save your encrypted PAT once in the shared GitHub · Git tab to Push/Pull across every workspace and launch GitHub repositories in your default browser.

1. Return to MarkSketch's **GitHub Sign-In & Remote Repository Settings** window.
2. Paste your copied token (`ghp_...` or `github_pat_...`) into the **`Personal Access Token (PAT)`** box.
   - Click the eye icon on the right to double-check that your token pasted cleanly.
   - Leave **`GitHub Username`** blank—MarkSketch fills it in automatically upon verification.
3. Click **`Sign In & Verify Permissions`**.
4. Once the green verification indicator appears, MarkSketch automatically populates:
   - Your **GitHub Username**
   - Default **Commit Author Name & Email** *(if empty)*
   - Verified **Write Permission status** (`repo` or `Fine-grained`)
   - Your live **GitHub Repository List**

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 3. Connect Remote (`origin`) & Run Live Connection Test

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="STEP 3. Connect Remote (origin) & Run Live Connection Test" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

If you haven't created a repository on GitHub yet, create a public or private repository first at [github.com/new](https://github.com/new).

1. Set your **Remote Repository URL (`origin`)**:
   - **Easiest (Repository Picker)**: Pick your repo from the **`My GitHub Repositories`** menu after sign-in to fill the HTTPS URL automatically.
   - **Manual HTTPS URL**: Paste the URL copied from GitHub's green **`<> Code` → `HTTPS`** tab (for example, `https://github.com/username/my-notes.git`).
   - *(Tip: Pasting an SSH URL like `git@github.com:...` reveals a one-click **`Convert SSH URL to HTTPS`** button.)*
2. Click **`Test Live Connection (HTTPS + Permissions)`** to confirm live access and write permission.
3. Verify your **Commit Author (`user.name` / `user.email`)** at the bottom, then click **`Save Encrypted`** to finish setup.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 4. Everyday Sync: Pull & Push

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="STEP 4. Everyday Sync: Pull & Push" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Once configured, sync without ever opening a terminal:

- **Pull (Fetch Remote Updates)**: Click **Pull** before editing to pull in commits made on another machine. If histories diverge and need attention, MarkSketch guides you clearly.
- **Commit & Push (Back Up to GitHub)**: Stage modified files (`+`), enter a commit message, click **Commit**, then click **Push** *(upstream branch tracking configures automatically on first push)*.
- **Sync Status Badges**: Track ahead/behind counts at a glance with **`↑N`** (commits to push) and **`↓N`** (commits to pull) in the branch bar.
- **Open GitHub Repository in Default Browser (`v1.1.1`)**: Click the **`github.com/...` remote link** in the Git sidebar—or right-click a GitHub-linked workspace root in the File Explorer and select **`GitHub — Open in Default Browser`**—to open commits, issues, and pull requests directly in your system browser (preserving private repository login sessions).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## How Are Credentials Protected? (AES-256-GCM & DPAPI)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="How Are Credentials Protected? (AES-256-GCM & DPAPI)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Zero Plaintext in Your Workspace or `.git/config`**: Your PAT is never written into your Markdown folder or `.git/config`, so publishing or sharing your repository can never expose your token.
- **macOS**: Encrypted with **AES-256-GCM** inside a private owner-only (`0600`) app file and decrypted strictly in memory during HTTPS sync.
- **Windows**: Protected by user-bound **Windows DPAPI** encryption and securely passed to local `git.exe` HTTPS operations.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## Troubleshooting & FAQ

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="Troubleshooting & FAQ" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Q1. I see `401 Bad credentials` or an authentication error.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="Q1. I see 401 Bad credentials or an authentication error." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- This occurs if you entered your regular GitHub password, accidentally included leading/trailing spaces when copying the token, or if the token expired.
- Return to STEP 1, generate a fresh token, paste it cleanly, and click **`Sign In & Verify Permissions`**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q2. Sign-in succeeded, but `Push` fails with `403 Permission denied`.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Q2. Sign-in succeeded, but Push fails with 403 Permission denied." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- The token is missing repository **write permission**:
  - **Classic Token**: Confirm **`repo`** was checked when creating the token.
  - **Fine-grained Token**: Confirm **Repository access** includes the target repo and **`Permissions → + Add permissions → Contents`** is set to **`Read and write`** *(leaving `Repositories 0` allows sign-in but rejects Push with `403`)*.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q3. My `git@github.com:username/repo.git` URL won't connect.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Q3. My git@github.com:username/repo.git URL won't connect." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- MarkSketch uses **HTTPS + PAT** so you never need to manage SSH keys manually.
- Use `https://github.com/username/repo.git` or click the **`Convert SSH URL to HTTPS`** button below the URL input.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q4. I lost my token or need to set up a second PC.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Q4. I lost my token or need to set up a second PC." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Existing tokens cannot be viewed again on GitHub. Open **GitHub Settings → Developer settings → Personal access tokens** to generate a new token and revoke any unused older tokens.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Previous: 7.2 Commits, Snapshots & Branches]({{ '/start/git/02-commits-snapshots-branches.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 8.1 AI API Keys & Local LLM Security →]({{ '/start/ai/01-api-keys-security.html' | relative_url }})

</div>
</article>
</section>
