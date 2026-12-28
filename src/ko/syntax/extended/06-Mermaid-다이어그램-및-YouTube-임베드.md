---
title: 2.6 오프라인 Mermaid 다이어그램 & 통합 ![]() 미디어 임베드 (YouTube · 동영상 · 오디오)
version: MarkSketch v1.1.1
---

# 2.6 오프라인 Mermaid 다이어그램 (6종) & 통합 `![]()` 미디어 임베드 (YouTube · MP4 · MP3)

기술 문서와 강의 교안을 작성할 때 아키텍처 다이어그램과 참고 영상·음성 자료는 필수입니다. MarkSketch는 **외부 인터넷이나 CDN 없이 100% 오프라인으로 렌더링되는 Pure Native Mermaid 벡터 엔진**과, **표준 `![]()` 문법 하나로 이미지·YouTube·동영상(MP4)·오디오(MP3)를 모두 인라인 재생하는 통합 미디어 임베드**를 기본 내장했습니다.

<section class="ms-doc-section" markdown="1">
## 1. 오프라인 Pure-Swift Mermaid 벡터 다이어그램 (6종)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="1. 오프라인 Pure-Swift Mermaid 벡터 다이어그램 (6종)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

별도의 JavaScript CDN이나 인터넷 연결 없이 ` ```mermaid ` 코드 블록을 작성하면 MarkSketch 코어 엔진이 선명한 벡터 SVG 다이어그램으로 즉시 렌더링합니다.

</div>

<article class="ms-doc-article" markdown="1">
### 지원하는 6가지 다이어그램 유형

<div class="ms-doc-article-wide" markdown="1">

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

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Preview 인라인 편집 & 내보내기 보존

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="Preview 인라인 편집 & 내보내기 보존" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview 즉시 편집**: 렌더링된 다이어그램 위에 마우스를 올리면 우측 상단에 **편집** 버튼이 나타나며, 클릭 즉시 원본 Mermaid 코드를 수정하고 결과를 바로 확인할 수 있습니다.
- **오프라인 HTML · PDF 내보내기**: 단독 HTML(`⇧⌘E`), 문서 PDF(`⇧⌘P`), 16:9 슬라이드 PDF로 내보낼 때도 외부 네트워크 없이 벡터 SVG 그대로 선명하게 포함됩니다.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 통합 `![]()` 미디어 임베드 — YouTube · 동영상(MP4) · 오디오(MP3) (`v1.1.1`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="2. 통합 ![]() 미디어 임베드 — YouTube · 동영상(MP4) · 오디오(MP3) (v1.1.1)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

`v1.1.1`부터 별도의 특수 문법을 외울 필요 없이 **표준 마크다운 이미지 문법 `![]()` 하나로 이미지, YouTube 링크, 외부/로컬 동영상, 외부/로컬 오디오를 모두 임베드**할 수 있습니다 *(macOS · Windows · iOS · Android 전 플랫폼 지원)*.

</div>

<article class="ms-doc-article" markdown="1">
### 한 문법으로 통일되는 4종 미디어

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- ① 표준 이미지 -->
![아키텍처 다이어그램](./img/architecture.png)

<!-- ② YouTube 동영상 (16:9 포스터 카드 → 인라인 재생) -->
![](https://youtu.be/dQw4w9WgXcQ)
![시스템 아키텍처 핵심 데모](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)

<!-- ③ 로컬 / 외부 동영상 (네이티브 HTML5 <video> 플레이어 + 로컬 Byte-Range 스트리밍) -->
![강의 데모 클립](./videos/demo.mp4)
![발표 녹화본](https://example.com/lecture.webm)

<!-- ④ 로컬 / 외부 오디오 (네이티브 HTML5 <audio> 플레이어 + 로컬 Byte-Range 스트리밍) -->
![영어 발음 해설](./audio/pronunciation.mp3)
![세미나 음성 녹음](./audio/session01.m4a)
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 지원하는 미디어 확장자 및 로컬 스트리밍

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="지원하는 미디어 확장자 및 로컬 스트리밍" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **동영상 (`<video controls>`)**: `.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv` (외부 `https://` URL 및 로컬 상대경로 `./videos/...` 모두 지원)
- **오디오 (`<audio controls>`)**: `.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus` (외부 URL 및 로컬 상대경로 `./audio/...` 모두 지원)
- **로컬 Byte-Range 스트리밍**: 로컬 동영상·오디오 파일을 재생할 때 HTTP `206 Partial Content` Byte-Range 스트리밍으로 공급하므로, **대용량 MP4·MP3에서도 구간 탐색(시크 바 이동)과 즉시 재생이 끊김 없이 매끄럽게 동작**합니다.
- **Preview & 16:9 슬라이드 발표 인라인 재생**: 별도 플레이어 앱이나 브라우저로 전환하지 않고 문서 본문과 16:9 발표 화면 안에서 바로 재생할 수 있습니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 빠른 삽입 대화상자 (`▶` 버튼 · `서식 → YouTube 동영상 삽입...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="빠른 삽입 대화상자 (▶ 버튼 · 서식 → YouTube 동영상 삽입...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. 상단 서식 툴바의 **`▶` (YouTube 삽입)** 버튼, 메뉴 **서식 → YouTube 동영상 삽입...**, 또는 커맨드 팔레트(`⇧⌘K`)에서 실행합니다.
2. 클립보드에 YouTube 링크가 복사되어 있으면 URL 입력란에 **자동으로 채워집니다**.
3. 선택적으로 표시 제목과 **시작 시간(`?t=90`, `1m30s` 등)**을 지정해 삽입하면 문서에 깔끔한 16:9 포스터 카드가 생성됩니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 기존 하위 호환 문법

<div class="ms-doc-article-wide" markdown="1">

```markdown
@[youtube](https://youtu.be/dQw4w9WgXcQ)
@[youtube: 시스템 아키텍처 핵심 데모](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
@youtube(https://youtu.be/dQw4w9WgXcQ)
```

```html
<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" title="YouTube video"></iframe>
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 프라이버시 인라인 재생 & GitHub 호환 자동 변환

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="프라이버시 인라인 재생 & GitHub 호환 자동 변환" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **문서·슬라이드 인라인 재생**: YouTube 16:9 포스터 카드를 클릭하면 프라이버시 강화 도메인(`youtube-nocookie.com`)으로 문서 안 또는 16:9 슬라이드 발표 화면 안에서 즉시 재생됩니다.
- **GitHub 호환 표준 마크다운 자동 변환**: **파일 → 내보내기 → GitHub 호환 표준 마크다운 (`.md`)**을 실행하면 YouTube 임베드는 클릭 가능한 썸네일 링크로, 동영상/오디오 임베드는 호환 링크 형식으로 자동 정리됩니다.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
[![시스템 아키텍처 핵심 데모](https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg)](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
```

[← 이전: 2.5 형광펜 · 수식 · Frontmatter · 호환](./05-형광펜-수식-Frontmatter-호환.md) | [확장 문법 개요](./index.md) | [다음: 2.7 오프라인 8종 벡터 차트 & 접기 아코디언 →](./07-오프라인-차트-및-접기-아코디언.md)

</div>
</article>
</section>
