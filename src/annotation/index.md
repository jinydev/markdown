---
title: MarkSketch 특화 판서 기능 (.mkink)
version: MarkSketch v1.0.3
---

[홈](../index.md) > **판서 기능 (`.mkink`)**

# MarkSketch 특화 판서 기능 (`.mkink`)

MarkSketch는 일반 마크다운 편집기에는 없는 **문서 좌표계 연동 벡터 판서 기능**을 기본 내장하고 있습니다.
강의 녹화, 온라인 세미나, 팀 코드 리뷰, 1:1 멘토링 중에 별도의 화면 판서 앱이나 슬라이드 변환 없이 **마크다운 문서 위에서 바로 필기하고 설명**할 수 있습니다.

<div class="my-4 p-3 p-md-4 bg-white border rounded-4 shadow-sm">
  <svg viewBox="0 0 880 186" width="100%" role="img" aria-label="MarkSketch 비파괴 강의 판서 구조: 순수 마크다운 레이어 위에 문서 좌표계 1:1 연동 .mkink 판서 레이어 결합 및 5대 플랫폼 공유" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <marker id="inkArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <!-- Layer 1 -->
    <rect x="14" y="18" width="248" height="68" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="32" y="44" font-size="13" font-weight="800" fill="#0f172a">📄 lecture.md (원본 0바이트 보존)</text>
    <text x="32" y="66" font-size="11.5" fill="#475569">표준 마크다운 · Git diff 오염 없음</text>

    <!-- Layer 2 -->
    <rect x="14" y="100" width="248" height="68" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
    <text x="32" y="126" font-size="13" font-weight="800" fill="#92400e">✏️ lecture.mkink (사이드카 JSON)</text>
    <text x="32" y="148" font-size="11.5" fill="#78350f">문서 좌표 1:1 고정 · 5대 플랫폼 공용</text>

    <!-- Merge Arrows -->
    <path d="M 264 52 C 296 52, 296 93, 326 93" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#inkArr)"/>
    <path d="M 264 134 C 296 134, 296 93, 326 93" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#inkArr)"/>

    <!-- Center: Combined Canvas -->
    <rect x="330" y="24" width="256" height="138" rx="16" fill="#0f172a"/>
    <text x="350" y="52" font-size="11" font-weight="700" fill="#fbbf24">SCROLL-LOCKED OVERLAY</text>
    <text x="350" y="76" font-size="15" font-weight="800" fill="#ffffff">문서 좌표 1:1 실시간 결합</text>
    <text x="350" y="100" font-size="11.5" fill="#cbd5e1">• 스크롤·확대해도 필기 위치 유지</text>
    <text x="350" y="120" font-size="11.5" fill="#cbd5e1">• Apple Pencil · S-Pen · Surface Pen</text>
    <text x="350" y="140" font-size="11.5" fill="#93c5fd">• 원클릭 표시/숨김 (⌥⌘H / 눈 아이콘)</text>

    <line x1="588" y1="93" x2="626" y2="93" stroke="#2563eb" stroke-width="2" marker-end="url(#inkArr)"/>

    <!-- Right: Output -->
    <rect x="630" y="24" width="236" height="138" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="650" y="52" font-size="11" font-weight="700" fill="#1d4ed8">INSTANT EXPORT &amp; SYNC</text>
    <text x="650" y="76" font-size="15" font-weight="800" fill="#0f172a">강의 배포 · 전 기기 이어쓰기</text>
    <text x="650" y="100" font-size="11.5" fill="#475569">• 판서 포함 복습용 PDF 출력</text>
    <text x="650" y="120" font-size="11.5" fill="#475569">• 판서 제외 깨끗한 원본 PDF</text>
    <text x="650" y="140" font-size="11.5" fill="#475569">• 클라우드·Git으로 타 기기 동기화</text>
  </svg>
</div>

---

## 1. 일반 화면 판서 앱과 무엇이 다른가요?

### 문서 좌표계 1:1 고정 (스크롤 · 확대 연동)
- 일반 화면 판서 앱은 모니터 유리에 그리는 방식이라 글자를 스크롤하거나 확대하면 필기가 즉시 어긋납니다.
- MarkSketch 판서는 **문서 내부 좌표계에 고정**되어 긴 문서를 위아래로 넘기거나 배율을 바꿔도 밑줄·화살표·메모가 해당 글자 위치를 그대로 따라갑니다.

### 원본 `.md` 비파괴 저장 (`.mkink` 사이드카)
- 마크다운 원본 파일은 단 1바이트도 수정하지 않고 같은 폴더의 `<문서명>.mkink` JSON 파일에 자동 저장합니다.
- 다음에 문서를 다시 열거나 다른 기기에서 열어도 필기가 그대로 복원되며, 판서를 모두 지우면 `.mkink` 파일도 자동 정리됩니다.

### 판서 포함 / 제외 PDF 원클릭 배포
- 판서 표시 토글(`⌥⌘H` / 눈 아이콘)을 켠 채 PDF 내보내기를 실행하면 강의 복습용 PDF를, 끄고 내보내면 깨끗한 원본 PDF를 즉시 얻을 수 있습니다.

---

## 2. 4개 플랫폼 판서 입력 · 엔진 지원 현황

### macOS (`⌥⌘D`)
- **엔진 / 입력**: SVG 벡터 오버레이 · 마우스·트랙패드 · `Shift` 각도/정비율 스냅
- **도구**: **8종 전체** (펜·형광펜·직선·화살표·사각형·원·텍스트 메모·지우개) · 6색 · 4단계 굵기

### Windows (`Ctrl+D`)
- **엔진 / 입력**: 고해상도 HTML5 Canvas (`.mkink` 벡터 JSON 저장) · **Surface Pen / 스타일러스 팜 리젝션** · 마우스 · `✋ 스크롤` 토글
- **도구**: **8종 전체** · 6색 · 4단계 굵기

### iPad · iPhone (펜 아이콘)
- **엔진 / 입력**: SVG 벡터 오버레이 · **iPad Apple Pencil 전용 팜 리젝션** / **iPhone 1손가락 필기 · 2손가락 스크롤 · `✋` 이동 모드**
- **도구**: **8종 전체** · 6색 · 연속 굵기 슬라이더(`1.5~12.0`)

### Android (펜 아이콘 / `Ctrl+D`)
- **엔진 / 입력**: SVG 벡터 오버레이 · **S-Pen / 스타일러스 전용 팜 리젝션** · 1손가락 필기 · 2손가락 스크롤 · `✋스크롤` 토글
- **도구**: **6종** (펜·형광펜·직선·사각형·원·지우개) · 4색

---

## 3. 판서 기능 세부 가이드

### 3.1 판서 시작 · 도구 및 펜/터치 입력
- 진입 단축키(`⌥⌘D` / `Ctrl+D`), Apple Pencil · S-Pen · Surface Pen 팜 리젝션, 8종 도구 및 `Shift` 스냅 팁을 안내합니다.
- 👉 [1. 판서 시작 · 도구 및 펜/터치 입력](./01-판서시작-및-도구8종.md)

### 3.2 스크롤·확대 연동 및 `.mkink` 비파괴 저장
- 문서 좌표계 고정 원리, `.mkink` 사이드카 자동 관리, 표시/숨김 토글, 클라우드/Git 추적 전략을 다룹니다.
- 👉 [2. 스크롤·확대 연동 및 `.mkink` 비파괴 저장](./02-스크롤연동-및-mkink저장.md)

### 3.3 강의·발표 실전 활용 및 PDF 내보내기
- 데스크톱·태블릿 라이브 강의 워크플로우와 판서 포함/제외 PDF 배포 가이드를 정리했습니다.
- 👉 [3. 강의·발표 실전 활용 및 PDF 내보내기](./03-강의활용-및-PDF내보내기.md)

### 3.4 원클릭 16:9 슬라이드 발표 & MP4 강의 동영상 녹화 스튜디오 (`⌥⌘P` / `R` / `M`)
- 현재 문단에서 즉시 16:9 슬라이드 발표를 열고 한글 IME 안전 단축키로 라이브 판서하며, 슬라이드별 MP4 녹화·재녹화 및 단일 MP4 자동 병합까지 완결하는 방법을 안내합니다.
- 👉 [4. 슬라이드 발표 모드 & 강의 동영상 녹화 스튜디오](./04-슬라이드-발표-및-강의-동영상-녹화.md)

---

[← 전체 홈](../index.md) | [다음: 1. 판서 시작 · 도구 및 펜/터치 입력 →](./01-판서시작-및-도구8종.md)
