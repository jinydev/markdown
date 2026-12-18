---
title: 1. API 키 설정 및 OS별 암호화 보안 관리
version: MarkSketch v1.0.3
---

[홈](../index.md) > [AI 협업 문서 작성](./index.md) > **1. API 키 설정 및 보안 관리**

# 1. API 키 설정 및 OS별 암호화 보안 관리

MarkSketch는 중개 서버나 별도의 AI 월 구독을 강요하지 않는 **BYOK (Bring Your Own Key)** 방식입니다. **macOS · Windows · iPad · iPhone · Android 4개 플랫폼 모두** 본인의 API 키를 로컬에 암호화 보관하고 공급자 서버와 직접 HTTPS로 통신합니다.

---

## 1. 지원하는 AI 공급자 · 최신 기본 모델 & 실시간 모델 목록

설정 화면(**macOS `⌘,` → AI · 로컬 LLM 탭** · **Windows / iPad / iPhone / Android `⚙️ 설정`**)에서 원하는 공급자와 API 키를 등록합니다. macOS에서는 **라이브 모델 목록 불러오기**를 지원하며, AI 패널 상단 드롭다운에서 설정 창을 열지 않고도 실시간으로 모델을 전환할 수 있습니다.

### Google Gemini API
- **기본 텍스트 모델**: `gemini-3.5-flash-lite` *(구버전 기본값 자동 마이그레이션 지원)*
- **기본 이미지 모델 (macOS 전용)**: `gemini-nano-banana-3` *(클라우드 이미지 + 무료 티어 429 한도 시 텍스트 AI 벡터 SVG 자동 폴백)*
- **특징**: 빠른 응답 속도, 한국어 문서 요약·정리·번역·다이어그램 제작에 우수

### OpenAI API
- **기본 텍스트 모델**: `gpt-4o-mini` · `gpt-4.1`
- **기본 이미지 모델 (macOS 전용)**: `gpt-image-1`
- **특징**: 높은 지시 이행력, 구조화된 마크다운·표 생성에 강점

### Custom (OpenAI 호환 엔드포인트 · 로컬 LLM)
- **모델 지정**: 사용자 자유 입력 (`llama3`, `qwen2.5`, `gpt-4o-mini` 등)
- **특징**: 로컬 Ollama · LM Studio, OpenRouter, 사내 LLM 게이트웨이 등 OpenAI 호환 API 자유 연결 *(로컬 LLM 환경에서도 이미지 생성 시 벡터 SVG 엔진 자동 활용)*

---

## 2. 플랫폼별 로컬 암호화 보안 저장 구조

API 키가 마크다운 작업 영역 폴더나 Git 저장소에 실수로 유출되지 않도록, 모든 플랫폼에서 **작업 폴더와 완전히 분리된 앱 전용 암호화 영역**에 보관합니다.

### macOS
- **Apple CryptoKit AES-256-GCM**: 앱 전용 비공개 디렉터리의 `ai_config.enc` 파일(소유자 전용 권한 `0600`)에 매 저장 시 무작위 Nonce와 무결성 태그로 암호화합니다.

### iPad · iPhone
- **Apple CryptoKit AES-256-GCM**: 앱 샌드박스 비공개 저장소에 `.completeFileProtection` 파일 보호 옵션을 적용해 암호화합니다.

### Windows
- **Windows DPAPI (`ProtectedData.Protect`)**: `DataProtectionScope.CurrentUser` 사용자 계정 바인딩 암호화를 적용해 타 Windows 계정이나 타 PC로 설정 파일을 복사해도 복호화할 수 없습니다.

### Android
- **로컬 AES-256-GCM (`AES/GCM/NoPadding`)**: 앱 비공개 `SharedPreferences` 내에 암호화 보관합니다.

> 모든 플랫폼에서 API 요청을 보낼 때만 메모리 안에서 잠시 복호화해 사용하며, 개발사 서버로 API 키나 문서 내용을 절대 전송하지 않습니다.

---

[← AI 협업 개요](./index.md) | [전체 홈](../index.md) | [다음: 2. AI 채팅 및 협업 →](./02-블록-AI-채팅-및-협업.md)
