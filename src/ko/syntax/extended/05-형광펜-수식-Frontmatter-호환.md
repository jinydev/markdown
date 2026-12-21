---
title: 2.5 형광펜 · LaTeX 수식 · Frontmatter · GitHub 호환 변환
version: MarkSketch v1.0.3
---

[홈](../../index.md) > [문법](../index.md) > [확장 문법](./index.md) > **2.5 형광펜 · 수식 · Frontmatter · GitHub 호환**

# 2.5 형광펜 · LaTeX 수식 · Frontmatter · GitHub 호환 변환

## 1. 형광펜 강조 (`==text==`) — ✅ 완전 지원

문장에서 핵심 키워드나 암기 포인트를 노란 형광펜(`<mark>`)으로 강조할 때 양쪽을 `==`로 감쌉니다.

```markdown
MarkSketch는 ==Preview 직접 편집==과 ==Markdown2 확장 문법==을 함께 제공합니다.
```

**MarkSketch 렌더링 모습:**  
MarkSketch는 <mark>Preview 직접 편집</mark>과 <mark>Markdown2 확장 문법</mark>을 함께 제공합니다.

---

## 2. 수식 (LaTeX Math) — ✅ 완전 지원

인라인 수식은 `$...$`로, 독립 블록 수식은 `$$ ... $$`로 작성합니다.

```markdown
아인슈타인의 질량-에너지 등가 원리는 $E = mc^2$ 입니다.

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

**렌더링 결과:**

아인슈타인의 질량-에너지 등가 원리는 \(E = mc^2\) 입니다.

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

---

## 3. YAML Frontmatter (`--- ... ---`) — ✅ 완전 지원

문서 최상단 첫 줄에 `---`로 감싼 YAML 메타데이터를 작성하면, MarkSketch Preview에서는 **테두리 없는 은은한 회색 YAML 카드**로 깔끔하게 렌더링되며 라인 번호 모드(`⌥⌘L`)에서 접기/펼치기(`-`/`+`)를 지원합니다.

```markdown
---
title: MarkSketch 문서
author: MarkSketch
tags: [markdown2, macos]
---
```

- 하위 문서 포함(`![제목](./sub.md)`)이나 결합 내보내기(`⇧⌘M`) 시 하위 파일의 중복 Frontmatter는 자동으로 숨겨집니다.

---

## 4. GitHub 호환 표준 마크다운 자동 변환 (전 플랫폼 영구 무료)

MarkSketch 고유 확장 문법으로 작성한 문서를 GitHub `README.md`, Wiki, Notion 등 외부 플랫폼에 올릴 때는 **내보내기 → GitHub 호환 표준 마크다운 (`.md`)**을 실행하세요. **macOS · Windows · iPad · iPhone · Android 4개 플랫폼 모두** 영구 무료로 지원합니다.

### 항목별 자동 변환 규칙
- **확장 이미지** `![설명](./a.png){w=60% center caption="그림 1"}` → `<p align="center"><img src="./a.png" alt="설명" width="60%" /><br /><em>그림 1</em></p>`
- **다단 레이아웃** `:::columns{ratio=4:6 middle}` + `|||` → `<table width="100%"><tr><td width="40%" valign="middle">...</td><td width="60%" valign="middle">...</td></tr></table>`
- **콜아웃 강조 박스** `:::callout{tip title="팁"}` · 단축 `:::tip` → GitHub 공식 Alerts (`> [!TIP]`)
- **YouTube 동영상 임베드** `![](YouTube URL)` / `![제목](URL)` (기존 `@[youtube](URL)` 호환) → 클릭 가능한 썸네일 링크(`[![제목](썸네일)](URL)`)
- **하위 문서 포함** `![1장](./ch1.md)` *(macOS · iPadOS · Windows)* → 하위 파일 본문 자동 재귀 병합 (Flatten)

- 펜스 코드 블록(```` ``` ````) 안에 문서화 용도로 적어 둔 문법 예시는 변환하지 않고 원본 그대로 안전하게 보호합니다.
- 더 자세한 내보내기 규칙은 [문서 내보내기 (Export)](../../basic/04-문서-내보내기.md)를 참고하세요.

---

[← 이전: 2.4 모듈형 문서 분할 및 결합](./04-문서분할-및-인라인결합.md) | [확장 문법 개요](./index.md) | [다음: 2.6 Mermaid · YouTube 임베드 →](./06-Mermaid-다이어그램-및-YouTube-임베드.md)
