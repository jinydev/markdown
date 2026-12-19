---
title: MarkSketch 공식 고객 지원 (Support)
version: MarkSketch v1.0.3
---

[홈](./index.md) > **고객 지원 (Support)**

# MarkSketch 공식 고객 지원 센터 (Support)

MarkSketch(macOS · iPad · iPhone · Windows · Android) 사용 중 궁금한 점, 구독·평생회원 구매 복원, 기기 연동, 오류 제보 및 기능 제안을 안내합니다.

---

## 1. 빠른 해결 가이드 (자주 찾는 지원 항목)

### 1.1 구매 복원 및 스토어별 통합 이용 범위
- **스토어별 독립 결제 안내**: Apple App Store, Microsoft Store, Google Play는 서로 결제 내역을 공유하지 않으므로 **플랫폼(OS)에 맞는 스토어에서 각각 구매**해 주셔야 합니다.
- **동일 스토어 내 통합 이용**:
  - **Apple (Universal Purchase)**: 동일한 **Apple ID**로 Mac, iPad, iPhone 중 한 기기에서 구독(Basic / Pro / Premium) 또는 평생회원(`Premium Lifetime`)을 구매하시면 **추가 결제 없이 나머지 Apple 기기에서도 그대로 활성화**됩니다.
  - **Windows (Microsoft Store)**: 동일 Microsoft 계정의 Windows 10/11 PC 간 통합 이용.
  - **Android (Google Play)**: 동일 Google 계정의 Android 스마트폰·폴더블·태블릿 간 통합 이용.
- 새 기기나 재설치 후 플랜이 바로 반영되지 않으면 아래 경로에서 **이전 구매 복원**을 실행해 주세요.
  - **macOS**: 상단 메뉴 **MarkSketch → MarkSketch 구독 관리...** → **이전 구매 복원** 클릭
  - **iPad / iPhone**: **`⚙️ 설정` → MarkSketch 플랜 & 구독 → 이전 구매 복원 (Mac · iPad · iPhone 공용)** 탭

### 1.2 등급 업그레이드 · 변경 및 구독 해지
- **등급 변경 (Basic ↔ Pro ↔ Premium)**: Apple ID 구독 설정 또는 앱 내 플랜 선택 창에서 언제든 상위·하위 등급으로 변경할 수 있습니다. 상위 등급 업그레이드 시 기존 결제 잔여 기간은 Apple 정책에 따라 자동 일할 정산됩니다.
- **평생회원 전환**: 연간 구독 이용 중 **평생회원(`$79.99` 1회 결제)**을 구매하신 경우, 중복 갱신을 방지하기 위해 Apple ID 구독 설정에서 기존 연간 구독의 자동 갱신을 해제해 주세요.
- **구독 관리 및 해지 링크**:
  - Apple (Mac · iPad · iPhone): [https://apps.apple.com/account/subscriptions](https://apps.apple.com/account/subscriptions)
  - Microsoft Store (Windows): [https://account.microsoft.com/services](https://account.microsoft.com/services)
  - Google Play (Android): [https://play.google.com/store/account/subscriptions](https://play.google.com/store/account/subscriptions)

### 1.3 환불 요청 안내
- 모든 인앱 결제는 각 공식 앱 스토어(Apple App Store · Microsoft Store · Google Play)가 직접 처리합니다.
- 결제 오류 또는 환불이 필요하신 경우 각 스토어 공식 환불 창구를 이용해 주세요.
  - Apple 환불 신청: [https://reportaproblem.apple.com/](https://reportaproblem.apple.com/)
  - Microsoft Store 환불: [https://support.microsoft.com/ko-kr/account-billing](https://support.microsoft.com/ko-kr/account-billing)
  - Google Play 환불: [https://support.google.com/googleplay/answer/2479637](https://support.google.com/googleplay/answer/2479637)

---

## 2. 문제 해결 (Troubleshooting)

### 2.1 슬라이드 강의 녹화 시 마이크/화면 녹화 권한이 요청될 때
- **macOS**: **시스템 설정 → 개인정보 보호 및 보안 → 화면 및 시스템 오디오 녹음** 및 **마이크**에서 **MarkSketch**를 허용한 뒤 앱을 재실행해 주세요.
- **iPad / iPhone**: **설정 → MarkSketch → 마이크** 접근 권한을 켜 주세요.

### 2.2 로컬 LLM (Ollama / LM Studio) 연결이 되지 않을 때
- 같은 Wi-Fi(LAN) 내 로컬 LLM 서버(`http://192.168.x.x:11434` 등)에 연결하려면 iOS/iPadOS/macOS의 **로컬 네트워크 접근 권한**을 허용해 주세요.
- Ollama를 외부 기기(iPad/iPhone)에서 접속할 때는 호스트 PC에서 `OLLAMA_HOST=0.0.0.0` 환경 변수로 실행되어 있는지 확인해 주세요.

### 2.3 iCloud Drive 폴더가 보이지 않을 때
- iPad/iPhone **설정 → Apple 계정 → iCloud → iCloud Drive**가 켜져 있는지 확인해 주세요.
- 작업 영역에서 **`+` → iCloud Drive 폴더 연결**을 선택해 원하는 폴더를 등록하면 Mac과 실시간 동기화됩니다.

### 2.4 30일 무료 체험이 끝났는데 기존 문서를 열 수 있나요?
- **네, 영구적으로 열 수 있습니다.** MarkSketch는 로컬-퍼스트 앱이므로 체험이나 구독이 만료되어도 모든 `.md` 문서와 `.mkink` 판서를 앱 안에서 읽기 전용으로 자유롭게 열람하고, 4종 기본 내보내기(문서 PDF · HTML · GitHub `.md` · 결합 `.md`)를 영구 무료로 사용할 수 있습니다.

---

## 3. 공식 매뉴얼 및 문서

- [핵심 주요 기능 소개](./feature.md)
- [가격 및 3단계 플랜 · 평생회원 안내](./pricing.md)
- [시작하기 및 플랫폼별 설치 가이드](./start/index.md)
- [슬라이드 발표 및 MP4 강의 녹화 매뉴얼](./annotation/04-슬라이드-발표-및-강의-동영상-녹화.md)
- [이용약관 (Terms of Use)](./terms.md) · [개인정보 처리방침 (Privacy Policy)](./privacy.md)

---

## 4. 직접 문의 및 버그 제보 (Contact)

앱 사용 중 해결되지 않는 문제, 버그 제보, 기능 제안 또는 기업·교육기관 도입 문의는 아래 공식 채널로 접수해 주세요.
문의 시 앱의 **설정 → 앱 정보 → 버전 정보 복사** 내용을 함께 보내주시면 더욱 빠르게 확인해 드립니다.

- **공식 이슈 트래커 & 기술 지원**: [GitHub Issues (jinydev/markquill_for_mac)](https://github.com/jinydev/markquill_for_mac/issues)
- **공식 웹사이트**: [https://mark.jiny.app](https://mark.jiny.app)
- **운영자**: JinyDev (Hojin Lee)
- **응답 안내**: 접수된 문의는 영업일 기준 48시간 이내 확인 및 답변을 목표로 합니다.

---

[← 가격 및 구독 정책](./pricing.md) | [이용약관](./terms.md) | [개인정보 처리방침 →](./privacy.md)
