---
title: AI 협업 문서 작성 (BYOK)
version: MarkSketch v1.0.3
---

[홈](../index.md) > **AI 협업 문서 작성**

# AI 협업 문서 작성 (`⌥⌘A` / `Ctrl+Shift+A`)

MarkSketch는 중개 서버나 별도 AI 구독 없이 사용자가 직접 발급한 API 키(**BYOK · Bring Your Own Key**)로 로컬 마크다운 문서를 다듬고 협업하는 워크플로우를 제공합니다.

<div class="my-4 p-3 p-md-4 bg-white border rounded-4 shadow-sm">
  <svg viewBox="0 0 880 176" width="100%" role="img" aria-label="MarkSketch BYOK AI 협업 구조: 로컬 문서와 OS 암호화 API 키가 중개 서버 없이 Gemini·OpenAI·Custom API로 직접 HTTPS 통신 후 안전 확인 반영" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <marker id="aiArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
      </marker>
    </defs>

    <!-- Left -->
    <rect x="12" y="20" width="248" height="136" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="30" y="48" font-size="11" font-weight="700" fill="#2563eb">LOCAL DOCUMENT + KEY</text>
    <text x="30" y="72" font-size="14.5" font-weight="800" fill="#0f172a">선택 블록 / 본문 + 암호화 키</text>
    <text x="30" y="96" font-size="11.5" fill="#475569">• Apple: CryptoKit AES-256-GCM</text>
    <text x="30" y="116" font-size="11.5" fill="#475569">• Windows: DPAPI (CurrentUser)</text>
    <text x="30" y="136" font-size="11.5" fill="#475569">• Android: 로컬 AES-256-GCM</text>

    <line x1="262" y1="88" x2="314" y2="88" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#aiArr)"/>
    <text x="288" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#4f46e5">직접 HTTPS</text>

    <!-- Middle -->
    <rect x="318" y="20" width="244" height="136" rx="16" fill="#0f172a"/>
    <text x="338" y="48" font-size="11" font-weight="700" fill="#fbbf24">NO PROXY SERVER (BYOK)</text>
    <text x="338" y="72" font-size="14.5" font-weight="800" fill="#ffffff">AI 제공사 직접 호출</text>
    <text x="338" y="96" font-size="11.5" fill="#cbd5e1">• Google Gemini (2.5 Flash 등)</text>
    <text x="338" y="116" font-size="11.5" fill="#cbd5e1">• OpenAI (GPT-4o mini 등)</text>
    <text x="338" y="136" font-size="11.5" fill="#93c5fd">• Custom (Ollama · 사내 게이트웨이)</text>

    <line x1="564" y1="88" x2="616" y2="88" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#aiArr)"/>
    <text x="590" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#4f46e5">검토 반영</text>

    <!-- Right -->
    <rect x="620" y="20" width="248" height="136" rx="16" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>
    <text x="638" y="48" font-size="11" font-weight="700" fill="#6d28d9">SAFE APPLY &amp; UNDO</text>
    <text x="638" y="72" font-size="14.5" font-weight="800" fill="#0f172a">작성자 주도 안전 반영</text>
    <text x="638" y="96" font-size="11.5" fill="#475569">• 선택 영역 교체 / 하단 추가</text>
    <text x="638" y="116" font-size="11.5" fill="#475569">• 실행 취소(⌘Z / Ctrl+Z) 보호</text>
    <text x="638" y="136" font-size="11.5" fill="#475569">• macOS: ./img/ 생성형 삽화</text>
  </svg>
</div>

---

## 1. 4개 플랫폼 AI 협업 지원 현황

### macOS (`⌥⌘A`)
- **협업 방식**: **선택 블록 정밀 질문** · 5종 빠른 프리셋 · Confirm 안전 확인 창 · Git AI 커밋 메시지 생성
- **보안 저장**: Apple **CryptoKit AES-256-GCM** (`ai_config.enc`, 파일 권한 `0600`)
- **생성형 이미지**: **6종 화풍 프리셋** 기반 이미지 생성 및 `./img/` 자동 삽입 지원

### iPad · iPhone (상단 AI 시트)
- **협업 방식**: **Preview 선택 블록 연동** · 4종 프리셋(다듬기·요약·번역·2단 비교표) · Git AI 커밋 메시지 생성
- **보안 저장**: Apple **CryptoKit AES-256-GCM** (앱 샌드박스 파일 보호)

### Windows (`Ctrl+Shift+A`)
- **협업 방식**: 우측 슬라이드 AI 드로어 · 4종 프리셋(요약·윤문·영문번역·강의개요) · `문서 끝에 삽입` / `전체 교체`
- **보안 저장**: **Windows DPAPI** (`ProtectedData`, `CurrentUser` 계정 바인딩)

### Android (더보기 → AI 협업)
- **협업 방식**: 문서 본문 컨텍스트 기반 자유 프롬프트 요청 · 응답 확인 후 `문서 끝에 삽입`
- **보안 저장**: 로컬 **AES-256-GCM** (앱 비공개 저장소)

---

## 2. MarkSketch AI 협업의 4가지 핵심 원칙

### ① BYOK (개인 API 키) 직접 통신
- 별도 AI 월 구독이나 중개 서버 없이 본인의 **Google Gemini · OpenAI · Custom(OpenAI 호환)** API 키로 직접 HTTPS 통신합니다.

### ② OS 네이티브 암호화 보관
- 마크다운 폴더나 Git 저장소에 API 키가 유출되지 않도록 각 운영체제의 전용 암호화 영역에 분리 보관합니다.

### ③ 작성자 주도형 안전 반영
- AI 답변이 문서를 임의로 덮어쓰지 않고 검토 후 선택 영역 교체 또는 하단 삽입을 실행하며, 실행 취소(`⌘Z` / `Ctrl+Z`)로 즉시 복구할 수 있습니다.

### ④ 외부 AI 에이전트 연동 (`다시읽기`)
- VS Code · Cursor · Claude Code 등 외부 AI 에이전트가 로컬 `.md` 파일을 수정해도 **`다시읽기`(`⇧⌘R` / `Ctrl+Shift+R`)**로 즉시 화면에 반영합니다.

---

## 3. AI 협업 세부 가이드

### 3.1 API 키 설정 및 OS별 암호화 보안 관리
- Google Gemini · OpenAI · Custom(OpenAI 호환) 연동, 기본 모델 지정, 플랫폼별 암호화 저장 구조를 설명합니다.
- 👉 [1. API 키 설정 및 OS별 암호화 보안 관리](./01-API키-및-보안설정.md)

### 3.2 AI 채팅 및 실전 협업 워크플로우
- 플랫폼별 AI 패널·프리셋, Confirm 안전 반영, Git AI 커밋 메시지 & 외부 AI 에이전트 연동을 안내합니다.
- 👉 [2. AI 채팅 및 실전 협업 워크플로우](./02-블록-AI-채팅-및-협업.md)

### 3.3 생성형 이미지 제작 및 스타일 가이드 (macOS)
- 6종 화풍 프리셋, 프롬프트 팁, `./img/` 자동 저장 및 Markdown2 이미지 꾸미기 연계를 다룹니다.
- 👉 [3. 생성형 이미지 제작 및 스타일 가이드 (macOS)](./03-생성형-이미지-및-스타일가이드.md)

---

[← 전체 홈](../index.md) | [다음: 1. API 키 설정 및 보안 관리 →](./01-API키-및-보안설정.md)
