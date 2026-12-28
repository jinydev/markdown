---
title: 6.2 스크롤·확대 연동 및 .mkink 비파괴 저장
section: 사용자 매뉴얼
version: MarkSketch v1.1.0
---

# 6.2 스크롤·확대 연동 및 `.mkink` 비파괴 저장

{% include manual_figure.html lang="ko" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. 문서 좌표계 1:1 스크롤 · 확대 연동

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_ink_annotation.jpg' | relative_url }}" alt="1. 문서 좌표계 1:1 스크롤 · 확대 연동" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

일반적인 화면 판서 도구는 모니터 위에 투명 창을 덮어씌우는 방식이라, 문서를 조금만 스크롤하거나 확대하면 필기가 글자에서 벗어나 버립니다.

MarkSketch의 판서 레이어는 **마크다운 렌더링 문서의 내부 좌표계에 직접 결합**되어 있습니다.
- **스크롤 연동**: 문서를 위아래로 자유롭게 스크롤해도 밑줄, 화살표, 텍스트 메모가 해당 문장과 코드 위치에 정확히 붙어 함께 움직입니다.
- **확대·축소 연동**: 강의 중 글자를 키우거나 줄여도(macOS `⌘+`/`⌘-`/`⌘0`, Windows 줌 버튼/`Ctrl+0`, 모바일 핀치 줌) 판서가 동일한 비율과 위치로 선명하게 유지됩니다.
- **좌우 여백 확장 필기 & 와이드 프리뷰 (`v1.0.4` → `v1.1.0`)**:
  - 와이드 모니터·전체 화면에서 본문 가독 폭(`1020px`)을 넉넉하게 확장했으며, 본문 위뿐만 아니라 **문서 좌우 여백 전체가 필기 가능한 확장 영역**으로 자동 개방됩니다. 데스크톱(Windows · macOS), **iPad**, **Galaxy Tab**, **펼친 Galaxy Z Fold**처럼 좌우 여백이 넓은 화면에서는 본문 옆 여백에 주석·화살표·보충 필기를 자유롭게 작성할 수 있습니다.
  - 모든 좌표는 본문 좌상단 `(0, 0)` 원점 기준으로 저장(좌측 여백은 음수 `x`, 우측 여백은 본문 너비 초과 `x`)되므로 창 크기를 조절하거나 기기를 바꿔도 본문과 필기가 1:1 정렬됩니다.
  - 여백 필기가 포함된 문서를 **작은 창, iPhone, Galaxy 폰, 접힌 Z Fold**처럼 좁은 화면에서 열면 **가로 스크롤**이 자동 활성화되어 잘림 없이 전체 필기를 확인할 수 있으며, 여백 필기가 없는 일반 문서에서는 불필요한 가로 스크롤바가 생기지 않습니다.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 원본 비파괴 `.mkink` 사이드카 파일 저장

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. 원본 비파괴 .mkink 사이드카 파일 저장" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

원본 .md 문서는 한 글자도 건드리지 않고, 투명 벡터 판서 레이어만 별도 .mkink 사이드카 파일로 분리 저장해 스크롤과 1:1 고정됩니다.

MarkSketch는 판서 데이터를 마크다운 파일(`.md`) 내부에 섞어 넣지 않습니다.

```text
내_강의_프로젝트/
├── 01_아키텍처_소개.md        ← 순수 표준 마크다운 (판서로 절대 오염되지 않음)
├── 01_아키텍처_소개.mkink     ← 마크다운 판서 벡터 데이터 (v1)
├── 01_아키텍처_소개.pdf       ← 원본 PDF (읽기 전용 · v1.1.0)
├── 01_아키텍처_소개.pdf.mkink ← PDF 멀티페이지 판서 벡터 데이터 (v2 · 충돌 없음)
└── img/
    └── diagram.png
```

- **자동 저장 및 복원**: 판서를 그리거나 지우면 같은 폴더의 `<문서명>.mkink` 파일에 자동으로 저장되고, 다음에 문서를 다시 열 때 그대로 복원됩니다.
- **빈 파일 자동 정리**: 문서의 판서를 모두 지우면 불필요한 `.mkink` 파일이 디스크에서 자동으로 정리됩니다.
- **파일 이동 · 이름 변경 · 삭제 동반 처리**:
  - 모든 플랫폼에서 문서를 이동하거나 이름을 바꾸면 동반 `.mkink` 파일도 새 경로·이름에 맞춰 자동으로 함께 이동합니다.
  - 문서를 삭제할 때도 동반 `.mkink` 파일이 함께 안전하게 정리됩니다.
- **5대 플랫폼 클라우드 이어쓰기**: iCloud Drive, OneDrive, Google Drive, Git 폴더에 `.md`와 `.mkink`를 함께 두면 **iPad(Apple Pencil)나 갤럭시 탭(S-Pen)에서 필기한 내용을 Mac·Windows 데스크톱에서 그대로 열어 발표·PDF 출력**할 수 있습니다.
- **안전 폴백 저장**: 쓰기 권한이 제한된 단독 파일 열기 상황에서도 앱 내부 보안 저장소에 판서를 안전하게 보관합니다.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 판서 레이어 표시 / 숨김 토글 (`⌥⌘H`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_hero.jpg' | relative_url }}" alt="3. 판서 레이어 표시 / 숨김 토글 (⌥⌘H)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- 필기 데이터는 지우지 않고 그대로 보관한 채 **화면에서만 판서를 잠시 숨기거나 다시 표시**할 수 있습니다.
- **단축키**: **`⌥⌘H`** (또는 서식 툴바 판서 눈 아이콘, 메뉴 **보기 → 판서 레이어 표시**)
- 강의를 새로 시작할 때 판서를 숨긴 깨끗한 화면으로 설명을 시작하거나, 복습할 때 이전 판서를 다시 켜서 보여주는 용도로 매우 유용합니다.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 내장 Git과 `.mkink` 함께 쓰기

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. 내장 Git과 .mkink 함께 쓰기" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

내장 Git 패널(`⌃⌘3`)에서 새 저장소를 초기화할 때 **`.mkink` 판서 파일 제외(`.gitignore`)** 옵션을 선택할 수 있습니다.
- **개인 필기용(제외 권장)**: `.gitignore`에 `*.mkink`를 추가해 팀 Git 저장소에는 순수 `.md` 원고만 커밋합니다.
- **강의 교안·팀 공유용(추적 권장)**: `.mkink`를 Git으로 함께 추적하면 강의 판서 변경 이력까지 커밋·복원하고 여러 기기에서 동기화할 수 있습니다.

---

[← 이전: 6.1 판서 시작 및 8종 벡터 도구](./01-판서시작-및-도구8종.md) | [매뉴얼 홈](../index.md) | [다음: 6.3 강의 활용 및 PDF 내보내기 →](./03-강의활용-및-PDF내보내기.md)

</div>
</section>
