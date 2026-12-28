# MarkSketch Official Website (`mark.jiny.app`)

MarkSketch(macOS · Windows · iPad · iPhone · Android) 7개 언어(`en`, `ko`, `jp`, `de`, `fr`, `es`, `zh`) 공식 웹사이트, 사용자 매뉴얼(379페이지), 그리고 앱 자동 업데이트 매니페스트(`/version.json`) 저장소입니다.

---

## 1. 전체 서비스 아키텍처 (월 고정비 `$0` · 무제한 트래픽)

```mermaid
flowchart LR
    User["글로벌 방문자 및 앱 업데이트 체크"] --> Edge["Cloudflare DNS · DNSSEC · SSL"]
    Edge -->|"웹페이지 · 7개국 매뉴얼 · version.json"| Workers["Cloudflare Workers (mark.jiny.app · 무제한)"]
    Edge -->|"설치파일 .exe · .dmg"| R2["Cloudflare R2 (dl.mark.jiny.app · 송신 $0)"]
    Edge -->|"support@jiny.app"| Mail["Cloudflare Email Routing (무료 포워딩)"]
    GitHub["GitHub: jinydev/markdown (master)"] -->|"git push 자동 배포"| Workers
```

### 외부 서비스 구성 요약
| 구성 요소 | 서비스 | 설정 값 / 위치 |
|---|---|---|
| **도메인 등록기관** | Squarespace Domains | `jiny.app` (네임서버만 Cloudflare로 위임 + Cloudflare DS 레코드 등록) |
| **DNS · DNSSEC** | Cloudflare Free DNS | `finley.ns.cloudflare.com`, `fiona.ns.cloudflare.com` (DNSSEC 활성 · `ad` 검증 통과) |
| **정적 웹 호스팅** | Cloudflare Workers Static Assets | 프로젝트명: `marksketch-www` · 도메인: `mark.jiny.app` (`workers.dev` 비활성화) |
| **설치파일 스토리지** | Cloudflare R2 | 버킷명: `marksketch-downloads` · 도메인: `dl.mark.jiny.app` (`downloads/windows/`, `downloads/macos/`) |
| **고객 문의 이메일** | Cloudflare Email Routing | `support@jiny.app` → `infohojin@gmail.com` |
| **방문자 분석** | Cloudflare Web Analytics | `jiny.app` 자동 측정 활성 (쿠키 비사용 · EU GDPR 대응) |
| **검색엔진 등록** | Google / Bing / Naver | 3대 검색엔진 소유 확인 + `https://mark.jiny.app/sitemap.xml` 제출 완료 |

---

## 2. 디렉토리 및 핵심 파일 구조

```text
MarkSketch_www/
├── _config.yml                # Jekyll 설정 (source: src, destination: docs, include: [_headers])
├── wrangler.jsonc             # Cloudflare Workers Static Assets 설정 (assets.directory: ./docs)
├── README.md                  # 이 문서 (운영·배포 매뉴얼)
├── src/                       # 원본 소스 (수정하는 곳)
│   ├── _headers               # Cloudflare 엣지 캐시 & 보안 헤더 (docs/_headers로 복사됨)
│   ├── _data/
│   │   ├── stores.yml         # ⭐ 스토어 URL, download_base(R2), 파일명·용량, Analytics 토큰 중앙 관리
│   │   ├── release_manifest.yml # ⭐ 플랫폼별 최신 버전·빌드번호·릴리스 노트 (version.json 생성 원본)
│   │   └── nav_*.yml          # 7개 언어 사이드바/네비게이션 메뉴
│   ├── _layouts/
│   │   └── bootstrap.html     # 공통 헤더/푸터, 7개국 페이지별 hreflang, 네이버 소유확인 태그
│   ├── _includes/
│   │   ├── download_page.html       # 다운로드 페이지 템플릿 (stores.yml 연동)
│   │   └── standalone_download.html # 가격/스탠드얼론 다운로드 카드 (stores.yml 연동)
│   ├── version.json           # 앱 자동 업데이트 API (Liquid로 release_manifest + stores.yml 조합)
│   ├── index.md, feature.md, pricing.md, download.md, changelog.md, start/, syntax/ ... (EN 기본)
│   ├── ko/, jp/, de/, fr/, es/, zh/ # 6개 언어 미러 디렉토리
│   └── assets/                # CSS, JS, 이미지, 스크린샷, 데모 영상
└── docs/                      # Jekyll 빌드 출력물 (Cloudflare가 이 폴더를 그대로 배포)
```

---

## 3. 일반 콘텐츠 수정 · 자동 배포 흐름도

```mermaid
flowchart LR
    A["1. src/ 내용 수정 (문서·디자인·번역)"] --> B["2. 로컬 미리보기 (jekyll serve :4000)"]
    B --> C["3. 정적 빌드 (bundle exec jekyll build → docs/)"]
    C --> D["4. Git 커밋 & 푸시 (git push origin master)"]
    D --> E["5. Cloudflare 자동 감지 및 빌드 (약 1분)"]
    E --> F["6. mark.jiny.app 전 세계 무중단 반영 (sitemap.xml 자동 갱신)"]
```

### 3.1 로컬 미리보기 (Hot Reload)
```bash
cd /Users/hojin9/dev/solutions/JinyMark/MarkSketch_www
bundle exec jekyll serve --livereload --port 4000 --host 127.0.0.1
```
- 접속: http://localhost:4000/ko/

### 3.2 프로덕션 배포 (`git push`만으로 자동 반영)
Cloudflare Workers는 GitHub `jinydev/markdown`의 `master` 브랜치에 푸시될 때마다 `wrangler.jsonc`를 읽어 **`docs/` 폴더를 전 세계 엣지에 자동 배포**(약 1분 소요)합니다. *(Cloudflare 대시보드 접속 불필요)*

```bash
cd /Users/hojin9/dev/solutions/JinyMark/MarkSketch_www
bundle exec jekyll build
git add -A
git commit -m "docs: 변경 내용 요약"
git push origin master
```

---

## 4. 새 앱 버전 출시(릴리스) · 자동 업데이트 흐름도

```mermaid
flowchart TD
    R1["1. 새 설치파일 빌드 (.exe 2종 · .dmg 2종)"] --> R2["2. Cloudflare R2 업로드 (marksketch-downloads → downloads/windows, macos)"]
    R2 --> R3["3. 중앙 설정 파일 2개 수정 (stores.yml · release_manifest.yml)"]
    R3 --> R4["4. 7개 언어 changelog.md 업데이트 (선택)"]
    R4 --> R5["5. bundle exec jekyll build & git push origin master"]
    R5 --> R6["6. Cloudflare 자동 배포 (약 1분)"]
    R6 --> R7["7. 7개국 다운로드 페이지가 새 R2 링크로 자동 전환"]
    R6 --> R8["8. /version.json 갱신 (5분 TTL → 사용자 앱에 빨간 업데이트 배지 점멸)"]
```

### 4.1 릴리스 체크리스트 (예: `v1.2.0`)

1. **Cloudflare R2에 새 설치파일 업로드**
   - Cloudflare 대시보드 → `스토리지 및 데이터베이스 > R2 Object Storage > marksketch-downloads`
   - `downloads/windows/`에 새 `.exe` 2종(`x64`, `ARM64`), `downloads/macos/`에 새 `.dmg` 2종(`arm64`, `x86_64`) 업로드.
2. **중앙 데이터 파일 2개 수정**
   - `src/_data/stores.yml`: `standalone.version`, 각 파일명(`*_url`, `*_filename`), 용량(`*_size`) 갱신 → 7개 언어 다운로드·설치 매뉴얼 링크 일괄 전환.
   - `src/_data/release_manifest.yml`: 플랫폼별 `version`, `build`, `released_at`, `notes` 갱신 → `/version.json` 자동 반영.
   - *(필요 시)* 7개 언어 `changelog.md`에 업데이트 내역 추가.
3. **빌드 & 푸시**
   - `bundle exec jekyll build` → `git add -A && git commit -m "release: v1.2.0" && git push origin master`
4. **배포 후 30초 검증**
   ```bash
   # 1) 앱 자동 업데이트 JSON 확인 (5분 내 전 사용자 앱에 빨간 업데이트 배지 표시)
   curl -s https://mark.jiny.app/version.json | head -n 25

   # 2) 새 R2 설치파일 HTTP 200 확인
   curl -sI https://dl.mark.jiny.app/downloads/windows/MarkSketch_Setup_1.2.0_x64.exe | head -n 5
   ```

### 4.2 평소 · 정기 유지보수 요약
| 주기 | 작업 내용 | 비고 |
|---|---|---|
| **수시 (문서/디자인 수정)** | 로컬 `jekyll build` → `git push` | Cloudflare 자동 배포 · 대시보드 접속 불필요 |
| **앱 신규 릴리스 시** | R2 업로드 → `stores.yml` · `release_manifest.yml` 수정 → `jekyll build` & `git push` | 7개국 다운로드 링크 + 앱 업데이트 알림 동시 갱신 |
| **연 1회** | Squarespace Domains에서 `jiny.app` 도메인 연장 | DNS · SSL · DNSSEC · 이메일 · 트래픽은 Cloudflare 자동 관리 |

---

## 5. 운영 시 반드시 기억할 핵심 규칙 5가지

1. **설치파일(`.exe`, `.dmg`)은 절대 `src/downloads/`에 넣지 마세요**
   - Cloudflare Workers Static Assets는 **단일 파일 25 MiB 제한**이 있습니다.
   - 설치파일은 반드시 Cloudflare R2(`dl.mark.jiny.app`)에만 업로드하고, `stores.yml`의 `download_base: "https://dl.mark.jiny.app"`를 유지하세요.
2. **`/version.json` 캐시 시간(5분)을 함부로 늘리지 마세요**
   - `src/_headers`에서 `/version.json`은 `max-age=300`(5분), `/assets/*`는 `max-age=2592000`(30일)로 분리되어 있습니다.
   - `_config.yml`의 `include: [_headers]`가 있어야 `docs/_headers`로 복사됩니다.
3. **`.html` URL 리디렉션 동작**
   - `wrangler.jsonc`의 `html_handling: "auto-trailing-slash"` 덕분에 `/ko/download.html`과 `/ko/download`가 모두 정상 동작합니다.
4. **검색엔진 & SEO 태그 위치 (`src/_layouts/bootstrap.html`)**
   - 페이지별 7개국 `hreflang` 자동 생성 로직과 네이버 소유확인 메타태그(`naver-site-verification`)가 들어 있으므로 레이아웃 수정 시 유지해야 합니다.
5. **Squarespace ↔ Cloudflare 도메인 유지**
   - `jiny.app` 도메인 연장은 **Squarespace Domains**에서 이루어지며, DNS 레코드 변경 및 `support@jiny.app` 이메일 포워딩은 모두 **Cloudflare**에서 관리합니다.

---

## 6. 빠른 상태 점검 명령어 (트러블슈팅용)

```bash
# 웹사이트 · 보안 헤더 · 엣지 응답 확인
curl -sI https://mark.jiny.app/ko/ | grep -iE "^(HTTP/|server:|x-frame|x-content|referrer|cf-ray)"

# 업데이트 매니페스트 캐시(300s) & CORS 확인
curl -sI https://mark.jiny.app/version.json | grep -iE "^(HTTP/|cache-control|access-control)"

# DNSSEC 서명(ad 플래그) 및 이메일 MX 확인
dig +dnssec @1.1.1.1 mark.jiny.app A | grep -E "status:|flags:"
dig +short @1.1.1.1 jiny.app MX

# R2 설치파일 4종 정상 확인
for f in windows/MarkSketch_Setup_1.1.1_x64.exe windows/MarkSketch_Setup_1.1.1_ARM64.exe macos/MarkSketch-1.1.1-Standalone-arm64.dmg macos/MarkSketch-1.1.1-Standalone-x86_64.dmg; do
  echo -n "$f -> "; curl -sI "https://dl.mark.jiny.app/downloads/$f" | head -n 1
done
```
