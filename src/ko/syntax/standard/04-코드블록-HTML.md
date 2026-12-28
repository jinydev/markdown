---
title: 1.4 코드 블록 · Raw HTML
version: MarkSketch v1.0.3
---

# 1.4 코드 블록 · Raw HTML

<section class="ms-doc-section" markdown="1">
## 1. 펜스 코드 블록 (Fenced Code Blocks) — 완전 지원

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="1. 펜스 코드 블록 (Fenced Code Blocks) — 완전 지원" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

백틱 3개(```` ``` ````) 또는 물결표 3개(`~~~`)로 코드를 감쌉니다. 여는 줄 뒤에 언어 이름(`swift`, `python`, `javascript`, `typescript`, `bash`, `json`, `html`, `css`, `sql` 등)을 적으면 **오프라인 구문 하이라이팅**과 언어 배지가 적용됩니다.

````markdown
```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```
````

**실제 렌더링 결과:**

```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```

- **단축키**: `⌥⌘K` (서식 툴바 코드 블록 아이콘)
- **코드 블록 접기**: 라인 번호 모드(`⌥⌘L`)를 켜면 긴 코드 블록 왼쪽의 `-`/`+` 버튼으로 코드 블록만 접어 둘 수 있습니다.
- **참고**: 공백 4칸 들여쓰기 코드 블록은 지원하지 않으므로 항상 펜스 코드 블록(```` ``` ````)을 사용해 주세요.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Raw HTML 인라인 및 블록 — 완전 지원 (XSS 자동 보호)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. Raw HTML 인라인 및 블록 — 완전 지원 (XSS 자동 보호)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

표준 마크다운만으로 표현하기 어려운 `<kbd>`, `<u>`, `<sup>`, `<sub>`, `<details>`, `<summary>` 같은 HTML 태그를 본문에 직접 작성할 수 있습니다.

MarkSketch는 렌더링 전에 `<script>` 태그, `onclick=`/`onerror=` 같은 이벤트 핸들러, `javascript:` URL을 자동으로 제거(Sanitizing)하여 안전하게 표시합니다.

```markdown
저장 단축키는 <kbd>⌘</kbd> + <kbd>S</kbd> 이며, 물의 화학식은 H<sub>2</sub>O, 2<sup>10</sup> = 1024 입니다.

<details>
<summary>펼쳐서 추가 설명 보기</summary>
HTML details 블록도 Preview와 HTML/PDF 내보내기에서 그대로 동작합니다.
</details>
```

**실제 렌더링 결과:**

저장 단축키는 <kbd>⌘</kbd> + <kbd>S</kbd> 이며, 물의 화학식은 H<sub>2</sub>O, 2<sup>10</sup> = 1024 입니다.

<details>
<summary>펼쳐서 추가 설명 보기</summary>
HTML details 블록도 Preview와 HTML/PDF 내보내기에서 그대로 동작합니다.
</details>

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 다음 단계: MarkSketch 확장 문법 (Markdown2)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="다음 단계: MarkSketch 확장 문법 (Markdown2)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

표준 마크다운의 한계(이미지 크기·정렬·비율, 좌우 다단 레이아웃, 콜아웃 강조 박스, 문서 분할·결합, 형광펜, 수식, YAML Frontmatter)를 해결하는 MarkSketch만의 고유 문법은 **[줄기 2: 확장 문법 (Markdown2)](../extended/index.md)**에서 자세히 확인하세요.

---

[← 이전: 1.3 링크 · 이미지 · 표](./03-링크-이미지-표.md) | [문법 홈](../index.md) | [다음: 2. 확장 문법(Markdown2) 개요 →](../extended/index.md)

</div>
</section>
