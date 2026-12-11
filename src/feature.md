---
title: MarkQuill 핵심 주요 기능 소개
version: MarkQuill v1.0.3
platform: macOS 14+ · Windows 10/11 · iPadOS 17+ · iOS 17+ · Android 8.0+ (API 26+)
---

[홈](./index.md) > **주요 기능 소개**

# MarkQuill 핵심 주요 기능

**MarkQuill**은 별도의 클라우드 DB나 독자 포맷에 문서를 가두지 않는 **로컬-퍼스트(Local-First) 네이티브 마크다운 문서 관리·편집 앱**입니다. 내 PC·스마트폰·태블릿의 순수 `.md` 폴더를 그대로 열어 100% 오프라인으로 관리하면서도, **macOS · Windows · iPad · iPhone · Android** 5대 플랫폼 순수 네이티브 환경에서 **Preview 직접 편집**, **기본 수정 잠금 보호**, **문서 스크롤 연동 강의 판서(`.mkink`)**, **Markdown2 확장 문법**을 하나로 통합했습니다. 처음 설치 후 **90일간 어떠한 경고나 제한 없이 무료로 사용**하고, 이후 **연간 $9.99** 구독으로 계속 이용할 수 있습니다.

![MarkQuill for macOS 실제 실행 화면 — Preview 직접 편집, 실시간 목차, Markdown2 콜아웃 및 2단 카드 레이아웃](./assets/img/screenshots/mac-preview-showcase.png)

---

## 1. 마크다운 문서를 Preview 모드에서 바로 수정 및 편집할 수 있습니다

복잡한 마크다운 기호를 외우거나 왼쪽 코드와 오른쪽 미리보기를 번갈아 보며 수정할 필요가 없습니다. **MarkQuill은 앱을 여는 순간 완성된 서식이 보이는 Preview 모드가 기본**이며, 워드프로세서처럼 본문을 클릭해 바로 타이핑하고 편집할 수 있습니다.

### 왜 편리한가요?
- **종속 없는 로컬 마크다운 관리**: 파일 가져오기(Import)나 DB 변환 없이 내 디스크·iCloud Drive·OneDrive·Google Drive·Git 폴더의 순수 `.md` 파일을 그대로 열어 관리합니다.
- **WYSIWYG Preview 직접 편집 (`⌥⌘1` / `Ctrl+Alt+1`) & 기본 수정 잠금 (`Ctrl+L`)**: 문서 열람 시 기본 **읽기 전용 수정 잠금**으로 실수 입력을 막고, 원클릭/원탭으로 잠금을 해제해 워드프로세서처럼 바로 작성·수정합니다.
- **Code 원문 (`⌥⌘2` / `Ctrl+Alt+2`) & 1:1 분할 모드 (`⌥⌘3` / `Ctrl+Alt+3`) 즉시 전환**: 정밀한 원문 제어가 필요할 때는 `⌘/`(Mac) 또는 상단 모드 전환으로 Code·분할 모드로 즉시 전환할 수 있습니다.
- **통합 실행 취소(`⌘Z` / `Ctrl+Z`) & 다시 실행(`⇧⌘Z` / `Ctrl+Shift+Z`)**: Preview·Code·분할 어느 모드에서 작업하든 일관되게 되돌릴 수 있습니다.
- **서식 툴바 · 이미지 자동 저장 · 외부 편집 `다시읽기`**: macOS에서는 스크린샷을 `⌘V`로 붙여넣으면 `./img/` 폴더에 자동 저장·삽입되며, VS Code 등 외부 편집기나 클라우드 동기화로 수정된 내용도 **`다시읽기`(`⇧⌘R` / `Ctrl+Shift+R`)**로 안전하게 반영합니다.
- **4종 에디토리얼 테마 & 집중 도구**: `Paper Light`, `Midnight Dark`, `Warm Sepia`, `GitHub Clean` 4종 테마와 **포커스 모드(`⌥⌘F` / `Ctrl+Alt+F`) · 타자기 모드(`⇧⌘T` / `Ctrl+Shift+T`)**를 제공합니다.

> 자세한 사용법: [기본 사용법 (메뉴 · 편집 모드)](./basic/index.md) · [편집 모드 및 집중 도구](./basic/02-편집모드-및-집중도구.md) · [저장 · 자동저장 · 다시읽기](./basic/03-저장-자동저장-다시읽기.md)

---

## 2. 마크다운 문서 위에서 직접 필기하는 판서 기능을 제공합니다

강의 녹화, 온라인 세미나, 팀 코드 리뷰 중 별도의 화면 캡처나 화이트보드 앱을 켤 필요가 없습니다. 단축키 **`⌥⌘D`(Mac) / `Ctrl+D`(Windows · Android 키보드)** 또는 상단 펜 아이콘 한 번이면 현재 보고 있는 마크다운 문서 자체가 바로 판서 칠판이 됩니다.

### MarkQuill 판서가 특별한 이유
- **문서 스크롤·확대와 1:1 좌표 연동**: 화면 유리에 그리는 임시 낙서가 아니라 **문서 본문 좌표계에 고정**됩니다. 긴 문서를 스크롤하거나 글자를 확대·축소해도 밑줄, 화살표, 메모가 정확히 그 문장과 코드 위치를 그대로 따라갑니다.
- **Apple Pencil · S-Pen · Surface Pen 팜 리젝션 & 다양한 도구**: 데스크톱(macOS·Windows)과 iPad/iPhone에서는 8종 도구(펜·형광펜·직선·화살표·사각·원·메모·지우개), Android에서는 6종 도구와 `✋` 스크롤 전환·1손가락 필기/2손가락 스크롤을 지원합니다.
- **원본 `.md` 비파괴 저장 (`.mkink`)**: 판서 데이터는 마크다운 원문을 전혀 오염시키지 않고 동일 폴더의 `<문서명>.mkink` 사이드카 파일로 자동 저장됩니다.
- **원클릭 표시/숨김(`⌥⌘H` / 눈 아이콘) & PDF 출력 연동**: 판서 표시를 켠 채 PDF 내보내기(`⇧⌘P` / Windows `PrintToPdf` / Android `PrintManager`)를 실행하면 필기가 담긴 강의 복습 자료 PDF를 바로 배포할 수 있습니다.

> 자세한 사용법: [MarkQuill 특화 판서 기능 가이드](./annotation/index.md) · [8종 벡터 도구](./annotation/01-판서시작-및-도구8종.md) · [강의 활용 및 PDF 내보내기](./annotation/03-강의활용-및-PDF내보내기.md)

---

## 3. 확장 문법(Markdown2)을 통하여 문서를 다양하게 꾸밀 수 있습니다

표준 마크다운(CommonMark / GFM)은 간결하지만 이미지 크기 조절, 좌우 나란히 배치, 강조 박스, 긴 원고 분할 등에 한계가 있습니다. MarkQuill은 **표준 마크다운과 100% 호환되는 확장 문법(Markdown2)**과 직관적인 **시각 편집 도구**를 함께 제공합니다.

### Markdown2로 꾸밀 수 있는 요소들
- **이미지 크기·배치·비율·캡션 조절 (`![alt](url){...}`)**:
  - Preview에서 이미지를 클릭하면 나타나는 **드래그 리사이즈 핸들**과 **미니 플로팅 툴바**로 좌/중앙/우 정렬, 너비(`25%~100%`), 비율(`16:9`, `4:3`, `1:1`), 테두리, 그림자, 둥근 모서리, 캡션을 마우스로 바로 적용할 수 있습니다.
  - 예: `![아키텍처](./img/arch.png){w=70% center shadow radius=12 caption="시스템 구조"}`
- **좌우 2~4단 다단 레이아웃 (`:::columns` + `|||`)**:
  - 왼쪽에는 이미지, 오른쪽에는 핵심 설명을 배치하거나 2단 비교·3단 카드 레이아웃을 툴바 클릭 한 번으로 현재 커서 위치에 삽입합니다.
  - Preview 상단 플로팅 바에서 비율(`1:1`, `4:6`, `6:4`), 세로 정렬, 구분선, 카드 스타일, 단 추가/삭제를 즉시 조절할 수 있습니다.
- **콜아웃 강조 박스 (`:::callout`)**:
  - `팁(tip)`, `안내(note)`, `중요(important)`, `주의(warning)`, `경고(caution)` 5종 색상 강조 박스로 핵심 내용을 돋보이게 정리합니다.
- **모듈형 문서 분할 & 인라인 결합 (`![제목](./파일.md)`)**:
  - 긴 강의안이나 책 원고를 여러 `.md` 파일로 분리(`⌥⌘E`)해 관리하면서도, 마스터 문서 안에서 하나의 문서처럼 펼쳐 보고 한 번에 병합·출력합니다.
- **풍부한 문서 표현**: 형광펜(`==강조==`), LaTeX 수식(`$...$`, `$$...$$`), YAML Frontmatter 회색 카드, 안전한 HTML(`<details>`, `<kbd>` 등)을 지원합니다.
- **외부 플랫폼 100% 호환 (No Vendor Lock-in)**: **파일 → 내보내기 → GitHub 호환 표준 마크다운 (`.md`)**을 실행하면 Markdown2 이미지(`<img>`), 다단(`<table>`), 콜아웃(`> [!TIP]`)이 GitHub·Notion에서도 깨지지 않는 표준 형식으로 자동 변환됩니다.

> 자세한 사용법: [문법 가이드 홈](./syntax/index.md) · [확장 문법(Markdown2)](./syntax/extended/index.md) · [문서 분할 및 인라인 결합](./syntax/extended/04-문서분할-및-인라인결합.md) · [문서 내보내기](./basic/04-문서-내보내기.md)

---

## 4. Mac · iPad · iPhone 하나의 구독으로 완벽한 Apple 생태계 연동

MarkQuill은 Mac, iPad, iPhone이 **`MarkQuillCore` 공유 엔진**을 100% 함께 사용하며, **연간 $9.99 1회 구독(신규 90일 무료 체험)**으로 동일 Apple ID의 모든 기기에서 추가 비용 없이 사용할 수 있습니다.

- **iPad (`iPadOS 17+`)**: `NavigationSplitView` 기반 문서 탐색기, **Apple Pencil 전용 판서 + 손가락 스크롤(팜 리젝션)**, Preview/Code/Split 분할 편집, Magic Keyboard 단축키 지원
- **iPhone (`iOS 17+`)**: 한 손 탐색에 맞춘 깔끔한 모바일 탐색기, 실수 터치를 막는 **기본 수정 잠금(읽기 전용 → 원탭 잠금 해제 편집)**, **1손가락 판서 + 2손가락 스크롤** 및 `✋` 스크롤 전환 버튼
- **3가지 명확한 저장 공간 (iPad & iPhone)**: ① 앱 내부 기본 문서함 ② 기기 로컬 외부 폴더(앱 삭제 후에도 보존) ③ **iCloud Drive**(Mac · iPad · iPhone 간 `.md` 및 `.mkink` 자동 동기화)
- **빠른 작업 흐름**: 목록에서 **왼쪽 스와이프**로 빈 새 문서 편집창을 즉시 열고 이탈 시 파일명·저장 위치를 지정할 수 있으며, `⋯` 메뉴로 파일·폴더 **이동**(동반 `.mkink` 포함)까지 깔끔하게 지원합니다.

---

## 5. Android 순수 Java 네이티브 에디션 (Bar · 폴더블 · 14" 태블릿)

Android 버전(`MarkQuill_android`)은 Kotlin·Flutter·Electron 없이 **100% 순수 Java 네이티브(Java 17 + AndroidX + Material 3 + WebView)**로 구현해 구형 기기부터 최신 플래그십까지 빠르고 가볍게 동작합니다. Mac · iPad · iPhone과 동일한 **Markdown2 문법**과 **`.mkink` 강의 판서 포맷**을 100% 호환합니다.

- **3가지 Android 폼팩터 완벽 대응**:
  1. **Bar 스마트폰 (갤럭시 노트8 등 · Android 8.0 / API 26 이상)**: API 26 완전 호환 I/O, **S-Pen 스타일러스 판서 팜 리젝션**, 1단 빠른 탐색기 및 아이콘 전용 에디터 툴바
  2. **폴더블 스마트폰 (갤럭시 Z 폴드5 등)**: 접힘 커버 화면 초협소 폭 최적화 ↔ 펼침 시 **2단 탐색기 + 실시간 미리보기** 및 **분할(Code+Preview)** 모드 무손실 자동 전환
  3. **14인치 대화면 태블릿 (갤럭시 탭 S8 울트라 등)**: 데스크톱급 **2단 탐색기(`340dp`) + 실시간 미리보기**, Samsung DeX / 리사이즈 멀티윈도우, **외장 키보드 단축키(`Ctrl+N/S/B/I/K/1~3/Z/D/L`)** 지원
- **3개 저장 공간 작업 영역 (Android SAF)**: ① **앱 내부 기본 문서함** ② **내 기기 로컬 폴더**(`Documents` · `Download`, 앱 삭제 후에도 유지) ③ **클라우드 저장소 (Google Drive · OneDrive)** 폴더/문서 직접 연결 및 `.mkink` 동반 관리
- **모바일 UX 통일**: 왼쪽 스와이프 빠른 새 문서 초안, 기본 수정 잠금 보호, 좌측 슬라이드 목차, 파일/폴더 이동, `PrintManager` PDF · HTML · GitHub `.md` 내보내기, Google Play 공식 인앱 구독(`com.markquill.pro.yearly`) 지원

![MarkQuill for Android 14인치 태블릿 분할 편집 및 강의 판서](./assets/img/screenshots/android-tablet-split.png)

---

## 6. Windows 10/11 순수 네이티브 에디션 (WinUI 3 · Microsoft Store MSIX)

Windows 버전(`MarkQuill_windows`)은 Electron이나 무거운 크로스플랫폼 런타임 없이 Microsoft의 공식 네이티브 데스크톱 스택(**WinUI 3 + Windows App SDK 1.6 + C# .NET 8 + OS 내장 Edge WebView2 + MSIX**)으로 구현했습니다. macOS · iPad · iPhone · Android 버전과 동일한 **Markdown2 문법**, **4종 에디토리얼 테마**, **`.mkink` 강의 판서 포맷**을 100% 그대로 호환합니다.

- **Windows 11 Fluent Design & 고해상도 최적화**: 네이티브 **Mica 백드롭**, Per-Monitor V2 HiDPI 스케일링, **`x64` 및 `ARM64`**(Snapdragon X 등) 네이티브 MSIX 패키지 지원
- **macOS와 동일한 3열 데스크톱 워크스페이스**: 좌측 미니 레일(작업 영역 탐색기 `Ctrl+Shift+1` · 실시간 목차 `Ctrl+Shift+2` · 내장 Git `Ctrl+Shift+3`), 중앙 Preview/Code/50:50 분할 편집, 우측 BYOK AI 패널(`Ctrl+Shift+A`)
- **Surface Pen 강의 판서 & OneDrive 자동 감지**: Windows 기본 내장 Edge WebView2 위에서 스크롤 연동 `.mkink` 벡터 판서(Surface Pen 팜 리젝션 포함)와 `CoreWebView2.PrintToPdfAsync` 고품질 PDF 출력을 제공하며, **OneDrive 폴더**를 연결하면 Mac·iPad·Android·Windows 간 `.md`와 `.mkink`가 자동 동기화됩니다.
- **보안 & Microsoft Store 배포**: Windows 탐색기 `.md`/`.markdown`/`.mkd` 더블클릭 연결, **Windows DPAPI(`ProtectedData`)** 로컬 API 키 암호화, **Microsoft Store 공식 `StoreContext` 연간 구독**(`$9.99/년` · 90일 무경고 무료 체험) 지원

> 자세한 요금제 및 정책: [가격 및 구독 정책 (90일 무료 · 연 $9.99)](./pricing.md)

---

## 함께 제공하는 올인원 문서 관리 기능

3가지 핵심 기능에 더해, 프로젝트 단위의 로컬 문서 관리와 협업까지 앱 안에서 완결할 수 있습니다.

### 작업 영역 & 로컬 파일 관리 (`⌃⌘1` / `Ctrl+Shift+1`)
- 프로젝트·강의 폴더를 멀티-루트로 탐색하고, iCloud Drive · OneDrive · Google Drive 폴더를 그대로 연결합니다.
- 모바일에서는 왼쪽 스와이프 새 문서와 파일/폴더 이동을, macOS에서는 전체 검색(`⇧⌘F`)과 10~500% 네이티브 이미지 뷰어를 지원합니다.
- 상세 가이드: [1.2 작업 영역 & 파일 탐색기](./start/02-작업영역-및-파일탐색기.md)

### 내장 Git 소스 제어 (`⌃⌘3` / `Ctrl+Shift+3`)
- macOS · iPad/iPhone에서는 별도 설치 없는 내장 `libgit2`, Windows에서는 로컬 `git.exe` CLI 연동으로 상태 조회, 커밋, 원격 Push/Pull을 시각적으로 수행합니다.
- 상세 가이드: [내장 Git 소스 제어 가이드](./git/index.md)

### AI 협업 문서 작성 (`⌥⌘A` / `Ctrl+Shift+A`)
- 중개 서버 없이 본인의 Gemini · OpenAI · Custom API 키(BYOK)를 OS 네이티브 암호화로 안전하게 보관하며 문서 요약·윤문·번역과 macOS 스타일 가이드 이미지 생성을 수행합니다.
- 상세 가이드: [AI 협업 문서 작성 가이드](./ai/index.md)

### 영구 무료 문서 내보내기 (Export)
- PDF, 테마 포함 단독 HTML, GitHub 호환 표준 `.md` (macOS 결합 `.md` 포함) 내보내기를 체험·구독 만료 후에도 영구 무료로 제공합니다.
- 상세 가이드: [문서 내보내기](./basic/04-문서-내보내기.md)

---

[← 전체 사용자 매뉴얼 홈](./index.md) | [다음: 시작하기 및 설정 →](./start/index.md)
