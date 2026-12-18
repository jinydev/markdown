---
title: 내장 Git 소스 제어 (libgit2 · Git CLI)
version: MarkSketch v1.0.3
---

[홈](../index.md) > **내장 Git 소스 제어**

# 내장 Git 소스 제어 (`⌃⌘3` / `Ctrl+Shift+3`)

로컬 `.md` 파일로 문서를 관리하는 MarkSketch는 **Git 버전 관리**와 자연스럽게 결합됩니다. 터미널을 열지 않고도 앱 내부에서 마크다운 프로젝트의 변경 이력을 시각적으로 관리할 수 있습니다.

<div class="my-4 p-3 p-md-4 bg-white border rounded-4 shadow-sm">
  <svg viewBox="0 0 880 156" width="100%" role="img" aria-label="MarkSketch 내장 Git 워크플로우: 변경 감지 및 Diff -> 스테이징 -> 커밋(AI 메시지) -> 스냅샷 복원 및 GitHub Push/Pull" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <marker id="gitArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>

    <rect x="8" y="16" width="194" height="124" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="24" y="42" font-size="11" font-weight="700" fill="#2563eb">1. STATUS &amp; DIFF</text>
    <text x="24" y="66" font-size="14.5" font-weight="800" fill="#0f172a">변경 감지 · Diff</text>
    <text x="24" y="88" font-size="11.5" fill="#475569">M / A / U / D 상태 배지</text>
    <text x="24" y="106" font-size="11.5" fill="#475569">줄 단위 + / - 비교</text>

    <line x1="204" y1="78" x2="228" y2="78" stroke="#475569" stroke-width="2" marker-end="url(#gitArr)"/>

    <rect x="232" y="16" width="194" height="124" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
    <text x="248" y="42" font-size="11" font-weight="700" fill="#15803d">2. STAGE</text>
    <text x="248" y="66" font-size="14.5" font-weight="800" fill="#0f172a">스테이징 선택</text>
    <text x="248" y="88" font-size="11.5" fill="#475569">파일별 선택 또는 일괄</text>
    <text x="248" y="106" font-size="11.5" fill="#475569">.mkink 제외 옵션 지원</text>

    <line x1="428" y1="78" x2="452" y2="78" stroke="#475569" stroke-width="2" marker-end="url(#gitArr)"/>

    <rect x="456" y="16" width="194" height="124" rx="14" fill="#faf5ff" stroke="#d8b4fe" stroke-width="1.5"/>
    <text x="472" y="42" font-size="11" font-weight="700" fill="#7e22ce">3. COMMIT</text>
    <text x="472" y="66" font-size="14.5" font-weight="800" fill="#0f172a">커밋 · AI 메시지</text>
    <text x="472" y="88" font-size="11.5" fill="#475569">Diff 기반 AI 추천</text>
    <text x="472" y="106" font-size="11.5" fill="#475569">과거 스냅샷 원클릭 복원</text>

    <line x1="652" y1="78" x2="676" y2="78" stroke="#475569" stroke-width="2" marker-end="url(#gitArr)"/>

    <rect x="680" y="16" width="192" height="124" rx="14" fill="#0f172a"/>
    <text x="696" y="42" font-size="11" font-weight="700" fill="#fbbf24">4. REMOTE SYNC</text>
    <text x="696" y="66" font-size="14.5" font-weight="800" fill="#ffffff">GitHub Push · Pull</text>
    <text x="696" y="88" font-size="11.5" fill="#cbd5e1">Mac: PAT AES-256-GCM</text>
    <text x="696" y="106" font-size="11.5" fill="#cbd5e1">Win: Git Credential Mgr</text>
  </svg>
</div>

---

## 1. 4개 플랫폼 Git 지원 현황

### macOS — 내장 `libgit2` (설치 제로 · 전체 지원)
- 별도의 `git`이나 Xcode CLI 설치 없이 Mac App Store 샌드박스 안에서 독립 동작합니다.
- 저장소 초기화(`.mkink` `.gitignore` 옵션), 파일별 스테이징, 인라인 Diff, 커밋, **AI 커밋 메시지**, 스냅샷 원클릭 복원, 브랜치 생성/전환, **원격 Push/Pull 및 PAT AES-256-GCM 암호화**까지 모두 지원합니다.

### iPad · iPhone — 내장 `libgit2` (설치 제로 · 로컬 버전 관리)
- 앱 샌드박스 인프로세스 `libgit2`로 저장소 초기화, 상태 조회, 파일별 스테이징, Diff 시트, 커밋, **AI 커밋 메시지**, 최근 커밋 이력 조회를 지원합니다. *(원격 Push/Pull · 브랜치 전환 UI는 추후 확대)*

### Windows — 로컬 `git.exe` CLI 연동 (`Ctrl+Shift+3`)
- PC에 설치된 공식 `git.exe`와 **Windows Git Credential Manager**를 연동해 상태 조회, 현재 브랜치 및 `↑N/↓N` 배지, 일괄 스테이지 & 커밋, **원격 Push / Pull**을 수행합니다.

### Android — 클라우드 · 로컬 저장소 중심
- 현재 내장 Git 기능은 미지원입니다. Android에서는 **기기 로컬 및 SAF(Google Drive · OneDrive)** 동기화를 활용하고, Git 백업이 필요할 때 데스크톱(macOS · Windows)과 동기화 폴더를 함께 사용하는 워크플로우를 권장합니다.

---

## 2. 내장 Git 세부 가이드

### 2.1 저장소 초기화 · Diff · 변경 관리
- Git 패널 열기(`⌃⌘3` / `Ctrl+Shift+3`), 저장소 초기화(`.mkink` `.gitignore` 옵션), `M`/`A`/`U`/`D` 상태 배지, 인라인 Diff, 스테이징 및 되돌리기를 안내합니다.
- 👉 [1. 저장소 초기화 · Diff · 변경 관리](./01-저장소초기화-및-변경관리.md)

### 2.2 커밋 · AI 커밋 메시지 · 스냅샷 복원 · 브랜치
- 커밋 작성, `✨ AI 메시지 생성`, 과거 커밋 스냅샷 열람 및 원클릭 복원, 브랜치 생성·전환 방법을 다룹니다.
- 👉 [2. 커밋 · AI 커밋 메시지 · 스냅샷 복원 · 브랜치](./02-커밋-스냅샷복원-브랜치.md)

### 2.3 원격 저장소(GitHub) 연동 및 보안 인증
- macOS PAT `AES-256-GCM` 인메모리 인증과 Windows Git Credential Manager 기반 Push / Pull 동기화 가이드를 정리했습니다.
- 👉 [3. 원격 저장소(GitHub) 연동 및 보안 인증](./03-원격연동-및-PAT보안인증.md)

---

[← 전체 홈](../index.md) | [다음: 1. 저장소 초기화 및 변경 관리 →](./01-저장소초기화-및-변경관리.md)
