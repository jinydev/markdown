---
layout: home
title: "MarkSketch 핵심 주요 기능 — 마크다운 작성 · 판서 · 슬라이드 발표 · MP4 강의 녹화 · AI 협업"
---

<style>
/* ===== MarkSketch Feature Landing Page Design System ===== */
.ms-feat-hero {
  background: linear-gradient(135deg, #0b1120 0%, #172554 48%, #28286b 100%);
  color: #f8fafc;
  padding: 4.5rem 1.5rem 4rem;
  position: relative;
  overflow: hidden;
}
.ms-feat-hero::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 82% 20%, rgba(251, 191, 36, 0.14) 0%, transparent 42%),
    radial-gradient(circle at 14% 85%, rgba(99, 102, 241, 0.22) 0%, transparent 45%);
  pointer-events: none;
}
.ms-feat-hero .container {
  position: relative;
  z-index: 1;
}
.ms-hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: rgba(251, 191, 36, 0.14);
  border: 1px solid rgba(251, 191, 36, 0.42);
  color: #fcd34d;
  padding: 0.35rem 1rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}
.ms-hero-h1 {
  font-size: clamp(2rem, 4.2vw, 3.2rem);
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: -0.03em;
  color: #ffffff;
}
.ms-hero-lead {
  font-size: 1.09rem;
  color: #cbd5e1;
  line-height: 1.72;
  max-width: 780px;
}
.ms-btn-amber {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: #0f172a !important;
  font-weight: 800;
  border: none;
  box-shadow: 0 10px 24px -6px rgba(245, 158, 11, 0.5);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}
.ms-btn-amber:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 28px -6px rgba(245, 158, 11, 0.65);
}
.ms-btn-outline-light {
  border: 1.5px solid rgba(255, 255, 255, 0.42);
  color: #ffffff !important;
  font-weight: 600;
}
.ms-btn-outline-light:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: #ffffff;
}

/* Sticky Section Jump Bar */
.ms-jump-bar {
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid #e2e8f0;
  position: sticky;
  top: 56px;
  z-index: 20;
}
.ms-jump-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: #334155;
  text-decoration: none;
  padding: 0.38rem 0.82rem;
  border-radius: 999px;
  background: #f1f5f9;
  border: 1px solid transparent;
  transition: all 0.16s ease;
  white-space: nowrap;
}
.ms-jump-pill:hover {
  background: #e0e7ff;
  color: #28286b;
  border-color: #c7d2fe;
}

/* Section Rhythm Bands */
.ms-band-white {
  background: #ffffff;
  padding: 4.75rem 0;
}
.ms-band-slate {
  background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  padding: 4.75rem 0;
}
.ms-band-ivory {
  background: linear-gradient(135deg, #fffdf7 0%, #f8fafc 60%, #f1f5f9 100%);
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  padding: 4.75rem 0;
}
.ms-band-lavender {
  background: linear-gradient(135deg, #f8fafc 0%, #eef2ff 55%, #f5f3ff 100%);
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  padding: 4.75rem 0;
}
.ms-band-cinema {
  background: linear-gradient(135deg, #0b1120 0%, #111827 52%, #1e1b4b 100%);
  color: #f8fafc;
  padding: 5.25rem 0;
  position: relative;
}

/* Badges & Typography */
.ms-eyebrow {
  display: inline-block;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.28rem 0.78rem;
  border-radius: 999px;
  margin-bottom: 0.85rem;
}
.ms-sec-title {
  font-size: clamp(1.65rem, 3vw, 2.35rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.24;
  color: #0f172a;
}
.ms-band-cinema .ms-sec-title {
  color: #ffffff;
}
.ms-sec-sub {
  font-size: 1.03rem;
  line-height: 1.72;
  color: #475569;
}
.ms-band-cinema .ms-sec-sub {
  color: #cbd5e1;
}

/* Visual Frames */
.ms-visual-frame {
  border-radius: 1.25rem;
  overflow: hidden;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  box-shadow: 0 24px 50px -20px rgba(15, 23, 42, 0.24);
}
.ms-visual-frame img {
  display: block;
  width: 100%;
  height: auto;
}
.ms-visual-frame-dark {
  border-radius: 1.25rem;
  overflow: hidden;
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: #0f172a;
  box-shadow: 0 28px 60px -18px rgba(0, 0, 0, 0.65);
}
.ms-visual-frame-dark img {
  display: block;
  width: 100%;
  height: auto;
}

/* Cards */
.ms-fcard {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.1rem;
  padding: 1.5rem;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: 0 8px 22px -14px rgba(15, 23, 42, 0.12);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.ms-fcard:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 34px -14px rgba(15, 23, 42, 0.18);
  border-color: #94a3b8;
}
.ms-fcard-dark {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.13);
  border-radius: 1.1rem;
  padding: 1.5rem;
  height: 100%;
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}
.ms-fcard-dark:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(251, 191, 36, 0.45);
}
.ms-icon-chip {
  width: 42px;
  height: 42px;
  border-radius: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  margin-bottom: 0.9rem;
  flex-shrink: 0;
}
.ms-kbd {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.12rem 0.45rem;
  border-radius: 0.35rem;
  background: #f1f5f9;
  color: #1e293b;
  border: 1px solid #cbd5e1;
}
.ms-band-cinema .ms-kbd {
  background: rgba(255, 255, 255, 0.12);
  color: #fde68a;
  border-color: rgba(255, 255, 255, 0.2);
}

/* Before vs After Contrast */
.ms-compare-box {
  border-radius: 1.15rem;
  padding: 1.5rem;
  height: 100%;
}
.ms-compare-old {
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
}
.ms-compare-new {
  background: linear-gradient(135deg, #eff6ff 0%, #eef2ff 100%);
  border: 1.5px solid #6366f1;
  box-shadow: 0 14px 30px -16px rgba(67, 56, 202, 0.28);
}

/* Deep Dive Bullet List */
.ms-detail-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.ms-detail-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  margin-bottom: 0.85rem;
  font-size: 0.95rem;
  line-height: 1.62;
  color: #334155;
}
.ms-band-cinema .ms-detail-list li {
  color: #e2e8f0;
}
.ms-dot-check {
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.76rem;
  font-weight: 800;
  margin-top: 2px;
}

/* Stat Metric Pills in Hero */
.ms-stat-strip {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 1rem;
  padding: 1rem 1.25rem;
}
.ms-stat-val {
  font-size: 1.35rem;
  font-weight: 800;
  color: #fcd34d;
  line-height: 1.15;
}
.ms-stat-lbl {
  font-size: 0.78rem;
  color: #cbd5e1;
}
</style>

<!-- =======================================================================
     HERO SECTION
     ======================================================================= -->
<section class="ms-feat-hero">
  <div class="container">
    <div class="text-center mx-auto" style="max-width: 900px;">
      <div class="ms-hero-kicker mb-3">
        <span>MARKSKETCH · ALL-IN-ONE LOCAL-FIRST NATIVE STUDIO</span>
      </div>
      <h1 class="ms-hero-h1 mb-3">
        마크다운으로 쓰고, 문서 위에 판서하고,<br>
        버튼 하나로 발표하고, 강의 영상까지 완성합니다
      </h1>
      <p class="ms-hero-lead mx-auto mb-4">
        기존 마크다운 앱은 <strong>“글만 쓰는 메모장”</strong>에서 멈췄습니다.<br class="d-none d-md-inline">
        <strong>MarkSketch</strong>는 순수 로컬 <code>.md</code> 파일을 그대로 유지하면서도
        <strong>Preview 직접 편집 · 스크롤 연동 강의 판서(<code>.mkink</code>) · 원클릭 16:9 슬라이드 발표 · 슬라이드별 MP4 강의 녹화 스튜디오 · 오프라인 Mermaid 6종 · BYOK 스트리밍 AI · 내장 Git</strong>까지
        하나의 초고속 네이티브 앱에 완벽하게 통합했습니다.
      </p>

      <div class="d-flex flex-wrap justify-content-center gap-3 mb-5">
        <a href="{{ '/ko/start/01-설치-및-화면구성.html' | relative_url }}" class="btn ms-btn-amber btn-lg rounded-pill px-4 py-2">
          30일 전 기능 무료 체험 시작 →
        </a>
        <a href="{{ '/ko/changelog.html' | relative_url }}" class="btn ms-btn-outline-light btn-lg rounded-pill px-4 py-2">
          ✨ v1.0.4 새 기능 · 버전 히스토리
        </a>
        <a href="{{ '/ko/pricing.html' | relative_url }}" class="btn ms-btn-outline-light btn-lg rounded-pill px-4 py-2">
          3단계 플랜 · 평생회원 보기
        </a>
      </div>

      <!-- Key Impact Metrics -->
      <div class="row g-3 text-center">
        <div class="col-6 col-md-3">
          <div class="ms-stat-strip">
            <div class="ms-stat-val">5-in-1</div>
            <div class="ms-stat-lbl">작성 · 판서 · 발표 · 녹화 · AI</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="ms-stat-strip">
            <div class="ms-stat-val">100% 로컬</div>
            <div class="ms-stat-lbl">순수 .md · .mkink · 종속 제로</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="ms-stat-strip">
            <div class="ms-stat-val">순수 네이티브</div>
            <div class="ms-stat-lbl">5대 플랫폼 OS 네이티브 앱</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="ms-stat-strip">
            <div class="ms-stat-val">30일 무료</div>
            <div class="ms-stat-lbl">카드 등록 없이 Premium 전체 체험</div>
          </div>
        </div>
      </div>

      <!-- Flagship Hero Visual -->
      <div class="mt-4 pt-2 mx-auto" style="max-width: 960px;">
        <div class="ms-visual-frame-dark">
          <img src="{{ '/assets/img/features/feature_hero_showcase.jpg' | relative_url }}"
               alt="MarkSketch macOS 마크다운·판서 편집 화면과 iPad Pro 16:9 슬라이드 발표·Apple Pencil 연동 대표 이미지">
        </div>
      </div>
    </div>
  </div>
</section>

<!-- =======================================================================
     QUICK JUMP ANCHOR BAR
     ======================================================================= -->
<nav class="ms-jump-bar py-2" aria-label="핵심 기능 빠른 이동">
  <div class="container">
    <div class="d-flex gap-2 overflow-auto py-1 align-items-center justify-content-lg-center">
      <a href="#whats-new-v104" class="ms-jump-pill" style="background: #fef3c7; color: #92400e; border-color: #f59e0b55;">✨ v1.0.4 최신 개선</a>
      <a href="#why-different" class="ms-jump-pill">🔥 왜 다른가</a>
      <a href="#preview-edit" class="ms-jump-pill">✍️ Preview 직접 편집</a>
      <a href="#ink-annotation" class="ms-jump-pill">🖍️ .mkink 강의 판서</a>
      <a href="#slide-recording" class="ms-jump-pill">🎬 16:9 발표 &amp; MP4 녹화</a>
      <a href="#markdown2-mermaid" class="ms-jump-pill">🧩 Markdown2 · Mermaid</a>
      <a href="#byok-ai" class="ms-jump-pill">🤖 BYOK AI 스튜디오</a>
      <a href="#pro-details" class="ms-jump-pill">⚡ 생산성 디테일</a>
      <a href="#git-ecosystem" class="ms-jump-pill">🔀 내장 Git · 5대 플랫폼</a>
    </div>
  </div>
</nav>

<!-- =======================================================================
     SECTION 1: WHY MARKSKETCH BEATS EVERY OTHER MARKDOWN APP
     ======================================================================= -->
<!-- =======================================================================
     NEW IN v1.0.4: LATEST HIGHLIGHTS BAND
     ======================================================================= -->
<section id="whats-new-v104" class="ms-band-ivory">
  <div class="container">
    <div class="row align-items-end justify-content-between g-3 mb-4">
      <div class="col-lg-8">
        <span class="ms-eyebrow" style="background: #fef3c7; color: #92400e;">✨ NEW IN v1.0.4 · 전 4대 플랫폼 통합 개선</span>
        <h2 class="ms-sec-title mb-2">
          더 강력해진 v1.0.4 핵심 업그레이드
        </h2>
        <p class="ms-sec-sub mb-0">
          외부 CDN 없이 100% 오프라인으로 동작하는 네이티브 MathML 수식 엔진, 멀티 탭 생산성 혁신, 클라우드 상대경로 링크 자동 복구까지 실무·연구 워크플로우를 대폭 고도화했습니다.
        </p>
      </div>
      <div class="col-lg-4 text-lg-end">
        <a href="{{ '/ko/changelog.html' | relative_url }}" class="btn btn-dark rounded-pill px-4 py-2 fw-bold">
          전체 버전 히스토리 보기 →
        </a>
      </div>
    </div>

    <div class="row g-4">
      <div class="col-md-6 col-lg-3">
        <div class="ms-card d-flex flex-column">
          <div class="fs-3 mb-2">∑</div>
          <h3 class="h6 fw-bold text-dark mb-2">Zero-CDN 오프라인 MathML 수식</h3>
          <p class="small text-secondary flex-grow-1 mb-3">
            인터넷 없이 <code>$...$</code> · <code>$$...$$</code> LaTeX 수식을 브라우저 네이티브 W3C MathML Core로 즉시 렌더링합니다. 분수·제곱근·행렬·<code>\mathbb</code>/<code>\mathcal</code>를 지원하며 서식 복사·HTML/PDF·16:9 슬라이드에서도 그대로 유지됩니다.
          </p>
          <a href="{{ '/ko/syntax/extended/05-형광펜-수식-Frontmatter-호환.html' | relative_url }}" class="small fw-semibold text-decoration-none">
            2.5 오프라인 수식 매뉴얼 →
          </a>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div class="ms-card d-flex flex-column">
          <div class="fs-3 mb-2">🗂️</div>
          <h3 class="h6 fw-bold text-dark mb-2">읽기 모드 '+' 새 탭 · 드래그 순서 변경</h3>
          <p class="small text-secondary flex-grow-1 mb-3">
            읽기 전용 상태에서도 상단 <code>+</code> 버튼으로 즉시 편집 가능한 새 문서 탭을 생성하며 iPhone/iPad 탭 바가 상시 표시됩니다. 드래그 앤 드롭 탭 순서 변경과 <code>⌘/Ctrl+←/→</code> · <code>↑/↓</code> 키보드 탐색을 전 플랫폼에 통합했습니다.
          </p>
          <a href="{{ '/ko/start/workspace/02-멀티탭-최근기록-빠른열기.html' | relative_url }}" class="small fw-semibold text-decoration-none">
            2.2 멀티 탭 · 단축키 매뉴얼 →
          </a>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div class="ms-card d-flex flex-column">
          <div class="fs-3 mb-2">🔗</div>
          <h3 class="h6 fw-bold text-dark mb-2">클라우드 상대 링크 · 권한/인코딩 복구</h3>
          <p class="small text-secondary flex-grow-1 mb-3">
            상대/하위 폴더 <code>.md</code> 링크를 새 탭으로 즉시 열고, iCloud(<code>.icloud</code>) 자동 다운로드·Android SAF 재요청·OneDrive 재시도·한글 <strong>NFC/NFD 매칭</strong> 및 CP949/EUC-KR/UTF-16 자동 디코딩을 지원합니다.
          </p>
          <a href="{{ '/ko/start/editing/04-서식복사-및-스마트붙여넣기.html' | relative_url }}" class="small fw-semibold text-decoration-none">
            3.4 링크 · 인코딩 매뉴얼 →
          </a>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div class="ms-card d-flex flex-column">
          <div class="fs-3 mb-2">🖍️</div>
          <h3 class="h6 fw-bold text-dark mb-2">확장 여백 판서 · 칠판 · 무료 음성 입력</h3>
          <p class="small text-secondary flex-grow-1 mb-3">
            좌우 확장 여백 판서와 Apple Pencil·Surface Pen·S-Pen / 손가락 스크롤 분리, 칠판/화이트보드 모드, OS 내장 무료 음성 받아쓰기, 표준 <code>![](YouTube URL)</code> 임베드를 제공합니다.
          </p>
          <a href="{{ '/ko/annotation/' | relative_url }}" class="small fw-semibold text-decoration-none">
            특화 판서 · 발표 매뉴얼 →
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="why-different" class="ms-band-white">
  <div class="container">
    <div class="text-center mx-auto mb-5" style="max-width: 780px;">
      <span class="ms-eyebrow" style="background: #fef3c7; color: #92400e;">WHY MARKSKETCH · 압도적 차별화</span>
      <h2 class="ms-sec-title mb-3">
        강의 자료·기술 문서를 만들 때,<br>
        왜 5개의 앱을 오가며 시간을 버리셨나요?
      </h2>
      <p class="ms-sec-sub mb-0">
        마크다운 편집기, 필기 앱, 프레젠테이션 툴, 화면 녹화 프로그램, AI 채팅창을 따로 띄워 복사·붙여넣기 하던 비효율을 MarkSketch가 단 한 번에 끝냅니다.
      </p>
    </div>

    <div class="row g-4 mb-4">
      <div class="col-lg-6">
        <div class="ms-compare-box ms-compare-old">
          <div class="d-flex align-items-center gap-2 mb-3">
            <span class="badge rounded-pill text-bg-secondary">BEFORE · 기존 작업 방식</span>
            <span class="small fw-semibold text-secondary">앱 5개 분산 · 매번 재작업</span>
          </div>
          <ul class="ms-detail-list">
            <li>
              <span class="ms-dot-check" style="background:#e2e8f0; color:#64748b;">✕</span>
              <span><strong>문서 따로, PPT 따로</strong>: 마크다운으로 정리한 내용을 PowerPoint·Keynote에 다시 복붙하고 레이아웃을 수작업으로 맞춰야 합니다.</span>
            </li>
            <li>
              <span class="ms-dot-check" style="background:#e2e8f0; color:#64748b;">✕</span>
              <span><strong>필기하면 원본이 깨짐</strong>: PDF로 내보내 GoodNotes에 필기하면, 본문 오타를 수정할 때마다 필기를 처음부터 다시 그려야 합니다.</span>
            </li>
            <li>
              <span class="ms-dot-check" style="background:#e2e8f0; color:#64748b;">✕</span>
              <span><strong>강의 녹화 1초 실수 = 전체 재녹화</strong>: OBS·화면 녹화 툴로 30분 강의하다 18분째에 말실수하면 영상 편집기로 일일이 잘라 붙여야 합니다.</span>
            </li>
            <li>
              <span class="ms-dot-check" style="background:#e2e8f0; color:#64748b;">✕</span>
              <span><strong>클라우드 종속 &amp; 월 구독 AI 폭탄</strong>: 독자 DB에 갇혀 구독을 끊으면 내 문서를 못 꺼내고, AI 기능은 매달 비싼 추가 요금을 요구합니다.</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="ms-compare-box ms-compare-new">
          <div class="d-flex align-items-center gap-2 mb-3">
            <span class="badge rounded-pill" style="background:#28286b; color:#ffffff;">AFTER · MARKSKETCH 원스톱 워크플로우</span>
            <span class="small fw-bold" style="color:#3730a3;">단 하나의 .md 파일로 모든 끝장</span>
          </div>
          <ul class="ms-detail-list">
            <li>
              <span class="ms-dot-check" style="background:#4f46e5; color:#ffffff;">✓</span>
              <span><strong>작성 즉시 16:9 슬라이드 발표 (<span class="ms-kbd">⌥⌘P</span>)</strong>: 문서 하나만 써 두면 자동으로 16:9 슬라이드 덱이 완성되어 레이저·라이브 판서로 즉시 발표합니다.</span>
            </li>
            <li>
              <span class="ms-dot-check" style="background:#4f46e5; color:#ffffff;">✓</span>
              <span><strong>원본 무손상 <code>.mkink</code> 스크롤 판서</strong>: 마크다운 텍스트는 1바이트도 건드리지 않고 투명 벡터 레이어에 필기를 자동 동기화·저장합니다.</span>
            </li>
            <li>
              <span class="ms-dot-check" style="background:#4f46e5; color:#ffffff;">✓</span>
              <span><strong>슬라이드별 녹화 · 부분 재녹화 · 1초 MP4 병합</strong>: 틀린 슬라이드 1장만 다시 녹화하고 병합 버튼만 누르면 완벽한 1080p 강의 영상이 나옵니다.</span>
            </li>
            <li>
              <span class="ms-dot-check" style="background:#4f46e5; color:#ffffff;">✓</span>
              <span><strong>100% 로컬 파일 + BYOK · 로컬 LLM AI</strong>: 내 폴더의 순수 <code>.md</code>로 영구 소유하고, 본인 API 키 또는 무료 로컬 LLM(Ollama)으로 추가 중계비 0원에 협업합니다.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- =======================================================================
     SECTION 2: PREVIEW DIRECT EDITING & BIDIRECTIONAL SPLIT SYNC
     ======================================================================= -->
<section id="preview-edit" class="ms-band-slate">
  <div class="container">
    <div class="row align-items-center g-5 mb-4">
      <div class="col-lg-6">
        <div class="ms-visual-frame">
          <img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}"
               alt="MarkSketch Code 원문과 WYSIWYG Preview 화면의 1:1 양방향 실시간 스크롤 동기화"
               loading="lazy">
        </div>
      </div>
      <div class="col-lg-6">
        <span class="ms-eyebrow" style="background: #dbeafe; color: #1d4ed8;">FEATURE 01 · WYSIWYG PREVIEW &amp; SPLIT SYNC</span>
        <h2 class="ms-sec-title mb-3">
          코드와 미리보기 사이에서 헤매지 마세요.<br>
          보이는 화면 그대로 클릭해서 즉시 편집합니다
        </h2>
        <p class="ms-sec-sub mb-4">
          Preview 직접 편집(<span class="ms-kbd">⌥⌘1</span>), Code 원문(<span class="ms-kbd">⌥⌘2</span>), 1:1 양방향 분할(<span class="ms-kbd">⌥⌘3</span>)을 단축키 하나로 넘나듭니다.
        </p>

        <ul class="ms-detail-list mb-4">
          <li>
            <span class="ms-dot-check" style="background:#dbeafe; color:#1d4ed8;">✓</span>
            <span><strong>Preview 직접 편집 (WYSIWYG)</strong>: 제목·목록·체크박스·표를 워드처럼 바로 클릭해 수정하면 표준 마크다운 원문에 즉시 무손실 반영됩니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#dbeafe; color:#1d4ed8;">✓</span>
            <span><strong>1:1 양방향 스크롤 동기화 &amp; 코드 폴딩</strong>: 소스 줄 번호 기준으로 양쪽 화면이 정확히 따라오며, 긴 섹션은 <span class="ms-kbd">⌥⌘L</span>로 접어 정리합니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#dbeafe; color:#1d4ed8;">✓</span>
            <span><strong>몰입 도구 &amp; 4종 에디토리얼 테마</strong>: 포커스 모드(<span class="ms-kbd">⌥⌘F</span>), 타자기 모드(<span class="ms-kbd">⇧⌘T</span>), 수정 잠금 보호, Paper Light · GitHub · Sepia · Midnight 테마를 제공합니다.</span>
          </li>
        </ul>

        <a href="{{ '/ko/start/editing/01-편집모드-및-분할동기화.html' | relative_url }}" class="btn btn-outline-dark rounded-pill px-4 fw-semibold">
          편집 모드 가이드 자세히 보기 →
        </a>
      </div>
    </div>
  </div>
</section>

<!-- =======================================================================
     SECTION 3: SCROLL-SYNCED INK ANNOTATION (.mkink) — KILLER FEATURE
     ======================================================================= -->
<section id="ink-annotation" class="ms-band-ivory">
  <div class="container">
    <div class="row align-items-center g-5">
      <div class="col-lg-6">
        <span class="ms-eyebrow" style="background: #fee2e2; color: #b91c1c;">KILLER FEATURE 02 · SCROLL-SYNCED .MKINK</span>
        <h2 class="ms-sec-title mb-3">
          원본 <code>.md</code>는 1글자도 건드리지 않고,<br>
          문서 위에 직접 필기·판서합니다
        </h2>
        <p class="ms-sec-sub mb-4">
          다른 어떤 마크다운 편집기에서도 볼 수 없는 MarkSketch만의 핵심 정체성입니다.
          강의·세미나·코드 리뷰 중에 형광펜으로 밑줄을 긋고 화살표로 흐름을 짚어 설명해 보세요.
          스크롤을 내려도 필기가 문단 위치에 정확히 붙어서 함께 움직입니다.
        </p>

        <ul class="ms-detail-list mb-4">
          <li>
            <span class="ms-dot-check" style="background:#fee2e2; color:#b91c1c;">✓</span>
            <span><strong>비파괴 <code>.mkink</code> 사이드카 아키텍처</strong>: 필기 데이터는 같은 폴더의 동반 파일(<code>문서명.mkink</code>)에 자동 저장되므로 원본 <code>.md</code>가 Git Diff나 GitHub에서 절대 지저분해지지 않습니다. 문서 이름 변경·이동 시 <code>.mkink</code>도 자동으로 따라갑니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#fee2e2; color:#b91c1c;">✓</span>
            <span><strong>8종 정밀 벡터 판서 도구 (<span class="ms-kbd">⌥⌘D</span>)</strong>: 펜 · 반투명 형광펜 · 직선 · 화살표 · 사각형 · 원(타원) · 지우개 · 선택 도구까지 완비. 벡터 방식이라 4K 모니터·PDF 확대 시에도 선이 전혀 깨지지 않습니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#fee2e2; color:#b91c1c;">✓</span>
            <span><strong>Apple Pencil · Surface Pen · S-Pen 팜 리젝션</strong>: iPad · Windows 태블릿 · Android 태블릿에서 펜으로 필기할 때 손바닥 오작동을 완벽히 차단하고, 손가락으로는 자연스럽게 스크롤합니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#fee2e2; color:#b91c1c;">✓</span>
            <span><strong>원클릭 레이어 토글 &amp; PDF·Quick Look 통합</strong>: <span class="ms-kbd">⌥⌘H</span>로 판서 레이어만 깔끔하게 숨기거나 띄울 수 있으며, 문서 PDF 내보내기 및 macOS Finder Quick Look 미리보기에도 필기가 그대로 합성됩니다.</span>
          </li>
        </ul>

        <a href="{{ '/ko/start/annotation/01-판서시작-및-도구8종.html' | relative_url }}" class="btn btn-dark rounded-pill px-4 fw-semibold">
          판서 기능(.mkink) 상세 매뉴얼 →
        </a>
        <a href="{{ '/ko/annotation/' | relative_url }}" class="btn btn-outline-dark rounded-pill px-4 fw-semibold ms-2">
          판서·발표·녹화 특집 보기
        </a>
      </div>

      <div class="col-lg-6">
        <div class="ms-visual-frame">
          <img src="{{ '/assets/img/features/feature_ink_annotation.jpg' | relative_url }}"
               alt="MarkSketch 비파괴 .mkink 투명 벡터 판서 레이어와 Apple Pencil 스타일러스 필기 개념도"
               loading="lazy">
        </div>
        <div class="row g-2 mt-3 text-center small">
          <div class="col-4">
            <div class="p-2 rounded-3 bg-white border">
              <strong class="text-dark d-block">원본 .md 보존</strong>
              <span class="text-muted">Git · VS Code 100% 호환</span>
            </div>
          </div>
          <div class="col-4">
            <div class="p-2 rounded-3 bg-white border">
              <strong class="text-dark d-block">스크롤 1:1 연동</strong>
              <span class="text-muted">문단 위치에 고정</span>
            </div>
          </div>
          <div class="col-4">
            <div class="p-2 rounded-3 bg-white border">
              <strong class="text-dark d-block">8종 벡터 도구</strong>
              <span class="text-muted">팜 리젝션 완벽 지원</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- =======================================================================
     SECTION 4: ONE-CLICK 16:9 SLIDE PRESENTATION & MP4 LECTURE RECORDING STUDIO
     ======================================================================= -->
<section id="slide-recording" class="ms-band-cinema">
  <div class="container">
    <div class="text-center mx-auto mb-5" style="max-width: 840px;">
      <span class="ms-eyebrow" style="background: rgba(251, 191, 36, 0.16); color: #fcd34d; border: 1px solid rgba(251, 191, 36, 0.35);">
        GAME CHANGER 03 · PRESENTATION &amp; LECTURE RECORDING STUDIO
      </span>
      <h2 class="ms-sec-title mb-3">
        PPT 제작 시간 0분.<br>
        마크다운이 즉시 16:9 발표 슬라이드와<br class="d-md-none"> MP4 강의 동영상이 됩니다
      </h2>
      <p class="ms-sec-sub mx-auto mb-0">
        교수·강사·테크 리드·유튜버를 위해 탄생한 MarkSketch의 끝판왕 기능입니다.
        문서를 다 쓴 순간 <span class="ms-kbd">⌥⌘P</span>만 누르세요 — 발표, 라이브 판서, 슬라이드별 녹화, 실수한 슬라이드만 부분 재녹화, 그리고 최종 단일 MP4 병합까지 단 한 번도 앱을 나갈 필요가 없습니다.
      </p>
    </div>

    <!-- Centerpiece Cinema Visual -->
    <div class="mx-auto mb-5" style="max-width: 980px;">
      <div class="ms-visual-frame-dark">
        <img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}"
             alt="MarkSketch 16:9 슬라이드 프레젠테이션 모드, 레이저 포인터·라이브 판서 및 슬라이드별 MP4 강의 녹화 스튜디오"
             loading="lazy">
      </div>
    </div>

    <!-- 2 Deep Pillars: Presentation vs Lecture Recording Studio -->
    <div class="row g-4 mb-4">
      <div class="col-lg-6">
        <div class="ms-fcard-dark">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <span class="badge rounded-pill" style="background:#4f46e5; color:#fff;">PART A · 원클릭 16:9 슬라이드 발표 (Pro 이상)</span>
            <span class="ms-kbd">⌥⌘P</span>
          </div>
          <h3 class="h4 fw-bold text-white mb-3">현재 보고 있는 그 줄에서 바로 발표 시작</h3>
          <ul class="ms-detail-list">
            <li>
              <span class="ms-dot-check" style="background:rgba(99,102,241,0.3); color:#a5b4fc;">1</span>
              <span><strong>지능형 자동 슬라이드 분할</strong>: <code>---</code> 구분선이나 <code>#</code>/<code>##</code> 제목을 인식해 코드 블록 내부는 건드리지 않고 깔끔한 16:9 슬라이드 덱을 자동 구성합니다.</span>
            </li>
            <li>
              <span class="ms-dot-check" style="background:rgba(99,102,241,0.3); color:#a5b4fc;">2</span>
              <span><strong>발표 전용 라이브 판서 &amp; 레이저 포인터</strong>: <span class="ms-kbd">L</span> 레이저 포인터, <span class="ms-kbd">P</span> 펜, <span class="ms-kbd">H</span> 형광펜, <span class="ms-kbd">A</span> 화살표, <span class="ms-kbd">E</span> 지우개로 청중 앞에서 즉석 강조하며 설명합니다.</span>
            </li>
            <li>
              <span class="ms-dot-check" style="background:rgba(99,102,241,0.3); color:#a5b4fc;">3</span>
              <span><strong>프로 발표자 유틸리티 완비</strong>: 발표자 노트 &amp; 경과 타이머(<span class="ms-kbd">N</span>, <code>&lt;!-- notes: ... --&gt;</code>), 전체 슬라이드 오버뷰 그리드(<span class="ms-kbd">G</span>), 화면 암전(<span class="ms-kbd">B</span>), 스마트 확대/팬, 2x PNG 슬라이드 캡처, <strong>16:9 슬라이드 PDF 내보내기</strong>까지 지원합니다.</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="ms-fcard-dark" style="border-color: rgba(251, 191, 36, 0.38);">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <span class="badge rounded-pill" style="background:#d97706; color:#0f172a; font-weight:800;">PART B · 슬라이드별 MP4 강의 녹화 스튜디오 (Premium)</span>
            <span class="ms-kbd">R</span> <span class="ms-kbd">M</span>
          </div>
          <h3 class="h4 fw-bold text-white mb-3">틀린 슬라이드 1장만 다시 녹화하고, 원클릭 MP4 완성</h3>
          <ul class="ms-detail-list">
            <li>
              <span class="ms-dot-check" style="background:rgba(251,191,36,0.25); color:#fcd34d;">1</span>
              <span><strong>슬라이드 단위 독립 녹화 (<span class="ms-kbd">R</span>)</strong>: 슬라이드 화면 + 실시간 레이저·판서 움직임 + 마이크 음성을 Full HD(1080p) / 720p MP4로 깔끔하게 녹화합니다. 다음 슬라이드로 넘어가면 현재 클립이 자동 저장됩니다.</span>
            </li>
            <li>
              <span class="ms-dot-check" style="background:rgba(251,191,36,0.25); color:#fcd34d;">2</span>
              <span><strong>부담 제로 부분 재녹화</strong>: 15장 중 7번 슬라이드에서 발음이 꼬였나요? 영상 편집기를 열 필요 없이 스튜디오(<span class="ms-kbd">M</span>)에서 <strong>7번 슬라이드만 딱 다시 녹화</strong>하면 즉시 교체됩니다.</span>
            </li>
            <li>
              <span class="ms-dot-check" style="background:rgba(251,191,36,0.25); color:#fcd34d;">3</span>
              <span><strong>단일 MP4 자동 병합 &amp; 로컬 <code>videos/</code> 보관</strong>: 원하는 슬라이드 클립을 체크해 <strong>「단일 MP4로 병합」</strong>을 누르면 YouTube · LMS · 온라인 강의 플랫폼에 바로 업로드할 수 있는 완성 영상이 문서 옆 <code>videos/</code> 폴더에 저장됩니다.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="text-center mt-4">
      <a href="{{ '/ko/start/annotation/04-슬라이드-발표-및-강의-동영상-녹화.html' | relative_url }}" class="btn ms-btn-amber rounded-pill px-4 py-2">
        슬라이드 발표 &amp; MP4 강의 녹화 스튜디오 매뉴얼 보기 →
      </a>
    </div>
  </div>
</section>

<!-- =======================================================================
     SECTION 5: MARKDOWN2 VISUAL LAYOUTS + OFFLINE MERMAID + YOUTUBE
     ======================================================================= -->
<section id="markdown2-mermaid" class="ms-band-white">
  <div class="container">
    <div class="row align-items-center g-5">
      <div class="col-lg-6 order-lg-2">
        <span class="ms-eyebrow" style="background: #dcfce7; color: #166534;">FEATURE 04 · MARKDOWN2 &amp; 100% OFFLINE MERMAID</span>
        <h2 class="ms-sec-title mb-3">
          단순 텍스트를 넘어,<br>
          출판물 수준의 시각 문서와 다이어그램을 오프라인으로
        </h2>
        <p class="ms-sec-sub mb-4">
          표준 마크다운의 한계를 뛰어넘는 <strong>Markdown2 확장 문법</strong>과
          인터넷 없이도 0.01초 만에 그려지는 <strong>100% 오프라인 Mermaid 벡터 엔진</strong>,
          그리고 문서·슬라이드에서 바로 재생되는 <strong>YouTube 임베드</strong>까지 하나의 문서에 담아내세요.
        </p>

        <ul class="ms-detail-list mb-4">
          <li>
            <span class="ms-dot-check" style="background:#dcfce7; color:#15803d;">✓</span>
            <span><strong>100% 오프라인 Mermaid 6종 벡터 다이어그램</strong>: Flowchart, Sequence, State, Mindmap, Pie, ER/Class 다이어그램을 외부 CDN 없이 오프라인에서 즉시 선명한 SVG로 렌더링합니다. Preview, 슬라이드 발표, Finder Quick Look, HTML/PDF 출력까지 똑같이 완벽하게 나옵니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#dcfce7; color:#15803d;">✓</span>
            <span><strong>YouTube 인라인 동영상 임베드</strong>: 유튜브 URL만 넣으면 문서 본문과 16:9 슬라이드 안에서 즉시 재생 카드가 렌더링되어 강의 중 브라우저 탭을 오갈 필요가 없습니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#dcfce7; color:#15803d;">✓</span>
            <span><strong>다단 레이아웃 · 콜아웃 · 이미지 드래그 리사이즈</strong>: <code>:::columns</code> 2단/3단 비교 카드, <code>:::tip</code>·<code>:::warning</code> 강조 박스, 이미지 크기/정렬/캡션(<code>{w=70% center}</code>)과 마우스 드래그 리사이즈, <code>==형광펜==</code>, KaTeX 수식(<code>$$...$$</code>)을 지원합니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#dcfce7; color:#15803d;">✓</span>
            <span><strong>모듈형 문서 분할·인라인 결합 (<span class="ms-kbd">⌥⌘E</span>)</strong>: 책이나 긴 강의안을 챕터별 <code>.md</code> 파일로 쪼개 관리하면서도, 메인 문서에서는 <code>![제목](./sub.md)</code>로 하나의 문서처럼 자연스럽게 이어 보고 원클릭 결합·내보내기할 수 있습니다.</span>
          </li>
        </ul>

        <div class="d-flex flex-wrap gap-2">
          <a href="{{ '/ko/syntax/extended/06-Mermaid-다이어그램-및-YouTube-임베드.html' | relative_url }}" class="btn btn-dark rounded-pill px-4 fw-semibold">
            Mermaid · YouTube 가이드 →
          </a>
          <a href="{{ '/ko/syntax/extended/' | relative_url }}" class="btn btn-outline-dark rounded-pill px-4 fw-semibold">
            Markdown2 전체 문법 보기
          </a>
        </div>
      </div>

      <div class="col-lg-6 order-lg-1">
        <div class="ms-visual-frame">
          <img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}"
               alt="MarkSketch Markdown2 다단 카드·콜아웃, 100% 오프라인 Mermaid SVG 다이어그램, YouTube 임베드 및 수식·이미지 리사이즈"
               loading="lazy">
        </div>
        <div class="mt-3 p-3 rounded-4 border bg-light small text-secondary">
          <strong class="text-dark">💡 GitHub에 올릴 때 문법이 깨질까 걱정되시나요?</strong><br>
          <strong>「GitHub 호환 표준 .md 내보내기」</strong> 기능을 누르면 Markdown2 전용 문법이 표준 GitHub 마크다운(표·인용구 등)으로 자동 변환되어 README·블로그에 그대로 게시할 수 있습니다.
        </div>
      </div>
    </div>
  </div>
</section>

<!-- =======================================================================
     SECTION 6: BYOK STREAMING AI & DUAL IMAGE/SVG COLLABORATION STUDIO
     ======================================================================= -->
<section id="byok-ai" class="ms-band-lavender">
  <div class="container">
    <div class="row align-items-center g-5">
      <div class="col-lg-6">
        <span class="ms-eyebrow" style="background: #e0e7ff; color: #3730a3;">FEATURE 05 · BYOK AI &amp; LOCAL LLM STUDIO</span>
        <h2 class="ms-sec-title mb-3">
          월 $20 AI 추가 구독료는 이제 그만.<br>
          내 API 키와 무료 로컬 LLM으로 안전하게 협업합니다
        </h2>
        <p class="ms-sec-sub mb-4">
          MarkSketch의 AI 협업 스튜디오(<span class="ms-kbd">⌥⌘A</span>)는 개발자 중계 서버를 거치지 않고
          <strong>사용자 기기에서 AI 모델로 직접 연결</strong>됩니다.
          문서를 마음대로 덮어쓰지 않고 줄 단위 Diff로 검증한 뒤 깔끔하게 반영하세요.
        </p>

        <ul class="ms-detail-list mb-4">
          <li>
            <span class="ms-dot-check" style="background:#e0e7ff; color:#3730a3;">✓</span>
            <span><strong>클라우드 API + 100% 오프라인 로컬 LLM 동시 지원</strong>: Google Gemini · OpenAI · Custom API는 물론, <strong>Ollama · LM Studio 로컬 LLM</strong>을 연결하면 API 비용 0원·보안 유출 0%로 사내 기밀 문서까지 안전하게 AI 협업을 진행할 수 있습니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#e0e7ff; color:#3730a3;">✓</span>
            <span><strong>라이브 모델 스위처 · 5종 전문가 역할 · 참조 <code>.md</code> 첨부</strong>: API 키만 입력하면 사용 가능한 최신 모델 목록을 실시간으로 불러와 즉시 전환합니다. 일반 편집자·기술 문서 작가·학술 리뷰어·강의 대본 작가·카피라이터 5종 역할과 추가 참조 문서를 함께 넘겨 정확한 맥락의 답변을 얻습니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#e0e7ff; color:#3730a3;">✓</span>
            <span><strong>줄 단위 Confirm Diff &amp; 안전한 3종 반영</strong>: AI 답변을 기존 문장과 빨강/초록 줄 단위 Diff로 먼저 비교한 뒤 <em>커서 다음 삽입 · 선택 영역 치환 · 문서 하단 추가</em> 중 원하는 방식으로 반영하고 <span class="ms-kbd">⌘Z</span>로 언제든 되돌립니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#e0e7ff; color:#3730a3;">✓</span>
            <span><strong>클라우드 이미지 + 오프라인 벡터 SVG 듀얼 생성 (6종 화풍)</strong>: 선택한 문단에 어울리는 삽화·다이어그램을 생성해 <code>./img/</code> 폴더에 자동 저장합니다. 클라우드 이미지 할당량(429)이 소진되거나 로컬 LLM 모드일 때도 <strong>깔끔한 벡터 SVG 다이어그램으로 자동 전환</strong>되어 작업이 절대 멈추지 않습니다.</span>
          </li>
        </ul>

        <a href="{{ '/ko/ai/' | relative_url }}" class="btn btn-dark rounded-pill px-4 fw-semibold">
          BYOK AI · 듀얼 이미지 스튜디오 가이드 →
        </a>
      </div>

      <div class="col-lg-6">
        <div class="ms-visual-frame">
          <img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}"
               alt="MarkSketch BYOK 스트리밍 AI 협업, 줄 단위 Confirm Diff, 클라우드/로컬 LLM 보안 암호화 스튜디오"
               loading="lazy">
        </div>
        <div class="mt-3 p-3 rounded-4 bg-white border small text-secondary">
          <strong class="text-dark">🔐 제로 중계 · 기기 내부 AES-256-GCM 강력 암호화</strong><br>
          입력하신 API 키와 인증 토큰은 외부 서버에 절대 저장되지 않으며, 오직 사용자 기기 내부에 OS 표준 암호화로 안전하게 보관됩니다.
        </div>
      </div>
    </div>
  </div>
</section>

<!-- =======================================================================
     SECTION 7: POWER-USER NATIVE PRODUCTIVITY DETAILS (2 VISUAL SPOTLIGHTS)
     ======================================================================= -->
<section id="pro-details" class="ms-band-white">
  <div class="container">
    <div class="text-center mx-auto mb-5" style="max-width: 780px;">
      <span class="ms-eyebrow" style="background: #f1f5f9; color: #334155;">FEATURE 06 · PURE NATIVE PRODUCTIVITY</span>
      <h2 class="ms-sec-title mb-3">
        매일 쓰는 순수 네이티브 앱답게,<br>
        1초를 아껴주는 OS 밀착 생산성 디테일
      </h2>
      <p class="ms-sec-sub mb-0">
        운영체제 본연의 속도와 깊숙한 시스템 통합으로 문서 탐색부터 복사·번역·모바일 메모까지 매끄럽게 이어집니다.
      </p>
    </div>

    <!-- Visual Spotlight A: Finder Quick Look & Command Palette -->
    <div class="row align-items-center g-5 mb-5 pb-3 border-bottom">
      <div class="col-lg-6">
        <div class="ms-visual-frame">
          <img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}"
               alt="macOS Finder Quick Look Space 키 미리보기(Mermaid·판서 포함) 및 커맨드 팔레트 ⇧⌘K"
               loading="lazy">
        </div>
      </div>
      <div class="col-lg-6">
        <h3 class="h4 fw-bold text-dark mb-3">Finder Quick Look &amp; 커맨드 팔레트</h3>
        <ul class="ms-detail-list mb-0">
          <li>
            <span class="ms-dot-check" style="background:#e0f2fe; color:#0369a1;">🔍</span>
            <span><strong>macOS Finder Quick Look (<span class="ms-kbd">Space</span>)</strong>: 앱을 열지 않고도 Finder에서 Markdown2 레이아웃, 오프라인 Mermaid 다이어그램, 로컬 이미지, <code>.mkink</code> 판서까지 즉시 미리 봅니다. 폴더 우클릭 「새 마크다운 문서 생성」과 기본 앱 등록도 원클릭입니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#f3e8ff; color:#7e22ce;">⚡</span>
            <span><strong>커맨드 팔레트 (<span class="ms-kbd">⇧⌘K</span>) &amp; 빠른 파일 열기 (<span class="ms-kbd">⌘P</span>)</strong>: 마우스 없이 슬라이드 발표·Mermaid 삽입·테마·내보내기를 즉시 실행하고, 퍼지 검색으로 수백 개 문서나 <code>#</code> 목차 헤딩으로 0.1초 만에 점프합니다.</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Visual Spotlight B: Multi-Tab, Rich Copy, 8-Languages, Mobile Swipe -->
    <div class="row align-items-center g-5">
      <div class="col-lg-6 order-lg-2">
        <div class="ms-visual-frame">
          <img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}"
               alt="멀티 문서 탭, HTML+RTF 서식 유지 복사·스마트 붙여넣기, 8개국어 실시간 전환, 모바일 왼쪽 스와이프 빠른 작성"
               loading="lazy">
        </div>
      </div>
      <div class="col-lg-6 order-lg-1">
        <h3 class="h4 fw-bold text-dark mb-3">멀티 탭 · 서식 복사 · 8개국어 · 모바일 스와이프</h3>
        <ul class="ms-detail-list mb-0">
          <li>
            <span class="ms-dot-check" style="background:#fef3c7; color:#b45309;">📑</span>
            <span><strong>멀티 문서 탭 (<span class="ms-kbd">⌘T</span>) &amp; 최근 파일 핀 고정</strong>: 여러 문서를 나란히 열어 두고 문서마다 독립 Undo·스크롤·판서 상태를 유지합니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#dcfce7; color:#15803d;">📋</span>
            <span><strong>서식 유지 복사 (<span class="ms-kbd">⌥⌘C</span>) &amp; 스마트 붙여넣기 (<span class="ms-kbd">⇧⌥⌘V</span>)</strong>: Apple 메모 · Notion · Word로 표와 코드 서식을 그대로 복사하고, 웹 HTML이나 URL을 깔끔한 마크다운으로 자동 변환해 붙여넣습니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#fce7f3; color:#be185d;">🌍</span>
            <span><strong>재시작 없는 8개국어 실시간 전환</strong>: 한국어 · English · 日本語 · 简体/繁體中文 · Deutsch · Français · Español을 앱 재시작 없이 즉시 전환합니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#e0e7ff; color:#3730a3;">📱</span>
            <span><strong>모바일 스와이프 빠른 작성 &amp; 동반 이동</strong>: 탐색기에서 왼쪽 스와이프 한 번으로 즉시 새 메모를 쓰고, 파일 이동 시 <code>.mkink</code> 판서도 함께 이동합니다.</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- =======================================================================
     SECTION 8: BUILT-IN GIT + 5 EXPORTS + 5-PLATFORM LOCAL-FIRST ECOSYSTEM
     ======================================================================= -->
<section id="git-ecosystem" class="ms-band-slate">
  <div class="container">
    <div class="row align-items-center g-5 mb-5">
      <div class="col-lg-6">
        <span class="ms-eyebrow" style="background: #dbeafe; color: #1e40af;">FEATURE 07 · LOCAL-FIRST · BUILT-IN GIT · 5 PLATFORMS</span>
        <h2 class="ms-sec-title mb-3">
          내 파일은 영원히 내 폴더에.<br>
          설치 제로 내장 Git과 5대 플랫폼 네이티브 연동
        </h2>
        <p class="ms-sec-sub mb-4">
          MarkSketch는 독자 클라우드 DB에 당신의 소중한 지식 자산을 가두지 않습니다.
          내 PC·태블릿·스마트폰의 <strong>순수 로컬 <code>.md</code> 폴더</strong>를 그대로 작업 영역으로 연결하고,
          원하는 클라우드(iCloud Drive · OneDrive · Google Drive)나 <strong>내장 Git</strong>으로 자유롭게 버전 관리·동기화하세요.
        </p>

        <ul class="ms-detail-list mb-4">
          <li>
            <span class="ms-dot-check" style="background:#dbeafe; color:#1d4ed8;">✓</span>
            <span><strong>터미널 없는 내장 Git 소스 제어 (<span class="ms-kbd">⌃⌘3</span>)</strong>: 별도 도구 설치 없이 앱 안에서 변경 파일(<code>M/A/U/D</code>), 줄 단위 Diff, 스테이징, 커밋, <strong>AI 커밋 메시지 자동 생성</strong>, 과거 커밋 스냅샷 원클릭 복원, 브랜치 전환, 암호화 PAT 원격 Push/Pull을 시각적으로 처리합니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#dbeafe; color:#1d4ed8;">✓</span>
            <span><strong>목적에 맞는 5종 고품질 내보내기</strong>: <strong>문서 PDF · 단독 HTML · GitHub 호환 <code>.md</code> · 단일 결합 <code>.md</code></strong> (4종 기본 내보내기 영구 무료) + <strong>16:9 슬라이드 멀티페이지 PDF</strong> (Pro 이상)를 지원합니다.</span>
          </li>
          <li>
            <span class="ms-dot-check" style="background:#dbeafe; color:#1d4ed8;">✓</span>
            <span><strong>5대 플랫폼 순수 네이티브 100% 포맷 호환</strong>: macOS, Windows 10/11(<code>x64</code>·<code>ARM64</code>), iPadOS, iOS, Android(Bar 스마트폰 · 폴더블 · 14" 태블릿) 어디서 열어도 <code>.md</code>와 <code>.mkink</code> 판서가 똑같이 열립니다.</span>
          </li>
        </ul>

        <div class="d-flex flex-wrap gap-2">
          <a href="{{ '/ko/git/' | relative_url }}" class="btn btn-dark rounded-pill px-4 fw-semibold">
            내장 Git 가이드 →
          </a>
          <a href="{{ '/ko/start/export/01-문서-내보내기-5종.html' | relative_url }}" class="btn btn-outline-dark rounded-pill px-4 fw-semibold">
            5종 문서 내보내기 안내
          </a>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="ms-visual-frame">
          <img src="{{ '/assets/img/features/feature_local_first_ecosystem.jpg' | relative_url }}"
               alt="로컬-퍼스트 순수 .md 및 .mkink 파일과 내장 Git 브랜치가 macOS, Windows, iPad, iPhone, Android 5대 기기로 동기화되는 생태계"
               loading="lazy">
        </div>
      </div>
    </div>

    <!-- 5-Platform Mini Cards -->
    <div class="row g-3">
      <div class="col-md-6 col-lg-3">
        <div class="ms-fcard p-3">
          <div class="fw-bold text-dark mb-1">🍎 macOS (14+)</div>
          <p class="small text-secondary mb-0">
            Preview 편집 · <code>.mkink</code> 판서 · 16:9 슬라이드 발표 · MP4 강의 녹화 스튜디오 · Finder Quick Look · 내장 Git · BYOK AI · 8개 언어.
          </p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div class="ms-fcard p-3">
          <div class="fw-bold text-dark mb-1">📱 iPad &amp; iPhone (17+)</div>
          <p class="small text-secondary mb-0">
            Apple Pencil 팜 리젝션 · 16:9 발표 &amp; MP4 녹화 · 파일 앱 바로 열기 · 스와이프 새 문서 · iCloud Drive · Mac과 Apple Universal 통합 구매.
          </p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div class="ms-fcard p-3">
          <div class="fw-bold text-dark mb-1">🪟 Windows 10/11</div>
          <p class="small text-secondary mb-0">
            순수 WinUI 3 네이티브(<code>x64</code>·<code>ARM64</code>) · Mica UI · Surface Pen 판서 · OneDrive 자동 감지 · Windows 탐색기 <code>.md</code> 연결.
          </p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3">
        <div class="ms-fcard p-3">
          <div class="fw-bold text-dark mb-1">🤖 Android (8.0+)</div>
          <p class="small text-secondary mb-0">
            순수 Java 네이티브 · Bar · 폴더블 · 14" 태블릿(DeX) 3종 폼팩터 최적화 · S-Pen 판서 · Google Drive · OneDrive 연동.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- =======================================================================
     SECTION 9: FINAL CONVERSION CTA (30-DAY FULL TRIAL + 3 TIERS + LIFETIME)
     ======================================================================= -->
<section class="ms-band-white">
  <div class="container">
    <div class="p-4 p-md-5 rounded-4 border" style="background: linear-gradient(135deg, #fdfbf7 0%, #f8fafc 58%, #f1f5f9 100%); box-shadow: 0 14px 34px -20px rgba(15, 23, 42, 0.16);">
      <div class="row align-items-center g-4">
        <div class="col-lg-8">
          <span class="ms-eyebrow mb-2" style="background: #fef3c7; color: #92400e; border: 1px solid #fde68a;">
            30-DAY FULL PREMIUM TRIAL · NO CREDIT CARD
          </span>
          <h2 class="fw-bold text-dark mb-2" style="font-size: clamp(1.55rem, 2.8vw, 2.15rem); line-height: 1.28;">
            직접 써보면 돌아갈 수 없습니다.<br>
            지금 30일간 Premium 모든 기능을 무료로 경험하세요
          </h2>
          <p class="text-secondary mb-3" style="line-height: 1.7;">
            카드 등록이나 자동 결제 걱정 없이 <strong>설치 즉시 30일 동안 판서 · 16:9 발표 · MP4 녹화 · BYOK AI까지 100% 개방</strong>됩니다.
            체험 후에는 <strong>Basic($9.99/년) · Pro($19.99/년) · Premium($29.99/년)</strong> 또는 <strong>평생회원($79.99 1회 결제)</strong> 중 나에게 꼭 맞는 플랜을 선택하세요.
            체험이 끝나더라도 내 로컬 문서 열람과 4종 기본 내보내기는 영구 무료로 보장됩니다.
          </p>
          <div class="small text-muted">
            ※ Apple App Store(Mac·iPad·iPhone 통합) · Microsoft Store · Google Play 각 플랫폼 스토어별 개별 구매로 운영됩니다.
          </div>
        </div>
        <div class="col-lg-4">
          <div class="d-grid gap-2">
            <a href="{{ '/ko/pricing.html' | relative_url }}" class="btn btn-dark btn-lg rounded-pill py-2 fw-bold">
              가격표 · 평생회원 자세히 보기 →
            </a>
            <a href="{{ '/ko/start/01-설치-및-화면구성.html' | relative_url }}" class="btn btn-outline-dark rounded-pill py-2 fw-semibold">
              공식 스토어에서 지금 설치하기
            </a>
            <a href="{{ '/ko/start/' | relative_url }}" class="btn btn-link text-secondary text-decoration-none small">
              단계별 사용자 매뉴얼 둘러보기
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{% include home_screen_walkthrough.html %}
