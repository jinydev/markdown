---
layout: home
title: "MarkSketch 主な機能 — Markdown 執筆・板書・16:9 スライド発表・MP4 講義録画・AI 協業"
---

<style>
.ms-feat-hero { background: linear-gradient(135deg, #0b1120 0%, #172554 48%, #28286b 100%); color: #f8fafc; padding: 4.5rem 1.5rem 4rem; position: relative; overflow: hidden; }
.ms-feat-hero::after { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 82% 20%, rgba(251, 191, 36, 0.14) 0%, transparent 42%), radial-gradient(circle at 14% 85%, rgba(99, 102, 241, 0.22) 0%, transparent 45%); pointer-events: none; }
.ms-feat-hero .container { position: relative; z-index: 1; }
.ms-hero-kicker { display: inline-flex; align-items: center; gap: 0.45rem; background: rgba(251, 191, 36, 0.14); border: 1px solid rgba(251, 191, 36, 0.42); color: #fcd34d; padding: 0.35rem 1rem; border-radius: 999px; font-size: 0.82rem; font-weight: 700; letter-spacing: 0.03em; }
.ms-hero-h1 { font-size: clamp(2rem, 4.2vw, 3.15rem); font-weight: 800; line-height: 1.22; letter-spacing: -0.025em; color: #ffffff; }
.ms-hero-lead { font-size: 1.07rem; color: #cbd5e1; line-height: 1.75; max-width: 780px; }
.ms-btn-amber { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: #0f172a !important; font-weight: 800; border: none; box-shadow: 0 10px 24px -6px rgba(245, 158, 11, 0.5); }
.ms-btn-outline-light { border: 1.5px solid rgba(255, 255, 255, 0.42); color: #ffffff !important; font-weight: 600; }
.ms-jump-bar { background: rgba(255, 255, 255, 0.94); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid #e2e8f0; position: sticky; top: 56px; z-index: 20; }
.ms-jump-pill { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.82rem; font-weight: 600; color: #334155; text-decoration: none; padding: 0.38rem 0.85rem; border-radius: 999px; background: #f1f5f9; white-space: nowrap; }
.ms-jump-pill:hover { background: #1e293b; color: #ffffff; }
.ms-band-white { background: #ffffff; padding: 5rem 0; }
.ms-band-slate { background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%); border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; padding: 5rem 0; }
.ms-band-ivory { background: linear-gradient(135deg, #fffdf7 0%, #f8fafc 60%, #f1f5f9 100%); border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; padding: 5rem 0; }
.ms-eyebrow { display: inline-block; font-size: 0.76rem; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; padding: 0.28rem 0.78rem; border-radius: 999px; margin-bottom: 0.85rem; }
.ms-sec-title { font-size: clamp(1.65rem, 3vw, 2.3rem); font-weight: 800; color: #0f172a; line-height: 1.28; }
.ms-sec-sub { font-size: 1.02rem; color: #475569; line-height: 1.75; }
.ms-visual-frame { border-radius: 1.25rem; overflow: hidden; border: 1px solid #cbd5e1; background: #0f172a; box-shadow: 0 24px 52px -20px rgba(15, 23, 42, 0.28); }
.ms-visual-frame img { display: block; width: 100%; height: auto; }
.ms-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1.15rem; padding: 1.5rem; height: 100%; }
.ms-stat-pill { background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 1rem; padding: 1rem 1.25rem; height: 100%; }
</style>

<section class="ms-feat-hero">
  <div class="container">
    <div class="text-center mb-5">
      <div class="ms-hero-kicker mb-3">純粋ネイティブ・オールインワン MARKDOWN スタジオ</div>
      <h1 class="ms-hero-h1 mb-3">
        ただの Markdown エディタではありません。<br>
        執筆・ライブ板書・16:9 発表・MP4 録画を1本で。
      </h1>
      <p class="ms-hero-lead mx-auto mb-4">
        ローカルの純粋な <code>.md</code> フォルダをロックインなしで管理しながら、
        <strong>Preview 直接編集</strong>・<strong>スクロール連動 8種ベクター板書（<code>.mkink</code>）</strong>・
        <strong>ワンクリック 16:9 スライド発表＆MP4 講義録画スタジオ</strong>・
        <strong>オフライン Mermaid 6種</strong>・<strong>内蔵 Git</strong>・<strong>追加課金ゼロの BYOK AI</strong> をすべて統合しました。
      </p>
      <div class="d-flex flex-wrap justify-content-center gap-3">
        <a href="{{ '/jp/pricing.html' | relative_url }}" class="btn ms-btn-amber btn-lg rounded-pill px-4">30日間無料体験を始める →</a>
        <a href="{{ '/jp/start/' | relative_url }}" class="btn ms-btn-outline-light btn-lg rounded-pill px-4">ユーザーマニュアル</a>
      </div>
    </div>

    <div class="row justify-content-center mb-4">
      <div class="col-xl-11">
        <div class="ms-visual-frame" style="border-color: rgba(255,255,255,0.2);">
          <img src="{{ '/assets/img/features/feature_hero_showcase.jpg' | relative_url }}" alt="MarkSketch オールインワンワークスペース" loading="eager">
        </div>
      </div>
    </div>

    <div class="row g-3 text-center">
      <div class="col-6 col-lg-3"><div class="ms-stat-pill"><div class="fs-4 fw-bold text-white">5大プラットフォーム</div><div class="small text-white-50">macOS · Windows · iPad · iPhone · Android</div></div></div>
      <div class="col-6 col-lg-3"><div class="ms-stat-pill"><div class="fs-4 fw-bold" style="color: #fcd34d;">100% 純粋ネイティブ</div><div class="small text-white-50">高速起動 · ローカル .md そのまま管理</div></div></div>
      <div class="col-6 col-lg-3"><div class="ms-stat-pill"><div class="fs-4 fw-bold text-white">8種板書 + MP4 録画</div><div class="small text-white-50">.mkink 非破壊保存 · 自動結合スタジオ</div></div></div>
      <div class="col-6 col-lg-3"><div class="ms-stat-pill"><div class="fs-4 fw-bold" style="color: #6ee7b7;">30日全機能無料</div><div class="small text-white-50">カード不要 · 年 $9.99〜 / 買い切り $79.99</div></div></div>
    </div>
  </div>
</section>

<nav class="ms-jump-bar py-2" aria-label="機能セクション">
  <div class="container d-flex gap-2 overflow-auto">
    <a href="#whats-new-v104" class="ms-jump-pill" style="background: #fef3c7; color: #92400e; border-color: #f59e0b55;">✨ v1.0.4 新機能</a>
    <a href="#preview-edit" class="ms-jump-pill">✍️ Preview 直接編集</a>
    <a href="#ink-annotation" class="ms-jump-pill">🖍️ ベクター板書</a>
    <a href="#slide-studio" class="ms-jump-pill">🎬 16:9 スライド &amp; MP4</a>
    <a href="#markdown2-mermaid" class="ms-jump-pill">📊 Markdown2 &amp; Mermaid</a>
    <a href="#byok-ai" class="ms-jump-pill">🤖 BYOK AI スタジオ</a>
    <a href="#os-integration" class="ms-jump-pill">⚡ Quick Look &amp; 生産性</a>
    <a href="#local-ecosystem" class="ms-jump-pill">🌐 ローカル優先 &amp; Git</a>
  </div>
</nav>

{% include home_whats_new.html %}

<section id="preview-edit" class="ms-band-white">
  <div class="container">
    <div class="row align-items-center g-5">
      <div class="col-lg-6">
        <span class="ms-eyebrow" style="background: #dbeafe; color: #1d4ed8;">01 · ストレスフリー執筆</span>
        <h2 class="ms-sec-title mb-3">完成した見た目のまま Preview 直接編集、1:1 分割同期も自在</h2>
        <p class="ms-sec-sub mb-4">
          見出し・チェックリスト・表・Markdown2 コールアウトを整ったプレビュー上でそのまま編集でき、必要な時は 1:1 双方向スクロール同期の分割モードへ即座に切り替えられます。
        </p>
        <div class="row g-3">
          <div class="col-sm-6"><div class="ms-card p-3"><div class="fw-bold text-dark small mb-1">🔒 標準の編集ロック</div><p class="small text-secondary mb-0">閲覧や講義中のうっかり誤入力を防止。必要な時だけワンクリックで解除できます。</p></div></div>
          <div class="col-sm-6"><div class="ms-card p-3"><div class="fw-bold text-dark small mb-1">📋 書式コピー &amp; スマート貼付</div><p class="small text-secondary mb-0">Word・Notion への書式付きコピー（<code>⌥⌘C</code>）や Web HTML の自動 Markdown 変換（<code>⇧⌥⌘V</code>）に対応。</p></div></div>
        </div>
      </div>
      <div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="Preview 直接編集と 1:1 分割同期" loading="lazy"></div></div>
    </div>
  </div>
</section>

<section id="ink-annotation" class="ms-band-slate">
  <div class="container">
    <div class="row align-items-center g-5 flex-lg-row-reverse">
      <div class="col-lg-6">
        <span class="ms-eyebrow" style="background: #ffe4e6; color: #be123c;">02 · 非破壊ベクター板書</span>
        <h2 class="ms-sec-title mb-3">Markdown に直接書き込み、スクロールしても板書がズレない</h2>
        <p class="ms-sec-sub mb-4">
          <code>⌥⌘D</code> でペン・蛍光ペン・矢印・図形・テキスト・消しゴムの 8 ツールを瞬時に展開。すべての線は文書座標に固定されてスクロールに追従し、別ファイル <code>.mkink</code> に保存されるため原文 <code>.md</code> を一切汚しません。
        </p>
        <a href="{{ '/jp/annotation/' | relative_url }}" class="fw-bold text-decoration-none">板書・講義スタジオ特集を見る →</a>
      </div>
      <div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_ink_annotation.jpg' | relative_url }}" alt="スクロール連動ベクター板書" loading="lazy"></div></div>
    </div>
  </div>
</section>

<section id="slide-studio" class="ms-band-white">
  <div class="container">
    <div class="row align-items-center g-5">
      <div class="col-lg-6">
        <span class="ms-eyebrow" style="background: #fef3c7; color: #92400e;">03 · ワンクリック講義録画スタジオ</span>
        <h2 class="ms-sec-title mb-3">Markdown から 16:9 スライド発表、さらにスライド別 MP4 録画・自動結合まで</h2>
        <p class="ms-sec-sub mb-4">
          <code>---</code> で区切って <code>⌥⌘P</code> を押すだけで 16:9 プレゼン開始。スライドごとに音声とライブ板書を録画（<code>R</code>）でき、言い間違えた1枚だけをピンポイントで撮り直して <code>M</code> キー一発で 1 本の HD MP4 へ自動結合できます。
        </p>
        <a href="{{ '/jp/start/annotation/04-slides-mp4.html' | relative_url }}" class="fw-bold text-decoration-none">スライド発表 &amp; MP4 録画マニュアルを読む →</a>
      </div>
      <div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="16:9 スライド発表と MP4 講義録画スタジオ" loading="lazy"></div></div>
    </div>
  </div>
</section>

<section id="markdown2-mermaid" class="ms-band-ivory">
  <div class="container">
    <div class="row align-items-center g-5 flex-lg-row-reverse">
      <div class="col-lg-6">
        <span class="ms-eyebrow" style="background: #dcfce7; color: #166534;">04 · ビジュアルドキュメント</span>
        <h2 class="ms-sec-title mb-3">オフライン Mermaid 6種・YouTube インライン再生・Markdown2 拡張記法</h2>
        <p class="ms-sec-sub mb-4">
          ネット接続なしで 6 種類の Mermaid 図表（フローチャート・シーケンス・状態・マインドマップ・円・ER図）を鮮明に描画。YouTube 埋め込み再生、<code>:::columns</code> 多段カード、5 種コールアウト、文書結合も直感的に書けます。
        </p>
        <a href="{{ '/jp/syntax/' | relative_url }}" class="fw-bold text-decoration-none">標準 &amp; Markdown2 記法ガイドを見る →</a>
      </div>
      <div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="オフライン Mermaid 図表と Markdown2 レイアウト" loading="lazy"></div></div>
    </div>
  </div>
</section>

<section id="byok-ai" class="ms-band-white">
  <div class="container">
    <div class="row align-items-center g-5">
      <div class="col-lg-6">
        <span class="ms-eyebrow" style="background: #f3e8ff; color: #6d28d9;">05 · 追加課金ゼロの BYOK AI</span>
        <h2 class="ms-sec-title mb-3">ご自身の API キー、または完全オフラインのローカル Ollama で協業執筆</h2>
        <p class="ms-sec-sub mb-4">
          Gemini・OpenAI・ローカル Ollama を会話中に切り替え、5 種の専門家ロールと安全な <strong>Confirm Diff</strong> 差分確認で執筆を加速。画像生成はクラウド画像＋ベクター SVG デュアルエンジンで上限時も止まりません。
        </p>
        <a href="{{ '/jp/ai/' | relative_url }}" class="fw-bold text-decoration-none">BYOK AI &amp; デュアル画像スタジオを見る →</a>
      </div>
      <div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="BYOK AI チャットと画像生成スタジオ" loading="lazy"></div></div>
    </div>
  </div>
</section>

<section id="os-integration" class="ms-band-slate">
  <div class="container">
    <div class="text-center mb-5">
      <span class="ms-eyebrow" style="background: #e0f2fe; color: #0369a1;">06 · パワーユーザー生産性</span>
      <h2 class="ms-sec-title mb-2">深い OS 統合と集中力を高める執筆ツール</h2>
    </div>
    <div class="row g-4">
      <div class="col-lg-6">
        <div class="ms-visual-frame mb-3"><img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="Finder Quick Look とコマンドパレット" loading="lazy"></div>
        <h5 class="fw-bold text-dark">Finder Quick Look・コマンドパレット・クイックオープン</h5>
        <p class="small text-secondary mb-0">macOS Finder でスペースキーを押すだけで Markdown2 と Mermaid を即座にプレビュー。<code>⌘P</code> と <code>⇧⌘K</code> でキーボードから手を離さず操作できます。</p>
      </div>
      <div class="col-lg-6">
        <div class="ms-visual-frame mb-3"><img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="集中モード・4種テーマ・8言語対応" loading="lazy"></div>
        <h5 class="fw-bold text-dark">集中＆タイプライターモード・4種テーマ・8言語 UI</h5>
        <p class="small text-secondary mb-0">段落フォーカス・見出し折りたたみ・マルチタブ・4つの編集テーマに加え、アプリ UI を8言語へ再起動なしで瞬時に切り替えられます。</p>
      </div>
    </div>
  </div>
</section>

<section id="local-ecosystem" class="ms-band-white">
  <div class="container">
    <div class="row align-items-center g-5">
      <div class="col-lg-6">
        <span class="ms-eyebrow" style="background: #d1fae5; color: #047857;">07 · ロックインゼロのエコシステム</span>
        <h2 class="ms-sec-title mb-3">純粋ネイティブ × 内蔵 Git × 5 大プラットフォーム完全互換</h2>
        <p class="ms-sec-sub mb-4">
          すべての資産はローカル・iCloud Drive・OneDrive・Google Drive・GitHub 上に純粋な <code>.md</code> と <code>.mkink</code> として残ります。ターミナル不要の内蔵 Git で履歴管理し、どのデバイスからでも続きを執筆できます。
        </p>
        <div class="d-flex flex-wrap gap-3">
          <a href="{{ '/jp/git/' | relative_url }}" class="btn btn-outline-dark rounded-pill px-4 fw-semibold">内蔵 Git 特集を見る →</a>
          <a href="{{ '/jp/pricing.html' | relative_url }}" class="btn btn-dark rounded-pill px-4 fw-semibold">料金・30日無料体験を見る</a>
        </div>
      </div>
      <div class="col-lg-6"><div class="ms-visual-frame"><img src="{{ '/assets/img/features/feature_local_first_ecosystem.jpg' | relative_url }}" alt="5プラットフォーム ローカル優先エコシステム" loading="lazy"></div></div>
    </div>
  </div>
</section>

{% include home_screen_walkthrough.html %}
