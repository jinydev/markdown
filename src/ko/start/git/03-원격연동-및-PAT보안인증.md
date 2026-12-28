---
title: 7.3 원격 저장소(GitHub) 연동 및 PAT 보안 인증
section: 사용자 매뉴얼
version: MarkSketch v1.1.1
---

# 7.3 원격 저장소(GitHub) 연동 및 PAT 보안 인증

GitHub 원격 저장소와 연결하면 **macOS · Windows** 여러 기기에서 마크다운 문서와 판서 기록을 안전하게 백업하고 동기화할 수 있습니다. *(iPad · iPhone은 로컬 Git 버전 관리 중심, Android는 클라우드 SAF 동기화 권장)*

처음 GitHub를 연동하는 분도 아래 순서대로 따라 하면 **2분 안에** 설정을 마칠 수 있습니다.

---

{% include manual_figure.html lang="ko" key="integrated_studio" %}

<section class="ms-doc-section" markdown="1">
## 왜 GitHub 비밀번호 대신 '토큰(PAT)'을 사용하나요?

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="왜 GitHub 비밀번호 대신 '토큰(PAT)'을 사용하나요?" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

GitHub은 보안 정책상 일반 로그인 비밀번호를 Git 프로그램(HTTPS Push/Pull)에서 직접 사용하는 것을 금지하고 있습니다. 대신 앱 전용 열쇠 역할을 하는 **Personal Access Token (PAT)**을 GitHub에서 발급받아 MarkSketch에 등록합니다.

| 토큰 종류 | 시작 문자열 | 권한 범위 | 추천 대상 |
| :--- | :--- | :--- | :--- |
| **Classic 토큰** *(초보자 추천)* | `ghp_...` | 내 모든 GitHub 저장소(공개·비공개) | 여러 문서 저장소를 간편하게 바로 연결할 때 |
| **Fine-grained 토큰** *(고급 보안)* | `github_pat_...` | 직접 고른 특정 저장소만 허용 | 특정 프로젝트 저장소 1~2개만 최소 권한으로 제한할 때 |

> **처음이신가요?** 가장 간단하고 실수가 적은 **방법 A (Classic 토큰)**를 권장합니다.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 1. GitHub에서 토큰(PAT) 발급받기

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="STEP 1. GitHub에서 토큰(PAT) 발급받기" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

먼저 **환경 설정(`⌘,` / `⚙️ 설정`) → `GitHub · Git` 공용 탭 (`v1.1.1`)**을 열거나, 좌측 사이드바 **Git 아이콘(소스 제어)** 상단의 **리모트 연결 아이콘(🔗)**을 눌러 설정 창을 엽니다.

> **공용 `GitHub · Git` 설정 탭 (`v1.1.1`)**: 환경설정의 `GitHub · Git` 탭에 PAT와 기본 커밋 작성자를 한 번만 등록하면 등록된 모든 작업 영역에서 공용으로 바로 Push/Pull 할 수 있습니다.

</div>

<article class="ms-doc-article" markdown="1">
### 방법 A. 초보자 추천 — Classic 토큰 1분 발급 (`ghp_...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="방법 A. 초보자 추천 — Classic 토큰 1분 발급 (ghp_...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. MarkSketch 설정 창 상단의 **`GitHub 브라우저 로그인 후 토큰 발급 (repo 권한)`** 링크를 클릭합니다.
   - *(Windows에서는 **`Classic PAT 발급 열기`** 버튼을 클릭합니다.)*
   - 직접 이동 링크: [GitHub Classic 토큰 발급 페이지 열기](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo)
2. 브라우저가 열리면 GitHub 계정으로 로그인합니다. *(2단계 인증이 켜져 있다면 인증 코드를 입력합니다.)*

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. 페이지가 열리면 다음 항목이 **자동으로 채워져** 있습니다:
   - **Note (토큰 메모)**: `MarkSketch Mac` 또는 `MarkSketch`
   - **Select scopes (권한)**: **`repo`** 항목이 이미 체크되어 있음 *(비공개 저장소 포함 읽기/쓰기 권한)*
4. **Expiration (만료 기간)**을 원하는 기간으로 선택합니다. *(예: `90 days`, `1 year`, 또는 `No expiration`)*
5. 페이지 맨 아래로 스크롤하여 초록색 **`Generate token`** 버튼을 클릭합니다.
6. 화면에 생성된 **`ghp_`**로 시작하는 긴 문자열 옆의 **복사 아이콘(📋)**을 눌러 클립보드에 복사합니다.
{: start="3"}

> **꼭 주의하세요!** 발급된 토큰은 보안상 **방금 생성한 화면에서 단 한 번만** 보여집니다. 창을 닫거나 새로고침하면 다시 볼 수 없으므로, 반드시 바로 복사해서 STEP 2로 넘어가세요. *(실수로 창을 닫았다면 기존 토큰을 삭제하고 새로 발급받으면 됩니다.)*

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 방법 B. 특정 저장소만 허용 — Fine-grained 토큰 발급 (`github_pat_...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="방법 B. 특정 저장소만 허용 — Fine-grained 토큰 발급 (github_pat_...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

특정 저장소 1~2개에만 접근 권한을 주고 싶을 때 사용합니다.

1. MarkSketch 설정 창 상단의 **`Fine-grained 토큰 발급`** 링크를 클릭합니다.
   - 직접 이동 링크: [GitHub Fine-grained 토큰 발급 페이지 열기](https://github.com/settings/personal-access-tokens/new)
2. **Token name**에 `MarkSketch` 등 알아보기 쉬운 이름을 입력하고, **Expiration(만료 기간)**을 선택합니다. *(기본값이 `7 days`이므로 `90 days` 또는 `Custom`으로 넉넉히 설정하는 것을 권장합니다.)*

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. **Repository access**에서 **`All repositories`** 또는 **`Only select repositories`**를 선택한 뒤 연동할 저장소를 고릅니다.
4. 아래 **Permissions** 박스 오른쪽 위의 **`+ Add permissions`** 버튼을 클릭합니다. *(기본 상태가 `Repositories 0`이므로 반드시 직접 추가해야 합니다!)*
5. 목록에서 **`Contents`**를 찾아 체크한 뒤, 추가된 **`Contents`** 항목 오른쪽 드롭다운을 **`Read and write`**로 변경합니다. *(이때 `Metadata`는 자동으로 `Read-only`로 함께 추가됩니다.)*
6. 페이지 맨 아래 **`Generate token`** 버튼을 누르고, 발급된 **`github_pat_...`** 문자열을 복사합니다.
{: start="3"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 2. MarkSketch에 토큰 붙여넣기 & 계정 자동 검증

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="STEP 2. MarkSketch에 토큰 붙여넣기 & 계정 자동 검증" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

환경설정 공용 GitHub·Git 탭에 암호화 등록한 PAT로 모든 저장소를 Push·Pull 하고, 원격 주소 클릭으로 외부 브라우저에서 GitHub를 바로 엽니다.

1. MarkSketch의 **GitHub 로그인 · 원격 저장소 설정** 창으로 돌아옵니다.
2. **`Personal Access Token (PAT)`** 입력란에 방금 복사한 토큰(`ghp_...` 또는 `github_pat_...`)을 붙여넣습니다.
   - 입력란 오른쪽의 **눈 아이콘(👁)**을 누르면 토큰이 올바르게 들어갔는지 눈으로 확인할 수 있습니다.
   - **`GitHub 사용자명` 칸은 비워두셔도 됩니다.** 아래 검증 버튼을 누르면 자동으로 입력됩니다.
3. **`GitHub 로그인 및 권한 확인`** 버튼을 클릭합니다.
4. 잠시 후 초록색 인증 완료 표시와 함께 다음 항목이 **자동으로 채워집니다**:
   - **GitHub 사용자명** 자동 입력
   - **기본 커밋 작성자 이름 / 이메일** 자동 입력 *(비어 있는 경우)*
   - **권한 상태 확인** (`repo` 또는 `Fine-grained` 쓰기 권한 여부)
   - **내 GitHub 저장소 목록** 자동 불러오기

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 3. 원격 저장소(`origin`) 연결 & 실제 연결 테스트

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="STEP 3. 원격 저장소(origin) 연결 & 실제 연결 테스트" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

아직 GitHub에 저장소를 만들지 않았다면, 먼저 [github.com/new](https://github.com/new)에서 새 저장소(공개 또는 비공개)를 하나 만들어 두세요.

1. **원격 저장소 URL (`origin`)** 지정하기:
   - **가장 쉬운 방법 (저장소 선택)**: 로그인에 성공하면 나타나는 **`내 GitHub 저장소`** 메뉴에서 연결할 저장소를 선택하면 HTTPS 주소가 자동으로 입력됩니다.
   - **직접 입력 방법**: GitHub 저장소 화면의 초록색 **`<> Code` → `HTTPS`** 탭에서 복사한 주소(예: `https://github.com/username/my-notes.git`)를 붙여넣습니다.
   - *(팁: `git@github.com:...` 같은 SSH 주소를 붙여넣으면 **`SSH URL을 HTTPS로 변환`** 버튼이 표시되어 한 번에 바꿀 수 있습니다.)*
2. **`실제 연결 테스트 (HTTPS + 권한 확인)`** 버튼을 클릭해 저장소 접근과 쓰기 권한이 정상인지 확인합니다.
3. 하단의 **커밋 작성자 정보 (`user.name` / `user.email`)**를 확인한 뒤, 우측 하단의 파란색 **`암호화 저장`** 버튼을 클릭하면 모든 설정이 완료됩니다!

</div>
</section>

<section class="ms-doc-section" markdown="1">
## STEP 4. 일상적인 동기화: Pull & Push

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="STEP 4. 일상적인 동기화: Pull & Push" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

설정이 끝나면 터미널 명령어 없이 버튼 클릭만으로 동기화할 수 있습니다.

- **Pull (원격 변경 가져오기)**: 다른 기기에서 작업한 내용을 불러올 때 상단 **Pull** 버튼을 누릅니다. 이력이 갈라져 수동 확인이 필요한 경우 명확한 안내를 표시합니다.
- **Commit & Push (원격으로 백업하기)**: 변경된 파일을 스테이징(`+`)하고 커밋 메시지를 입력해 **Commit**한 뒤, 상단 **Push** 버튼을 누르면 GitHub에 즉시 반영됩니다. *(최초 푸시 시 업스트림 브랜치도 자동 연결됩니다.)*
- **동기화 상태 배지**: 상단 브랜치 바의 **`↑N`**(원격에 올릴 커밋 수)과 **`↓N`**(원격에서 가져올 커밋 수) 숫자로 현재 상태를 한눈에 확인할 수 있습니다.
- **외부 브라우저에서 GitHub 저장소 바로 열기 (`v1.1.1`)**: Git 사이드바에 표시된 **`github.com/...` 원격 주소**를 클릭하거나, 파일 탐색기에서 GitHub 연결된 작업 영역 루트를 우클릭해 **`GitHub — 기본 브라우저에서 열기`**를 선택하면 시스템 기본 외부 브라우저에서 커밋 이력·이슈·PR을 바로 확인할 수 있습니다(비공개 저장소의 브라우저 로그인 세션을 그대로 활용).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 보안은 어떻게 보호되나요? (AES-256-GCM · DPAPI)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="보안은 어떻게 보호되나요? (AES-256-GCM · DPAPI)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **작업 폴더 및 `.git/config` 평문 저장 금지**: 입력한 PAT는 마크다운 작업 폴더나 `.git/config` 파일에 절대 평문으로 저장되지 않으므로, 저장소를 공개하거나 공유해도 토큰이 유출되지 않습니다.
- **macOS**: 앱 전용 비공개 보안 파일(소유자 전용 권한 `0600`)에 **AES-256-GCM**으로 암호화 보관되며, Push/Pull 시 메모리 상에서만 잠시 복호화해 HTTPS 인증을 수행합니다.
- **Windows**: 현재 Windows 사용자 계정으로만 복호화 가능한 **Windows DPAPI** 암호화 저장소에 보관되며, 설치된 `git.exe`와 안전하게 연동됩니다.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 자주 묻는 질문 & 오류 해결 (FAQ)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="자주 묻는 질문 & 오류 해결 (FAQ)" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Q1. `401 Bad credentials` 또는 인증 실패 오류가 납니다.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="Q1. 401 Bad credentials 또는 인증 실패 오류가 납니다." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 일반 GitHub 비밀번호를 입력했거나, 토큰을 복사할 때 앞뒤에 공백이 포함되었거나, 토큰 유효기간이 만료된 경우입니다.
- STEP 1으로 돌아가 새 토큰을 발급받고 다시 붙여넣어 **`GitHub 로그인 및 권한 확인`**을 눌러 주세요.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q2. 로그인은 성공했는데 `Push` 시 `403 Permission denied` 오류가 납니다.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Q2. 로그인은 성공했는데 Push 시 403 Permission denied 오류가 납니다." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 토큰에 저장소 **쓰기 권한**이 빠져 있는 상태입니다.
  - **Classic 토큰**: 발급 시 **`repo`** 항목에 체크했는지 확인하세요.
  - **Fine-grained 토큰**: **Repository access**가 `All repositories` 또는 해당 저장소 포함으로 되어 있고, **Permissions → `+ Add permissions`**에서 **`Contents`**를 추가해 **`Read and write`**로 설정했는지 확인하세요. (`Repositories 0` 상태면 로그인은 되지만 Push 시 `403` 오류가 납니다.)

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q3. `git@github.com:username/repo.git` 주소를 넣었는데 연결이 안 됩니다.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Q3. git@github.com:username/repo.git 주소를 넣었는데 연결이 안 됩니다." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- MarkSketch는 별도 SSH 키 설정 없이 누구나 쉽게 쓸 수 있도록 **HTTPS + PAT 인증**을 사용합니다.
- `https://github.com/username/repo.git` 형식으로 입력하거나, 입력창 아래에 나타나는 **`SSH URL을 HTTPS로 변환`** 버튼을 클릭하세요.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q4. 발급받은 토큰을 잃어버렸거나 다른 PC에서 다시 설정해야 합니다.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Q4. 발급받은 토큰을 잃어버렸거나 다른 PC에서 다시 설정해야 합니다." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 기존 토큰은 다시 조회할 수 없습니다. GitHub의 **Settings → Developer settings → Personal access tokens**에서 새 토큰을 발급받아 입력하거나, 사용하지 않는 기존 토큰을 삭제(`Delete` / `Revoke`)해 안전하게 관리하세요.

[← 이전: 7.2 커밋 · 스냅샷 복원 · 브랜치](./02-커밋-스냅샷복원-브랜치.md) | [매뉴얼 홈](../index.md) | [다음: 8.1 AI API 키 및 보안 설정 →](../ai/01-API키-및-보안설정.md)

</div>
</div>
</article>
</section>
