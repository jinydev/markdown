---
layout: docs
title: "8.1 AI API キー・ローカル LLM 設定と OS 別暗号化セキュリティ"
section: BYOK AI アシスタント
version: MarkSketch v1.1.1
---

# 8.1 AI API キー・ローカル LLM 設定と OS 別暗号化セキュリティ

MarkSketch は中継サーバーや別枠の AI 月額課金を一切強制しない **BYOK（Bring Your Own Key）** 設計です。**macOS・iPad・iPhone・Windows・Android の全プラットフォーム**で、ご自身の API キーを端末内に暗号化保管し、AI プロバイダーのサーバーまたはローカル LLM と直接通信します。

---

{% include manual_figure.html lang="jp" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. 対応 AI プロバイダー・ローカル LLM とライブモデル一覧

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="1. 対応 AI プロバイダー・ローカル LLM とライブモデル一覧" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

中継サーバーなしで Gemini・OpenAI API キーを直結でき、データ外部送信0バイトの 100% オフラインローカル Ollama・LM Studio へも即座に切り替えられます。

設定画面（**macOS `⌘,` → AI・ローカル LLM タブ**／**iPad・iPhone・Windows・Android 設定**）から希望の接続先と API キーを登録します。macOS・iPad・iPhone では **ライブモデル一覧の取得** に対応しており、AI パネル上部のドロップダウンから設定画面を開かずにリアルタイムでモデルを切り替えられます。

</div>

<article class="ms-doc-article" markdown="1">
### Google Gemini API

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="Google Gemini API" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **既定テキストモデル**：`gemini-3.5-flash-lite` *(旧バージョンの既定値からの自動マイグレーション対応)*
- **既定画像モデル**：`gemini-nano-banana-3` *(クラウド画像生成 ＋ 無料枠 429 上限時のテキスト AI ベクター SVG 自動フォールバック対応)*
- **特長**：高速なストリーミング応答速度で、日本語文書の要約・推敲・翻訳・図解作成に優れています。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### OpenAI API

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/ai/promo_ai_hero.jpg' | relative_url }}" alt="OpenAI API" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **既定テキストモデル**：`gpt-4o-mini`・`gpt-4.1`
- **既定画像モデル**：`gpt-image-1`
- **特長**：高い指示追従性と、構造化された Markdown・表の生成に強みを持ちます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### ローカル LLM（Ollama・LM Studio）＆ Custom OpenAI 互換 API

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="ローカル LLM（Ollama・LM Studio）＆ Custom OpenAI 互換 API" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **対応モデル**：`llama3.2`、`qwen2.5`、`deepseek-r1`、`gemma3` などローカルサーバー上のモデルを自由に選択可能
- **特長**：**API 利用料 0 円・完全オフライン／社内ネットワーク環境** でも、ストリーミング AI チャットとオフラインベクター SVG 図解生成をそのまま利用できます *(iPad / iPhone から同一 Wi-Fi 上の Mac / PC の Ollama へ接続する際は、ローカルネットワーク権限を許可してください)*。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

{% include manual_figure.html lang="jp" key="ai_drawer" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. プラットフォーム別のローカル暗号化保管構造

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="2. プラットフォーム別のローカル暗号化保管構造" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

API キーが Markdown ワークスペースフォルダや Git リポジトリへ誤って混入・流出しないよう、全プラットフォームで **作業フォルダから完全に分離されたアプリ専用暗号化領域** に保管されます。

</div>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **AES-256-GCM 暗号化**：アプリ専用の非公開ディレクトリ内にある暗号化ファイル（所有者限定権限 `0600`）へ、保存ごとにランダム Nonce と認証タグを付与して保管します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad・iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad・iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **AES-256-GCM ＋ デバイスファイル保護**：アプリサンドボックス内の非公開ストレージへ暗号化保管します。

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

- **Windows ユーザーアカウント紐付け暗号化（DPAPI）**：現在の Windows ユーザーアカウントでのみ復号できるため、別 PC へファイルがコピーされても安全です。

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

- **ローカル AES-256-GCM 暗号化**：アプリ専用の保護ストレージ領域に暗号化保管します。

> すべてのプラットフォームにおいて、API リクエスト送信時のみメモリ上で一時復号して使用し、開発元サーバーへ API キーや文書本文を送信することは一切ありません。

[← 前へ：7.3 リモート連携と PAT セキュリティ認証]({{ '/jp/start/git/03-remote-pat-security.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：8.2 ストリーミング AI チャット・Confirm Diff 協業 →]({{ '/jp/start/ai/02-ai-chat-confirm-diff.html' | relative_url }})

</div>
</div>
</article>
</section>
