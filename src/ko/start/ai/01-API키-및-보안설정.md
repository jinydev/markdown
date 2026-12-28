---
title: 8.1 AI API 키 · 로컬 LLM 설정 및 OS별 암호화 보안
section: 사용자 매뉴얼
version: MarkSketch v1.0.3
---

# 8.1 AI API 키 · 로컬 LLM 설정 및 OS별 암호화 보안

MarkSketch는 중개 서버나 별도의 AI 월 구독을 강요하지 않는 **BYOK (Bring Your Own Key)** 방식입니다. **macOS · iPad · iPhone · Windows · Android 전 플랫폼**에서 본인의 API 키를 기기 내부에 암호화 보관하고 AI 공급자 서버 또는 로컬 LLM과 직접 통신합니다.

---

{% include manual_figure.html lang="ko" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. 지원하는 AI 공급자 · 로컬 LLM & 실시간 모델 목록

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="1. 지원하는 AI 공급자 · 로컬 LLM & 실시간 모델 목록" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

중계 서버 없이 Gemini · OpenAI API 키를 직결하거나, 데이터 외부 전송 0바이트인 100% 오프라인 로컬 Ollama · LM Studio를 즉시 전환합니다.

설정 화면(**macOS `⌘,` → AI · 로컬 LLM 탭** · **iPad/iPhone/Windows/Android `⚙️ 설정`**)에서 원하는 연결 방식과 API 키를 등록합니다. macOS · iPad · iPhone에서는 **라이브 모델 목록 불러오기**를 지원하며, AI 패널 상단 드롭다운에서 설정 창을 열지 않고도 실시간으로 모델을 전환할 수 있습니다.

</div>

<article class="ms-doc-article" markdown="1">
### Google Gemini API

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="Google Gemini API" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **기본 텍스트 모델**: `gemini-3.5-flash-lite` *(구버전 기본값 자동 마이그레이션 지원)*
- **기본 이미지 모델**: `gemini-nano-banana-3` *(클라우드 이미지 + 무료 티어 429 한도 시 텍스트 AI 벡터 SVG 자동 폴백)*
- **특징**: 빠른 스트리밍 응답 속도, 한국어 문서 요약·정리·번역·다이어그램 제작에 우수

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### OpenAI API

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/ai/promo_ai_hero.jpg' | relative_url }}" alt="OpenAI API" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **기본 텍스트 모델**: `gpt-4o-mini` · `gpt-4.1`
- **기본 이미지 모델**: `gpt-image-1`
- **특징**: 높은 지시 이행력, 구조화된 마크다운·표 생성에 강점

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 로컬 LLM (Ollama · LM Studio) & Custom OpenAI 호환 API

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="로컬 LLM (Ollama · LM Studio) & Custom OpenAI 호환 API" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **지원 모델**: `llama3.2`, `qwen2.5`, `deepseek-r1`, `gemma3` 등 로컬 서버 모델 자유 선택
- **특징**: **API 비용 0원 · 완전 오프라인/사내망 보안** 환경에서도 스트리밍 AI 채팅과 오프라인 벡터 SVG 다이어그램 생성을 그대로 이용할 수 있습니다. *(iPad/iPhone에서 같은 Wi-Fi의 Mac/PC Ollama에 연결할 때는 로컬 네트워크 권한을 허용해 주세요.)*

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

{% include manual_figure.html lang="ko" key="ai_drawer" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 플랫폼별 로컬 암호화 보안 저장 구조

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="2. 플랫폼별 로컬 암호화 보안 저장 구조" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

API 키가 마크다운 작업 영역 폴더나 Git 저장소에 실수로 유출되지 않도록, 모든 플랫폼에서 **작업 폴더와 완전히 분리된 앱 전용 암호화 영역**에 보관합니다.

</div>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **AES-256-GCM 암호화**: 앱 전용 비공개 디렉터리의 암호화 파일(소유자 전용 권한 `0600`)에 매 저장 시 무작위 Nonce와 무결성 태그로 보관합니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad · iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **AES-256-GCM + 기기 파일 보호**: 앱 샌드박스 비공개 저장소에 암호화 보관합니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Windows 사용자 계정 바인딩 암호화(DPAPI)**: 현재 Windows 사용자 계정으로만 복호화할 수 있어 타 PC로 복사해도 안전합니다.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **로컬 AES-256-GCM 암호화**: 앱 비공개 보안 영역에 암호화 보관합니다.

> 모든 플랫폼에서 API 요청을 보낼 때만 메모리 안에서 잠시 복호화해 사용하며, 개발사 서버로 API 키나 문서 내용을 절대 전송하지 않습니다.

[← 이전: 7.3 원격 연동 및 PAT 보안 인증](../git/03-원격연동-및-PAT보안인증.md) | [매뉴얼 홈](../index.md) | [다음: 8.2 스트리밍 AI 채팅 · Confirm Diff 협업 →](./02-블록-AI-채팅-및-협업.md)

</div>
</div>
</article>
</section>
