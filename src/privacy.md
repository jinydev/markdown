---
title: MarkQuill 개인정보 처리방침 (Privacy Policy)
version: MarkQuill v1.0.3
---

[홈](./index.md) > **개인정보 처리방침**

# MarkQuill 개인정보 처리방침 (Privacy Policy)

*최종 업데이트: 2026년 12월 8일*

JinyDev(이하 "개발자")는 **MarkQuill**(macOS, Windows, iPadOS, iOS, Android 앱 일체) 사용자의 프라이버시를 최우선으로 설계했습니다. MarkQuill은 **100% 로컬 우선(Local-First)** 아키텍처로 동작하며, 사용자의 문서나 개인정보를 수집하는 별도의 백엔드 서버를 운영하지 않습니다.

---

## 1. 수집하지 않는 정보 (Zero Tracking)

MarkQuill은 다음 정보를 **수집, 저장, 추적, 제3자 판매하지 않습니다**:

- 사용자가 작성하거나 열람하는 마크다운 문서(`.md`), 강의 판서(`.mkink`), 이미지 및 폴더 목록
- 사용자 이름, 이메일, 전화번호, 위치 정보, 기기 광고 식별자(IDFA)
- 앱 사용 패턴 분석(Analytics), 행동 추적(Telemetry), 광고 SDK 데이터

## 2. 기기 내 보안 저장 및 암호화

MarkQuill이 기능 수행을 위해 로컬에 저장하는 설정 정보는 모두 사용자의 기기 내부에만 머뭅니다.

1. **AI API 키 (BYOK)**: 사용자가 입력한 Google Gemini, OpenAI, Custom API 키는 Apple **CryptoKit AES-256-GCM**, Windows **DPAPI(`ProtectedData`)**, 또는 Android **Keystore AES-256-GCM**으로 암호화되어 기기 내부 보안 저장소에만 보관되며, 개발자 서버를 거치지 않고 사용자가 지정한 AI 공급자 API 엔드포인트로 직접 HTTPS 통신합니다.
2. **Git 원격 인증 토큰 (PAT)**: 원격 저장소 Push/Pull용 Personal Access Token 역시 작업 영역 폴더 외부의 기기 로컬 저장소에 **AES-256-GCM**으로 암호화 보관되며(macOS 파일 권한 `0600`), `.git` 저장소나 문서 폴더에 평문으로 기록되지 않습니다.
3. **작업 영역 접근 권한**: 사용자가 직접 선택한 폴더만 macOS/iOS **Security-Scoped Bookmark** 또는 Android **Storage Access Framework(SAF)** 표준 메커니즘을 통해 안전하게 접근합니다.

## 3. 스토어 결제 및 클라우드 연동 (App Store · Microsoft Store · Google Play · iCloud · Drive · OneDrive)

1. **인앱 구독 및 결제 (StoreKit 2 / Microsoft StoreContext / Google Play Billing 7)**:
   - 연간 통합 구독(`$9.99/년`), 구매 복원 및 영수증 검증은 전적으로 Apple의 **StoreKit 2**, Microsoft의 **StoreContext**, 또는 Google의 **Play Billing Library**를 통해 처리됩니다.
   - 결제 수단, 청구 주소, 계정 정보는 각 스토어(Apple / Microsoft / Google)가 직접 관리하며 개발자는 이에 접근하지 않습니다.
2. **클라우드 폴더 동기화 (선택)**:
   - 사용자가 **iCloud Drive**(Apple), **Microsoft OneDrive**(Windows · Android), 또는 **Google Drive**(Android SAF) 폴더를 작업 영역으로 연결한 경우, 파일 동기화는 각 클라우드 공급자 인프라를 통해 이루어지며 해당 서비스의 개인정보 처리방침이 적용됩니다.

## 4. 제3자 서비스로의 직접 통신 (사용자 명시적 실행 시)

다음의 경우에 한해 사용자의 명시적인 조작으로 외부 서비스와 직접 통신이 발생합니다:

- **AI 협업 기능 실행 시**: 사용자가 프롬프트를 전송할 때, 선택한 텍스트·프롬프트가 사용자가 등록한 AI 공급자(Google, OpenAI 등) API로 직접 전송됩니다.
- **Git Push / Pull 실행 시**: 사용자가 원격 저장소 동기화를 실행할 때, 설정한 원격 URL(GitHub, GitLab 등)과 직접 통신합니다.
- **문서 내 원격 URL 이미지 표시 시**: 마크다운 문서에 `https://...` 외부 이미지 링크가 포함된 경우 WebKit이 해당 이미지를 표시하기 위해 요청할 수 있습니다.

## 5. 아동의 개인정보 보호

MarkQuill은 별도의 회원가입이나 개인정보 수집 절차가 없으며, 만 14세 미만 아동의 개인정보를 의도적으로 수집하지 않습니다.

## 6. 방침 변경 및 문의

- 본 개인정보 처리방침이 변경되는 경우 공식 웹사이트(`https://markdown.jiny.dev/privacy.html`)를 통해 공지합니다.
- 개인정보 관련 문의: [GitHub Issues (jinydev/markquill_for_mac)](https://github.com/jinydev/markquill_for_mac/issues)

---

[← 이용약관](./terms.md) | [가격 및 구독 정책 →](./pricing.md)
