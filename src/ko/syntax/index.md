---
title: MarkSketch 마크다운 문법 가이드
version: MarkSketch v1.1.1
---

[홈](../index.md) > **문법 가이드**

# MarkSketch 마크다운 문법 가이드

MarkSketch의 문법 체계는 목적에 따라 크게 **2가지 줄기**로 나뉩니다.

<div class="row g-4 my-3">
  <div class="col-md-6">
    <div class="p-4 border rounded-4 h-100" style="background: #f8fafc;">
      <span class="badge rounded-pill mb-2" style="background: #e0f2fe; color: #0369a1;">줄기 1 · 표준 공용 문법</span>
      <h3 class="h5 fw-bold text-dark mt-1">1. 기본 문법 (Standard Markdown)</h3>
      <p class="small text-secondary mb-3">
        GitHub, Notion, 블로그, 기술 문서 등 <strong>어디서나 공통으로 사용하는 표준 마크다운(CommonMark / GFM)</strong> 문법입니다.
        MarkSketch는 표준 문법을 빠르고 정확하게 렌더링하며, Preview 화면에서 직접 편집할 수 있습니다.
      </p>
      <a href="./standard/" class="btn btn-sm btn-dark rounded-pill px-3">기본 문법 자세히 보기 →</a>
    </div>
  </div>
  <div class="col-md-6">
    <div class="p-4 border rounded-4 h-100" style="background: #f5f3ff;">
      <span class="badge rounded-pill mb-2" style="background: #ede9fe; color: #5b21b6;">줄기 2 · MarkSketch 고유 확장</span>
      <h3 class="h5 fw-bold text-dark mt-1">2. 확장 문법 (MarkSketch Markdown2)</h3>
      <p class="small text-secondary mb-3">
        표준 마크다운의 한계를 보완하기 위해 <strong>MarkSketch가 고유하게 제공하는 확장 문법</strong>입니다.
        이미지 크기·배치, 2~4단 레이아웃, 콜아웃 박스, 문서 분할·인라인 결합까지 지원하며, GitHub 호환 변환도 자동 제공합니다.
      </p>
      <a href="./extended/" class="btn btn-sm btn-primary rounded-pill px-3">확장 문법 자세히 보기 →</a>
    </div>
  </div>
</div>

---

## 기본 문법 vs 확장 문법 구조 비교

<div class="my-4 p-3 p-md-4 bg-white border rounded-4 shadow-sm">
  <svg viewBox="0 0 880 184" width="100%" role="img" aria-label="표준 마크다운 기본 문법과 MarkSketch Markdown2 확장 문법, 그리고 GitHub 호환 내보내기 관계도" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <marker id="synArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <!-- Left: Standard -->
    <rect x="12" y="18" width="256" height="148" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="32" y="46" font-size="11" font-weight="700" fill="#0369a1">BRANCH 1 · STANDARD</text>
    <text x="32" y="70" font-size="15" font-weight="800" fill="#0f172a">표준 마크다운 (CommonMark/GFM)</text>
    <text x="32" y="96" font-size="12" fill="#475569">• 제목 · 문단 · 강조 · 목록 · 체크박스</text>
    <text x="32" y="116" font-size="12" fill="#475569">• 링크 · 이미지 · GFM 표 · 코드 블록</text>
    <text x="32" y="140" font-size="11" font-weight="600" fill="#0369a1">→ 모든 도구·플랫폼 100% 공용</text>

    <!-- Plus -->
    <circle cx="294" cy="92" r="16" fill="#e0e7ff"/>
    <text x="294" y="98" text-anchor="middle" font-size="18" font-weight="800" fill="#4338ca">+</text>

    <!-- Center: Markdown2 -->
    <rect x="322" y="18" width="276" height="148" rx="16" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>
    <text x="342" y="46" font-size="11" font-weight="700" fill="#6d28d9">BRANCH 2 · MARKSKETCH MARKDOWN2</text>
    <text x="342" y="70" font-size="15" font-weight="800" fill="#0f172a">MarkSketch 고유 확장 문법</text>
    <text x="342" y="96" font-size="12" fill="#475569">• 이미지 {w=, center, shadow, caption}</text>
    <text x="342" y="116" font-size="12" fill="#475569">• :::columns 다단 · :::callout 5종</text>
    <text x="342" y="136" font-size="12" fill="#475569">• ![제목](./sub.md) 분할 · ==형광== · $$</text>

    <!-- Arrow -->
    <line x1="600" y1="92" x2="634" y2="92" stroke="#475569" stroke-width="2" marker-end="url(#synArr)"/>

    <!-- Right: Export -->
    <rect x="638" y="18" width="230" height="148" rx="16" fill="#0f172a"/>
    <text x="658" y="46" font-size="11" font-weight="700" fill="#fbbf24">NO VENDOR LOCK-IN</text>
    <text x="658" y="70" font-size="15" font-weight="800" fill="#ffffff">영구 무료 호환 내보내기</text>
    <text x="658" y="96" font-size="12" fill="#cbd5e1">• GitHub 호환 표준 .md</text>
    <text x="658" y="116" font-size="12" fill="#cbd5e1">• 테마 포함 단독 .html</text>
    <text x="658" y="136" font-size="12" fill="#cbd5e1">• 강의 판서 연동 .pdf</text>
  </svg>
</div>

> **4개 플랫폼 문법 호환성 요약**:
> - **표준 마크다운(CommonMark/GFM) · 형광펜 · 수식 · YAML Frontmatter · 핵심 Markdown2(`:::columns`, `:::callout`, 이미지 `{w=, center, shadow, caption=}`)** 및 **GitHub 호환 내보내기**는 **macOS · Windows · iPad/iPhone · Android 4개 플랫폼 모두** 지원합니다.
> - **하위 문서 포함(`![제목](./sub.md)`)**은 **macOS · iPad/iPhone · Windows**에서 지원하며(Android는 추후 예정), Preview 마우스 드래그 리사이즈·다단 플로팅 바·자동 분할(`⌥⌘E`)은 **macOS 데스크톱** 특화 기능입니다.

---

## 줄기 1. 기본 문법 (CommonMark / GFM)

### 기본 문법 개요 및 지원 검증
- MarkSketch 4개 플랫폼 네이티브 엔진의 표준 마크다운 지원 현황을 항목별로 정리했습니다.
- 👉 [기본 문법 개요 및 지원 현황](./standard/index.md)

### 1.1 제목 · 문단 · 텍스트 강조
- 제목(`#`~`######`), 문단·줄바꿈, 굵게·기울임·취소선·인라인 코드, 백슬래시 이스케이프 17종
- 👉 [1.1 제목 · 문단 · 텍스트 강조](./standard/01-제목-문단-강조.md)

### 1.2 목록 · 체크리스트 · 인용구 · 구분선
- 비순서/순서 목록, Preview 클릭 양방향 체크리스트(`- [ ]`), 중첩 인용구(`>`), 수평 구분선(`---`)
- 👉 [1.2 목록 · 체크리스트 · 인용구 · 구분선](./standard/02-목록-체크박스-인용구.md)

### 1.3 링크 · 이미지 · 표(GFM Table)
- 인라인 링크, 표준 이미지 및 빈 `![]()` 삽입, GFM 표 및 좌/중앙/우 정렬 문법
- 👉 [1.3 링크 · 이미지 · 표(GFM Table)](./standard/03-링크-이미지-표.md)

### 1.4 코드 블록 · Raw HTML
- 펜스 코드 블록(```` ``` ````) 구문 강조·접기 및 안전한 인라인/블록 HTML(`<kbd>`, `<details>`)
- 👉 [1.4 코드 블록 · Raw HTML](./standard/04-코드블록-HTML.md)

---

## 줄기 2. 확장 문법 (MarkSketch 고유 · Markdown2)

### 확장 문법 개요 및 플랫폼 지원 범위
- Markdown2 설계 3대 원칙과 macOS · Windows · iPad/iPhone · Android 플랫폼별 확장 기능 지원 범위를 안내합니다.
- 👉 [확장 문법 개요 및 설계 원칙](./extended/index.md)

### 2.1 이미지 크기 · 배치 · 비율 · 캡션
- `![alt](url){w=60% center ratio=16:9 shadow caption="..."}` 확장 속성, 나란히 배치, macOS Preview 드래그 리사이즈
- 👉 [2.1 이미지 크기 · 배치 · 비율 · 캡션](./extended/01-이미지-크기-배치.md)

### 2.2 다단 레이아웃 (`:::columns`)
- `:::columns{ratio=4:6 middle divider card}` + `|||` 2~4단 구성과 macOS Preview 플로팅 바 조작
- 👉 [2.2 다단 레이아웃 (`:::columns`)](./extended/02-다단-레이아웃.md)

### 2.3 콜아웃 강조 박스 (`:::callout`)
- `note`, `info`, `tip`, `warning`, `danger` 5종 강조 박스 및 GitHub Alerts 자동 변환
- 👉 [2.3 콜아웃 강조 박스 (`:::callout`)](./extended/03-콜아웃-강조박스.md)

### 2.4 모듈형 문서 분할 및 인라인 결합
- `![제목](./파일.md)` 인라인 결합, macOS 선택 블록 분리(`⌥⌘E`)·자동 분할, 순환 참조 방지 안전장치
- 👉 [2.4 모듈형 문서 분할 및 인라인 결합](./extended/04-문서분할-및-인라인결합.md)

### 2.5 형광펜 · LaTeX 수식 · Frontmatter · GitHub 호환
- `==형광펜==`, `$...$`/`$$...$$` 수식, `---` YAML 카드, 전 플랫폼 영구 무료 GitHub 호환 변환 규칙
- 👉 [2.5 형광펜 · LaTeX 수식 · Frontmatter · GitHub 호환](./extended/05-형광펜-수식-Frontmatter-호환.md)

### 2.6 오프라인 Mermaid (6종) & 통합 `![]()` 미디어 임베드 (YouTube · MP4 · MP3)
- 오프라인 6종 Mermaid 벡터 다이어그램과 표준 `![]()` 문법으로 삽입하는 YouTube · 동영상(`.mp4` 등) · 오디오(`.mp3` 등) 인라인 재생 및 로컬 Byte-Range 스트리밍
- 👉 [2.6 오프라인 Mermaid & 통합 미디어 임베드](./extended/06-Mermaid-다이어그램-및-YouTube-임베드.md)

### 2.7 오프라인 8종 벡터 차트 (`chart`/`graph`) & 접기 아코디언 (`:::collapse`)
- Bar · Horizontal Bar · Line · Area · Pie · Donut · Radar · Scatter 8종 순수 SVG 차트와 WYSIWYG 접기 아코디언(`:::collapse` / `:::details`)
- 👉 [2.7 오프라인 8종 벡터 차트 & 접기 아코디언](./extended/07-오프라인-차트-및-접기-아코디언.md)

---

[← 전체 홈](../index.md) | [줄기 1: 기본 문법 시작 →](./standard/index.md) | [줄기 2: 확장 문법 시작 →](./extended/index.md)
