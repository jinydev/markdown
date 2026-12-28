---
title: 2. 확장 문법 (MarkSketch 고유 · Markdown2) 개요
version: MarkSketch v1.1.1
compatibility: CommonMark/GFM 100% 하위 호환 + GitHub 표준 마크다운 자동 변환 지원
---

# 2. 확장 문법 (MarkSketch 고유 · Markdown2)

**확장 문법(Markdown2)**은 일반 표준 마크다운에는 없지만, 강의 교안·기술 문서·보고서를 훨씬 풍부하고 깔끔하게 정리하기 위해 **MarkSketch가 고유하게 제공하는 확장 문법 체계**입니다.

> **Markdown2 설계 3대 원칙**
> 1. **표준 100% 하위 호환**: 기존 표준 마크다운 문법은 단 한 글자도 바꾸지 않고 그대로 동작합니다.
> 2. **일관된 `{...}` 속성 체계 & 직관적 Preview 편집**: 이미지, 다단 레이아웃, 콜아웃 모두 동일한 `{key=value shorthand}` 패턴을 따르며, macOS Preview에서는 마우스 클릭·드래그로 바로 조절할 수 있습니다.
> 3. **외부 공유 완벽 호환 (No Vendor Lock-in)**: **GitHub 호환 표준 마크다운 (`.md`) 내보내기** 한 번이면 GitHub·Notion에서도 깨지지 않는 표준 파일로 자동 변환됩니다.

<section class="ms-doc-section" markdown="1">
## 1. Markdown2 핵심 확장 기능 9가지

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="1. Markdown2 핵심 확장 기능 9가지" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### ① 이미지 크기 · 배치 · 비율 · 캡션 (`![설명](./img/a.png){w=60% center}`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="① 이미지 크기 · 배치 · 비율 · 캡션 (![설명](./img/a.png){w=60% center})" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 너비·정렬·그림자·둥근 모서리·캡션을 간결하게 지정하며, GitHub 내보내기 시 `<p align="center"><img ...></p>`로 변환됩니다.
- 두 이미지를 한 줄에 나란히 배치(`{w=48%}`)하거나 Obsidian 크기 표기(`![설명|480x320](./a.png)`, Apple 코어)도 지원합니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### ② 다단 레이아웃 (`:::columns{ratio=4:6 divider}` + `|||`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="② 다단 레이아웃 (:::columns{ratio=4:6 divider} + |||)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 2~4단 좌우 분할 레이아웃과 카드 스타일을 구성하며, GitHub 내보내기 시 표준 HTML `<table>`로 자동 변환됩니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### ③ 콜아웃 강조 박스 5종 (`:::callout{tip title="팁"}`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="③ 콜아웃 강조 박스 5종 (:::callout{tip title=&quot;팁&quot;})" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- `note`, `info`, `tip`, `warning`, `danger` 강조 박스를 제공하며, GitHub 내보내기 시 공식 `> [!TIP]` Alert 문법으로 변환됩니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### ④ 모듈형 문서 포함 (`![1장](./ch1.md)`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="④ 모듈형 문서 포함 (![1장](./ch1.md))" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 여러 `.md` 파일로 나눈 원고를 마스터 문서에 인라인 결합해 보고, 결합 내보내기(`⇧⌘M`)로 단일 `.md` 파일을 생성합니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### ⑤ 형광펜 · LaTeX 수식 · YAML Frontmatter

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="⑤ 형광펜 · LaTeX 수식 · YAML Frontmatter" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- `==강조할 내용==` 노란 형광펜, `$E=mc^2$` / `$$ ... $$` 수식, 문서 최상단 `--- ... ---` 회색 메타데이터 카드를 지원합니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### ⑥ 오프라인 Mermaid 6종 & 통합 `![]()` 미디어 임베드 (YouTube · MP4 · MP3)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="⑥ 오프라인 Mermaid 6종 & 통합 ![]() 미디어 임베드 (YouTube · MP4 · MP3)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 외부 인터넷 없이 `flowchart` · `sequenceDiagram` · `stateDiagram-v2` · `mindmap` · `pie` · `erDiagram` 6종을 선명한 벡터 SVG로 렌더링하고, 표준 `![]()` 문법 하나로 이미지·YouTube·외부/로컬 동영상(`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`)·오디오(`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`)를 네이티브 HTML5 플레이어와 로컬 Byte-Range 스트리밍으로 즉시 재생합니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### ⑦ 오프라인 8종 벡터 차트 (` ```chart ` / ` ```graph `) & 접기 아코디언 (`:::collapse`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="⑦ 오프라인 8종 벡터 차트 ( chart / graph ) & 접기 아코디언 (:::collapse)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 막대(`bar`)·가로 막대(`hbar`)·선(`line`)·영역(`area`)·파이(`pie`)·도넛(`donut`)·레이더(`radar`)·산점도(`scatter`) 8종 차트를 100% 오프라인 순수 벡터 SVG로 렌더링하며 전용 Chart 툴바 메뉴와 Preview 인라인 편집(Edit/Apply)을 제공합니다.
- `:::collapse 제목`, `:::collapse{title="제목" open}`, `:::details` 접기 아코디언은 Preview 클릭 토글·무손실 왕복 편집과 GitHub `<details><summary>` 자동 내보내기를 지원합니다.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 플랫폼별 확장 문법 지원 범위

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="2. 플랫폼별 확장 문법 지원 범위" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS · iPad · iPhone (MarkSketch 엔진 공유 엔진)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS · iPad · iPhone (MarkSketch 엔진 공유 엔진)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **핵심 Markdown2 전체**, **하위 문서 포함(`![제목](./sub.md)`)**, **Obsidian `|WxH` 이미지 읽기**, **GitHub 호환 내보내기(영구 무료)** 지원.
- macOS 데스크톱에서는 **Preview 드래그 리사이즈 · 다단 플로팅 바 · 선택 블록 분리(`⌥⌘E`) · 자동 분할 · 결합 `.md` 내보내기(`⇧⌘M`)**까지 완전 지원합니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows (`MarkSketch.Core` C#)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows (MarkSketch.Core C#)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **핵심 Markdown2**(`w=`, `center`, `shadow`, `rounded`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter), **하위 문서 포함(`![제목](./sub.md)`)** 렌더링, **GitHub 호환 내보내기(영구 무료)** 지원.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android (`com.markquill.app.core` 순수 Java)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android (com.markquill.app.core 순수 Java)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **핵심 Markdown2**(`w=`, `center`, `right`, `shadow`, `border`, `round/radius`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter) 및 **GitHub 호환 내보내기(영구 무료)** 지원.
- *(하위 문서 포함 `![제목](./sub.md)`은 추후 업데이트로 확대 예정)*

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 확장 문법 세부 문서

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="3. 확장 문법 세부 문서" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [2.1 이미지 크기 · 배치 · 비율 · 캡션 (`{...}`)](./01-이미지-크기-배치.md)
2. [2.2 다단 레이아웃 (`:::columns` + `|||`)](./02-다단-레이아웃.md)
3. [2.3 콜아웃 강조 박스 (`:::callout`)](./03-콜아웃-강조박스.md)
4. [2.4 모듈형 문서 분할 및 인라인 결합](./04-문서분할-및-인라인결합.md) (`![제목](./파일.md)`)
5. [2.5 형광펜 · LaTeX 수식 · Frontmatter · GitHub 호환 변환](./05-형광펜-수식-Frontmatter-호환.md)
6. [2.6 오프라인 Mermaid 다이어그램 (6종) & 통합 `![]()` 미디어 임베드](./06-Mermaid-다이어그램-및-YouTube-임베드.html)
7. [2.7 오프라인 8종 벡터 차트 (`chart`/`graph`) & 접기 아코디언 (`:::collapse`)](./07-오프라인-차트-및-접기-아코디언.md)

---

[← 문법 홈](../index.md) | [기본 문법 보기](../standard/index.md) | [다음: 2.1 이미지 크기 · 배치 →](./01-이미지-크기-배치.md)

</div>
</section>
