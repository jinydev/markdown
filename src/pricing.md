---
layout: home
title: "가격 및 구독 정책 — 30일 무료 체험 · 연 $9.99 통합 구독"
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
  margin-bottom: 4rem;
}
.mq-plan-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.25rem;
  padding: 2rem 1.75rem;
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
  border: 2px solid #f59e0b;
  box-shadow: 0 24px 48px -16px rgba(40, 40, 107, 0.28);
  position: relative;
}
.mq-plan-ribbon {
  position: absolute;
  top: -13px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: #0f172a;
  font-size: 0.76rem;
  font-weight: 800;
  padding: 0.25rem 0.9rem;
  border-radius: 999px;
  white-space: nowrap;
  box-shadow: 0 6px 14px -4px rgba(245, 158, 11, 0.55);
}
.mq-price-num {
  font-size: 2.65rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #0f172a;
  line-height: 1.1;
}
.mq-price-unit {
  font-size: 0.95rem;
  font-weight: 600;
  color: #64748b;
}
.mq-check-list {
  list-style: none;
  padding: 0;
  margin: 1.25rem 0 1.5rem;
  flex-grow: 1;
}
.mq-check-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  margin-bottom: 0.65rem;
  font-size: 0.93rem;
  color: #334155;
  line-height: 1.45;
}
.mq-check-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 999px;
  background: #dcfce7;
  color: #15803d;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 800;
  margin-top: 2px;
}
.mq-check-icon.gold {
  background: #fef3c7;
  color: #b45309;
}
.mq-check-icon.slate {
  background: #e2e8f0;
  color: #475569;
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
.mq-compare-table {
  background: #ffffff;
  border-radius: 1rem;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  box-shadow: 0 10px 26px -16px rgba(15, 23, 42, 0.14);
}
.mq-compare-table table {
  margin-bottom: 0;
}
.mq-compare-table thead th {
  background: #0f172a;
  color: #f8fafc;
  font-weight: 700;
  padding: 1rem 1.1rem;
  border: none;
  font-size: 0.92rem;
}
.mq-compare-table thead th.col-featured {
  background: #28286b;
  color: #fbbf24;
}
.mq-compare-table tbody td {
  padding: 0.9rem 1.1rem;
  border-color: #e2e8f0;
  vertical-align: middle;
  font-size: 0.92rem;
}
.mq-compare-table tbody td.col-featured {
  background: #fefce8;
  font-weight: 600;
  color: #0f172a;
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
  transition: transform 0.2s ease;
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
    <div class="mq-pricing-badge mb-3">SIMPLE &amp; TRANSPARENT PRICING</div>
    <h1 class="fw-bold display-5 text-white mb-3" style="letter-spacing: -0.025em;">
      복잡한 요금제 없이, 30일 무료 후 연 $9.99
    </h1>
    <p class="lead text-white-50 mx-auto mb-0" style="max-width: 700px; font-size: 1.08rem;">
      카드 등록이나 귀찮은 체험 경고 배너 없이 설치 즉시 <strong class="text-white">30일 동안 모든 기능을 100% 개방</strong>합니다.<br class="d-none d-md-inline">
      구독을 중단하더라도 내 문서와 판서는 영구 무료 열람·내보내기를 보장합니다.
    </p>
  </div>
</section>

<!-- 2. 3-COLUMN PRICING CARDS -->
<section class="container mq-pricing-cards-wrap">
  <div class="row g-4 align-items-stretch">
    <!-- Card 1: 30-Day Free Trial -->
    <div class="col-lg-4">
      <div class="mq-plan-card">
        <div class="mb-2">
          <span class="mq-pill-tag" style="background: #dcfce7; color: #15803d;">신규 설치 자동 적용</span>
        </div>
        <h3 class="fw-bold text-dark h4 mb-1">30일 무료 체험</h3>
        <p class="small text-secondary mb-3">결제 정보 없이 설치 직후 바로 시작</p>
        <div class="d-flex align-items-baseline gap-2 mb-1">
          <span class="mq-price-num">$0</span>
          <span class="mq-price-unit">/ 처음 30일간</span>
        </div>
        <div class="small text-muted mb-2">만료 시 자동 결제 없음 · 경고 배지 0건</div>

        <ul class="mq-check-list">
          <li><span class="mq-check-icon">✓</span><span>Preview 직접 편집 · Code · 1:1 분할 모드</span></li>
          <li><span class="mq-check-icon">✓</span><span>Markdown2 전체 (이미지·다단·콜아웃·문서 포함)</span></li>
          <li><span class="mq-check-icon">✓</span><span>강의 판서(<code>.mkink</code> · Apple Pencil · S-Pen · Surface Pen)</span></li>
          <li><span class="mq-check-icon">✓</span><span>무제한 작업 영역 · 내장 Git · BYOK AI</span></li>
          <li><span class="mq-check-icon">✓</span><span>4종 내보내기 (PDF · HTML · GitHub MD · 결합 MD)</span></li>
        </ul>

        <a href="{{ '/start/01-설치-및-화면구성.html' | relative_url }}" class="btn btn-outline-dark rounded-pill py-2 fw-semibold">
          설치 및 시작 가이드 →
        </a>
      </div>
    </div>

    <!-- Card 2: Annual Subscription (Featured) -->
    <div class="col-lg-4">
      <div class="mq-plan-card featured">
        <span class="mq-plan-ribbon">가장 합리적인 선택 · 월 약 $0.83</span>
        <div class="mb-2 mt-1">
          <span class="mq-pill-tag" style="background: #fef3c7; color: #92400e;">ALL FEATURES UNLOCKED</span>
        </div>
        <h3 class="fw-bold text-dark h4 mb-1">MarkQuill 연간 통합 구독</h3>
        <p class="small text-secondary mb-3">모든 기능 무제한 + 스토어별 전 기기 통합</p>
        <div class="d-flex align-items-baseline gap-2 mb-1">
          <span class="mq-price-num">$9.99</span>
          <span class="mq-price-unit">/ 년 (월 약 $0.83)</span>
        </div>
        <div class="small text-muted mb-2">App Store · Microsoft Store · Google Play</div>

        <ul class="mq-check-list">
          <li><span class="mq-check-icon gold">✓</span><span><strong>모든 편집·판서·Markdown2·Git·AI</strong> 기능 지속 이용</span></li>
          <li><span class="mq-check-icon gold">✓</span><span><strong>Apple 1회 통합 구독</strong>: Mac · iPad · iPhone 전체 지원</span></li>
          <li><span class="mq-check-icon gold">✓</span><span><strong>Windows 1회 통합</strong>: 동일 MS 계정 모든 Windows 10/11 PC</span></li>
          <li><span class="mq-check-icon gold">✓</span><span><strong>Android 1회 통합</strong>: 스마트폰 · 폴더블 · 14" 태블릿 전체</span></li>
          <li><span class="mq-check-icon gold">✓</span><span>Apple 가족 공유 지원 &amp; 언제든 원클릭 해지</span></li>
        </ul>

        <a href="{{ '/start/04-무료-Pro-및-구매복원.html' | relative_url }}" class="btn mq-btn-gold-lg rounded-pill py-2">
          구독 시작 및 구매 복원 안내 →
        </a>
      </div>
    </div>

    <!-- Card 3: Free Read-Only & Export Forever -->
    <div class="col-lg-4">
      <div class="mq-plan-card">
        <div class="mb-2">
          <span class="mq-pill-tag" style="background: #f1f5f9; color: #475569;">NO DATA LOCK-IN</span>
        </div>
        <h3 class="fw-bold text-dark h4 mb-1">만료 후 읽기 전용</h3>
        <p class="small text-secondary mb-3">구독하지 않아도 내 문서는 영구 안전 보장</p>
        <div class="d-flex align-items-baseline gap-2 mb-1">
          <span class="mq-price-num">$0</span>
          <span class="mq-price-unit">/ 영구 무료</span>
        </div>
        <div class="small text-muted mb-2">원본 .md · .mkink 파일 완전 소유</div>

        <ul class="mq-check-list">
          <li><span class="mq-check-icon slate">✓</span><span>기존 <code>.md</code> 문서 및 Markdown2 렌더링 열람</span></li>
          <li><span class="mq-check-icon slate">✓</span><span>기존 <code>.mkink</code> 강의 판서 그대로 열람</span></li>
          <li><span class="mq-check-icon slate">✓</span><span><strong>4종 내보내기(PDF · HTML · GitHub MD · 결합 MD) 영구 무료</strong></span></li>
          <li><span class="mq-check-icon slate">✓</span><span>로컬 · iCloud · OneDrive · Google Drive 원본 파일 무제한 보관</span></li>
          <li><span class="mq-check-icon slate">✓</span><span>언제든 다시 구독하면 즉시 편집·판서 복귀</span></li>
        </ul>

        <a href="{{ '/feature.html' | relative_url }}" class="btn btn-outline-secondary rounded-pill py-2 fw-semibold">
          핵심 기능 자세히 보기
        </a>
      </div>
    </div>
  </div>
</section>

<!-- 3. PLATFORM STORE BREAKDOWN -->
<section class="container my-5">
  <div class="text-center mb-4">
    <span class="mq-pill-tag mb-2" style="background: #eef2ff; color: #3730a3;">5 PLATFORMS · 3 OFFICIAL STORES</span>
    <h2 class="fw-bold text-dark">스토어별 1회 구독으로 해당 생태계 전 기기 통합</h2>
    <p class="text-secondary mb-0">
      iCloud Drive · OneDrive · Google Drive로 <code>.md</code> 원문과 <code>.mkink</code> 강의 판서를 모든 기기에서 이어서 작업합니다.
    </p>
  </div>

  <div class="row g-4">
    <div class="col-md-4">
      <div class="mq-store-card">
        <span class="mq-pill-tag mb-2 align-self-start" style="background: #f1f5f9; color: #0f172a;">Apple App Store (Universal)</span>
        <h5 class="fw-bold text-dark mb-2">Mac · iPad · iPhone</h5>
        <p class="small text-secondary flex-grow-1 lh-base mb-3">
          동일 Apple ID <strong>연 $9.99 1회 구독</strong>으로 macOS · iPadOS · iOS 전 기기 통합 이용.
          StoreKit 2 자동 복원, Apple Pencil 팜 리젝션, iCloud Drive 자동 동기화 및 Apple 가족 공유 지원.
        </p>
        <div class="d-flex flex-wrap gap-2 small">
          <a href="https://apps.apple.com/account/subscriptions" target="_blank" rel="noopener" class="text-decoration-none fw-semibold">Apple 구독 관리 ↗</a>
          <span class="text-muted">·</span>
          <a href="https://reportaproblem.apple.com/" target="_blank" rel="noopener" class="text-decoration-none text-secondary">환불 신청 ↗</a>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="mq-store-card">
        <span class="mq-pill-tag mb-2 align-self-start" style="background: #dbeafe; color: #1d4ed8;">Microsoft Store (MSIX)</span>
        <h5 class="fw-bold text-dark mb-2">Windows 10 / 11 PC · Surface</h5>
        <p class="small text-secondary flex-grow-1 lh-base mb-3">
          동일 Microsoft 계정 <strong>연 $9.99 1회 구독</strong>으로 모든 Windows PC(<code>x64</code>·<code>ARM64</code>) 이용.
          WinUI 3 네이티브, Surface Pen 판서, OneDrive 자동 감지, DPAPI 암호화 및 WebView2 PDF 출력 지원.
        </p>
        <div class="d-flex flex-wrap gap-2 small">
          <a href="https://account.microsoft.com/services" target="_blank" rel="noopener" class="text-decoration-none fw-semibold">MS 구독 관리 ↗</a>
          <span class="text-muted">·</span>
          <a href="https://support.microsoft.com/ko-kr/account-billing" target="_blank" rel="noopener" class="text-decoration-none text-secondary">환불 안내 ↗</a>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="mq-store-card">
        <span class="mq-pill-tag mb-2 align-self-start" style="background: #dcfce7; color: #15803d;">Google Play (Pure Java)</span>
        <h5 class="fw-bold text-dark mb-2">Android 폰 · 폴더블 · 14" 태블릿</h5>
        <p class="small text-secondary flex-grow-1 lh-base mb-3">
          동일 Google 계정 <strong>연 $9.99 1회 구독</strong>으로 Bar 스마트폰(노트8급) · 폴더블(폴드5) · 14" 태블릿(DeX) 전체 통합.
          S-Pen 팜 리젝션, Google Drive · OneDrive 작업 영역 직접 연결 지원.
        </p>
        <div class="d-flex flex-wrap gap-2 small">
          <a href="https://play.google.com/store/account/subscriptions" target="_blank" rel="noopener" class="text-decoration-none fw-semibold">Google Play 구독 관리 ↗</a>
          <span class="text-muted">·</span>
          <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener" class="text-decoration-none text-secondary">환불 안내 ↗</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 4. FEATURE COMPARISON MATRIX -->
<section class="mq-gray-band">
  <div class="container">
    <div class="text-center mb-4">
      <span class="mq-pill-tag mb-2" style="background: #e2e8f0; color: #334155;">FEATURE COMPARISON</span>
      <h2 class="fw-bold text-dark">단계별 기능 한눈에 비교하기</h2>
      <p class="text-secondary mb-0">30일 무료 체험과 연간 구독의 기능은 100% 동일합니다.</p>
    </div>

    <div class="mq-compare-table table-responsive">
      <table class="table align-middle">
        <thead>
          <tr>
            <th style="width: 34%;">기능 항목</th>
            <th class="text-center" style="width: 22%;">30일 무료 체험</th>
            <th class="text-center col-featured" style="width: 22%;">연간 통합 구독 ($9.99/년)</th>
            <th class="text-center" style="width: 22%;">만료 후 (읽기 전용)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Preview 직접 편집 · Code · 1:1 분할 · 4종 테마</strong></td>
            <td class="text-center text-success fw-semibold">전체 개방</td>
            <td class="text-center col-featured">전체 개방</td>
            <td class="text-center text-secondary">기존 문서 열람</td>
          </tr>
          <tr>
            <td><strong>Markdown2 확장 문법 (이미지·다단·콜아웃·분할/결합)</strong></td>
            <td class="text-center text-success fw-semibold">전체 개방</td>
            <td class="text-center col-featured">전체 개방</td>
            <td class="text-center text-secondary">렌더링 열람</td>
          </tr>
          <tr>
            <td><strong>스크롤 연동 강의 판서 (<code>.mkink</code> · 펜 팜 리젝션)</strong></td>
            <td class="text-center text-success fw-semibold">전체 개방</td>
            <td class="text-center col-featured">전체 개방</td>
            <td class="text-center text-secondary">기존 판서 열람</td>
          </tr>
          <tr>
            <td><strong>무제한 멀티-루트 작업 영역 (로컬 · iCloud · OneDrive · Drive)</strong></td>
            <td class="text-center text-success fw-semibold">무제한</td>
            <td class="text-center col-featured">무제한</td>
            <td class="text-center text-secondary">기존 연결 문서 열람</td>
          </tr>
          <tr>
            <td><strong>내장 Git 소스 제어 (Diff · 스테이징 · 커밋 · Push/Pull)</strong></td>
            <td class="text-center text-success fw-semibold">전체 개방</td>
            <td class="text-center col-featured">전체 개방</td>
            <td class="text-center text-secondary">상태 확인</td>
          </tr>
          <tr>
            <td><strong>BYOK AI 협업 (Gemini · OpenAI · Custom · 로컬 암호화)</strong></td>
            <td class="text-center text-success fw-semibold">전체 개방 (본인 키)</td>
            <td class="text-center col-featured">전체 개방 (본인 키)</td>
            <td class="text-center text-muted">—</td>
          </tr>
          <tr>
            <td><strong>4종 내보내기 (PDF · 독립 HTML · GitHub MD · 결합 MD)</strong></td>
            <td class="text-center text-success fw-semibold">전체 개방</td>
            <td class="text-center col-featured">전체 개방</td>
            <td class="text-center text-success fw-bold">영구 무료 보장</td>
          </tr>
          <tr>
            <td><strong>원본 데이터 완전 소유 (No Vendor Lock-in)</strong></td>
            <td class="text-center text-success fw-semibold">✓</td>
            <td class="text-center col-featured">✓</td>
            <td class="text-center text-success fw-semibold">✓</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="mt-4 p-4 rounded-4 bg-white border d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
      <div>
        <div class="fw-bold text-dark mb-1">투명한 자동 갱신 · 간편 해지 · 기존 평생 구매자 우대</div>
        <div class="small text-secondary">
          무료 체험 종료 시 자동 결제되지 않습니다. 유료 구독 신청 후에는 갱신 24시간 전까지 각 스토어 계정에서 언제든 해지할 수 있으며, 초기 평생 라이선스(레거시) 및 정품 시리얼키 보유자는 기존 권한이 그대로 유지됩니다.
        </div>
      </div>
      <div class="d-flex flex-wrap gap-2 flex-shrink-0">
        <a href="{{ '/terms.html' | relative_url }}" class="btn btn-sm btn-outline-secondary rounded-pill px-3">이용약관</a>
        <a href="{{ '/privacy.html' | relative_url }}" class="btn btn-sm btn-outline-secondary rounded-pill px-3">개인정보 처리방침</a>
      </div>
    </div>
  </div>
</section>

<!-- 5. FAQ ACCORDION -->
<section class="container my-5" style="max-width: 860px;">
  <div class="text-center mb-4">
    <span class="mq-pill-tag mb-2" style="background: #fef3c7; color: #92400e;">FAQ</span>
    <h2 class="fw-bold text-dark">자주 묻는 질문</h2>
  </div>

  <details class="mq-faq-item" open>
    <summary>30일 무료 체험 기간에 기능 제한이나 자동 결제가 있나요?</summary>
    <div class="mq-faq-body">
      아니요. <strong>단 하나의 기능 제한도 없으며, 결제 수단 등록이나 자동 결제도 없습니다.</strong>
      작업 영역 무제한 연결, 강의 판서(<code>.mkink</code>), Markdown2, 내장 Git, BYOK AI, 4종 내보내기까지 30일간 아무런 경고 배너 없이 100% 체험해 보신 뒤, 계속 사용을 원하실 때만 직접 구독을 신청하시면 됩니다.
    </div>
  </details>

  <details class="mq-faq-item">
    <summary>여러 기기를 함께 쓰고 있는데 몇 번 구독해야 하나요?</summary>
    <div class="mq-faq-body">
      <ul class="mb-0">
        <li><strong>Apple 생태계 (Mac · iPad · iPhone)</strong>: 동일 Apple ID로 <strong>연 $9.99 1회 구독</strong>하면 모든 Mac·iPad·iPhone에서 통합 이용합니다.</li>
        <li><strong>Windows 생태계 (Windows 10/11 PC · Surface)</strong>: 동일 Microsoft 계정으로 <strong>연 $9.99 1회 구독</strong>하면 모든 Windows 기기에서 이용합니다.</li>
        <li><strong>Android 생태계 (스마트폰 · 폴더블 · 14" 태블릿)</strong>: 동일 Google Play 계정으로 <strong>연 $9.99 1회 구독</strong>하면 모든 Android 기기에서 이용합니다.</li>
      </ul>
      <div class="small text-muted mt-2">* Apple App Store · Microsoft Store · Google Play는 각 스토어 결제 정책상 스토어별로 구독을 관리합니다.</div>
    </div>
  </details>

  <details class="mq-faq-item">
    <summary>AI 협업 기능은 별도 요금이 드나요?</summary>
    <div class="mq-faq-body">
      MarkQuill은 중계 서버나 추가 AI 요금을 받지 않는 <strong>BYOK (Bring Your Own Key)</strong> 방식입니다.
      본인의 Google Gemini, OpenAI 또는 Custom API 키를 등록하면 Apple CryptoKit AES-256-GCM · Windows DPAPI · Android Keystore로 기기 내부에 암호화 보관되어 공급자 API와 직접 통신합니다.
    </div>
  </details>

  <details class="mq-faq-item">
    <summary>구독을 중단하면 내 파일이 사라지거나 열지 못하게 되나요?</summary>
    <div class="mq-faq-body">
      절대 그렇지 않습니다. MarkQuill은 표준 <code>.md</code> 파일과 <code>.mkink</code> JSON 사이드카 파일을 사용자의 로컬 폴더·iCloud Drive·OneDrive·Google Drive에 직접 저장합니다.
      구독이 끝나도 MarkQuill에서 <strong>읽기 전용 열람 및 PDF · HTML · Markdown 4종 내보내기</strong>를 영구 무료로 사용할 수 있으며, 다른 어떤 편집기에서도 <code>.md</code> 파일을 그대로 열 수 있습니다.
    </div>
  </details>
</section>
