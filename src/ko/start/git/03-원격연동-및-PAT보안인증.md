---
title: 7.3 원격 저장소(GitHub) 연동 및 PAT 보안 인증
section: 사용자 매뉴얼
version: MarkSketch v1.0.3
---

[홈](../../index.md) > [사용자 매뉴얼](../index.md) > 7. 내장 Git 소스 제어 > **7.3 원격 연동 및 PAT 보안 인증**

# 7.3 원격 저장소(GitHub) 연동 및 PAT 보안 인증

GitHub, GitLab 등 원격 저장소와 연결해 **macOS · Windows** 여러 기기에서 로컬 마크다운 문서를 백업하고 동기화할 수 있습니다. *(iPad · iPhone은 로컬 Git 버전 관리 중심, Android는 클라우드 SAF 동기화 권장)*

---

{% include manual_figure.html lang="ko" key="integrated_studio" %}

## 1. macOS: 원격 저장소 및 PAT 암호화 인증 설정
1. Git 패널 상단의 **원격/인증 설정 버튼**을 클릭합니다.
2. 다음 정보를 입력하고 **`암호화 저장`**을 클릭합니다.
   - **원격 저장소 URL (`origin`)**: 예) `https://github.com/username/my-notes.git`
   - **GitHub / GitLab 사용자명**: 본인 계정 ID
   - **Personal Access Token (PAT)**: GitHub에서 발급한 `ghp_...` 또는 Fine-grained PAT (저장소 Contents Read/Write 권한)
   - **기본 커밋 작성자 이름 / 이메일**: 커밋 기록에 남길 이름과 이메일

---

## 2. 왜 안전한가요? (AES-256-GCM 암호화 & 인메모리 인증)
- **프로젝트 폴더 외부 암호화 저장**: 입력한 PAT는 프로젝트 폴더(`.git/config` 등)에 평문으로 절대 저장되지 않으며, 앱 전용 비공개 보안 파일(소유자 전용 권한 `0600`)에 **AES-256-GCM**으로 암호화 보관됩니다.
- **임시 파일 없는 인메모리 인증**: Push/Pull 시 앱 내장 보안 HTTPS 통신으로 메모리 상에서만 토큰을 전달하므로, 디스크에 임시 인증 파일이나 명령줄 기록이 전혀 남지 않습니다.

---

## 3. Windows: `git.exe` 및 Git Credential Manager 연동
- Windows 버전은 PC에 설치된 공식 `git.exe`와 **Windows Git Credential Manager** 자격 증명을 그대로 활용해 GitHub / GitLab 원격 저장소와 **Push** · **Pull (`--rebase`)**을 수행합니다.
- Git 패널 상단에서 현재 브랜치명과 **앞선 커밋(`↑N`) / 뒤처진 커밋(`↓N`)** 개수를 실시간 확인할 수 있습니다.

---

## 4. 원격 동기화: Pull & Push (macOS · Windows)
- **Pull (원격 변경 가져오기)**: 상단 **Pull** 버튼으로 `origin`의 최신 커밋을 가져와 안전하게 반영합니다. 이력이 갈라져 수동 병합이 필요한 경우 명확한 안내를 표시합니다.
- **Push (원격으로 올리기)**: 상단 **Push** 버튼으로 로컬 커밋을 `origin/<현재브랜치>`로 업로드합니다. 최초 푸시 시 업스트림 추적 브랜치도 자동으로 연결됩니다.
- 상단 브랜치 바에 **앞선 커밋(`↑N`) / 뒤처진 커밋(`↓N`)** 개수가 표시되어 동기화 상태를 한눈에 확인할 수 있습니다.

---

[← 이전: 7.2 커밋 · 스냅샷 복원 · 브랜치](./02-커밋-스냅샷복원-브랜치.md) | [매뉴얼 홈](../index.md) | [다음: 8.1 AI API 키 및 보안 설정 →](../ai/01-API키-및-보안설정.md)
