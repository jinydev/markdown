---
title: 1. 기본 문법 (표준 Markdown) 개요 및 지원 현황
version: MarkSketch v1.0.3
standard: CommonMark / GFM (GitHub Flavored Markdown)
---

# 1. 기본 문법 (표준 Markdown · CommonMark / GFM)

**기본 문법**은 GitHub, Notion, 블로그, 위키 등 거의 모든 마크다운 도구에서 **공용으로 사용하는 표준 문법**입니다.
MarkSketch는 각 플랫폼의 자체 네이티브 엔진(**macOS/iPadOS MarkSketch 엔진 · Windows C# Core · Android Java Core**)으로 표준 마크다운을 빠르게 파싱·렌더링합니다.

<section class="ms-doc-section" markdown="1">
## MarkSketch 기본 문법 지원 현황

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="MarkSketch 기본 문법 지원 현황" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 완전 지원 (전 플랫폼 핵심 문법)

<div class="ms-doc-article-wide" markdown="1">

#### 제목 · 문단 · 강조

- **ATX 제목 (`#` ~ `######`)**: 한글·영문 고유 슬러그, 실시간 계층 목차 트리, macOS 섹션 접기 지원
- **단락 / 줄바꿈**: 빈 줄 문단 구분, 연속 줄 `<br />`, Preview `Enter` 새 단락
- **굵게 (`**text**`, `__text__`)**: `⌘B` / `Ctrl+B` 및 서식 툴바
- **기울임 (`*text*`, `_text_`)**: `⌘I` / `Ctrl+I` 및 서식 툴바
- **취소선 (`~~text~~`)**: `⇧⌘X` 및 서식 툴바
- **인라인 코드 (`` `code` ``)**: `⌘E` / `Ctrl+E`, HTML 자동 이스케이프
- **백슬래시 이스케이프 (`\*`, `\#`, `\|`)**: `` \*_{}[]()#+-.!~$|= `` 17종 기호 지원

#### 목록 · 인용 · 코드 · 구분선

- **체크리스트 (GFM `- [ ]`, `- [x]`)**: Preview 클릭/탭 토글 및 원문 줄 번호 양방향 동기화
- **인용구 (`> ...`)**: 내부 제목·목록·코드·중첩 인용구(`>>`) 재귀 파싱
- **펜스 코드 블록 (```` ```lang ```` / `~~~`)**: 언어 배지 및 macOS 구문 하이라이팅·접기 지원
- **수평 구분선 (`---`, `***`, `___`)**: Preview 실시간 `<hr>` 변환

#### 링크 · 이미지 · GFM 표

- **인라인 링크 (`[텍스트](URL)`)**: `⌘K` / `Ctrl+K`, `javascript:` XSS 자동 차단
- **기본 이미지 (`![설명](경로)`)**: 원격 URL, 로컬 상대경로(`./img/`), macOS 빈 `![]()` 클릭 삽입
- **표 (GFM Table)**: `:---` / `:---:` / `---:` 좌·중·우 정렬 및 셀 내 인라인 서식

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 부분 지원 또는 플랫폼별 차이

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="부분 지원 또는 플랫폼별 차이" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **순서 없는/있는 목록 (`-`, `*`, `+`, `1.`)**: 1단 목록은 전 플랫폼 완벽 지원(다단 들여쓰기 중첩은 평탄화 처리)
- **Raw HTML (`<details>`, `<kbd>`, `<u>` 등)**: **macOS · iPad/iPhone**에서 `<script>`/`on*=` 보안 새니타이징 후 렌더링 *(Windows · Android는 안전을 위해 HTML 이스케이프 처리)*

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 의도적 미지원 (표준 대체 문법 권장)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="의도적 미지원 (표준 대체 문법 권장)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Setext 밑줄 제목 (`===` / `---`)**: `---`는 수평 구분선으로 처리하므로 `#` 문법 사용을 권장합니다.
- **들여쓰기(공백 4칸) 코드 블록**: 가독성이 높은 펜스 코드 블록(```` ``` ````) 사용을 권장합니다.
- **참조형/자동 링크 (`[홈][1]`, `<https://...>`)**: 인라인 링크 `[텍스트](URL)` 사용을 권장합니다.
- **각주 (`[^1]`)**: 추후 확장 검토 예정입니다.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 기본 문법 세부 문서

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_hub_hero.jpg' | relative_url }}" alt="기본 문법 세부 문서" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [1.1 제목 · 문단 · 텍스트 강조](./01-제목-문단-강조.md)
2. [1.2 목록 · 체크리스트 · 인용구 · 구분선](./02-목록-체크박스-인용구.md)
3. [1.3 링크 · 이미지 · 표(GFM Table)](./03-링크-이미지-표.md)
4. [1.4 코드 블록 · Raw HTML](./04-코드블록-HTML.md)

---

[← 문법 홈](../index.md) | [다음: 1.1 제목 · 문단 · 텍스트 강조 →](./01-제목-문단-강조.md)

</div>
</section>
