---
title: 4.2 Finder Quick Look · 우클릭 새 문서 · 기본 앱 통합
section: 사용자 매뉴얼
version: MarkSketch v1.0.3
---

# 4.2 Finder Quick Look · 우클릭 새 문서 · OS 통합

MarkSketch는 운영체제와 깊숙이 결합된 순수 네이티브 앱입니다. 앱을 직접 실행하지 않은 상태에서도 **Finder · Windows 탐색기 · iOS 파일 앱**에서 마크다운 문서를 곧바로 미리 보고 생성하고 열어 편집할 수 있습니다.

---

{% include manual_figure.html lang="ko" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. macOS Finder Quick Look (`Space` 키 즉시 미리보기)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="1. macOS Finder Quick Look (Space 키 즉시 미리보기)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

macOS Finder에서 .md 파일을 선택하고 Space 키만 누르면 앱을 켜지 않고도 Markdown2·차트·Mermaid·.mkink 판서까지 즉시 미리 봅니다.

macOS 기본 Finder는 `.md` 파일에서 `Space`를 누르면 꾸밈없는 일반 텍스트 원문만 보여 줍니다. MarkSketch의 Quick Look 확장을 켜면 Finder가 즉시 고품질 마크다운 뷰어로 변신합니다.

</div>

<article class="ms-doc-article" markdown="1">
### Finder에서 그대로 보이는 요소들

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="Finder에서 그대로 보이는 요소들" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **표준 마크다운 + Markdown2 확장 문법**: 다단 카드(`:::columns`), 콜아웃 강조 박스, 이미지 크기/정렬, KaTeX 수식까지 그대로 렌더링됩니다.
- **100% 오프라인 Mermaid 다이어그램**: 코드 덩어리가 아니라 완성된 벡터 SVG 다이어그램으로 보입니다.
- **동반 `.mkink` 강의 판서 오버레이**: 해당 문서에 그려 둔 형광펜·화살표 필기까지 Finder 미리보기 화면에 함께 표시됩니다.
- **시스템 라이트/다크 모드 자동 적응**: macOS 시스템 외관에 맞춰 자동으로 눈이 편한 테마로 렌더링됩니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 활성화 방법

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="활성화 방법" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- MarkSketch를 1회 실행하면 시스템에 자동 등록됩니다. 만약 Finder에서 기존 텍스트 미리보기가 계속 뜬다면 **macOS 시스템 설정 → 일반 → 로그인 항목 및 확장 프로그램 → 훑어보기(Quick Look)** 에서 **MarkSketch** 스위치가 켜져 있는지 확인해 주세요.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Finder 폴더 우클릭 「새 마크다운 문서」 & 기본 앱 등록

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="2. Finder 폴더 우클릭 「새 마크다운 문서」 & 기본 앱 등록" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 마크다운(`.md`) 기본 편집기로 원클릭 지정

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="마크다운(.md) 기본 편집기로 원클릭 지정" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. MarkSketch에서 **`⌘,` (환경 설정) → Finder · 기본 앱** 탭을 엽니다.
2. **「MarkSketch를 .md 기본 앱으로 설정」** 버튼을 클릭하면, 앞으로 Finder에서 아무 `.md` 파일이나 더블클릭할 때 즉시 MarkSketch로 열립니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Finder 폴더에서 우클릭으로 새 `.md` 파일 바로 만들기

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Finder 폴더에서 우클릭으로 새 .md 파일 바로 만들기" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- macOS 서비스(Services) 연동을 통해 Finder의 원하는 폴더 위에서 **마우스 우클릭 → 서비스 → `New Markdown Document (MarkSketch)`** 를 선택하면 해당 폴더에 새 `.md` 파일이 생성되고 즉시 MarkSketch 편집창이 열립니다.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Windows 탐색기 & 모바일 파일 앱 통합

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="3. Windows 탐색기 & 모바일 파일 앱 통합" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Windows 10/11 (Microsoft Store)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows 10/11 (Microsoft Store)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 공식 MSIX 패키지 설치와 동시에 `.md` · `.markdown` · `.mkd` 파일 연결이 자동 등록되어 탐색기에서 더블클릭으로 즉시 열립니다.
- `%OneDrive%\MarkSketch` 폴더를 자동 감지해 바로 작업 영역으로 연결할 수 있습니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad · iPhone 파일 앱 & Android 파일 관리자

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · iPhone 파일 앱 & Android 파일 관리자" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- iOS/iPadOS **파일 앱(Files)** 이나 Android 파일 탐색기에서 `.md` 파일을 탭하거나 **"MarkSketch로 열기"** 를 선택하면 원본 경로 그대로 MarkSketch가 열려 즉시 편집·저장할 수 있습니다.

[← 이전: 4.1 커맨드 팔레트 & 전체 검색](./01-커맨드팔레트-및-전체검색.md) | [매뉴얼 홈](../index.md) | [다음: 4.3 환경 설정 · 8개국어 · 전체 단축키 →](../03-환경설정-및-단축키.md)

</div>
</div>
</article>
</section>
