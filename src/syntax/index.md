---
title: MarkQuill 마크다운 문법 가이드
version: MarkQuill v1.0.2
---

[홈](../index.md) > **문법 가이드**

# MarkQuill 마크다운 문법 가이드

MarkQuill의 문법 체계는 목적에 따라 크게 **2가지 줄기**로 나뉩니다.

<div class="row g-4 my-3">
  <div class="col-md-6">
    <div class="p-4 border rounded-4 h-100" style="background: #f8fafc;">
      <span class="badge rounded-pill mb-2" style="background: #e0f2fe; color: #0369a1;">줄기 1 · 표준 공용 문법</span>
      <h3 class="h5 fw-bold text-dark mt-1">1. 기본 문법 (Standard Markdown)</h3>
      <p class="small text-secondary mb-3">
        GitHub, Notion, 블로그, 기술 문서 등 <strong>어디서나 공통으로 사용하는 표준 마크다운(CommonMark / GFM)</strong> 문법입니다.
        MarkQuill은 표준 문법을 빠르고 정확하게 렌더링하며, Preview 화면에서 직접 편집할 수 있습니다.
      </p>
      <a href="./standard/" class="btn btn-sm btn-dark rounded-pill px-3">기본 문법 자세히 보기 →</a>
    </div>
  </div>
  <div class="col-md-6">
    <div class="p-4 border rounded-4 h-100" style="background: #f5f3ff;">
      <span class="badge rounded-pill mb-2" style="background: #ede9fe; color: #5b21b6;">줄기 2 · MarkQuill 고유 확장</span>
      <h3 class="h5 fw-bold text-dark mt-1">2. 확장 문법 (MarkQuill Markdown2)</h3>
      <p class="small text-secondary mb-3">
        표준 마크다운의 한계를 보완하기 위해 <strong>MarkQuill이 고유하게 제공하는 확장 문법</strong>입니다.
        이미지 크기·배치, 2~4단 레이아웃, 콜아웃 박스, 문서 분할·인라인 결합까지 지원하며, GitHub 호환 변환도 자동 제공합니다.
      </p>
      <a href="./extended/" class="btn btn-sm btn-primary rounded-pill px-3">확장 문법 자세히 보기 →</a>
    </div>
  </div>
</div>

---

## 기본 문법 vs 확장 문법 한눈에 비교하기

| 구분 | 기본 문법 (공용 표준) | 확장 문법 (MarkQuill 고유 · Markdown2) |
|---|---|---|
| **호환성** | GitHub, VS Code, Notion 등 모든 마크다운 도구와 100% 공용 | MarkQuill 전용 렌더링 *(내보내기로 GitHub 호환 자동 변환 가능)* |
| **핵심 역할** | 제목, 문단, 강조, 목록, 체크박스, 인용구, 링크, 이미지, 표, 코드 | 이미지 크기·정렬·캡션, 2~4단 레이아웃, 콜아웃, 문서 분할·결합, 형광펜, 수식 |
| **편집 방식** | 텍스트 입력 + Preview WYSIWYG 직접 편집 + 단축키 | 원문 `{...}` / `:::` 문법 + **Preview 클릭 드래그 리사이즈 & 플로팅 툴바** |
| **외부 공유** | 원본 `.md` 파일 그대로 어디서나 공유 | **파일 → 내보내기 → GitHub 호환 표준 `.md` / HTML / PDF** |

---

## 줄기 1. 기본 문법 (CommonMark / GFM)

대부분의 사용자가 이미 알고 있고 모든 플랫폼에서 공용으로 사용하는 표준 마크다운 문법입니다.

| 번호 | 문서 | 다루는 문법 |
|---|---|---|
| **개요** | [기본 문법 개요 및 지원 검증표](./standard/index.md) | MarkQuill 엔진의 표준 마크다운 지원 여부(✅/🟡/❌) 일괄 검증표 |
| **1.1** | [제목 · 문단 · 텍스트 강조](./standard/01-제목-문단-강조.md) | 제목(`#`~`######`), 문단·줄바꿈, 굵게·기울임·취소선·인라인 코드, 백슬래시 이스케이프 |
| **1.2** | [목록 · 체크리스트 · 인용구 · 구분선](./standard/02-목록-체크박스-인용구.md) | 비순서/순서 목록, GFM 클릭 체크리스트(`- [ ]`), 중첩 인용구(`>`), 수평 구분선(`---`) |
| **1.3** | [링크 · 이미지 · 표(GFM Table)](./standard/03-링크-이미지-표.md) | 인라인 링크, 표준 이미지 및 빈 `![]()` 삽입, GFM 표 및 좌/중앙/우 정렬 |
| **1.4** | [코드 블록 · Raw HTML](./standard/04-코드블록-HTML.md) | 펜스 코드 블록(```` ``` ````) 구문 강조·접기, 안전한 인라인/블록 HTML(`<kbd>`, `<details>`) |

---

## 줄기 2. 확장 문법 (MarkQuill 고유 · Markdown2)

표준 마크다운만으로는 표현하기 어려운 시각적 문서 정리와 대형 원고 관리를 위해 MarkQuill이 고유하게 제공하는 확장 문법입니다.

| 번호 | 문서 | 다루는 확장 문법 |
|---|---|---|
| **개요** | [확장 문법 개요 및 설계 원칙](./extended/index.md) | Markdown2 설계 3원칙, 전체 확장 기능 지원표 |
| **2.1** | [이미지 크기 · 배치 · 비율 · 캡션](./extended/01-이미지-크기-배치.md) | `![alt](url){w=60% center ratio=16:9 shadow caption="..."}`, 나란히 배치, 드래그 리사이즈 |
| **2.2** | [다단 레이아웃 (`:::columns`)](./extended/02-다단-레이아웃.md) | `:::columns{ratio=4:6 middle divider card}` + `\|\|\|`, 2~4단 구성, Preview 플로팅 바 |
| **2.3** | [콜아웃 강조 박스 (`:::callout`)](./extended/03-콜아웃-강조박스.md) | `:::callout{tip\|note\|info\|warning\|danger title="..."}` 5종 강조 박스 |
| **2.4** | [모듈형 문서 분할 및 인라인 결합](./extended/04-문서분할-및-인라인결합.md) | `![제목](./파일.md)` 인라인 결합, 선택 블록 분리(`⌥⌘E`), 제목별 분할, 안전장치 |
| **2.5** | [형광펜 · LaTeX 수식 · Frontmatter · GitHub 호환](./extended/05-형광펜-수식-Frontmatter-호환.md) | `==형광펜==`, `$...$`/`$$...$$` 수식, `---` YAML 카드, GitHub 호환 자동 변환 규칙 |

---

[← 전체 홈](../index.md) | [줄기 1: 기본 문법 시작 →](./standard/index.md) | [줄기 2: 확장 문법 시작 →](./extended/index.md)
