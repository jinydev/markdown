(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'jp', 'fr', 'de', 'es', 'zh'];

  // Map between canonical ASCII subpaths (used by en, jp, fr, de, es, zh) and Korean subpaths (/ko/...)
  // Format: [asciiBarePath, koBarePath]
  var KO_MAP = [
    ['/start/getting-started/01-install.html', '/start/01-설치-및-화면구성.html'],
    ['/start/getting-started/02-layout.html', '/start/getting-started/02-메뉴-및-화면구성.html'],
    ['/start/getting-started/03-plans-restore.html', '/start/04-무료-Pro-및-구매복원.html'],
    ['/start/workspace/01-workspace-explorer.html', '/start/02-작업영역-및-파일탐색기.html'],
    ['/start/workspace/02-multitab-quickopen.html', '/start/workspace/02-멀티탭-최근기록-빠른열기.html'],
    ['/start/workspace/03-cloud-sync.html', '/start/workspace/03-클라우드-동기화-전략.html'],
    ['/start/workspace/04-mobile-swipe-move.html', '/start/workspace/04-모바일-스와이프-및-파일이동.html'],
    ['/start/editing/01-editing-modes.html', '/start/editing/01-편집모드-및-분할동기화.html'],
    ['/start/editing/02-save-lock-reload.html', '/start/editing/02-저장-자동저장-다시읽기.html'],
    ['/start/editing/03-focus-folding-themes.html', '/start/editing/03-집중도구-폴딩-테마.html'],
    ['/start/editing/04-rich-copy-links.html', '/start/editing/04-서식복사-및-스마트붙여넣기.html'],
    ['/start/productivity/01-command-palette-search.html', '/start/productivity/01-커맨드팔레트-및-전체검색.html'],
    ['/start/productivity/02-os-quicklook.html', '/start/productivity/02-Finder-QuickLook-OS통합.html'],
    ['/start/productivity/03-settings-shortcuts.html', '/start/03-환경설정-및-단축키.html'],
    ['/start/export/01-export-formats.html', '/start/export/01-문서-내보내기-5종.html'],
    ['/start/annotation/01-tools-8types.html', '/start/annotation/01-판서시작-및-도구8종.html'],
    ['/start/annotation/02-scroll-mkink.html', '/start/annotation/02-스크롤연동-및-mkink저장.html'],
    ['/start/annotation/03-lecture-pdf.html', '/start/annotation/03-강의활용-및-PDF내보내기.html'],
    ['/start/annotation/04-slides-mp4.html', '/start/annotation/04-슬라이드-발표-및-강의-동영상-녹화.html'],
    ['/start/annotation/05-pdf-viewer-ink.html', '/start/annotation/05-PDF-읽기-판서-및-프레젠테이션.html'],
    ['/start/git/01-init-diff-staging.html', '/start/git/01-저장소초기화-및-변경관리.html'],
    ['/start/git/02-commits-snapshots-branches.html', '/start/git/02-커밋-스냅샷복원-브랜치.html'],
    ['/start/git/03-remote-pat-security.html', '/start/git/03-원격연동-및-PAT보안인증.html'],
    ['/start/ai/01-api-keys-security.html', '/start/ai/01-API키-및-보안설정.html'],
    ['/start/ai/02-ai-chat-confirm-diff.html', '/start/ai/02-블록-AI-채팅-및-협업.html'],
    ['/start/ai/03-image-svg-styles.html', '/start/ai/03-생성형-이미지-및-스타일가이드.html'],
    ['/syntax/standard/01-headings-emphasis.html', '/syntax/standard/01-제목-문단-강조.html'],
    ['/syntax/standard/02-lists-quotes.html', '/syntax/standard/02-목록-체크박스-인용구.html'],
    ['/syntax/standard/03-links-images-tables.html', '/syntax/standard/03-링크-이미지-표.html'],
    ['/syntax/standard/04-code-html.html', '/syntax/standard/04-코드블록-HTML.html'],
    ['/syntax/extended/01-image-layout.html', '/syntax/extended/01-이미지-크기-배치.html'],
    ['/syntax/extended/02-columns.html', '/syntax/extended/02-다단-레이아웃.html'],
    ['/syntax/extended/03-callouts.html', '/syntax/extended/03-콜아웃-강조박스.html'],
    ['/syntax/extended/04-includes.html', '/syntax/extended/04-문서분할-및-인라인결합.html'],
    ['/syntax/extended/05-highlight-math-yaml.html', '/syntax/extended/05-형광펜-수식-Frontmatter-호환.html'],
    ['/syntax/extended/06-mermaid-youtube.html', '/syntax/extended/06-Mermaid-다이어그램-및-YouTube-임베드.html'],
    ['/syntax/extended/07-charts-collapse.html', '/syntax/extended/07-오프라인-차트-및-접기-아코디언.html']
  ];

  function normalizePath(pathname) {
    var decoded = pathname;
    try {
      decoded = decodeURIComponent(pathname);
    } catch (e) {}
    if (decoded.endsWith('/index.html')) {
      decoded = decoded.slice(0, -'index.html'.length);
    }
    return decoded || '/';
  }

  function stripLangPrefix(path) {
    var m = path.match(/^\/(ko|jp|fr|de|es|zh)(\/.*)?$/);
    if (m) {
      return { lang: m[1], bare: m[2] || '/' };
    }
    return { lang: 'en', bare: path };
  }

  function resolveTargetUrl(targetLang) {
    if (SUPPORTED.indexOf(targetLang) === -1) return '/';

    var current = normalizePath(window.location.pathname);
    var parsed = stripLangPrefix(current);
    var bare = parsed.bare;

    // Convert Korean slug <-> canonical ASCII slug seamlessly
    if (parsed.lang === 'ko' && targetLang !== 'ko') {
      for (var i = 0; i < KO_MAP.length; i++) {
        if (KO_MAP[i][1] === bare) {
          bare = KO_MAP[i][0];
          break;
        }
      }
    } else if (parsed.lang !== 'ko' && targetLang === 'ko') {
      for (var j = 0; j < KO_MAP.length; j++) {
        if (KO_MAP[j][0] === bare) {
          bare = KO_MAP[j][1];
          break;
        }
      }
    }

    var prefix = targetLang === 'en' ? '' : '/' + targetLang;
    if (bare === '/') {
      return prefix ? prefix + '/' : '/';
    }
    return prefix + bare;
  }

  function getFallbackUrl(targetLang, candidate) {
    var prefix = targetLang === 'en' ? '' : '/' + targetLang;
    if (candidate.indexOf('/start/') !== -1) return prefix + '/start/';
    if (candidate.indexOf('/syntax/') !== -1) return prefix + '/syntax/';
    if (candidate.indexOf('/annotation/') !== -1) return prefix + '/annotation/';
    if (candidate.indexOf('/git/') !== -1) return prefix + '/git/';
    if (candidate.indexOf('/ai/') !== -1) return prefix + '/ai/';
    return prefix ? prefix + '/' : '/';
  }

  function switchLanguage(targetLang) {
    try {
      window.localStorage.setItem('marksketch_lang', targetLang);
    } catch (e) {}

    var targetUrl = resolveTargetUrl(targetLang);
    var hash = window.location.hash || '';

    if (typeof window.fetch === 'function') {
      window.fetch(targetUrl, { method: 'HEAD' })
        .then(function (res) {
          if (res.ok) {
            window.location.href = targetUrl + hash;
          } else {
            window.location.href = getFallbackUrl(targetLang, targetUrl);
          }
        })
        .catch(function () {
          window.location.href = targetUrl + hash;
        });
    } else {
      window.location.href = targetUrl + hash;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.mq-lang-btn[data-lang], .mq-footer-lang-link[data-lang]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var lang = btn.getAttribute('data-lang');
        if (!lang) return;
        e.preventDefault();
        switchLanguage(lang);
      });
    });
  });
})();
