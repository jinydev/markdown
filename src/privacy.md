---
title: MarkSketch 개인정보 처리방침 (Privacy Policy)
version: MarkSketch v1.0.3
---

[홈](./index.md) > **개인정보 처리방침**

# MarkSketch 개인정보 처리방침 (Privacy Policy)

*최종 업데이트: 2026년 12월 19일*

JinyDev(이하 "개발자")는 **MarkSketch**(macOS, iPadOS, iOS, Windows, Android 앱 일체) 사용자의 프라이버시를 최우선으로 설계했습니다. MarkSketch는 **100% 로컬 우선(Local-First)** 아키텍처로 동작하며, 사용자의 문서나 개인정보를 수집하는 별도의 백엔드 서버를 운영하지 않습니다.

---

## 1. 수집하지 않는 정보 (Zero Tracking)

MarkSketch는 다음 정보를 **수집, 저장, 추적, 제3자 판매하지 않습니다**:

- 사용자가 작성하거나 열람하는 마크다운 문서(`.md`), 강의 판서(`.mkink`), 슬라이드 녹화 영상(`.mp4`), 이미지 및 폴더 목록
- 사용자 이름, 이메일, 전화번호, 위치 정보, 기기 광고 식별자(IDFA)
- 앱 사용 패턴 분석(Analytics), 행동 추적(Telemetry), 광고 SDK 데이터

## 2. 기기 내 보안 저장 · 암호화 및 시스템 권한

MarkSketch가 기능 수행을 위해 로컬에 저장하는 설정 정보는 모두 사용자의 기기 내부에만 머뭅니다.

1. **AI API 키 (BYOK)**: 사용자가 입력한 Google Gemini, OpenAI, Custom API 키는 Apple **CryptoKit AES-256-GCM**, Windows **DPAPI(`ProtectedData`)**, 또는 Android **Keystore AES-256-GCM**으로 암호화되어 기기 내부 보안 저장소에만 보관되며, 개발자 서버를 거치지 않고 사용자가 지정한 AI 공급자 API 엔드포인트로 직접 HTTPS 통신합니다.
2. **Git 원격 인증 토큰 (PAT)**: 원격 저장소 Push/Pull용 Personal Access Token 역시 작업 영역 폴더 외부의 기기 로컬 저장소에 **AES-256-GCM**으로 암호화 보관되며(macOS 파일 권한 `0600`), `.git` 저장소나 문서 폴더에 평문으로 기록되지 않습니다.
3. **작업 영역 접근 권한**: 사용자가 직접 선택한 폴더만 macOS/iOS **Security-Scoped Bookmark** 또는 Android **Storage Access Framework(SAF)** 표준 메커니즘을 통해 안전하게 접근합니다.
4. **마이크 · 화면 녹화 권한 (선택 — 강의 녹화 시에만 사용)**: 슬라이드 발표 모드에서 사용자가 직접 강의 녹화를 시작할 때만 마이크 음성 및 발표 창 화면을 캡처하며, 녹화된 MP4 파일은 사용자의 로컬 `videos/` 폴더에만 저장되고 외부 서버로 전송되지 않습니다.
5. **로컬 네트워크 권한 (선택 — 로컬 LLM 모드 시에만 사용)**: 사용자가 Ollama · LM Studio 등 로컬 네트워크(LAN) 상의 LLM 서버 URL을 직접 설정한 경우에만 해당 로컬 주소로 직접 통신합니다.

## 3. 스토어 결제 및 클라우드 연동 (App Store · Microsoft Store · Google Play · iCloud · Drive · OneDrive)

1. **인앱 구독 및 평생회원 결제 (StoreKit 2 / Microsoft StoreContext / Google Play Billing)**:
   - 3단계 연간 구독(Basic `$9.99`/년 · Pro `$19.99`/년 · Premium `$29.99`/년), 평생회원(`$79.99` 1회 결제), 구매 복원 및 영수증 검증은 전적으로 Apple의 **StoreKit 2**, Microsoft의 **StoreContext**, 또는 Google의 **Play Billing Library**를 통해 처리됩니다.
   - 결제 수단, 청구 주소, 계정 정보는 각 스토어(Apple / Microsoft / Google)가 직접 관리하며 개발자는 이에 접근하지 않습니다.
2. **클라우드 폴더 동기화 (선택)**:
   - 사용자가 **iCloud Drive**(Apple), **Microsoft OneDrive**(Windows · Android), 또는 **Google Drive**(Android SAF) 폴더를 작업 영역으로 연결한 경우, 파일 동기화는 각 클라우드 공급자 인프라를 통해 이루어지며 해당 서비스의 개인정보 처리방침이 적용됩니다.

## 4. 제3자 서비스로의 직접 통신 (사용자 명시적 실행 시)

다음의 경우에 한해 사용자의 명시적인 조작으로 외부 서비스와 직접 통신이 발생합니다:

- **AI 협업 기능 실행 시**: 사용자가 프롬프트를 전송할 때, 선택한 텍스트·프롬프트가 사용자가 등록한 AI 공급자(Google, OpenAI 등) API 또는 로컬 LLM 서버로 직접 전송됩니다.
- **Git Push / Pull 실행 시**: 사용자가 원격 저장소 동기화를 실행할 때, 설정한 원격 URL(GitHub, GitLab 등)과 직접 통신합니다.
- **문서 내 원격 URL 이미지 및 YouTube 임베드 표시 시**: 마크다운 문서에 `https://...` 외부 이미지 링크나 YouTube 링크가 포함된 경우 WebKit이 해당 리소스를 표시하기 위해 요청할 수 있습니다.

## 5. 아동의 개인정보 보호

MarkSketch는 별도의 회원가입이나 개인정보 수집 절차가 없으며, 만 14세 미만 아동의 개인정보를 의도적으로 수집하지 않습니다.

## 6. 방침 변경 및 문의

- 본 개인정보 처리방침이 변경되는 경우 공식 웹사이트(`https://mark.jiny.app/privacy.html`)를 통해 공지합니다.
- 개인정보 관련 문의 및 고객 지원: [고객 지원 센터 (mark.jiny.app/support)](./support.md) · [GitHub Issues](https://github.com/jinydev/markquill_for_mac/issues)

---

[← 이용약관](./terms.md) | [고객 지원](./support.md) | [가격 및 플랜 안내 →](./pricing.md)
