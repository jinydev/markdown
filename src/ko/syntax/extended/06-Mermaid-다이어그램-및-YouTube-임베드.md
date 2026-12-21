---
title: 2.6 오프라인 Mermaid 다이어그램 & YouTube 동영상 임베드
version: MarkSketch v1.0.3
---

[홈](../../index.md) > [문법](../index.md) > [확장 문법 (Markdown2)](./index.md) > **2.6 Mermaid 다이어그램 & YouTube 임베드**

# 2.6 오프라인 Mermaid 다이어그램 (6종) & YouTube 동영상 임베드

기술 문서와 강의 교안을 작성할 때 아키텍처 다이어그램과 참고 영상은 필수입니다. MarkSketch는 **외부 인터넷이나 CDN 없이 100% 오프라인으로 렌더링되는 Pure-Swift Mermaid 벡터 엔진**과, **문서 본문 및 슬라이드 발표에서 바로 재생되는 YouTube 임베드**를 기본 내장했습니다.

---

## 1. 오프라인 Pure-Swift Mermaid 벡터 다이어그램 (6종)

별도의 JavaScript CDN이나 인터넷 연결 없이 ` ```mermaid ` 코드 블록을 작성하면 MarkSketch 코어 엔진이 선명한 벡터 SVG 다이어그램으로 즉시 렌더링합니다.

### 지원하는 6가지 다이어그램 유형

#### ① 플로우차트 (`flowchart TD` / `flowchart LR`)
업무 프로세스, 분기 로직, 시스템 파이프라인을 노드와 화살표로 표현합니다.

````markdown
```mermaid
flowchart TD
    A[마크다운 작성] --> B{발표가 필요한가?}
    B -->|예| C[16:9 슬라이드 발표 ⌥⌘P]
    B -->|아니오| D[PDF · HTML 내보내기]
    C --> E[슬라이드별 MP4 녹화 & 병합]
```
````

#### ② 시퀀스 다이어그램 (`sequenceDiagram`)
클라이언트·서버·데이터베이스 간 요청과 응답 순서를 시간 축으로 시각화합니다.

````markdown
```mermaid
sequenceDiagram
    participant User as 작성자
    participant App as MarkSketch
    participant Disk as 로컬 폴더
    User->>App: Preview 직접 편집
    App->>Disk: 순수 .md 자동 저장
    User->>App: 강의 판서 (⌥⌘D)
    App->>Disk: 비파괴 .mkink 저장
```
````

#### ③ 상태 다이어그램 (`stateDiagram-v2`)
문서·작업·주문 등의 상태 전이를 직관적으로 정리합니다.

````markdown
```mermaid
stateDiagram-v2
    [*] --> 초안작성
    초안작성 --> 검토중
    검토중 --> 발행완료
    검토중 --> 초안작성
    발행완료 --> [*]
```
````

#### ④ 마인드맵 (`mindmap`)
강의 커리큘럼이나 브레인스토밍 아이디어를 계층적 가지로 펼칩니다.

````markdown
```mermaid
mindmap
  root((MarkSketch))
    편집
      Preview 직접 편집
      멀티 문서 탭
    강의
      스크롤 연동 판서
      슬라이드 발표
      MP4 녹화 스튜디오
    시각화
      오프라인 Mermaid
      YouTube 임베드
```
````

#### ⑤ 파이 차트 (`pie`)
비율이나 구성비를 한눈에 보는 원형 차트로 렌더링합니다.

````markdown
```mermaid
pie title 강의 자료 구성 비율
    "핵심 개념 설명" : 45
    "실습 코드 예제" : 35
    "질의응답 및 정리" : 20
```
````

#### ⑥ ER 다이어그램 (`erDiagram`)
데이터베이스 테이블과 엔티티 관계를 구조화해 표현합니다.

````markdown
```mermaid
erDiagram
    WORKSPACE ||--o{ DOCUMENT : contains
    DOCUMENT ||--o| MKINK : annotates
    DOCUMENT ||--o{ SLIDE_CLIP : records
```
````

### Preview 인라인 편집 & 내보내기 보존
- **Preview 즉시 편집**: 렌더링된 다이어그램 위에 마우스를 올리면 우측 상단에 **편집** 버튼이 나타나며, 클릭 즉시 원본 Mermaid 코드를 수정하고 결과를 바로 확인할 수 있습니다.
- **오프라인 HTML · PDF 내보내기**: 단독 HTML(`⇧⌘E`), 문서 PDF(`⇧⌘P`), 16:9 슬라이드 PDF로 내보낼 때도 외부 네트워크 없이 벡터 SVG 그대로 선명하게 포함됩니다.

---

## 2. YouTube 동영상 임베드 & 문서·슬라이드 인라인 재생

강의 참고 영상이나 데모 클립을 마크다운 문서에 자연스럽게 삽입하고, 별도 브라우저로 나가지 않고 **문서 본문과 16:9 슬라이드 발표 화면 안에서 바로 재생**할 수 있습니다.

### 빠른 삽입 대화상자 (`▶` 버튼 · `서식 → YouTube 동영상 삽입...`)
1. 상단 서식 툴바의 **`▶` (YouTube 삽입)** 버튼, 메뉴 **서식 → YouTube 동영상 삽입...**, 또는 커맨드 팔레트(`⇧⌘K`)에서 실행합니다.
2. 클립보드에 YouTube 링크가 복사되어 있으면 URL 입력란에 **자동으로 채워집니다**.
3. 선택적으로 표시 제목과 **시작 시간(`?t=90`, `1m30s` 등)**을 지정해 삽입하면 문서에 깔끔한 16:9 포스터 카드가 생성됩니다.

### 지원하는 3가지 마크다운 문법

#### ① 표준 이미지 문법 `![]()` 자동 인식 (권장 · `v1.0.4`)
일반 마크다운 이미지 삽입 문법 그대로 `![]()` 안에 YouTube 링크를 넣으면 자동으로 16:9 포스터 플레이어 카드가 삽입되며, Preview 직접 편집 중 입력·붙여넣기해도 즉시 변환되어 클릭 한 번으로 바로 재생할 수 있습니다.

```markdown
![](https://youtu.be/dQw4w9WgXcQ)
![시스템 아키텍처 핵심 데모](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
```

#### ② 기존 MarkSketch 지시어 문법 (하위 호환)
```markdown
@[youtube](https://youtu.be/dQw4w9WgXcQ)
@[youtube: 시스템 아키텍처 핵심 데모](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
@youtube(https://youtu.be/dQw4w9WgXcQ)
```

#### ③ 표준 HTML `<iframe>` 임베드
```html
<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" title="YouTube video"></iframe>
```

### 프라이버시 인라인 재생 & GitHub 호환 자동 변환
- **문서·슬라이드 인라인 재생**: 16:9 포스터 카드를 클릭하면 프라이버시 강화 도메인(`youtube-nocookie.com`)으로 문서 안 또는 16:9 슬라이드 발표 화면 안에서 즉시 재생됩니다.
- **GitHub 호환 표준 마크다운 자동 변환**: **파일 → 내보내기 → GitHub 호환 표준 마크다운 (`.md`)**을 실행하면 YouTube 임베드가 GitHub README에서도 바로 클릭해 볼 수 있는 썸네일 링크 형식으로 자동 변환됩니다.

```markdown
[![시스템 아키텍처 핵심 데모](https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg)](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
```

---

[← 이전: 2.5 형광펜 · 수식 · Frontmatter · 호환](./05-형광펜-수식-Frontmatter-호환.md) | [확장 문법 개요](./index.md) | [다음: 특화 판서 기능 (.mkink) →](../../annotation/index.md)
