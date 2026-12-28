---
title: 6.5 PDF 읽기 · .pdf.mkink 멀티페이지 판서 · 16:9 PDF 발표
section: 사용자 매뉴얼
version: MarkSketch v1.1.0
---

# 6.5 PDF 읽기 전용 뷰어 · `.pdf.mkink` 멀티페이지 판서 · 16:9 PDF 발표 (`v1.1.0`)

MarkSketch **v1.1.0** (macOS · Windows · iPadOS/iOS · Android 전 4대 플랫폼)부터는 프로젝트 폴더 안의 **논문·교재·발표 자료 `.pdf` 파일**을 외부 뷰어로 전환하지 않고 앱 안에서 바로 열어 읽고, **원본 PDF를 전혀 수정하지 않는 비파괴 `.pdf.mkink` 멀티페이지 판서**와 **16:9 PDF 프레젠테이션 발표**까지 하나의 워크플로우로 이어갈 수 있습니다.

> **설계 원칙 (읽기 전용 · 원본 보호)**: MarkSketch의 핵심은 마크다운 저작 스튜디오입니다. 따라서 PDF 편집 기능(텍스트 삭제·페이지 병합 등)은 제공하지 않으며, **원본 `.pdf` 파일은 절대 수정하지 않고 읽기 전용으로 안전하게 보호**합니다. 모든 밑줄·형광펜·메모는 별도 사이드카 파일(`.pdf.mkink`)에 벡터로 저장됩니다.

<section class="ms-doc-section" markdown="1">
## 1. PDF 파일 열기 및 읽기 전용 뷰어

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="1. PDF 파일 열기 및 읽기 전용 뷰어" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### PDF를 여는 4가지 방법

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="PDF를 여는 4가지 방법" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **작업 영역 탐색기**: 왼쪽 파일 트리에서 `.pdf` 파일(빨간 PDF 배지 아이콘)을 클릭해 바로 열기
2. **마크다운 문서 내부 링크**: 강의 노트 `.md` 안에 `[참고 논문](./papers/paper01.pdf)`처럼 작성된 상대 경로 링크 클릭
3. **열기 단축키 (`⌘O` / `Ctrl+O`)**: 파일 선택 대화상자에서 `.pdf` 파일 선택
4. **OS 파일 관리자 열기**: macOS Finder · Windows 탐색기 · iOS/iPadOS 파일 앱 · Android 파일 관리자에서 연결 프로그램으로 MarkSketch 선택 *(데스크톱 단독 `.pdf` 열기 시 해당 폴더를 작업 영역에 자동 등록할지 1회 제안)*

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### PDF 전용 상단 컨트롤 바 (8개 국어 실시간 지원)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_06_ai_global.jpg' | relative_url }}" alt="PDF 전용 상단 컨트롤 바 (8개 국어 실시간 지원)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **읽기 전용 배지 (`읽기 전용`)**: PDF 탭에서는 마크다운 서식 툴바와 `Code`/`분할` 모드가 자동으로 숨겨지고 편집 잠금이 강제됩니다.
- **페이지 이동 (`◀ 현재 / 전체 ▶`)**: 연속 스크롤 또는 버튼으로 원하는 페이지로 즉시 이동합니다.
- **목차 (`목차` · macOS · iPad/iPhone · Android)**: PDF 내장 아웃라인(북마크 트리)을 팝오버로 열어 논문 장·절로 1클릭 점프합니다.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **문서 내 검색 (`⌘F` · macOS · iPad/iPhone)**: PDF 본문 텍스트를 검색해 일치 위치로 바로 이동합니다.
- **배율 조절 (`-` · `%` · `+` · `맞춤`)**: 페이지 확대·축소 및 창 너비 맞춤을 지원합니다.
- **판서 포함 PDF 사본 내보내기 (`⇪`)**: 원본 PDF는 건드리지 않고, 현재 `.pdf.mkink` 판서가 합쳐진 별도 배포용 사본(`<파일명>_annotated.pdf`)을 저장합니다.
- **외부 앱에서 열기 (`↗`)**: 시스템 기본 PDF 뷰어(미리보기·Edge·Acrobat 등)로 즉시 넘길 수 있습니다.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 원본 비파괴 `.pdf.mkink` v2 멀티페이지 판서

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. 원본 비파괴 .pdf.mkink v2 멀티페이지 판서" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

원본 PDF 파일을 훼손하지 않고 페이지별 벡터 필기를 .pdf.mkink 사이드카에 분리 저장해 4대 플랫폼에서 100% 그대로 이어서 봅니다.

마크다운 문서는 단일 스크롤 페이지이므로 `<문서명>.mkink`(v1)를 사용하지만, PDF는 여러 페이지로 구성되고 같은 폴더에 동일한 이름의 `.md`와 `.pdf`가 공존할 수 있습니다. 이를 깔끔하게 분리하기 위해 **`.pdf.mkink` v2 포맷**을 도입했습니다.

```text
연구_세미나_프로젝트/
├── 01_논문요약.md            ← 마크다운 문서
├── 01_논문요약.mkink         ← 마크다운용 판서 (v1)
├── 01_논문요약.pdf           ← 원본 PDF (절대 수정되지 않음)
└── 01_논문요약.pdf.mkink     ← PDF용 멀티페이지 판서 (v2 · 충돌 없음!)
```

</div>

<article class="ms-doc-article" markdown="1">
### `.pdf.mkink` v2의 핵심 특징

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt=".pdf.mkink v2의 핵심 특징" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **페이지별 정규화 좌표 (`0.0 ~ 1.0`)**: 각 페이지(`"0"`, `"1"`, `"2"` ...)의 좌상단 원점 기준 비율 좌표로 벡터 획을 저장합니다. 화면 해상도나 줌 배율을 바꿔도, **macOS · Windows · iPad · iPhone · Android 5대 기기 사이에서 파일을 공유해도 밑줄·형광펜 위치가 1px 오차 없이 정렬**됩니다.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **스타일러스 전용 판서 & 8종 벡터 도구**: iPad **Apple Pencil**, Galaxy Tab **S-Pen**, Windows **Surface Pen** 전용 모드를 그대로 지원하며, 상단 **`판서`** 버튼을 누르면 기존 판서 툴바(펜 · Multiply 블렌딩 형광펜 · 직선 · 화살표 · 사각형 · 타원 · 텍스트 메모 · 지우개, `Shift` 직각/수평 스냅, 실행 취소/다시 실행/전체 삭제)를 그대로 사용할 수 있습니다.
- **자동 저장 & 파일 관리 동기화**: 필기 즉시 `.pdf.mkink`에 자동 저장되며, 작업 영역에서 PDF 파일의 이름을 변경·이동·삭제할 때 동반 `.pdf.mkink` 파일도 함께 처리됩니다. 모든 판서를 지우면 빈 `.pdf.mkink` 파일은 자동으로 정리됩니다.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 16:9 PDF 프레젠테이션 모드 (`⌥⌘P` / `발표`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="3. 16:9 PDF 프레젠테이션 모드 (⌥⌘P / 발표)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

PDF 프레젠테이션 모드에서는 문서 가로폭에 맞춰 선명하게 확대되며 상하 스크롤과 라이브 판서가 동시에 동작합니다.

논문 세미나, PDF 교재 강의, 슬라이드 PDF 발표를 위해 PDF에서도 마크다운과 동일한 **16:9 프레젠테이션 스튜디오**를 바로 실행할 수 있습니다.

</div>

<article class="ms-doc-article" markdown="1">
### 1페이지 = 1슬라이드 & 스마트 가로폭 맞춤 스크롤

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="1페이지 = 1슬라이드 & 스마트 가로폭 맞춤 스크롤" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **세로형 문서(A4 논문 · 2단 논문 · 교재 PDF)**: 16:9 화면에서 글자가 작아지지 않도록 **페이지 가로폭에 100% 맞춰 크게 확대**하고, 트랙패드·마우스 휠·`↑`/`↓` 키로 **부드럽게 상하 스크롤**하며 설명할 수 있습니다.
- **가로형 슬라이드 PDF (16:9 발표 자료)**: 화면에 빈틈없이 중앙 맞춤으로 표시됩니다.
- **기존 `.pdf.mkink` 판서 자동 표시 + 라이브 판서 레이어**: 미리 준비해 둔 `.pdf.mkink` 밑줄·형광펜은 배경 레이어로 함께 스크롤되며, 발표 중 즉석으로 그리는 레이저 포인터·펜·형광펜·화살표도 스크롤 위치에 1:1로 연동됩니다.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **발표 스튜디오 도구 공유**:
  - **`←` / `→` · `Space`**: 이전/다음 페이지 이동 (현재 보던 PDF 페이지부터 즉시 시작)
  - **`G`**: 전체 페이지 썸네일 그리드에서 원하는 페이지로 즉시 점프
  - **`K`**: 독립 **칠판 · 화이트보드 · 모눈** 판서 모드 전환
  - **`R` / `M` (macOS)**: PDF 논문 발표 과정과 스크롤·라이브 판서·칠판까지 **1080p/4K MP4 강의 동영상**으로 녹화 및 병합

[← 이전: 6.4 16:9 슬라이드 발표 & MP4 녹화](./04-슬라이드-발표-및-강의-동영상-녹화.md) | [매뉴얼 홈](../index.md) | [다음: 7.1 내장 Git 저장소 초기화 · Diff →](../git/01-저장소초기화-및-변경관리.md)

</div>
</article>
</section>
