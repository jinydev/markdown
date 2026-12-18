---
title: 시작하기 및 설정 (Start)
version: MarkSketch v1.0.3
---

[홈](../index.md) > **시작하기 및 설정**

# 시작하기 및 설정 (Start)

**MarkSketch**는 독자 데이터베이스나 특정 클라우드 서버에 문서를 가두지 않고, 내 기기의 **순수 마크다운(`.md`) 폴더를 그대로 열어 관리하는 로컬-퍼스트(Local-First) 네이티브 앱**입니다.
**macOS · Windows · iPad · iPhone · Android** 5대 플랫폼에서 설치부터 작업 영역 연결, 단축키 설정, 30일 무료 체험 및 플랜 선택까지 아래 4단계 순서대로 가볍게 시작해 보세요.

<figure class="my-4 p-2 bg-white border rounded-4 shadow-sm">
  <img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="MarkSketch 로컬-퍼스트 5대 플랫폼 생태계 — 순수 .md 폴더와 강의 판서, 데스크톱·태블릿·스마트폰 동기화" class="img-fluid rounded-3 w-100" loading="eager">
  <figcaption class="text-center small text-secondary mt-2 mb-1">
    내 로컬 폴더(<code>.md</code> + <code>.mkink</code>)를 중심으로 macOS · Windows · iPad/iPhone · Android가 클라우드·Git으로 자연스럽게 이어집니다.
  </figcaption>
</figure>

---

## 한눈에 보는 4단계 시작 흐름

<div class="my-4 p-3 p-md-4 bg-white border rounded-4 shadow-sm">
  <svg viewBox="0 0 880 156" width="100%" role="img" aria-label="MarkSketch 4단계 시작 흐름도: 1. 공식 스토어 설치, 2. 로컬 및 클라우드 폴더 연결, 3. 테마·단축키·AI 설정, 4. 30일 무료 체험 및 3단계 플랜·평생회원" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <linearGradient id="stepGrad1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#eff6ff"/><stop offset="100%" stop-color="#dbeafe"/>
      </linearGradient>
      <linearGradient id="stepGrad2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f0fdf4"/><stop offset="100%" stop-color="#dcfce7"/>
      </linearGradient>
      <linearGradient id="stepGrad3" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#faf5ff"/><stop offset="100%" stop-color="#f3e8ff"/>
      </linearGradient>
      <linearGradient id="stepGrad4" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fef3c7"/>
      </linearGradient>
      <marker id="mqArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
      </marker>
    </defs>

    <!-- Step 1 -->
    <rect x="8" y="16" width="194" height="124" rx="16" fill="url(#stepGrad1)" stroke="#93c5fd" stroke-width="1.5"/>
    <rect x="24" y="30" width="54" height="22" rx="11" fill="#2563eb"/>
    <text x="51" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">STEP 1</text>
    <text x="24" y="76" font-size="15" font-weight="800" fill="#0f172a">공식 스토어 설치</text>
    <text x="24" y="98" font-size="11.5" fill="#475569">App Store · MS Store</text>
    <text x="24" y="116" font-size="11.5" fill="#475569">Google Play 원클릭</text>

    <line x1="204" y1="78" x2="228" y2="78" stroke="#64748b" stroke-width="2" marker-end="url(#mqArrow)"/>

    <!-- Step 2 -->
    <rect x="232" y="16" width="194" height="124" rx="16" fill="url(#stepGrad2)" stroke="#86efac" stroke-width="1.5"/>
    <rect x="248" y="30" width="54" height="22" rx="11" fill="#16a34a"/>
    <text x="275" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">STEP 2</text>
    <text x="248" y="76" font-size="15" font-weight="800" fill="#0f172a">작업 영역 폴더 연결</text>
    <text x="248" y="98" font-size="11.5" fill="#475569">로컬 .md 폴더 그대로</text>
    <text x="248" y="116" font-size="11.5" fill="#475569">iCloud · OneDrive · GDrive</text>

    <line x1="428" y1="78" x2="452" y2="78" stroke="#64748b" stroke-width="2" marker-end="url(#mqArrow)"/>

    <!-- Step 3 -->
    <rect x="456" y="16" width="194" height="124" rx="16" fill="url(#stepGrad3)" stroke="#d8b4fe" stroke-width="1.5"/>
    <rect x="472" y="30" width="54" height="22" rx="11" fill="#7e22ce"/>
    <text x="499" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">STEP 3</text>
    <text x="472" y="76" font-size="15" font-weight="800" fill="#0f172a">환경 · 단축키 맞춤</text>
    <text x="472" y="98" font-size="11.5" fill="#475569">4종 테마 · 자동저장</text>
    <text x="472" y="116" font-size="11.5" fill="#475569">펜 팜 리젝션 · BYOK AI</text>

    <line x1="652" y1="78" x2="676" y2="78" stroke="#64748b" stroke-width="2" marker-end="url(#mqArrow)"/>

    <!-- Step 4 -->
    <rect x="680" y="16" width="192" height="124" rx="16" fill="url(#stepGrad4)" stroke="#fcd34d" stroke-width="1.5"/>
    <rect x="696" y="30" width="54" height="22" rx="11" fill="#d97706"/>
    <text x="723" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">STEP 4</text>
    <text x="696" y="76" font-size="15" font-weight="800" fill="#0f172a">30일 무료 · 플랜 선택</text>
    <text x="696" y="98" font-size="11.5" fill="#475569">30일 Premium 전 기능</text>
    <text x="696" y="116" font-size="11.5" fill="#475569">구독($9.99~) · 평생회원</text>
  </svg>
</div>

---

## 1. 설치 및 작업 영역 시작하기

### 1.1 공식 앱 스토어 다운로드 및 화면 구성

복잡한 수동 설치나 추가 런타임 없이 각 운영체제 공식 스토어에서 **MarkSketch**를 검색해 클릭 한 번으로 설치할 수 있습니다. 아래 스토어 배지를 선택하면 해당 플랫폼의 단계별 설치 안내로 바로 이동합니다.

{% include store_badges.html %}

#### 플랫폼별 핵심 설치 특징
- **Apple App Store (macOS · iPad · iPhone)**: Apple 서명 검증과 자동 업데이트를 지원하며, 하나의 Apple ID 구독으로 Mac·iPad·iPhone 전 기기를 통합 이용합니다. (macOS는 DMG 직접 배포판도 지원)
- **Microsoft Store (Windows 10/11 · `x64` · `ARM64`)**: 공식 MSIX 패키지로 설치 즉시 Windows 탐색기 `.md`/`.markdown`/`.mkd` 연결과 `%OneDrive%\MarkSketch` 자동 감지가 완료됩니다.
- **Google Play (Android Bar · 폴더블 · 14" 태블릿)**: Android 8.0(API 26) 이상 전 기기에서 순수 Java 네이티브로 가볍게 실행되며, 화면 폭에 맞춰 1단/2단·분할 화면이 자동 최적화됩니다.

> 👉 상세 가이드 보기: **[1.1 설치 방법 및 화면 구성](./01-설치-및-화면구성.md)**

---

### 1.2 작업 영역(Workspace)과 로컬-퍼스트 파일 관리

MarkSketch는 파일을 앱 내부 DB로 변환해 가두지 않습니다. 사용자가 지정한 폴더의 **순수 `.md` 파일과 동반 `.mkink` 강의 판서 파일**을 그대로 읽고 저장합니다.

<div class="my-4 p-3 p-md-4 bg-white border rounded-4 shadow-sm">
  <svg viewBox="0 0 880 210" width="100%" role="img" aria-label="로컬-퍼스트 마크다운 저장 및 5대 플랫폼 동기화 도식" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <marker id="mqSyncArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <!-- Left: Local Folder -->
    <rect x="14" y="24" width="232" height="162" rx="16" fill="#0f172a"/>
    <text x="34" y="54" font-size="13" font-weight="700" fill="#fbbf24">LOCAL-FIRST STORAGE</text>
    <text x="34" y="78" font-size="16" font-weight="800" fill="#ffffff">내 로컬 마크다운 폴더</text>
    <rect x="34" y="94" width="192" height="28" rx="8" fill="#1e293b" stroke="#334155"/>
    <text x="46" y="112" font-size="12" fill="#e2e8f0">📄 lecture.md (순수 표준)</text>
    <rect x="34" y="128" width="192" height="28" rx="8" fill="#1e293b" stroke="#334155"/>
    <text x="46" y="146" font-size="12" fill="#93c5fd">✏️ lecture.mkink (판서)</text>
    <text x="34" y="175" font-size="10.5" fill="#94a3b8">100% 오프라인 · 종속 없음</text>

    <!-- Connector 1 -->
    <line x1="248" y1="105" x2="314" y2="105" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5,4" marker-end="url(#mqSyncArrow)"/>

    <!-- Middle: Sync Channels -->
    <rect x="318" y="24" width="224" height="162" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="430" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">원하는 동기화 방식 선택</text>
    <rect x="338" y="66" width="184" height="26" rx="8" fill="#e0f2fe"/>
    <text x="430" y="83" text-anchor="middle" font-size="12" font-weight="600" fill="#0369a1">iCloud Drive (Apple)</text>
    <rect x="338" y="98" width="184" height="26" rx="8" fill="#dbeafe"/>
    <text x="430" y="115" text-anchor="middle" font-size="12" font-weight="600" fill="#1d4ed8">OneDrive · Google Drive</text>
    <rect x="338" y="130" width="184" height="26" rx="8" fill="#fef3c7"/>
    <text x="430" y="147" text-anchor="middle" font-size="12" font-weight="600" fill="#92400e">Git 저장소 (libgit2 · CLI)</text>
    <text x="430" y="175" text-anchor="middle" font-size="10.5" fill="#64748b">VS Code · Cursor 등과 100% 공용</text>

    <!-- Connector 2 -->
    <line x1="544" y1="105" x2="610" y2="105" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5,4" marker-end="url(#mqSyncArrow)"/>

    <!-- Right: 4 Platforms -->
    <rect x="614" y="24" width="252" height="162" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="740" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">5대 네이티브 플랫폼 이어쓰기</text>
    <rect x="632" y="66" width="104" height="44" rx="10" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="684" y="85" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">macOS</text>
    <text x="684" y="101" text-anchor="middle" font-size="10" fill="#64748b">SwiftUI · libgit2</text>

    <rect x="744" y="66" width="104" height="44" rx="10" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="796" y="85" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Windows</text>
    <text x="796" y="101" text-anchor="middle" font-size="10" fill="#64748b">WinUI 3 · MSIX</text>

    <rect x="632" y="118" width="104" height="44" rx="10" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="684" y="137" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">iPad · iPhone</text>
    <text x="684" y="153" text-anchor="middle" font-size="10" fill="#64748b">Apple Pencil</text>

    <rect x="744" y="118" width="104" height="44" rx="10" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="796" y="137" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Android</text>
    <text x="796" y="153" text-anchor="middle" font-size="10" fill="#64748b">Java · S-Pen · DeX</text>
  </svg>
</div>

#### 작업 영역 핵심 활용 포인트
- **데스크톱 멀티-루트 탐색기**: 프로젝트·강의 폴더를 개수 제한 없이 추가하고, `Finder` / `Windows 탐색기`에서 실제 로컬 위치를 즉시 열 수 있습니다.
- **모바일 3대 저장 공간 분리**: iPad/iPhone(앱 내부 · 기기 로컬 · iCloud Drive)과 Android(앱 내부 · 내 기기 로컬 · Google Drive/OneDrive SAF)에서 원하는 저장 위치를 명확히 구분합니다.
- **빠른 새 문서 & 안전한 이동**: 모바일 탐색기에서 **왼쪽 스와이프**로 새 문서 편집창을 바로 열고 이탈 시 파일명(첫 `#` 제목 자동 추천)과 폴더를 지정할 수 있으며, 파일 이동 시 동반 `.mkink` 판서도 함께 이동합니다.

> 👉 상세 가이드 보기: **[1.2 작업 영역(Workspace) & 파일 탐색기](./02-작업영역-및-파일탐색기.md)**

---

## 2. 환경 설정 및 라이선스 안내

### 2.1 환경 설정 및 플랫폼별 전체 단축키

내 글쓰기 스타일과 기기에 맞춰 에디터·판서·AI 환경을 한 번만 설정해 두면 작업 속도가 크게 올라갑니다.

#### 주요 설정 항목
- **에디터 & 테마**: `Paper Light`, `Midnight Dark`, `Warm Sepia`, `GitHub Clean` 4종 테마, 글꼴 크기(`13~26pt`), 자동저장 활성화
- **수정 잠금 & 스타일러스 팜 리젝션**: 기본 읽기 전용 잠금 보호(`Ctrl+L`)와 **Apple Pencil(iPad) · Surface Pen(Windows) · S-Pen(Android)** 전용 팜 리젝션 설정
- **BYOK AI 연동**: 본인의 Gemini · OpenAI · Custom API 키를 각 OS의 네이티브 암호화 저장소(Apple CryptoKit AES-256-GCM · Windows DPAPI · Android AES-256-GCM)에 안전하게 보관

#### 데스크톱 · 외장 키보드 단축키 통합 정리
- **macOS (`⌘` / `⌥⌘` / `⌃⌘`)**, **Windows (`Ctrl` / `Ctrl+Shift` / `Ctrl+Alt`)**, **Android 외장 키보드**의 파일·서식·패널·판서·내보내기 전체 단축키를 한 페이지에 대조해 두었습니다.

> 👉 상세 가이드 보기: **[1.3 환경 설정 및 전체 단축키 일람표](./03-환경설정-및-단축키.md)**

---

### 2.2 30일 무료 체험 · 3단계 플랜 · 평생회원 및 구매 복원

MarkSketch는 30일간 Premium 전체 기능을 충분히 써본 뒤, 사용 목적에 맞는 등급 또는 평생회원을 투명하게 선택할 수 있습니다.

#### 핵심 요금 및 데이터 보호 원칙
- **설치 직후 30일 전 기능 무료 체험**: 결제 등록·자동 청구 없이 30일 동안 Premium 모든 기능을 100% 자유롭게 사용합니다.
- **3단계 연간 구독 & 평생회원 (Apple Universal Purchase)**: Basic(`$9.99/년`), Pro(`$19.99/년`), Premium(`$29.99/년`), 또는 **평생회원(`$79.99` 1회 결제)** 중 선택하며, Apple 생태계에서는 1회 결제로 Mac · iPad · iPhone 전 기기에서 통합 이용합니다.
- **읽기 전용 & 4종 기본 내보내기 영구 무료**: 체험·구독이 만료되어도 사용자가 작성한 로컬 `.md`·`.mkink` 문서 열람과 **문서 PDF · 단독 HTML · GitHub `.md` · 결합 `.md` 내보내기**는 영구 무료로 보장합니다.

#### 기기 변경 · 재설치 시 구매 복원
- 새 기기를 구입하거나 OS를 재설치한 경우, 각 플랫폼 설정 화면의 **「이전 구매 복원」** 버튼 한 번으로 추가 결제 없이 기존 구독 또는 평생회원 권한을 즉시 복구할 수 있습니다.

> 👉 상세 가이드 보기: **[1.4 30일 무료 체험 · 플랜 및 구매 복원 안내](./04-무료-Pro-및-구매복원.md)** · **[가격 및 플랜 안내](../pricing.md)**

---

[← 전체 홈](../index.md) | [첫 단계 시작: 1.1 설치 방법 및 화면 구성 →](./01-설치-및-화면구성.md) | [다음 섹션: 기본 사용법 (Basic) →](../basic/index.md)
