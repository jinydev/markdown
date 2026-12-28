---
title: 2.5 형광펜 · 오프라인 LaTeX→MathML 수식 · Frontmatter · GitHub 호환
version: MarkSketch v1.0.4
---

# 2.5 형광펜 · 오프라인 LaTeX→MathML 수식 · Frontmatter · GitHub 호환 변환

<section class="ms-doc-section" markdown="1">
## 1. 형광펜 강조 (`==text==`) — 완전 지원

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. 형광펜 강조 (==text==) — 완전 지원" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

문장에서 핵심 키워드나 암기 포인트를 노란 형광펜(`<mark>`)으로 강조할 때 양쪽을 `==`로 감쌉니다.

```markdown
MarkSketch는 ==Preview 직접 편집==과 ==Markdown2 확장 문법==을 함께 제공합니다.
```

**MarkSketch 렌더링 모습:**  
MarkSketch는 <mark>Preview 직접 편집</mark>과 <mark>Markdown2 확장 문법</mark>을 함께 제공합니다.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Zero-CDN 100% 오프라인 LaTeX → 네이티브 MathML Core 수식 (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="2. Zero-CDN 100% 오프라인 LaTeX → 네이티브 MathML Core 수식 (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

MarkSketch `v1.0.4`부터는 외부 CDN(KaTeX/MathJax)이나 인터넷 연결에 의존하지 않고, **macOS · iPad · iPhone · Windows · Android 전 4대 플랫폼에서 100% 오프라인으로 동작하는 내장 LaTeX → W3C MathML Core 변환 엔진**을 통합 제공합니다.

</div>

<article class="ms-doc-article" markdown="1">
### 왜 Zero-CDN 네이티브 MathML Core인가요?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="왜 Zero-CDN 네이티브 MathML Core인가요?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **완전 오프라인 · 제로 지연**: 비행기, 보안망, 오프라인 강의실에서도 수식이 0.001초 만에 브라우저 네이티브 수학 조판 엔진(WebKit / WebView2 / Chromium MathML Core)으로 선명하게 그려집니다.
- **서식 유지 복사 & 내보내기 보존**: Preview에서 `⌥⌘C`로 서식 복사하거나 단독 HTML · 문서 PDF · 16:9 슬라이드로 발표·내보내기 할 때도 외부 스크립트 없이 MathML 구조 그대로 선명하게 유지됩니다.
- **밑줄(`_`)·기울임 충돌 방지**: 수식 안의 다중 아래첨자(`y_{real,j}`, `z_{\text{ling}}^{(t)}`)가 마크다운 기울임(`_..._`)으로 오인되지 않도록 파서 단계에서 안전하게 보호합니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 기본 작성법 (`$...$` 인라인 · `$$...$$` 블록)

<div class="ms-doc-article-wide" markdown="1">

```markdown
아인슈타인의 질량-에너지 등가 원리는 $E = mc^2$ 이며,
강사 페르소나 프로필은 $\mathcal{P}_{\text{inst}}^{(t)} = (z_{\text{ling}}^{(t)}, z_{\text{pros}}^{(t)})$ 로 정의합니다.

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}, \qquad
\hat{\sigma}_{F_0}^{(u)} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \bar{x})^2}
$$
```

**렌더링 결과:**

아인슈타인의 질량-에너지 등가 원리는 \(E = mc^2\) 입니다.

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 오프라인 MathML 엔진 주요 지원 문법 (`v1.0.4`)

<div class="ms-doc-article-wide" markdown="1">

| 분류 | 지원 LaTeX 명령 예시 | 설명 |
| --- | --- | --- |
| **분수 · 제곱근** | `\frac{a}{b}`, `\dfrac{a}{b}`, `\sqrt{x}`, `\sqrt[n]{x}` | 중첩 분수 및 n제곱근 완벽 조판 |
| **위/아래 첨자** | `x^2`, `x_i`, `z_{\text{ling}}^{(t)}`, `A_{i,j}^{k}` | 다중 중첩 및 동시 위·아래 첨자(`msubsup`) |
| **대형 연산자** | `\sum_{i=1}^{n}`, `\prod`, `\int_{a}^{b}`, `\lim_{x \to 0}` | 블록 수식 상하 한계(`munderover`) 자동 배치 |
| **그리스 문자 · 기호** | `\alpha`~`\omega`, `\Gamma`~`\Omega`, `\infty`, `\pm`, `\le`, `\ge`, `\neq`, `\approx`, `\in`, `\subset`, `\to`, `\Rightarrow`, `\forall`, `\exists` | 논문·공학 표준 수학 기호 전체 |
| **서체 · 텍스트** | `\mathbb{R}`, `\mathcal{D}`, `\mathrm{d}`, `\mathbf{x}`, `\text{한글/영문}` | 칠판체·필기체·정체·다국어 텍스트 혼합 |
| **장식 기호 (Accents)** | `\hat{\sigma}`, `\bar{x}`, `\vec{v}`, `\tilde{y}`, `\dot{x}` | 머리 장식 기호(`mover`) 정밀 정렬 |
| **행렬 · 괄호** | `\begin{pmatrix}...\end{pmatrix}`, `bmatrix`, `vmatrix`, `cases`, `\left( ... 

ight)` | 행렬·연립 조건식 및 자동 크기 조절 괄호 |

> **작성 팁**: 금액 표시처럼 일반 텍스트에서 달러 기호(`$10`, `$20`)를 쓸 때는 뒤에 공백을 두거나 `\$`로 이스케이프하면 수식으로 오인되지 않습니다. 코드 블록(```` ``` ````) 내부의 `$`는 자동으로 그대로 유지됩니다.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. YAML Frontmatter (`--- ... ---`) — 완전 지원

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="3. YAML Frontmatter (--- ... ---) — 완전 지원" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

문서 최상단 첫 줄에 `---`로 감싼 YAML 메타데이터를 작성하면, MarkSketch Preview에서는 **테두리 없는 은은한 회색 YAML 카드**로 깔끔하게 렌더링되며 라인 번호 모드(`⌥⌘L`)에서 접기/펼치기(`-`/`+`)를 지원합니다.

```markdown
---
title: MarkSketch 문서
author: MarkSketch
tags: [markdown2, macos]
---
```

- 하위 문서 포함(`![제목](./sub.md)`)이나 결합 내보내기(`⇧⌘M`) 시 하위 파일의 중복 Frontmatter는 자동으로 숨겨집니다.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. GitHub 호환 표준 마크다운 자동 변환 (전 플랫폼 영구 무료)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. GitHub 호환 표준 마크다운 자동 변환 (전 플랫폼 영구 무료)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

MarkSketch 고유 확장 문법으로 작성한 문서를 GitHub `README.md`, Wiki, Notion 등 외부 플랫폼에 올릴 때는 **내보내기 → GitHub 호환 표준 마크다운 (`.md`)**을 실행하세요. **macOS · Windows · iPad · iPhone · Android 전 플랫폼 모두** 영구 무료로 지원합니다.

</div>

<article class="ms-doc-article" markdown="1">
### 항목별 자동 변환 규칙

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="항목별 자동 변환 규칙" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **확장 이미지** `![설명](./a.png){w=60% center caption="그림 1"}` → `<p align="center"><img src="./a.png" alt="설명" width="60%" /><br /><em>그림 1</em></p>`
- **다단 레이아웃** `:::columns{ratio=4:6 middle}` + `|||` → `<table width="100%"><tr><td width="40%" valign="middle">...</td><td width="60%" valign="middle">...</td></tr></table>`
- **콜아웃 강조 박스** `:::callout{tip title="팁"}` · 단축 `:::tip` → GitHub 공식 Alerts (`> [!TIP]`)

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **YouTube 동영상 임베드** `![](YouTube URL)` / `![제목](URL)` (기존 `@[youtube](URL)` 호환) → 클릭 가능한 썸네일 링크(`[![제목](썸네일)](URL)`)
- **하위 문서 포함** `![1장](./ch1.md)` *(macOS · iPadOS · Windows)* → 하위 파일 본문 자동 재귀 병합 (Flatten)
- 펜스 코드 블록(```` ``` ````) 안에 문서화 용도로 적어 둔 문법 예시는 변환하지 않고 원본 그대로 안전하게 보호합니다.
- 더 자세한 내보내기 규칙은 [문서 내보내기 5종](../../start/export/01-문서-내보내기-5종.md)을 참고하세요.

[← 이전: 2.4 모듈형 문서 분할 및 결합](./04-문서분할-및-인라인결합.md) | [확장 문법 개요](./index.md) | [다음: 2.6 Mermaid · YouTube 임베드 →](./06-Mermaid-다이어그램-및-YouTube-임베드.md)

</div>
</article>
</section>
