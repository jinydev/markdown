---
layout: home
title: "가격 및 플랜 안내 — 30일 무료 체험 · Basic $9.99 · Pro $19.99 · Premium $29.99 · 평생회원 $79.99"
---

<style>
.mq-pricing-hero {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 52%, #28286b 100%);
  color: #f8fafc;
  padding: 4.25rem 1.5rem 5.5rem;
}
.mq-pricing-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: rgba(245, 158, 11, 0.16);
  border: 1px solid rgba(245, 158, 11, 0.45);
  color: #fbbf24;
  padding: 0.35rem 0.95rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}
.mq-pricing-cards-wrap {
  margin-top: -3.25rem;
  margin-bottom: 3rem;
}
.mq-plan-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.25rem;
  padding: 1.85rem 1.65rem;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: 0 14px 32px -16px rgba(15, 23, 42, 0.16);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}
.mq-plan-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 22px 40px -16px rgba(15, 23, 42, 0.22);
}
.mq-plan-card.featured {
  border: 2px solid #28286b;
  box-shadow: 0 24px 48px -16px rgba(40, 40, 107, 0.28);
  position: relative;
}
.mq-plan-ribbon {
  position: absolute;
  top: -13px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #28286b 0%, #4338ca 100%);
  color: #ffffff;
  font-size: 0.76rem;
  font-weight: 800;
  padding: 0.25rem 0.95rem;
  border-radius: 999px;
  white-space: nowrap;
  box-shadow: 0 6px 14px -4px rgba(40, 40, 107, 0.45);
}
.mq-lifetime-banner {
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 55%, #fff7ed 100%);
  border: 2px solid #f59e0b;
  border-radius: 1.35rem;
  box-shadow: 0 18px 36px -18px rgba(217, 119, 6, 0.35);
}
.mq-price-num {
  font-size: 2.45rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #0f172a;
  line-height: 1.1;
}
.mq-price-unit {
  font-size: 0.92rem;
  font-weight: 600;
  color: #64748b;
}
.mq-check-list {
  list-style: none;
  padding: 0;
  margin: 1.15rem 0 1.45rem;
  flex-grow: 1;
}
.mq-check-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  margin-bottom: 0.62rem;
  font-size: 0.91rem;
  color: #334155;
  line-height: 1.48;
}
.mq-check-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 999px;
  background: #dbeafe;
  color: #1d4ed8;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 800;
  margin-top: 2px;
}
.mq-check-icon.indigo {
  background: #e0e7ff;
  color: #3730a3;
}
.mq-check-icon.purple {
  background: #f3e8ff;
  color: #7e22ce;
}
.mq-check-icon.gold {
  background: #fde68a;
  color: #92400e;
}
.mq-btn-gold-lg {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: #0f172a !important;
  font-weight: 700;
  border: none;
  box-shadow: 0 8px 20px -6px rgba(245, 158, 11, 0.55);
}
.mq-btn-gold-lg:hover {
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
}
.mq-gray-band {
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  padding: 4rem 0;
}
.mq-store-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.5rem;
  height: 100%;
  display: flex;
  flex-direction: column;
}
.mq-tier-step-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.1rem;
  padding: 1.6rem 1.75rem;
  margin-bottom: 1rem;
  box-shadow: 0 8px 22px -16px rgba(15, 23, 42, 0.14);
}
.mq-faq-item {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 0.9rem;
  margin-bottom: 0.85rem;
  overflow: hidden;
}
.mq-faq-item summary {
  list-style: none;
  cursor: pointer;
  padding: 1.1rem 1.35rem;
  font-weight: 700;
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.mq-faq-item summary::-webkit-details-marker {
  display: none;
}
.mq-faq-item summary::after {
  content: "+";
  font-size: 1.25rem;
  font-weight: 600;
  color: #64748b;
}
.mq-faq-item[open] summary::after {
  content: "−";
  color: #28286b;
}
.mq-faq-body {
  padding: 0 1.35rem 1.2rem;
  color: #475569;
  font-size: 0.93rem;
  line-height: 1.65;
}
.mq-pill-tag {
  display: inline-block;
  font-size: 0.76rem;
  font-weight: 700;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
}
</style>

<!-- 1. PRICING HERO -->
<section class="mq-pricing-hero text-center">
  <div class="container">
    <div class="mq-pricing-badge mb-3">30-DAY FULL-ACCESS FREE TRIAL · 3 TIERS + LIFETIME</div>
    <h1 class="fw-bold display-5 text-white mb-3" style="letter-spacing: -0.025em;">
      30일 전 기능 무료 체험 후,<br class="d-md-none"> 나에게 딱 맞는 등급을 선택하세요
    </h1>
    <p class="lead text-white-50 mx-auto mb-0" style="max-width: 780px; font-size: 1.06rem;">
      결제 수단 등록 없이 <strong class="text-white">30일 동안 Premium 전체 기능을 100% 무료</strong>로 먼저 써보세요.<br class="d-none d-md-inline">
      이후 문서 작성(<strong class="text-white">Basic $9.99/년</strong>), 판서·슬라이드 발표(<strong class="text-white">Pro $19.99/년</strong>), 강의 녹화·AI(<strong class="text-white">Premium $29.99/년</strong>),
      또는 <strong class="text-white">평생회원($79.99 1회 결제)</strong> 중 합리적으로 선택할 수 있습니다.
    </p>
  </div>
</section>

<!-- 2. 3-TIER ANNUAL PRICING CARDS -->
<section class="container mq-pricing-cards-wrap">
  <div class="row g-4 align-items-stretch">
    <!-- Basic -->
    <div class="col-lg-4">
      <div class="mq-plan-card">
        <div class="mb-2">
          <span class="mq-pill-tag" style="background: #dbeafe; color: #1d4ed8;">입문 · 문서 작성 &amp; 관리</span>
        </div>
        <h2 class="fw-bold text-dark h4 mb-1">Basic</h2>
        <p class="small text-secondary mb-3">개발자·작가·학생을 위한 초고속 네이티브 마크다운 작업실</p>
        <div class="d-flex align-items-baseline gap-2 mb-1">
          <span class="mq-price-num">$9.99</span>
          <span class="mq-price-unit">/ 년</span>
        </div>
        <div class="small text-secondary mb-3">월 약 $0.83 · Apple 통합 구매(Mac·iPad·iPhone)</div>
        <ul class="mq-check-list">
          <li><span class="mq-check-icon">✓</span><span>Preview · Code · 1:1 분할 편집 &amp; WYSIWYG 직접 편집</span></li>
          <li><span class="mq-check-icon">✓</span><span>Markdown2 확장 문법 (다단 · 콜아웃 · 이미지 리사이즈 · 수식)</span></li>
          <li><span class="mq-check-icon">✓</span><span>오프라인 Mermaid 6종 다이어그램 &amp; YouTube 인라인 재생</span></li>
          <li><span class="mq-check-icon">✓</span><span>멀티 탭 · 명령 팔레트 · 최근 기록 · 스마트 붙여넣기</span></li>
          <li><span class="mq-check-icon">✓</span><span>무제한 로컬 · iCloud 작업 영역 &amp; 내장 Git 소스 제어</span></li>
          <li><span class="mq-check-icon">✓</span><span>4종 기본 내보내기 (문서 PDF · HTML · GitHub <code>.md</code> · 결합 <code>.md</code>)</span></li>
        </ul>
        <a href="{{ '/ko/start/01-설치-및-화면구성.html' | relative_url }}" class="btn btn-outline-dark rounded-pill py-2 fw-semibold">
          30일 무료 체험 후 Basic 시작
        </a>
      </div>
    </div>

    <!-- Pro (Recommended) -->
    <div class="col-lg-4">
      <div class="mq-plan-card featured">
        <div class="mq-plan-ribbon">★ 가장 인기 · 강사 · 발표자 추천</div>
        <div class="mb-2 mt-1">
          <span class="mq-pill-tag" style="background: #e0e7ff; color: #3730a3;">강의 · 판서 · 16:9 슬라이드 발표</span>
        </div>
        <h2 class="fw-bold text-dark h4 mb-1">Pro</h2>
        <p class="small text-secondary mb-3">문서 위 라이브 판서와 원클릭 16:9 슬라이드 발표까지 한 번에</p>
        <div class="d-flex align-items-baseline gap-2 mb-1">
          <span class="mq-price-num" style="color: #28286b;">$19.99</span>
          <span class="mq-price-unit">/ 년</span>
        </div>
        <div class="small text-secondary mb-3">월 약 $1.67 · Apple 통합 구매(Mac·iPad·iPhone)</div>
        <ul class="mq-check-list">
          <li><span class="mq-check-icon indigo">✓</span><span><strong>Basic의 모든 기능 전체 포함</strong></span></li>
          <li><span class="mq-check-icon indigo">✓</span><span>스크롤 동기화 강의 판서 (<code>.mkink</code> 사이드카 자동 저장)</span></li>
          <li><span class="mq-check-icon indigo">✓</span><span>Apple Pencil 팜 리젝션 &amp; 8종 벡터 판서 도구</span></li>
          <li><span class="mq-check-icon indigo">✓</span><span>원클릭 <strong>16:9 슬라이드 프레젠테이션 모드</strong> (<code>⌥⌘P</code>)</span></li>
          <li><span class="mq-check-icon indigo">✓</span><span>발표 중 라이브 판서 · 레이저 포인터 · 발표자 노트 · 타이머</span></li>
          <li><span class="mq-check-icon indigo">✓</span><span>2x 고해상도 슬라이드 PNG 캡처 &amp; <strong>16:9 슬라이드 PDF 내보내기</strong></span></li>
        </ul>
        <a href="{{ '/ko/start/01-설치-및-화면구성.html' | relative_url }}" class="btn btn-dark rounded-pill py-2 fw-semibold" style="background:#28286b; border-color:#28286b;">
          30일 무료 체험 후 Pro 시작
        </a>
      </div>
    </div>

    <!-- Premium -->
    <div class="col-lg-4">
      <div class="mq-plan-card">
        <div class="mb-2">
          <span class="mq-pill-tag" style="background: #f3e8ff; color: #7e22ce;">올인원 · 강의 동영상 + BYOK AI</span>
        </div>
        <h2 class="fw-bold text-dark h4 mb-1">Premium</h2>
        <p class="small text-secondary mb-3">슬라이드 강의 MP4 녹화 스튜디오와 BYOK 스트리밍 AI 완전 개방</p>
        <div class="d-flex align-items-baseline gap-2 mb-1">
          <span class="mq-price-num">$29.99</span>
          <span class="mq-price-unit">/ 년</span>
        </div>
        <div class="small text-secondary mb-3">월 약 $2.50 · Apple 통합 구매(Mac·iPad·iPhone)</div>
        <ul class="mq-check-list">
          <li><span class="mq-check-icon purple">✓</span><span><strong>Pro의 모든 기능 전체 포함</strong></span></li>
          <li><span class="mq-check-icon purple">✓</span><span><strong>슬라이드별 MP4 강의 녹화</strong> (화면 + 라이브 판서 + 마이크)</span></li>
          <li><span class="mq-check-icon purple">✓</span><span>원하는 슬라이드만 골라 재녹화 &amp; <strong>단일 MP4 강의 영상 자동 병합</strong></span></li>
          <li><span class="mq-check-icon purple">✓</span><span><strong>BYOK 스트리밍 AI 협업</strong> (Gemini · OpenAI · 로컬 Ollama/LM Studio)</span></li>
          <li><span class="mq-check-icon purple">✓</span><span>라이브 모델 스위처 · 5종 전문 역할 · 참조 <code>.md</code> · Confirm Diff</span></li>
          <li><span class="mq-check-icon purple">✓</span><span>클라우드 이미지 + 오프라인 벡터 SVG 듀얼 생성 &amp; AI Git 커밋</span></li>
        </ul>
        <a href="{{ '/ko/start/01-설치-및-화면구성.html' | relative_url }}" class="btn btn-outline-dark rounded-pill py-2 fw-semibold">
          30일 무료 체험 후 Premium 시작
        </a>
      </div>
    </div>
  </div>

  <!-- 2.2 ALL-IN-ONE LIFETIME BANNER -->
  <div class="mq-lifetime-banner p-4 p-md-5 mt-4">
    <div class="row align-items-center g-4">
      <div class="col-lg-8">
        <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
          <span class="mq-pill-tag" style="background: #d97706; color: #ffffff;">LIFETIME ALL-IN-ONE</span>
          <span class="mq-pill-tag" style="background: #ffffff; color: #92400e; border: 1px solid #fcd34d;">구독 피로 제로 · 1회 결제 평생 소장</span>
        </div>
        <h2 class="h3 fw-bold text-dark mb-2">👑 MarkSketch 평생회원 — Premium 전체 기능 영구 이용</h2>
        <p class="text-dark mb-3" style="opacity: 0.85; line-height: 1.65;">
          매년 구독 갱신이 번거로우시다면 <strong>단 한 번의 결제($79.99)</strong>로 Basic · Pro · Premium의 모든 기능
          (마크다운 편집, 강의 판서, 16:9 슬라이드 발표, MP4 강의 녹화 스튜디오, BYOK AI)을
          <strong>동일 Apple ID의 Mac · iPad · iPhone 전체 기기에서 평생 소유</strong>하세요.
        </p>
        <div class="d-flex flex-wrap gap-3 small fw-semibold" style="color: #78350f;">
          <span>✓ 자동 갱신·추가 요금 없음</span>
          <span>✓ Premium 약 2.6년 비용으로 영구 이용</span>
          <span>✓ Apple 생태계(Mac·iPad·iPhone) 통합 · 스토어별 개별 구매</span>
        </div>
      </div>
      <div class="col-lg-4 text-center text-lg-end">
        <div class="p-3 p-md-4 rounded-4 bg-white border" style="border-color: #fcd34d !important;">
          <div class="small fw-bold text-uppercase" style="color: #b45309; letter-spacing: 0.06em;">ONE-TIME PURCHASE</div>
          <div class="mq-price-num my-1" style="color: #b45309;">$79.99</div>
          <div class="small text-secondary mb-3">1회 결제 · 비소모성 인앱 구매 (평생 소장)</div>
          <a href="{{ '/ko/start/04-무료-Pro-및-구매복원.html' | relative_url }}" class="btn mq-btn-gold-lg w-100 rounded-pill py-2">
            평생회원 구매 · 복원 안내 →
          </a>
        </div>
      </div>
    </div>
  </div>

  <!-- 2.5. 30-DAY TRIAL & LOCAL OWNERSHIP PROMISE -->
  <div class="row g-3 mt-4">
    <div class="col-md-6">
      <div class="p-4 rounded-4 border h-100" style="background: #fffbeb; border-color: #fde68a !important;">
        <span class="mq-pill-tag mb-2" style="background: #fef3c7; color: #92400e;">30-DAY FULL PREMIUM TRIAL</span>
        <h3 class="h5 fw-bold text-dark mb-2">설치 즉시 30일간 Premium 전체 기능 무료 체험</h3>
        <p class="small text-secondary mb-0 lh-base">
          체험 시작 시 결제 카드 정보를 묻지 않습니다. 설치한 날부터 <strong>30일 동안 판서, 16:9 슬라이드 발표, MP4 강의 녹화, BYOK AI까지 Premium의 모든 기능을 100% 체험</strong>해 보신 뒤,
          실제 나에게 필요한 등급(Basic / Pro / Premium / 평생회원)을 직접 선택해 주세요. 30일이 지나도 자동 결제는 절대 일어나지 않습니다.
        </p>
      </div>
    </div>
    <div class="col-md-6">
      <div class="p-4 rounded-4 border h-100" style="background: #ecfdf5; border-color: #a7f3d0 !important;">
        <span class="mq-pill-tag mb-2" style="background: #d1fae5; color: #065f46;">FOREVER LOCAL DATA OWNERSHIP</span>
        <h3 class="h5 fw-bold text-dark mb-2">무료 체험·구독이 끝나도 내 로컬 문서는 영구 열람</h3>
        <p class="small text-secondary mb-0 lh-base">
          MarkSketch는 문서를 독자 DB나 클라우드에 가두지 않습니다. 30일 체험이나 구독이 만료되어도
          <strong>MarkSketch 앱 안에서 기존 문서(<code>.md</code>)와 강의 판서(<code>.mkink</code>)를 언제든지 열어보고 4종 기본 내보내기(PDF · HTML · GitHub MD · 결합 MD)</strong>를 영구 무료로 이용할 수 있으며,
          로컬 폴더의 파일은 어떤 편집기에서도 그대로 열 수 있습니다.
        </p>
      </div>
    </div>
  </div>
</section>

<!-- 3. PLATFORM ECOSYSTEM SUMMARY -->
<section id="app-stores" class="mq-gray-band" style="scroll-margin-top: 76px;">
  <div class="container">
    <div class="text-center mb-4">
      <span class="mq-pill-tag mb-2" style="background: #fee2e2; color: #b91c1c;">PLATFORM STORE BILLING · 스토어별 독립 결제</span>
      <h2 class="fw-bold text-dark mb-2">플랫폼(스토어)별 개별 구매 · 동일 생태계 내 통합 이용</h2>
      <p class="text-secondary mx-auto mb-0" style="max-width: 760px;">
        <strong>Apple App Store · Microsoft Store · Google Play는 서로 결제 내역을 공유하지 않습니다.</strong><br class="d-none d-md-inline">
        따라서 1회의 구매로 모든 OS를 통합 이용할 수 없으며, <strong>사용하시는 플랫폼 스토어에 맞춰 각각 구매</strong>해 주셔야 합니다.
        단, <strong>같은 스토어 계정 안에서는 여러 기기에서 추가 비용 없이 통합 이용</strong>할 수 있습니다.
      </p>
    </div>

    <div class="row g-4">
      <div class="col-md-4">
        <div class="mq-store-card">
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="fw-bold text-dark fs-5">Apple App Store</span>
            <span class="badge rounded-pill text-bg-dark">Apple 전용 · 별도 결제</span>
          </div>
          <p class="small text-secondary mb-3 flex-grow-1">
            동일 Apple ID로 <strong>1회 결제(Apple Universal Purchase)</strong> 시 Apple 생태계 내 <strong>Mac · iPad · iPhone 3기종에서 통합 이용</strong>합니다.<br>
            <span class="text-muted">※ Windows · Android와는 결제가 연동되지 않습니다.</span>
          </p>
          <div class="small text-muted border-top pt-2">
            StoreKit 2 · Apple Universal Purchase · iCloud Drive 동기화
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="mq-store-card">
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="fw-bold text-dark fs-5">Microsoft Store</span>
            <span class="badge rounded-pill text-bg-primary">Windows 전용 · 별도 결제</span>
          </div>
          <p class="small text-secondary mb-3 flex-grow-1">
            동일 Microsoft 계정으로 <strong>1회 결제</strong> 시 모든 <strong>Windows 10/11 PC (<code>x64</code> · <code>ARM64</code>)</strong>에서 순수 네이티브 WinUI 3 앱을 이용합니다.<br>
            <span class="text-muted">※ Apple · Android와는 결제가 연동되지 않습니다.</span>
          </p>
          <div class="small text-muted border-top pt-2">
            Microsoft StoreContext · OneDrive 자동 동기화
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="mq-store-card">
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="fw-bold text-dark fs-5">Google Play</span>
            <span class="badge rounded-pill text-bg-success">Android 전용 · 별도 결제</span>
          </div>
          <p class="small text-secondary mb-3 flex-grow-1">
            동일 Google 계정으로 <strong>1회 결제</strong> 시 <strong>Android 스마트폰 · 폴더블 · 14" 태블릿(DeX)</strong> 전체에서 순수 Java 네이티브 앱을 통합 이용합니다.<br>
            <span class="text-muted">※ Apple · Windows와는 결제가 연동되지 않습니다.</span>
          </p>
          <div class="small text-muted border-top pt-2">
            Google Play Billing · Google Drive · OneDrive 연동
          </div>
        </div>
      </div>
    </div>

    <div class="mt-4 p-3 p-md-4 rounded-4 bg-white border d-flex flex-column flex-md-row align-items-start gap-3">
      <div class="fw-bold text-nowrap" style="color: #b45309;">💡 꼭 확인해 주세요</div>
      <div class="small text-secondary lh-base">
        MarkSketch는 별도의 회원 계정이나 중앙 결제 서버를 운영하지 않고 각 공식 앱 스토어(Apple · Microsoft · Google)의 인앱 결제 시스템을 직접 사용합니다.
        스토어 간 결제 영수증은 정책상 공유되지 않으므로 <strong>서로 다른 OS 플랫폼(예: Mac과 Windows, iPhone과 Android)을 함께 사용하시는 경우 각 플랫폼 스토어에서 개별 구매</strong>가 필요합니다.
        다만 작성하신 <code>.md</code> 문서와 <code>.mkink</code> 판서 파일은 iCloud · OneDrive · Google Drive · Git을 통해 전 플랫폼에서 100% 동일하게 이어서 작업하실 수 있습니다.
      </div>
    </div>

    {% include standalone_download.html %}
  </div>
</section>

<!-- 4. SEQUENTIAL TIER BREAKDOWN (NO TABLES) -->
<section class="container my-5">
  <div class="text-center mb-4">
    <span class="mq-pill-tag mb-2" style="background: #f1f5f9; color: #334155;">TIER BREAKDOWN</span>
    <h2 class="fw-bold text-dark mb-2">등급별 상세 기능 구성</h2>
    <p class="text-secondary mb-0">상위 등급은 하위 등급의 모든 기능을 자연스럽게 포함합니다.</p>
  </div>

  <div class="mx-auto" style="max-width: 900px;">
    <div class="mq-tier-step-card">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
        <h3 class="h5 fw-bold text-dark mb-0">0단계 · 무료 열람 모드 (체험·구독 만료 후 영구 무료)</h3>
        <span class="mq-pill-tag" style="background: #dcfce7; color: #166534;">$0 · 영구 보장</span>
      </div>
      <p class="small text-secondary mb-0 lh-base">
        로컬 및 iCloud 폴더의 모든 <code>.md</code> 문서와 <code>.mkink</code> 판서 읽기 전용 열람 · 4종 테마(Paper Light, GitHub, Sepia, Midnight) 전환 ·
        <strong>4종 기본 내보내기(문서 PDF · 단독 HTML · GitHub 호환 <code>.md</code> · 결합 <code>.md</code>)</strong> 영구 무료.
      </p>
    </div>

    <div class="mq-tier-step-card">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
        <h3 class="h5 fw-bold text-dark mb-0">1단계 · Basic — 핵심 마크다운 문서 작성 &amp; 로컬 관리</h3>
        <span class="mq-pill-tag" style="background: #dbeafe; color: #1d4ed8;">$9.99 / 년 (월 약 $0.83)</span>
      </div>
      <p class="small text-secondary mb-0 lh-base">
        Preview 직접 편집 · Code · 1:1 분할 편집 · Markdown2 확장 문법(이미지 리사이즈/정렬, 다단 <code>:::columns</code>, 콜아웃, 문서 분할 <code>@include</code>, KaTeX 수식) ·
        <strong>오프라인 Mermaid 6종 다이어그램 &amp; YouTube 인라인 재생</strong> · 멀티 문서 탭 · 명령 팔레트 · 빠른 파일 열기 · 최근 기록 · 서식 유지 복사/스마트 붙여넣기 ·
        무제한 작업 영역 · <strong>내장 Git 소스 제어</strong> 커밋/Diff/브랜치/원격 Push·Pull.
      </p>
    </div>

    <div class="mq-tier-step-card" style="border-color: #c7d2fe; background: #fafbff;">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
        <h3 class="h5 fw-bold mb-0" style="color: #28286b;">2단계 · Pro (추천) — 강의 판서 &amp; 16:9 슬라이드 발표</h3>
        <span class="mq-pill-tag" style="background: #28286b; color: #ffffff;">$19.99 / 년 (월 약 $1.67)</span>
      </div>
      <p class="small text-secondary mb-0 lh-base">
        <strong>Basic 전체 기능</strong> + 문서 본문과 스크롤이 1:1 동기화되는 <strong>강의 판서(<code>.mkink</code> · Apple Pencil 팜 리젝션 · 8종 벡터 도구)</strong> +
        <strong>원클릭 16:9 슬라이드 프레젠테이션 모드(<code>⌥⌘P</code>)</strong> + 발표 중 라이브 판서·레이저 포인터·발표자 노트·타이머·전체 슬라이드 오버뷰·화면 암전 +
        <strong>2x 고해상도 슬라이드 PNG 저장 &amp; 16:9 슬라이드 멀티페이지 PDF 내보내기</strong>.
      </p>
    </div>

    <div class="mq-tier-step-card">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
        <h3 class="h5 fw-bold text-dark mb-0">3단계 · Premium — 강의 동영상 녹화 스튜디오 &amp; BYOK AI 협업</h3>
        <span class="mq-pill-tag" style="background: #f3e8ff; color: #7e22ce;">$29.99 / 년 · 평생회원 $79.99</span>
      </div>
      <p class="small text-secondary mb-0 lh-base">
        <strong>Pro 전체 기능</strong> + <strong>슬라이드별 MP4 강의 녹화 · 개별 슬라이드 재녹화 · 단일 MP4 자동 병합 스튜디오</strong> (1080p/720p, 마이크 음성 + 실시간 판서 합성) +
        <strong>BYOK 스트리밍 AI 협업</strong> (Google Gemini · OpenAI · 로컬 Ollama/LM Studio, 라이브 모델 스위처, 5종 전문 역할, 참조 <code>.md</code> 첨부, 줄 단위 Confirm Diff) +
        <strong>클라우드 이미지 + 오프라인 벡터 SVG 듀얼 생성(6종 화풍)</strong> + <strong>AI Git 커밋 메시지 자동 생성</strong>.
      </p>
    </div>
  </div>
</section>

<!-- 5. BILLING POLICY & LEGAL LINKS -->
<section class="mq-gray-band">
  <div class="container">
    <div class="row g-4 align-items-center">
      <div class="col-lg-7">
        <h2 class="h4 fw-bold text-dark mb-3">투명한 자동 갱신 · 평생회원 · 해지 및 환불 정책</h2>
        <ul class="small text-secondary lh-lg mb-0 ps-3">
          <li><strong>자동 결제 없는 30일 체험</strong>: 설치 후 30일 무료 체험은 결제 카드를 등록하지 않으며 만료 후 자동 청구되지 않습니다.</li>
          <li><strong>연간 구독 자동 갱신 (Apple Guideline 3.1.2 준수)</strong>: Basic/Pro/Premium 연간 구독은 Apple ID로 청구되며, 현재 기간 종료 <strong>24시간 전까지</strong> Apple ID 구독 설정에서 해지하지 않으면 매년 자동 갱신됩니다.</li>
          <li><strong>평생회원 비소모성 1회 결제</strong>: <code>com.marksketch.premium.lifetime</code>($79.99)은 자동 갱신이 없는 1회 결제로, 동일 Apple ID의 Mac · iPad · iPhone에서 영구 이용 가능합니다.</li>
          <li><strong>등급 업그레이드 &amp; 환불</strong>: 구독 그룹 내 상위 등급 업그레이드 시 Apple 정책에 따라 잔여 기간이 자동 정산되며, 환불은 각 공식 스토어 정책을 따릅니다.</li>
        </ul>
      </div>
      <div class="col-lg-5">
        <div class="p-4 rounded-4 bg-white border">
          <h3 class="h6 fw-bold text-dark mb-3">법적 고지 및 고객 지원</h3>
          <div class="d-flex flex-wrap gap-2">
            <a href="{{ '/ko/support.html' | relative_url }}" class="btn btn-sm btn-dark rounded-pill px-3">고객 지원 (Support)</a>
            <a href="{{ '/ko/start/04-무료-Pro-및-구매복원.html' | relative_url }}" class="btn btn-sm btn-outline-dark rounded-pill px-3">구매 복원 가이드</a>
            <a href="{{ '/ko/terms.html' | relative_url }}" class="btn btn-sm btn-outline-secondary rounded-pill px-3">이용약관</a>
            <a href="{{ '/ko/privacy.html' | relative_url }}" class="btn btn-sm btn-outline-secondary rounded-pill px-3">개인정보 처리방침</a>
          </div>
          <p class="small text-muted mt-3 mb-0">
            표시 가격은 미국 달러(USD) 기준이며, 각 국가 App Store 환율 및 세금 정책에 따라 현지 통화로 정확히 표시·청구됩니다.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 6. FAQ -->
<section class="container my-5" style="max-width: 860px;">
  <div class="text-center mb-4">
    <span class="mq-pill-tag mb-2" style="background: #fef3c7; color: #b45309;">FAQ</span>
    <h2 class="fw-bold text-dark mb-2">자주 묻는 질문</h2>
  </div>

  <details class="mq-faq-item" open>
    <summary>30일 무료 체험 기간에 기능 제한이나 자동 결제가 있나요?</summary>
    <div class="mq-faq-body">
      <strong>전혀 없습니다.</strong> 설치 시 결제 수단을 요구하지 않으며, 30일 동안 Premium의 모든 기능(편집, 강의 판서, 16:9 슬라이드 발표, MP4 강의 녹화, BYOK AI)을 100% 자유롭게 사용합니다.
      30일이 지나도 자동 결제는 일어나지 않으며, 계속 편집·발표·녹화를 원하실 때만 직접 원하는 플랜을 선택하시면 됩니다.
    </div>
  </details>

  <details class="mq-faq-item">
    <summary>Basic으로 시작했다가 나중에 Pro나 Premium, 평생회원으로 올릴 수 있나요?</summary>
    <div class="mq-faq-body">
      <strong>네, 언제든 즉시 업그레이드 가능합니다.</strong> Basic → Pro → Premium 연간 구독 간 이동은 동일 Apple 구독 그룹 내에서 이루어지므로 남은 기간이 Apple 정책에 따라 자동 일할 정산됩니다.
      또한 구독 중 평생회원($79.99)으로 전환하실 수도 있으며, 평생회원 활성화 후 Apple ID 구독 설정에서 기존 연간 구독만 해지하시면 이후 추가 비용이 전혀 청구되지 않습니다.
    </div>
  </details>

  <details class="mq-faq-item">
    <summary>한 번 구매하면 Apple · Windows · Android 모든 기기에서 함께 쓸 수 있나요?</summary>
    <div class="mq-faq-body">
      <strong>아니요, 서로 다른 스토어(Apple · Microsoft · Google) 간에는 결제가 공유되지 않습니다.</strong>
      각 플랫폼 정책상 스토어별로 개별 구매가 필요하며, <strong>동일 스토어 생태계 내 기기들끼리만</strong> 1회 결제로 통합 이용됩니다.
      <ul class="mt-2 mb-0 ps-3">
        <li><strong>Apple App Store (Universal Purchase)</strong>: 동일 Apple ID의 <strong>Mac · iPad · iPhone</strong> 통합 이용</li>
        <li><strong>Microsoft Store</strong>: 동일 Microsoft 계정의 모든 <strong>Windows 10/11 PC</strong> 통합 이용</li>
        <li><strong>Google Play</strong>: 동일 Google 계정의 <strong>Android 스마트폰 · 폴더블 · 태블릿</strong> 통합 이용</li>
      </ul>
    </div>
  </details>

  <details class="mq-faq-item">
    <summary>BYOK AI 기능은 별도 월정액 AI 요금이 드나요?</summary>
    <div class="mq-faq-body">
      MarkSketch에 추가로 내는 AI 중계 요금은 <strong>0원</strong>입니다. Premium 또는 평생회원 플랜에서 본인의 Google Gemini · OpenAI API 키를 직접 연결하거나,
      <strong>Ollama · LM Studio 로컬 LLM</strong>을 연결하면 API 비용 없이 100% 무료·오프라인으로 AI 협업을 이용할 수 있습니다.
    </div>
  </details>

  <details class="mq-faq-item">
    <summary>구독을 중단하면 내가 작성한 문서나 판서가 사라지나요?</summary>
    <div class="mq-faq-body">
      <strong>절대 사라지거나 잠기지 않습니다.</strong> 모든 마크다운(<code>.md</code>)과 판서(<code>.mkink</code>) 파일은 내 기기 로컬 폴더 또는 iCloud Drive에 순수 파일로 저장됩니다.
      체험·구독이 종료되어도 MarkSketch 안에서 언제든지 문서를 열어보고 4종 기본 내보내기(PDF · HTML · GitHub MD · 결합 MD)를 영구 무료로 이용하실 수 있습니다.
    </div>
  </details>
</section>
