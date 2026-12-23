/* =====================================================================
   YK OS — Window Manager, Dock Physics, Safari History, Finder, Photos,
   Quick Look, Spotlight, Context Menus & Preferences
   ===================================================================== */
(function () {
  'use strict';

  var STORAGE_WALL = 'yk_os_wallpaper_v132';
  var STORAGE_THEME = 'yk_os_theme';

  /* ---------- All 33 Real Photos Inventory ---------- */
  var PHOTOS = [
    { src: 'assets/barager-photo-1.jpg', title: 'B라거 제로 포토콜 현장 1', album: 'events', date: '2026.08.12' },
    { src: 'assets/barager-photo-2.jpg', title: 'B라거 제로 포토콜 현장 2', album: 'events', date: '2026.08.12' },
    { src: 'assets/yeon-trophy.jpg', title: '故 연덕춘 고문 복원 트로피', album: 'events', date: '2025.08.12' },
    { src: 'assets/awards-group.jpg', title: 'KPGA 제네시스 대상 시상식 단체', album: 'events', date: '2025.11.12' },
    { src: 'assets/awards-trophy.jpg', title: '제네시스 대상 트로피 수상자', album: 'events', date: '2025.11.12' },
    { src: 'assets/allstar-hifive.jpg', title: 'KPGA 올스타전 하이파이브', album: 'events', date: '2025' },
    { src: 'assets/allstar-jeju.jpg', title: 'KPGA 올스타 챔피언십 제주', album: 'events', date: '2025' },
    { src: 'assets/press-meeting.jpg', title: 'KPGA 공식 기자간담회', album: 'events', date: '2025' },
    { src: 'assets/profile.jpg', title: '최여경 프로필', album: 'events', date: '2026' },

    { src: 'assets/barager-coverage.jpg', title: 'B라거 제로 네이버 뉴스 커버리지', album: 'pr', date: '2026.08.12', outlet: '네이버 뉴스', url: 'https://www.joongang.co.kr/article/25452722' },
    { src: 'assets/barager-news.jpg', title: 'B라거 제로 공식 보도자료', album: 'pr', date: '2026.08.12', outlet: '한국타이어', url: 'https://www.hankooktire.com/kr/ko/company/media-list/media-detail.633724.html' },
    { src: 'assets/yeon-coverage-1.jpg', title: '연덕춘 기록 정정 보도 캡처 1', album: 'pr', date: '2025.08.12', outlet: '연합뉴스', url: 'https://www.yna.co.kr/view/AKR20250812072300007' },
    { src: 'assets/yeon-coverage-2.jpg', title: '연덕춘 기록 정정 보도 캡처 2', album: 'pr', date: '2025.08.12', outlet: 'SBS 뉴스', url: 'https://news.sbs.co.kr/news/endPage.do?news_id=N1008214262' },
    { src: 'assets/coverage-1.jpg', title: 'KPGA 개막전 이상엽 역전 우승', album: 'pr', date: '2026.04.19', outlet: '데일리안', url: 'https://www.dailian.co.kr/news/view/1635285/' },
    { src: 'assets/coverage-2.jpg', title: '모두를 위한 KPGA 선수권대회', album: 'pr', date: '2025.06.21', outlet: '스포츠동아', url: 'https://sports.donga.com/sports/article/all/20250621/131853796/1' },

    { src: 'assets/ig-before-feed.jpg', title: '인스타그램 BEFORE 피드', album: 'sns', date: '2023' },
    { src: 'assets/ig-after-feed.jpg', title: '인스타그램 AFTER 피드 (템플릿 5종)', album: 'sns', date: '2025' },
    { src: 'assets/ig-before-profile.jpg', title: '인스타그램 BEFORE 프로필', album: 'sns', date: '2023' },
    { src: 'assets/ig-after-profile.jpg', title: '인스타그램 AFTER 프로필 (3만)', album: 'sns', date: '2025' },

    { src: 'assets/yt-before.jpg', title: '유튜브 BEFORE 채널', album: 'yt', date: '2023' },
    { src: 'assets/yt-after.jpg', title: '유튜브 AFTER 채널', album: 'yt', date: '2025' },
    { src: 'assets/yt-thumb-1m-vertical.jpg', title: '이태훈 숏폼 (109만 조회 1위)', album: 'yt', date: '2025' },
    { src: 'assets/yt-thumb-doc.jpg', title: 'KPGA 다큐 온 앤 오프 그린', album: 'yt', date: '2026.04.13' },
    { src: 'assets/yt-thumb-skills.jpg', title: 'KPGA 스킬스 챌린지 3클럽', album: 'yt', date: '2026.03.11' }
  ];

  var FINDER_ITEMS = [
    { name: '소개_About.safari', folder: 'root', type: 'app', target: 'safari:about', meta: 'Safari 문서' },
    { name: 'Events', folder: 'root', type: 'folder', target: 'finder:events', meta: '폴더 · 4개 항목' },
    { name: 'PR', folder: 'root', type: 'folder', target: 'finder:pr', meta: '한국프로골프투어 · 한국타이어' },
    { name: 'Digital Marketing', folder: 'root', type: 'folder', target: 'finder:sns', meta: 'KPGA_OFFICIAL · 6개 항목' },
    { name: '경력기술서.pdf', folder: 'root', type: 'pdf', target: 'win:preview', meta: '신문형 성장 서사' },
    { name: '연락처.vcf', folder: 'root', type: 'vcf', target: 'safari:contact', meta: '연락처 카드' },

    { name: 'B라거 제로 포토콜', folder: 'events', type: 'img', src: 'assets/barager-photo-1.jpg', target: 'case:barager', meta: '사진부 17개 · 총 108건' },
    { name: '故 연덕춘 기록 복원', folder: 'events', type: 'img', src: 'assets/yeon-trophy.jpg', target: 'case:yeon', meta: '서울 한국프레스센터 · 방송 뉴스' },
    { name: '제네시스 대상 시상식', folder: 'events', type: 'img', src: 'assets/awards-group.jpg', target: 'case:awards', meta: '약 400명(368석) · 생방송 88분' },
    { name: 'KPGA 팬 이벤트', folder: 'events', type: 'img', src: 'assets/allstar-hifive.jpg', target: 'case:fans', meta: '2022~2026.05' },

    { name: '이상엽 개막전 우승', folder: 'pr', type: 'img', src: 'assets/coverage-1.jpg', target: 'safari:pr:sport', meta: '2026.04.19 · 스포츠 PR' },
    { name: 'KPGA 선수권대회', folder: 'pr', type: 'img', src: 'assets/coverage-2.jpg', target: 'safari:pr:sport', meta: '2025.06.21 · 스포츠 PR' },

    { name: 'IG BEFORE 피드', folder: 'sns', type: 'img', src: 'assets/ig-before-feed.jpg', target: 'ql:assets/ig-before-feed.jpg', meta: 'Instagram · Before' },
    { name: 'IG AFTER 피드', folder: 'sns', type: 'img', src: 'assets/ig-after-feed.jpg', target: 'ql:assets/ig-after-feed.jpg', meta: 'Instagram · After' },
    { name: 'IG AFTER 프로필', folder: 'sns', type: 'img', src: 'assets/ig-after-profile.jpg', target: 'ql:assets/ig-after-profile.jpg', meta: '8천→3만 (3.75배)' },
    { name: 'YT 100만 숏폼', folder: 'sns', type: 'img', src: 'assets/yt-thumb-1m-vertical.jpg', target: 'ql:assets/yt-thumb-1m-vertical.jpg', meta: '1,099,971회' },
    { name: 'YT BEFORE 채널', folder: 'sns', type: 'img', src: 'assets/yt-before.jpg', target: 'ql:assets/yt-before.jpg', meta: 'YouTube · Before' },
    { name: 'YT AFTER 채널', folder: 'sns', type: 'img', src: 'assets/yt-after.jpg', target: 'ql:assets/yt-after.jpg', meta: 'YouTube · After' }
  ];

  var NOTES = [
    {
      id: 'note1',
      title: '왜 현장 연출을 좋아하고 잘하는가',
      date: '2026년 12월 22일 오후 7:15',
      sub: '무대 위 3분을 위해 3개월을 묶는 일',
      html: '<p>보도자료는 문장으로 사람을 설득하고, 행사는 <strong>공간과 동선</strong>으로 기억을 남깁니다.</p><ul><li><strong>한국타이어 B라거 제로 포토콜</strong>: 타이어 회사와 무알콜 맥주 사이에 ‘안전운전’ 한 줄을 끼워 넣어 사진부 17개사 참석·총 108건(지면 4·온라인 104)을 만들었습니다.</li><li><strong>故 연덕춘 고문 복원 행사</strong>: 광복절 사흘 전(2025.08.12) 서울 한국프레스센터에서 트로피를 공개해 방송 뉴스와 주요 매체 보도로 이어졌습니다.</li><li><strong>KPGA 제네시스 대상 시상식</strong>: 약 400명(368석) 규모에서 VIP 좌석·기자석·무대 영상·SBS골프2 생방송 88분을 한 일정표로 묶어 굴렸습니다.</li></ul>'
    },
    {
      id: 'note2',
      title: '보도자료·언론 대응 체크리스트',
      date: '2026년 12월 21일',
      sub: '월 20건+, 연 60회 배포하며 지킨 기준',
      html: '<p>기자는 바쁘고, 지면은 짧습니다. 초안을 보낼 때 꼭 확인하는 4가지입니다.</p><ul><li><strong>첫 문장 리드</strong>: 누가·언제·왜 중요한지가 첫 2줄에 끝나야 합니다.</li><li><strong>숫자 팩트체크</strong>: 성장률은 배수와 증가율을 구분합니다. (예: 8,000 → 30,000 = <strong>3.75배 / +275% 증가</strong>)</li><li><strong>사진 컷 설계</strong>: 기사 썸네일로 바로 쓸 수 있는 가로형 메인 컷을 먼저 확보합니다.</li><li><strong>사후 모니터링</strong>: 배포 다음 날 오전 동향 보고까지 끝나야 한 건의 완료입니다.</li></ul>'
    },
    {
      id: 'note3',
      title: '지금 찾는 다음 무대',
      date: '2026년 12월 22일',
      sub: '인하우스 홍보 · 브랜드 이벤트 · 조직문화',
      html: '<p>2026년 12월 14일 한국타이어앤테크놀로지(주) 퇴사 이후, 오래 호흡을 맞출 수 있는 인하우스 팀을 찾고 있습니다.</p><ul><li><strong>강점 영역</strong>: 언론홍보, 미디어 이벤트·포토콜, 사내·외 행사 기획 및 현장 연출, SNS 채널 성장</li><li><strong>희망 지역</strong>: 수원 · 판교 · 강남 · 분당권</li><li><strong>연락처</strong>: 010-4998-6414 · hymka78@naver.com</li></ul>'
    }
  ];

  var APP_NAMES = {
    sticky: '메모',
    safari: 'Safari',
    finder: 'Finder',
    photos: '사진',
    preview: '미리보기',
    notes: '메모',
    settings: '시스템 설정',
    reader: '미리보기'
  };

  /* ---------- Utilities ---------- */
  var zTop = 40;
  var focusedWin = 'safari';
  var safariHistory = [];
  var safariHistIdx = -1;
  var currentSafariTab = 'about';
  var currentCase = null;
  var currentFinderFolder = 'pr';
  var currentFinderView = 'icons';
  var currentAlbum = 'all';
  var qlIndex = 0;
  var qlList = PHOTOS.slice();
  var toastTimer = null;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function showToast(msg) {
    var el = $('#macToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 2000);
  }

  function copyText(text, label) {
    var done = function () { showToast((label || '텍스트') + ' 복사했어요'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }
  function fallbackCopy(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    cb();
  }

  /* ---------- Live Korean Clock ---------- */
  function updateClock() {
    var el = $('#mbClock');
    if (!el) return;
    var now = new Date();
    var days = ['일', '월', '화', '수', '목', '금', '토'];
    var m = now.getMonth() + 1;
    var d = now.getDate();
    var wd = days[now.getDay()];
    var h = now.getHours();
    var min = now.getMinutes();
    var ampm = h < 12 ? '오전' : '오후';
    var h12 = h % 12 || 12;
    el.textContent = m + '월 ' + d + '일 (' + wd + ') ' + ampm + ' ' + h12 + ':' + (min < 10 ? '0' + min : min);
  }
  updateClock();
  setInterval(updateClock, 20000);

  /* ---------- Wallpaper & Theme Persistence ---------- */
  function applyWallpaper(name, persist) {
    $$('.wallpaper-layer').forEach(function (l) {
      l.classList.toggle('is-active', l.dataset.wall === name);
    });
    $$('[data-set-wall]').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.setWall === name);
    });
    if (persist) {
      try { localStorage.setItem(STORAGE_WALL, name); } catch (e) {}
    }
  }
  function applyTheme(theme, persist) {
    var isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    $$('[data-theme-btn]').forEach(function (b) {
      b.classList.toggle('is-on', b.dataset.themeBtn === (isDark ? 'dark' : 'light'));
    });
    var ccDark = $('#ccDarkToggle');
    if (ccDark) ccDark.classList.toggle('is-on', isDark);
    if (persist) {
      try { localStorage.setItem(STORAGE_THEME, isDark ? 'dark' : 'light'); } catch (e) {}
    }
  }

  // Load saved preferences (never overwrite on load)
  try {
    var savedWall = localStorage.getItem(STORAGE_WALL);
    if (savedWall) applyWallpaper(savedWall, false);
    var savedTheme = localStorage.getItem(STORAGE_THEME);
    if (savedTheme) applyTheme(savedTheme, false);
  } catch (e) {}

  /* ---------- Window Manager ---------- */
  function updateDockIndicators() {
    $$('.dock-item[data-open-win]').forEach(function (btn) {
      var id = btn.dataset.openWin;
      var w = $('#win-' + id);
      var running = w && !w.classList.contains('is-closed');
      btn.classList.toggle('is-running', !!running);
    });
  }

  function focusWin(id) {
    var w = $('#win-' + id);
    if (!w) return;
    $$('.mac-win').forEach(function (el) { el.classList.remove('is-focused'); });
    w.classList.add('is-focused');
    w.style.zIndex = String(++zTop);
    focusedWin = id;
    var mbApp = $('#mbAppName');
    if (mbApp) mbApp.textContent = APP_NAMES[id] || 'Finder';
  }

  function openWin(id, bounce) {
    var w = $('#win-' + id);
    if (!w) return;
    var wasClosed = w.classList.contains('is-closed') || w.classList.contains('is-minimized');
    w.classList.remove('is-closed', 'is-minimized');
    focusWin(id);
    updateDockIndicators();
    if (bounce || wasClosed) {
      var dockBtn = $('.dock-item[data-open-win="' + id + '"]');
      if (dockBtn) {
        dockBtn.classList.remove('is-bouncing');
        void dockBtn.offsetWidth;
        dockBtn.classList.add('is-bouncing');
      }
    }
  }

  function closeWin(id) {
    var w = $('#win-' + id);
    if (!w) return;
    w.classList.add('is-closed');
    w.classList.remove('is-focused', 'is-minimized', 'is-maximized');
    updateDockIndicators();
    // Focus next visible top window
    var vis = $$('.mac-win').filter(function (el) {
      return !el.classList.contains('is-closed') && !el.classList.contains('is-minimized');
    }).sort(function (a, b) {
      return (parseInt(b.style.zIndex, 10) || 0) - (parseInt(a.style.zIndex, 10) || 0);
    });
    if (vis.length) focusWin(vis[0].dataset.winId);
    else {
      focusedWin = null;
      var mbApp = $('#mbAppName');
      if (mbApp) mbApp.textContent = 'Finder';
    }
  }

  function minimizeWin(id) {
    var w = $('#win-' + id);
    if (!w) return;
    w.classList.add('is-minimized');
    w.classList.remove('is-focused');
    updateDockIndicators();
  }

  function toggleMaximize(id) {
    var w = $('#win-' + id);
    if (!w) return;
    w.classList.toggle('is-maximized');
    focusWin(id);
  }

  /* Dragging & Resizing (Desktop) */
  function attachWindowPhysics(win) {
    var bar = win.querySelector('.win-toolbar');
    var handle = win.querySelector('.win-resize');

    win.addEventListener('pointerdown', function () { focusWin(win.dataset.winId); });

    if (bar) {
      bar.addEventListener('pointerdown', function (e) {
        if (window.innerWidth < 768) return;
        if (e.target.closest('button, a, input, .safari-url-wrap')) return;
        if (win.classList.contains('is-maximized')) return;
        e.preventDefault();
        var startX = e.clientX;
        var startY = e.clientY;
        var origLeft = win.offsetLeft;
        var origTop = win.offsetTop;
        win.classList.add('is-dragging');
        bar.setPointerCapture(e.pointerId);

        function onMove(ev) {
          var nx = Math.max(-180, Math.min(window.innerWidth - 120, origLeft + (ev.clientX - startX)));
          var ny = Math.max(0, Math.min(window.innerHeight - 100, origTop + (ev.clientY - startY)));
          win.style.left = nx + 'px';
          win.style.top = ny + 'px';
        }
        function onUp() {
          win.classList.remove('is-dragging');
          bar.removeEventListener('pointermove', onMove);
          bar.removeEventListener('pointerup', onUp);
          bar.removeEventListener('pointercancel', onUp);
        }
        bar.addEventListener('pointermove', onMove);
        bar.addEventListener('pointerup', onUp);
        bar.addEventListener('pointercancel', onUp);
      });
      bar.addEventListener('dblclick', function (e) {
        if (e.target.closest('button, a, input')) return;
        toggleMaximize(win.dataset.winId);
      });
    }

    if (handle) {
      handle.addEventListener('pointerdown', function (e) {
        if (window.innerWidth < 768) return;
        e.preventDefault();
        e.stopPropagation();
        var startX = e.clientX;
        var startY = e.clientY;
        var startW = win.offsetWidth;
        var startH = win.offsetHeight;
        handle.setPointerCapture(e.pointerId);

        function onMove(ev) {
          var nw = Math.max(360, Math.min(window.innerWidth - win.offsetLeft - 8, startW + (ev.clientX - startX)));
          var nh = Math.max(260, Math.min(window.innerHeight - 28 - win.offsetTop - 8, startH + (ev.clientY - startY)));
          win.style.width = nw + 'px';
          win.style.height = nh + 'px';
        }
        function onUp() {
          handle.removeEventListener('pointermove', onMove);
          handle.removeEventListener('pointerup', onUp);
          handle.removeEventListener('pointercancel', onUp);
        }
        handle.addEventListener('pointermove', onMove);
        handle.addEventListener('pointerup', onUp);
        handle.addEventListener('pointercancel', onUp);
      });
    }
  }
  $$('.mac-win').forEach(attachWindowPhysics);

  /* ---------- Dock Hover Magnification Wave ---------- */
  var dock = $('#macDock');
  if (dock) {
    var dockItems = $$('.dock-item', dock);
    dock.addEventListener('pointermove', function (e) {
      if (window.innerWidth < 768 || e.pointerType === 'touch') return;
      dockItems.forEach(function (item) {
        var r = item.getBoundingClientRect();
        var center = r.left + r.width / 2;
        var dist = Math.abs(e.clientX - center);
        var scale = Math.max(1, 1.44 - Math.pow(dist / 135, 1.4) * 0.44);
        var lift = (scale - 1) * 14;
        item.style.transform = 'translateY(' + (-lift).toFixed(1) + 'px) scale(' + scale.toFixed(3) + ')';
        item.style.marginLeft = ((scale - 1) * 12).toFixed(1) + 'px';
        item.style.marginRight = ((scale - 1) * 12).toFixed(1) + 'px';
      });
    });
    dock.addEventListener('pointerleave', function () {
      dockItems.forEach(function (item) {
        item.style.transform = '';
        item.style.marginLeft = '';
        item.style.marginRight = '';
      });
    });
  }

  /* ---------- Safari Navigation & History ---------- */
  function updateSafariUrl() {
    var pathMap = {
      about: 'portfolio',
      events: currentCase ? 'events/' + currentCase : 'events',
      pr: 'pr-archive',
      sns: 'sns-growth',
      career: 'career',
      contact: 'contact'
    };
    var urlEl = $('#safariUrlText');
    if (urlEl) {
      urlEl.innerHTML = '<b>yeokyung.kr</b><span>/' + (pathMap[currentSafariTab] || 'making-of') + '</span>';
    }
    var backBtn = $('#sfBack');
    var fwdBtn = $('#sfFwd');
    if (backBtn) backBtn.disabled = safariHistIdx <= 0;
    if (fwdBtn) fwdBtn.disabled = safariHistIdx >= safariHistory.length - 1;
  }

  function pushSafariState(tab, caseId) {
    safariHistory = safariHistory.slice(0, safariHistIdx + 1);
    safariHistory.push({ tab: tab, caseId: caseId || null });
    safariHistIdx = safariHistory.length - 1;
    updateSafariUrl();
  }

  function showSafari(tab, caseId, fromHistory) {
    currentSafariTab = tab || 'about';
    currentCase = caseId || null;
    $$('.sf-tab').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.sfTab === currentSafariTab);
    });
    $$('.sf-page').forEach(function (p) {
      p.hidden = p.dataset.sfPage !== currentSafariTab;
    });
    // Events case handling
    var grid = $('#sfCaseGrid');
    var detail = $('#sfCaseDetail');
    if (grid && detail) {
      if (currentSafariTab === 'events' && currentCase) {
        grid.hidden = true;
        detail.hidden = false;
        $$('.case-pane', detail).forEach(function (cp) {
          cp.hidden = cp.dataset.casePane !== currentCase;
        });
      } else {
        grid.hidden = false;
        detail.hidden = true;
      }
    }
    var body = $('#safariBody');
    if (body) body.scrollTop = 0;
    if (!fromHistory) pushSafariState(currentSafariTab, currentCase);
    else updateSafariUrl();
    $$('.ios-tab[data-ios-tab]').forEach(function (t) {
      t.classList.toggle('is-active', t.dataset.iosTab === currentSafariTab);
    });
    openWin('safari', false);
  }

  /* ---------- Finder Rendering ---------- */
  function folderSvg() {
    return '<svg viewBox="0 0 64 54" fill="none">' +
      '<defs><linearGradient id="fg1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8ec8ff"/><stop offset="1" stop-color="#3c8fe6"/></linearGradient>' +
      '<linearGradient id="fg2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#76bbff"/><stop offset="1" stop-color="#2e7cd6"/></linearGradient></defs>' +
      '<path d="M4 12a5 5 0 0 1 5-5h14.5a4 4 0 0 1 3 1.4L30 12h25a5 5 0 0 1 5 5v29a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V12Z" fill="url(#fg1)"/>' +
      '<rect x="4" y="16" width="56" height="35" rx="5" fill="url(#fg2)"/>' +
      '<path d="M4 21h56" stroke="rgba(255,255,255,0.35)" stroke-width="1"/>' +
      '</svg>';
  }
  function docSvg(label, color) {
    return '<svg viewBox="0 0 56 64" fill="none">' +
      '<path d="M8 6a4 4 0 0 1 4-4h24l12 12v44a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V6Z" fill="#fff" stroke="#d0d4dc" stroke-width="1.2"/>' +
      '<path d="M36 2v10a2 2 0 0 0 2 2h10" fill="#e9edf5"/>' +
      '<rect x="14" y="20" width="24" height="3" rx="1.5" fill="#d0d5df"/>' +
      '<rect x="14" y="27" width="28" height="3" rx="1.5" fill="#d0d5df"/>' +
      '<rect x="14" y="34" width="20" height="3" rx="1.5" fill="#d0d5df"/>' +
      '<rect x="12" y="45" width="32" height="11" rx="3" fill="' + (color || '#007aff') + '"/>' +
      '<text x="28" y="53.5" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700" font-family="sans-serif">' + label + '</text>' +
      '</svg>';
  }

  /* ---------- v9.1 REAL MACOS FINDER TREE LIST (2-LEVEL FLAT, ZERO DUPLICATION) ---------- */
  var TREE_DATA = [
    {
      id: 'pr', type: 'folder', name: 'PR', date: '2021.07 ~ 2026.12', kind: '폴더',
      children: [
        {
          id: 'pr-hankook', type: 'folder', name: '한국타이어앤테크놀로지(주)', date: '2026.05 ~ 2026.12', kind: '폴더',
          team: '기업커뮤니케이션팀',
          img: 'assets/ci_hankook.jpg', imgClass: 'fql-img--ci',
          desc: '수상, 브랜드 콜라보, 전시, ESG, 모터스포츠 등 월 20건 이상의 폭넓은 보도자료와 기획자료를 작성·피칭했습니다.',
          duties: [
            { title: '언론 모니터링 · 리스크 대응', sub: '자사 및 경쟁사 일일 언론 동향 보고 및 실시간 모니터링' },
            { title: '대행사 · 매체 커뮤니케이션', sub: '홍보 대행사 협업, 기자 문의 응대 및 기사화 팔로업' },
            { title: '미디어 이벤트 기획 및 운영', sub: '포토콜·취재 요청문 작성 및 현장 미디어 운영 지원' }
          ],
          children: [
            {
              id: 'doc-hke-1', type: 'doc', name: '[수상] 제52회 국가품질경영대회 대통령 표창 등 8점 수상', date: '2026.11.26', shortDate: '26.11', kind: '보도자료', tag: '국가 포상',
              img: 'assets/hk_quality_award.jpg', imgClass: 'fql-img--top',
              pressImg: 'assets/press_hk_quality.jpg', pressLabel: '언론 노출',
              articleUrl: 'https://n.news.naver.com/mnews/article/014/0005610020?sid=101', articleLabel: '주요 기사 보기 ↗',
              point: '단순 수상 소식이 아닌 대통령·장관 표창 강조를 통해 ‘국가 단위 품질 경영 성과’로 포지셔닝.',
              url: 'https://www.hankooktire.com/kr/ko/company/media-list/media-detail.634194.html', urlLabel: '원문보기'
            },
            {
              id: 'doc-hkb-3', type: 'doc', name: '[브랜드콜라보] 롯데웰푸드 협업 ‘졸음번쩍 껌’ 콜라보 제품 출시', date: '2026.07.28', shortDate: '26.07', kind: '보도자료', tag: '브랜드콜라보',
              img: 'assets/hk_lotte_gum.jpg',
              pressImg: 'assets/press_hk_lotte_gum.jpg', pressLabel: '언론 노출',
              articleUrl: 'https://www.gpkorea.com/news/articleView.html?idxno=145136', articleEmbed: true, articleLabel: '주요 기사 보기',
              point: '이종산업 협업 기획 의도와 함께 휴가철 안전운전 캠페인 메시지 강화.',
              url: 'https://www.hankooktire.com/kr/ko/company/media-list/media-detail.633646.html', urlLabel: '원문보기'
            },
            {
              id: 'doc-hkp-3', type: 'doc', name: '[전시] 세계 최대 상용차 전시회 ‘IAA 트랜스포테이션 2026’ 성료', date: '2026.09.21', shortDate: '26.09', kind: '보도자료', tag: '글로벌 전시',
              img: 'assets/hk_iaa_th51.jpg',
              pressImg: 'assets/press_hk_iaa.jpg', pressLabel: '언론 노출',
              articleUrl: 'https://n.news.naver.com/mnews/article/119/0003134860?sid=101', articleLabel: '주요 기사 보기 ↗',
              point: '글로벌 상용차 전시회 참가 의의와 한국타이어의 상용차 타이어 기술력을 국내 시장 관점으로 효과적으로 전달.',
              url: 'https://www.hankooktire.com/kr/ko/company/media-list/media-detail.633899.html', urlLabel: '원문보기'
            },
            {
              id: 'doc-hke-4', type: 'doc', name: '[ESG] 타이어가 만드는 선순환… 환경과 지역사회를 잇다', date: '2026.12.14', shortDate: '26.12', kind: '기획자료', tag: 'ESG',
              isEsgCustom: true,
              pressImg: 'assets/press_hk_esg_metro.jpg',
              outlet: '메트로신문',
              articleUrl: 'https://m.metroseoul.co.kr/article/20261214500020', articleLabel: '기사 보기 ↗',
              point: '2025/26 ESG 보고서·금산공장 자가소비형 태양광·FIA 3-Star 등 한국타이어의 친환경, ESG 성과를 기획자료로 구조화 및 언론사 피칭'
            }
          ]
        },
        {
          id: 'pr-kpga', type: 'folder', name: '(주)한국프로골프투어', date: '2021.07 ~ 2026.05', kind: '폴더',
          team: '미디어전략팀',
          img: 'assets/ci_kpga.jpg', imgClass: 'fql-img--ci',
          desc: '대회 보도자료, 시즌 결산, 스폰서 조인식, 투어 제도·문화 기획 보도를 전담해 작성·배포했습니다.',
          duties: [
            { title: '대회 · 시즌 보도자료 작성 및 배포', sub: '1·2부·시니어 투어 경기 보도, 시즌 결산 및 임원 인사말 작성' },
            { title: '대회 미디어센터 운영 · 기자단 대응', sub: '조인식·기자간담회 진행, 취재 규정 안내 및 인터뷰 지원' },
            { title: '공식 SNS · 기획 콘텐츠 연계', sub: 'KPGA 공식 SNS 채널 운영 및 콘텐츠 기획·제작을 통해 팬 접점 확대' }
          ],
          children: [
            {
              id: 'doc-kpga-1', type: 'doc', name: '[결산] 2025 시즌 KPGA 투어 총 결산', date: '2025.11.18', shortDate: '25.11', kind: '보도자료', tag: '투어 결산',
              img: 'assets/kpga_2025_summary.jpg',
              pressImg: 'assets/press_kpga_2025.jpg', pressLabel: '언론 노출',
              url: 'https://www.kpga.co.kr/medias/newsView/?postId=fd8d7a02-0b52-4d1e-93a1-be49344bc71d&srhTxt=%EA%B2%B0%EC%82%B0&year=2025&tourId=11', urlLabel: '원문보기',
              articleUrl: 'https://www.yna.co.kr/view/AKR20251118108500007', articleEmbed: true, articleLabel: '주요 기사 보기',
              point: '20개 대회의 기록·데이터를 총망라해 ‘옥태훈 5관왕’, 우승자 16명(최고령 김재호·최연소 김백준) 등 시즌 서사를 한눈에 정리한 데이터형 결산.'
            },
            {
              id: 'doc-sign-1', type: 'doc', name: '[조인식] KPGT-렉서스코리아, ‘2025 렉서스 마스터즈’ 개최 조인식', date: '2025.02.20', shortDate: '25.02', kind: '보도자료', tag: '조인식',
              img: 'assets/kpga_lexus_masters.jpg',
              pressImg: 'assets/press_kpga_lexus.jpg', pressLabel: '언론 노출',
              url: 'https://www.kpga.co.kr/medias/newsView/?postId=116c4acd-c3e3-43de-873f-df5c31e171c7&page=2&srhTxt=%EB%A0%89%EC%84%9C%EC%8A%A4&year=2025&tourId=11', urlLabel: '원문보기',
              articleUrl: 'https://m.sports.naver.com/golf/article/005/0001758611', articleLabel: '주요 기사 보기 ↗',
              point: '렉서스 복합문화공간 커넥트투 조인식을 통해 총상금 10억 원 규모와 ‘17번 홀 마스터즈 라운지·하이파이브 존’ 등 팬 친화 대회 이미지를 부각.'
            },
            {
              id: 'doc-feat-2', type: 'doc', name: '[기획] 을사년 ‘푸른 뱀의 해’… KPGA 투어 뱀띠 선수는 누구?', date: '2025.01.03', shortDate: '25.01', kind: '기획 보도', tag: '신년 기획',
              img: 'assets/kpga_snake_1.jpg',
              pressImg: 'assets/press_kpga_snake.jpg', pressLabel: '언론 노출',
              url: 'https://www.kpga.co.kr/medias/newsView/?postId=50b7ff46-7551-4dda-9bba-f43f3d143d70&srhTxt=%EC%9D%84%EC%82%AC%EB%85%84&year=2025&tourId=11', urlLabel: '원문보기',
              articleUrl: 'https://m.sports.naver.com/golf/article/396/0000697085', articleLabel: '주요 기사 보기 ↗',
              point: '새해 시즌 오프너로 1989년생 베테랑(김영수·양지호)과 2001년생 차세대(김민규·조우영·최승빈·김백준 등)를 묶어 기대감을 높인 시즌 기획.'
            },
            {
              id: 'doc-feat-3', type: 'doc', name: '[기획] KPGA 투어, ‘군산CC 오픈’ 역대 최초 반바지 착용 허용', date: '2024.07.10', shortDate: '24.07', kind: '기획 보도', tag: '화제성 기획',
              img: 'assets/kpga_shorts.jpg',
              pressImg: 'assets/press_kpga_shorts.jpg', pressLabel: '언론 노출',
              url: 'https://www.kpga.co.kr/medias/newsView/?postId=7fa37b44-7359-4964-bf29-4eab901c70b2&srhTxt=%EB%B0%98%EB%B0%94%EC%A7%80&year=2024&tourId=11', urlLabel: '원문보기',
              articleUrl: 'https://www.donga.com/news/Sports/article/all/20240710/125865933/1', articleEmbed: true, articleLabel: '주요 기사 보기',
              point: '56년 전통 변화의 혹서기 선수 보호 취지에 착용 규정 및 해외 주요 투어(DP월드·LIV·PGA 등) 사례 비교를 더해 화제성과 전문성을 동시 확보.'
            }
          ]
        }
      ]
    },
    {
      id: 'events', type: 'folder', name: 'Events', date: '2022 ~ 2026', kind: '폴더 · 대표 행사 5건',
      children: [
        {
          id: 'ev-barager', type: 'doc', name: '한국타이어 ‘B라거 제로’ 포토콜', isEvent: true,
          imgs: ['assets/ev_barager_1.jpg', 'assets/ev_barager_2.jpg'],
          copy: '타이어와 맥주 사이에 ‘안전운전’을 넣었습니다.',
          concept: '타이어 브랜드와 무알콜 맥주(0.00%)를 ‘안전운전’ 메시지로 연결한 이색 협업 포토콜',
          role: '컨셉·동선 기획, 사진부 취재요청문·협업사 보도자료 작성 및 배포, 현장 미디어 응대',
          result: '사진부 17개사 참석 · 총 108건 보도<br>(지면 4 · 온라인 104 / 사진부 59 · 산업부 39 · 유통 10)',
          ytEmbed: { id: 'vNyaPzVZqg4', title: '[MBN 뉴스7] 맥주 만든 타이어 회사…B라거 제로 보도', label: '방송 뉴스 · MBN 뉴스7 (2:04)' },
          pressImg: 'assets/press_ev_barager_naver.jpg',
          pressImgExtra: 'assets/blager_print_clips.jpg',
          pressLabel: '언론 노출 · 지면 보도',
          articleLinks: [
            { url: 'https://www.joongang.co.kr/article/25452722', label: '사진 기사', embed: true },
            { url: 'https://n.news.naver.com/mnews/article/009/0005719969?sid=103', label: '보도 기사 ↗' }
          ]
        },
        {
          id: 'ev-yeon', type: 'doc', name: '故 연덕춘 고문 기록 복원 · 트로피 공개 행사', isEvent: true,
          imgs: ['assets/ev_yeon_1.jpg', 'assets/ev_yeon_2.jpg'],
          copy: '1941년 지워진 이름, 2025년 되찾다',
          concept: '서울 한국프레스센터에서 대한민국 1호 프로골퍼 故 연덕춘 고문의 1941년 일본오픈 기록 정정 및 복원 트로피를 공개한 역사 복원 행사',
          role: '행사 운영·사회자 시나리오 작성, 언론 초청 및 취재 지원, 방송·지면 보도 확산 연계',
          result: 'KBS · SBS · MBN 등 주요 방송과 함께 다수 주요 매체 보도',
          video: 'assets/ev_yeon_news.mp4', videoPoster: 'assets/poster_yeon_news.jpg', videoLabel: '방송 뉴스 · SBS 뉴스 (0:48)',
          pressImg: 'assets/press_ev_yeon_naver.jpg', pressLabel: '언론 노출',
          articleUrl: 'https://biz.heraldcorp.com/article/10552132', articleEmbed: true, articleLabel: '주요 기사 보기'
        },
        {
          id: 'ev-awards', type: 'doc', name: '2022~2025 KPGA 제네시스 대상 시상식', isEvent: true,
          imgs: ['assets/ev_genesis_2024.jpg', 'assets/awards-group.jpg'],
          copy: '한 해의 트로피가 모이는 밤, 4년을 연달아 만들었습니다.',
          concept: '한 시즌을 마무리하며 선수·관계자·미디어가 한자리에 모이는 KPGA 연말 공식 시상식',
          role: '현장 운영·동선 설계, 19개 부문 시상 큐시트·제작물 조율, 방송 중계 협업<br>(공로상 신설, 선수 기념품 제작 등 연도별 기획 포함)',
          result: '4년 연속 무사고 개최 · 약 400명 규모 · TV 생방송 중계',
          pressImg: 'assets/press_ev_genesis_naver.jpg', pressLabel: '언론 노출',
          articleUrl: 'https://www.yna.co.kr/view/AKR20251112140951007', articleEmbed: true, articleLabel: '주요 기사 보기'
        },
        {
          id: 'ev-announce', type: 'doc', name: 'KPGA 어나운스 키즈', isEvent: true,
          imgs: ['assets/ev_announce_1.jpg', 'assets/ev_announce_2.jpg'],
          copy: '1번 홀 티잉 그라운드에, 아이들의 목소리를 더했습니다.',
          concept: '대회 최종라운드 1번 홀 티잉 구역에서 8~12세 어린이가 선수의 이름과 주요 성적을 직접 호명하는 팬 친화형 오프닝 프로그램 (골프존 오픈 · KPGA 경북오픈 등 운영)',
          role: '프로그램 기획 및 운영 전반<br>SNS 모집·보호자 동의 접수, 선발·개별 안내, 당일 비표·현장 리허설·선수단 기념촬영 진행, 사후 보도·SNS 콘텐츠 연계',
          result: '가족 단위 관람객 유입 · 방송 중계 및 보도자료·SNS 바이럴 콘텐츠 확보',
          video: 'assets/ev_announce_kids.mp4', videoPoster: 'assets/poster_announce_kids.jpg', videoLabel: '2025 골프존 오픈 FR 중계 영상',
          pressImg: 'assets/press_ev_announce_naver.jpg', pressLabel: '언론 노출',
          articleUrl: 'https://www.yna.co.kr/view/AKR20251002138700007', articleEmbed: true, articleLabel: '주요 기사 보기'
        },
        {
          id: 'ev-allstar', type: 'doc', name: 'KPGA 프로골프 구단리그', isEvent: true,
          imgs: ['assets/ev_allstar_1.jpg', 'assets/ev_allstar_2.jpg'],
          copy: '개인 스포츠에 ‘팀’과 ‘응원’을 입혔습니다.',
          concept: '개인 중심 스포츠에 구단 포맷을 접목해 KPGA 프로골프 구단리그 창설 및 올스타전, 더파이널 개최',
          role: '현장 운영 및 선수단 커뮤니케이션, 보도자료·현장 스케치·SNS 콘텐츠 연계',
          result: '구단별 팬덤·현장 응원 활성화 및 시즌 외 미디어 노출 확보',
          pressImg: 'assets/press_ev_allstar_naver.jpg', pressLabel: '언론 노출',
          articleUrl: 'https://www.sportsseoul.com/news/read/1195297', articleEmbed: true, articleLabel: '주요 기사 보기'
        }
      ]
    },
    {
      id: 'sns', type: 'folder', name: 'Digital Marketing', date: '2021.07 ~ 2026.05', kind: '폴더 · KPGA_OFFICIAL',
      children: [
        {
          id: 'dm-overview', type: 'doc', name: 'KPGA 공식 SNS 채널 운영', isDmOverview: true,
          rows: [
            { label: 'PERIOD', text: '2021.07 ~ 2026.05' },
            { label: 'ACTION', text: '<strong>Instagram</strong> SNS 대행사 선정 및 협업 · 단순 이미지 나열에서 정보성·참여형 콘텐츠 기획·제작으로 전환<br><strong>YouTube</strong> 중계 영상 위주에서 숏폼 이슈 영상 · 스킬스 챌린지 · 다큐멘터리 등 다양한 기획 영상으로 확장' },
            { label: 'RESULT', text: '인스타 팔로워 8천 → 3만 (3.75배 / +275%↑)<br>유튜브 구독자 5천 → 1만 (2배 / +100%↑)' }
          ],
          sliders: [
            { label: 'Instagram', before: 'assets/ig_before_clean.jpg', after: 'assets/ig_after_clean.jpg', ratio: '480 / 864', variant: 'ig' },
            { label: 'YouTube', before: 'assets/yt_before_2x3.jpg', after: 'assets/yt_after_2x3.jpg', ratio: '560 / 636', variant: 'yt' }
          ]
        },
        {
          id: 'dm-short', type: 'doc', name: '중계 영상 기반 숏폼', isEvent: true, isDmFormat: true,
          concept: '긴 중계 영상에서 화제성·감정선이 살아 있는 순간을 60초 세로 숏폼으로 재가공',
          role: '이슈 컷 선정, 숏폼 제목·자막 기획 및 업로드, 시즌 결산 보도자료 연계',
          result: '숏폼 영상 SNS 100만 조회 기록 · 보도자료 배포를 통한 주요 매체 노출',
          mediaItems: [
            { src: 'assets/yt-thumb-1m-vertical.jpg', title: '이태훈 · 그림 같은 어프로치', ytId: 'KNZN_p-Iaqw', inlinePlay: true, url: 'https://www.youtube.com/shorts/KNZN_p-Iaqw', aspect: '9 / 16' },
            { src: 'assets/yt_short_anbyeonghun.jpg', title: '안병훈 · 감동적인 우승 순간', ytId: 'u05V-ybJwKs', inlinePlay: true, url: 'https://www.youtube.com/shorts/u05V-ybJwKs', aspect: '9 / 16' },
            { src: 'assets/yt_short_3.jpg', title: '김재호 · 아버지와 함께 만든 버디', ytId: 'OpzQzDo4an8', inlinePlay: true, url: 'https://www.youtube.com/shorts/OpzQzDo4an8', aspect: '9 / 16' }
          ],
          mediaCols: 3,
          pressImg: 'assets/press_dm_shorts_naver.jpg', pressLabel: '언론 노출',
          articleUrl: 'https://www.sportsseoul.com/news/read/1568294', articleEmbed: true, articleLabel: '주요 기사 보기'
        },
        {
          id: 'dm-doc', type: 'doc', name: 'KPGA 최초 다큐 [온 앤 오프 그린]', isEvent: true, isDmFormat: true, isDmDoc: true,
          concept: '중계·하이라이트로만 소비되던 선수들을 경기 밖 서사가 담긴 브랜드 콘텐츠로 확장한 KPGA 최초 오리지널 다큐멘터리<br>• <strong>김비오 편</strong>: PGA 콘페리투어 도전기와 연계해 해외 무대에 도전하는 선수의 서사 조명<br>• <strong>김홍택 편</strong>: 스크린과 필드를 오가며 활약하는 선수의 매력을 조명하고, 개막전 스폰서 행사 현장까지 연계해 추가 콘텐츠 확산',
          role: '기획안 검토, 질문지 검토, 사진·영상 자료 수급 및 제공, 인스타그램 콘텐츠 확산',
          result: 'KPGA 최초 다큐멘터리 시리즈 포맷 정착 · 대표 선수 팬덤 강화 및 장기 소비 콘텐츠 확보',
          mediaItems: [
            { src: 'assets/yt_doc_2.jpg', title: '김비오 · 끊임없는 도전 (34:15)', ytId: '0wEgBHL-o_I', url: 'https://youtu.be/0wEgBHL-o_I', aspect: '16 / 9' },
            { src: 'assets/yt-thumb-doc.jpg', title: '김홍택 · 멈추지 않는 여정 (28:33)', ytId: 'MCO0zLfC4VI', url: 'https://www.youtube.com/watch?v=MCO0zLfC4VI', aspect: '16 / 9' }
          ],
          mediaCols: 2
        },
        {
          id: 'dm-skills', type: 'doc', name: '예능형 기획 콘텐츠', isEvent: true, isDmFormat: true,
          concept: '진중한 종목 이미지를 낮추고 신규·MZ 팬 유입을 노린 가볍고 친근한 미션·토크형 예능 포맷',
          role: '룰·미션 설계, 출연진 섭외·촬영 소품 및 자막 톤 기획, 유튜브·인스타그램 멀티 채널 컷 분리',
          result: '‘골프는 어렵다 → 재밌다’로 이어진 채널 톤 전환 · 신규 시청자 접점 및 댓글·공유 반응 활성화',
          mediaItems: [
            { src: 'assets/yt_ent_ai.jpg', title: '박은신&함정우 · AI와 대화하기', ytId: '-ynNVGApB6s', url: 'https://youtu.be/-ynNVGApB6s', aspect: '16 / 9' },
            { src: 'assets/yt_ent_vacation.jpg', title: 'KPGA 슬기로운 방학생활', ytId: '2WN2pKK6UFo', url: 'https://youtu.be/2WN2pKK6UFo', aspect: '16 / 9' },
            { src: 'assets/yt_ent_behind.jpg', title: '제네시스 대상 시상식 비하인드', ytId: 'Qc9-_Hzx7N4', url: 'https://youtu.be/Qc9-_Hzx7N4', aspect: '16 / 9' },
            { src: 'assets/yt-thumb-skills.jpg', title: '스킬스 챌린지 (3클럽)', ytId: 'nDAOXAmqZ6o', url: 'https://www.youtube.com/watch?v=nDAOXAmqZ6o', aspect: '16 / 9' }
          ],
          mediaCols: 2
        }
      ]
    }
  ];

  var finderExpanded = { pr: true, 'pr-hankook': true, 'pr-kpga': false };
  var selectedTreeId = 'pr-hankook';

  function findTreeNode(nodes, id) {
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].id === id) return nodes[i];
      if (nodes[i].children) {
        var found = findTreeNode(nodes[i].children, id);
        if (found) return found;
      }
    }
    return null;
  }

  function renderQuickLook(node) {
    var ql = $('#finderQuickLook');
    if (!ql) return;
    if (!node || (node.type === 'folder' && !node.desc)) {
      ql.innerHTML = '<div class="fql-empty">왼쪽 목록에서 문서를 선택하면<br>여기에 상세 미리보기가 뜹니다.</div>';
      return;
    }
    var displayName = node.name.replace(/^\[[^\]]+\]\s*/, '');
    var isCompany = node.type === 'folder' && !!node.team;
    var shortDt = node.shortDate || (node.date && /^\d{4}\.\d{2}/.test(node.date) ? node.date.slice(2, 7) : node.date);

    var tagsHtml = '';
    if (!isCompany && !node.isEvent && !node.isDmOverview) {
      tagsHtml = '<div class="fql-tags-row">';
      if (shortDt) tagsHtml += '<span class="fql-tag fql-tag--soft">' + shortDt + '</span>';
      if (node.kind && node.kind !== '폴더') tagsHtml += '<span class="fql-tag fql-tag--soft">' + node.kind + '</span>';
      if (node.tag) tagsHtml += '<span class="fql-tag">' + node.tag + '</span>';
      if (node.url) tagsHtml += '<button class="fql-tag-btn" type="button" data-embed-url="' + node.url + '" data-embed-title="' + displayName.replace(/"/g, '&quot;') + '">' + (node.urlLabel || '원문보기') + '</button>';
      if (node.reader) tagsHtml += '<button class="fql-tag-btn" type="button" data-reader="' + node.reader + '">' + (node.readerLabel || '원문보기') + '</button>';
      if (node.extraReader) tagsHtml += '<button class="fql-tag-btn" type="button" data-reader="' + node.extraReader + '">' + (node.extraReaderLabel || '추가 보기') + '</button>';
      if (node.openWin) tagsHtml += '<button class="fql-tag-btn" type="button" data-fql-win="' + node.openWin + '">창 열기</button>';
      tagsHtml += '</div>';
    }

    var bodyHtml = '';
    if (node.concept || node.role || node.result) {
      bodyHtml = '<div class="fql-ev-grid">' +
        (node.concept ? '<div class="fql-ev-row"><strong>CONCEPT</strong><span>' + node.concept + '</span></div>' : '') +
        (node.role ? '<div class="fql-ev-row"><strong>ROLE</strong><span>' + node.role + '</span></div>' : '') +
        (node.result ? '<div class="fql-ev-row"><strong>RESULT</strong><span>' + node.result + '</span></div>' : '') +
      '</div>';
    } else if (node.point || node.outlet) {
      bodyHtml = '<div class="fql-kv">' +
        (node.outlet ? '<div class="fql-kv-row"><strong>매체</strong>' + node.outlet + '</div>' : '') +
        (node.point ? '<div class="fql-kv-row"><strong>POINT</strong>' + node.point + '</div>' : '') +
      '</div>';
    } else if (node.desc) {
      bodyHtml = '<p>' + node.desc + '</p>';
    }

    var mediaHtml = '';
    if (node.isDmOverview && node.sliders) {
      var igSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d62976" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>';
      var ytSvg = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e62117" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>';
      var rowsHtml = (node.rows || []).map(function (r) {
        return '<div class="fql-ev-row"><strong>' + r.label + '</strong><span>' + r.text + '</span></div>';
      }).join('');
      ql.innerHTML =
        '<div class="fql-card fql-dm-overview">' +
          '<div class="dm-title-row"><h4 class="dm-overview-title">📌 KPGA 공식 SNS 채널 운영</h4><span class="dm-title-icons">' + igSvg + ytSvg + '</span></div>' +
          '<div class="fql-ev-grid">' + rowsHtml + '</div>' +
          '<div class="ba-hint">※ 가운데 선을 좌우로 움직여 Before / After를 비교해 보세요.</div>' +
          '<div class="ba-grid">' +
            node.sliders.map(function (s, idx) {
              return '<div class="ba-card ba-card--' + s.variant + '">' +
                '<div class="ba-wrap" data-ba-idx="' + idx + '" style="aspect-ratio:' + s.ratio + ';">' +
                  '<img class="ba-img ba-after" src="' + s.after + '" alt="' + s.label + ' After" draggable="false">' +
                  '<img class="ba-img ba-before" src="' + s.before + '" alt="' + s.label + ' Before" draggable="false">' +
                  '<div class="ba-line"><span class="ba-knob">◀ ▶</span></div>' +
                  '<input class="ba-range" type="range" min="0" max="100" value="10" aria-label="' + s.label + ' Before After 비교">' +
                '</div>' +
                '<div class="ba-foot-labels"><span class="ba-foot-b">Before</span><span class="ba-foot-a">After</span></div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';
      $$('.ba-wrap .ba-range', ql).forEach(function (inp) {
        var wrap = inp.closest('.ba-wrap');
        var apply = function (v) { wrap.style.setProperty('--ba-pos', v + '%'); };
        apply(inp.value);
        inp.addEventListener('input', function () { apply(inp.value); });
      });
      return;
    }

    if (node.isEsgCustom) {
      ql.innerHTML =
        '<div class="fql-card fql-esg-custom">' +
          '<h4 class="fql-esg-title">📌 ' + displayName + '</h4>' +
          tagsHtml +
          bodyHtml +
          '<div class="fql-esg-clip">' +
            '<img class="fql-press-img" src="' + node.pressImg + '" alt="메트로신문 ESG 기사">' +
            '<div class="fql-esg-btn-row"><a class="fql-press-link" href="' + node.articleUrl + '" target="_blank" rel="noopener noreferrer">' + (node.articleLabel || '기사 보기 ↗') + '</a></div>' +
          '</div>' +
        '</div>';
      return;
    }

    if (node.mediaItems && node.mediaItems.length) {
      mediaHtml = '<div class="fql-media-grid fql-media-grid--' + (node.mediaCols || 3) + (node.isDmDoc ? ' is-dm-doc-grid' : '') + '">' +
        node.mediaItems.map(function (m) {
          var playOverlay = m.ytId ? '<span class="fql-play-badge" aria-hidden="true">▶</span>' : '';
          var inner = '<div class="fql-media-frame" style="aspect-ratio:' + (m.aspect || '16 / 9') + ';"><img src="' + m.src + '" alt="' + m.title + '">' + playOverlay + '</div>' +
            '<span class="fql-media-cap">' + m.title + (m.ytId ? ' ▶' : (m.url ? ' ↗' : '')) + '</span>';
          if (m.ytId && m.inlinePlay) {
            return '<button class="fql-media-card fql-media-btn" type="button" data-yt-inline="' + m.ytId + '" data-yt-title="' + m.title.replace(/"/g, '&quot;') + '">' + inner + '</button>';
          }
          if (m.ytId) {
            return '<button class="fql-media-card fql-media-btn" type="button" data-yt-id="' + m.ytId + '" data-yt-title="' + m.title.replace(/"/g, '&quot;') + '">' + inner + '</button>';
          }
          if (m.url) {
            return '<a class="fql-media-card" href="' + m.url + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>';
          }
          return '<div class="fql-media-card">' + inner + '</div>';
        }).join('') +
      '</div>';
    } else if (node.imgs && node.imgs.length) {
      mediaHtml = '<div class="fql-gallery">' +
        node.imgs.map(function (src, i) {
          return '<img class="fql-gal-img" src="' + src + '" alt="' + displayName + ' ' + (i + 1) + '">';
        }).join('') +
      '</div>';
    } else if (node.img) {
      mediaHtml = '<img class="fql-img ' + (node.imgClass || '') + '" src="' + node.img + '" alt="' + displayName + '">';
    } else {
      mediaHtml = '<div class="fql-doc-icon">' + (node.type === 'folder' ? '🏢' : (node.type === 'pdf' ? '📰' : '📄')) + '</div>';
    }

    var titleEmoji = (node.isEvent || node.type === 'doc') ? '📌 ' : '';
    var copyHtml = node.copy ? '<div class="fql-copy-headline">' + titleEmoji + '“' + node.copy + '”</div>' : '';

    var videoHtml = '';
    if (node.video) {
      var posterAttr = node.videoPoster ? ' poster="' + node.videoPoster + '"' : '';
      videoHtml = '<div class="fql-video-wrap">' +
        '<span class="fql-press-label">' + (node.videoLabel || '현장 영상') + '</span>' +
        '<video class="fql-video" src="' + node.video + '"' + posterAttr + ' controls playsinline preload="metadata" onerror="this.closest(\'.fql-video-wrap\').style.display=\'none\'"></video>' +
      '</div>';
    }
    if (node.ytEmbed) {
      videoHtml += '<div class="fql-video-wrap">' +
        '<span class="fql-press-label">' + (node.ytEmbed.label || '방송 보도 영상') + '</span>' +
        '<button class="fql-yt-facade" type="button" data-yt-facade="' + node.ytEmbed.id + '" data-yt-title="' + node.ytEmbed.title.replace(/"/g, '&quot;') + '" aria-label="' + node.ytEmbed.title.replace(/"/g, '&quot;') + ' 재생">' +
          '<img src="https://img.youtube.com/vi/' + node.ytEmbed.id + '/hqdefault.jpg" alt="' + node.ytEmbed.title.replace(/"/g, '&quot;') + '" loading="lazy">' +
          '<span class="fql-yt-facade-play" aria-hidden="true">▶</span>' +
        '</button>' +
      '</div>';
    }

    var dutiesHtml = '';
    if (node.duties && node.duties.length) {
      dutiesHtml = '<div class="fql-duties"><span class="fql-duties-title">주요 담당 업무</span><ol>' +
        node.duties.map(function (d) {
          return '<li><strong>' + d.title + '</strong><span class="fql-duty-sub">- ' + d.sub + '</span></li>';
        }).join('') +
      '</ol></div>';
    }

    var pressHtml = '';
    if (node.pressImg || node.articleUrl || (node.articleLinks && node.articleLinks.length)) {
      pressHtml = '<div class="fql-press">';
      pressHtml += '<div class="fql-press-head"><span class="fql-press-label">' + (node.pressLabel || '언론 노출') + '</span>';
      if (node.articleLinks && node.articleLinks.length) {
        pressHtml += '<div class="fql-press-links">' + node.articleLinks.map(function (l) {
          if (l.embed) {
            return '<button class="fql-press-link fql-press-link--btn" type="button" data-embed-url="' + l.url + '" data-embed-title="' + l.label.replace(/"/g, '&quot;') + '">' + l.label + '</button>';
          }
          return '<a class="fql-press-link" href="' + l.url + '" target="_blank" rel="noopener noreferrer">' + l.label + '</a>';
        }).join('') + '</div>';
      } else if (node.articleUrl && node.articleEmbed) {
        pressHtml += '<button class="fql-press-link fql-press-link--btn" type="button" data-embed-url="' + node.articleUrl + '" data-embed-title="' + displayName.replace(/"/g, '&quot;') + '">' + (node.articleLabel || '주요 기사 보기') + '</button>';
      } else if (node.articleUrl) {
        pressHtml += '<a class="fql-press-link" href="' + node.articleUrl + '" target="_blank" rel="noopener noreferrer">' + (node.articleLabel || '주요 기사 보기 ↗') + '</a>';
      }
      pressHtml += '</div>';
      if (node.pressImg) pressHtml += '<img class="fql-press-img" src="' + node.pressImg + '" alt="' + (node.pressLabel || '언론 노출') + '">';
      if (node.pressImgExtra) pressHtml += '<img class="fql-press-img fql-press-img--extra" src="' + node.pressImgExtra + '" alt="지면 보도 캡처">';
      pressHtml += '</div>';
    }

    if (node.isDmFormat) {
      ql.innerHTML =
        '<div class="fql-card' + (node.isDmDoc ? ' fql-card--doc' : '') + '">' +
          '<h4 class="dm-overview-title">📌 ' + displayName + '</h4>' +
          mediaHtml +
          bodyHtml +
          pressHtml +
        '</div>';
      return;
    }

    if (isCompany) {
      ql.innerHTML =
        '<div class="fql-card">' +
          mediaHtml +
          '<h4>' + displayName + '</h4>' +
          '<div class="fql-meta">' + node.team + ' · ' + node.date + '</div>' +
          bodyHtml +
          dutiesHtml +
        '</div>';
      return;
    }

    if (node.isEvent) {
      ql.innerHTML =
        '<div class="fql-card fql-card--event">' +
          copyHtml +
          mediaHtml +
          bodyHtml +
          videoHtml +
          pressHtml +
        '</div>';
      return;
    }

    ql.innerHTML =
      '<div class="fql-card">' +
        '<h4 class="fql-doc-title">' + titleEmoji + displayName + '</h4>' +
        tagsHtml +
        mediaHtml +
        bodyHtml +
        videoHtml +
        dutiesHtml +
        pressHtml +
      '</div>';
  }

  function renderFinder() {
    var body = $('#finderTreeBody');
    var status = $('#finderStatus');
    var pathTitle = $('#finderPathTitle');
    var layout = body ? body.closest('.finder-layout--tree') : null;
    if (layout) {
      layout.classList.toggle('is-wide-ql', currentFinderFolder === 'events' || currentFinderFolder === 'sns');
    }
    if (!body) return;
    var rows = [];
    var scopeNodes = TREE_DATA;
    var folderLabels = { root: '전체 작업물', pr: 'PR', events: 'Events', sns: 'Digital Marketing' };
    if (currentFinderFolder && currentFinderFolder !== 'root') {
      var target = findTreeNode(TREE_DATA, currentFinderFolder);
      if (target && target.children) {
        scopeNodes = target.children;
      }
    }
    if (pathTitle) pathTitle.textContent = 'Finder · ' + (folderLabels[currentFinderFolder] || '작업물 아카이브');

    function walk(nodes, depth) {
      nodes.forEach(function (n) {
        var isFolder = n.type === 'folder';
        var isOpen = !!finderExpanded[n.id];
        var isSel = selectedTreeId === n.id;
        var pad = 10 + depth * 18;
        var arrow = isFolder ? '<span class="ft-arrow">' + (isOpen ? '▾' : '▸') + '</span>' : '<span class="ft-arrow ft-arrow--empty"></span>';
        var ico = isFolder ? (isOpen ? '📂' : '📁') : (n.type === 'pdf' ? '📰' : '📄');
        rows.push(
          '<div class="ft-row ' + (isSel ? 'is-selected' : '') + (isFolder ? ' is-folder' : ' is-doc') + '" data-tree-id="' + n.id + '" style="padding-left:' + pad + 'px">' +
            '<span class="ft-name">' + arrow + '<span class="ft-ico">' + ico + '</span><span class="ft-label">' + n.name + '</span></span>' +
            (isFolder ? '<span class="ft-date">' + n.date + '</span>' : '') +
          '</div>'
        );
        if (isFolder && isOpen && n.children) walk(n.children, depth + 1);
      });
    }
    walk(scopeNodes, 0);
    body.innerHTML = rows.join('');
    renderQuickLook(findTreeNode(TREE_DATA, selectedTreeId));
    $$('.fs-item[data-fs-folder]').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.fsFolder === currentFinderFolder);
    });
    if (status) {
      status.innerHTML = '<span>Finder · ' + (folderLabels[currentFinderFolder] || '전체') + '</span><span>' + rows.length + '개 항목 표시 중</span>';
    }
  }

  /* ---------- Background Image Preloader (instant tab switching) ---------- */
  (function preloadTreeImages() {
    var seen = {};
    var queue = [];
    function collect(nodes) {
      nodes.forEach(function (n) {
        if (n.img && !seen[n.img]) { seen[n.img] = true; queue.push(n.img); }
        if (n.pressImg && !seen[n.pressImg]) { seen[n.pressImg] = true; queue.push(n.pressImg); }
        if (n.imgs) n.imgs.forEach(function (s) { if (!seen[s]) { seen[s] = true; queue.push(s); } });
        if (n.sliders) n.sliders.forEach(function (s) {
          if (!seen[s.before]) { seen[s.before] = true; queue.push(s.before); }
          if (!seen[s.after]) { seen[s.after] = true; queue.push(s.after); }
        });
        if (n.children) collect(n.children);
      });
    }
    collect(TREE_DATA);
    // Polite idle queue: wait 2s after initial paint, then load 2 images at a time
    function startQueue() {
      var idx = 0;
      var active = 0;
      var MAX_CONCURRENT = 2;
      function pump() {
        while (active < MAX_CONCURRENT && idx < queue.length) {
          var src = queue[idx++];
          active++;
          var im = new Image();
          im.decoding = 'async';
          im.onload = im.onerror = function () { active--; pump(); };
          im.src = src;
        }
      }
      pump();
    }
    if (window.requestIdleCallback) {
      setTimeout(function () { window.requestIdleCallback(startQueue, { timeout: 2000 }); }, 1500);
    } else {
      setTimeout(startQueue, 2000);
    }
  })();

  document.addEventListener('click', function (e) {
    var row = e.target.closest('.ft-row[data-tree-id]');
    if (row) {
      var id = row.getAttribute('data-tree-id');
      var node = findTreeNode(TREE_DATA, id);
      if (!node) return;
      if (node.type === 'folder') {
        selectedTreeId = id;
        var nextOpen = !finderExpanded[id];
        if (id === 'pr-hankook' && nextOpen) finderExpanded['pr-kpga'] = false;
        if (id === 'pr-kpga' && nextOpen) finderExpanded['pr-hankook'] = false;
        finderExpanded[id] = nextOpen;
      } else {
        selectedTreeId = id;
        if (node.openWin) openWin(node.openWin, true);
      }
      renderFinder();
      return;
    }
    var fw = e.target.closest('[data-fql-win]');
    if (fw) {
      openWin(fw.getAttribute('data-fql-win'), true);
      return;
    }
    if (e.target.closest('#finderCollapseAll')) {
      finderExpanded = {};
      renderFinder();
      return;
    }
    if (e.target.closest('#finderExpandAll')) {
      function expandAll(nodes) {
        nodes.forEach(function (n) {
          if (n.type === 'folder') { finderExpanded[n.id] = true; if (n.children) expandAll(n.children); }
        });
      }
      expandAll(TREE_DATA);
      renderFinder();
      return;
    }
    var fsb = e.target.closest('.fs-item[data-di-target]');
    if (fsb) {
      handleTarget(fsb.getAttribute('data-di-target'));
      return;
    }
  });

  function handleTarget(target) {
    if (!target) return;
    if (target.indexOf('finder:') === 0) {
      var key = target.split(':')[1];
      currentFinderFolder = key;
      if (key === 'pr') { finderExpanded.pr = true; finderExpanded['pr-hankook'] = true; finderExpanded['pr-kpga'] = false; selectedTreeId = 'pr-hankook'; }
      else if (key === 'events') { finderExpanded.events = true; selectedTreeId = 'ev-barager'; }
      else if (key === 'sns') { finderExpanded.sns = true; selectedTreeId = 'dm-overview'; }
      renderFinder();
      openWin('finder', true);
    } else if (target.indexOf('safari:') === 0) {
      var parts = target.split(':');
      var tab = parts[1];
      if (tab !== 'making' && tab !== 'contact') tab = 'making';
      showSafari(tab, null);
    } else if (target.indexOf('doc:') === 0) {
      var docParts = target.split(':');
      var folderKey = docParts[1];
      var nodeId = docParts[2];
      currentFinderFolder = folderKey;
      if (folderKey === 'pr') {
        finderExpanded.pr = true;
        finderExpanded['pr-hankook'] = nodeId && nodeId.indexOf('doc-hk') === 0;
        finderExpanded['pr-kpga'] = nodeId && (nodeId.indexOf('doc-kpga') === 0 || nodeId.indexOf('doc-sign') === 0 || nodeId.indexOf('doc-feat') === 0);
      } else if (folderKey === 'events') {
        finderExpanded.events = true;
      } else if (folderKey === 'sns') {
        finderExpanded.sns = true;
      }
      selectedTreeId = nodeId;
      renderFinder();
      openWin('finder', true);
    } else if (target.indexOf('case:') === 0) {
      finderExpanded.events = true;
      selectedTreeId = 'ev-' + target.split(':')[1];
      renderFinder();
      openWin('finder', true);
    } else if (target.indexOf('win:') === 0) {
      openWin(target.split(':')[1], true);
    } else if (target.indexOf('ql:') === 0) {
      var src = target.slice(3);
      var idx = PHOTOS.findIndex(function (p) { return p.src === src; });
      openQuickLook(PHOTOS, idx >= 0 ? idx : 0);
    }
  }

  /* ---------- Photos App ---------- */
  function renderPhotos() {
    var grid = $('#photosGrid');
    if (!grid) return;
    var list = currentAlbum === 'all' ? PHOTOS : PHOTOS.filter(function (p) { return p.album === currentAlbum; });
    $$('[data-album]').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.album === currentAlbum);
    });
    if (currentAlbum === 'pr') {
      grid.className = 'pr-doc-list';
      grid.innerHTML = list.map(function (p, i) {
        return '<div class="pr-doc-card">' +
          '<div class="pr-doc-thumb" data-photo-idx="' + i + '"><img src="' + p.src + '" alt="' + p.title + '" loading="lazy"></div>' +
          '<div class="pr-doc-meta"><strong>' + p.title + '</strong>' +
          '<div class="pr-doc-foot"><span>' + (p.outlet || '언론 보도') + ' · ' + p.date + '</span>' +
          (p.url ? '<a class="pr-doc-link" href="' + p.url + '" target="_blank" rel="noopener noreferrer">원문 ↗</a>' : '') +
          '</div></div></div>';
      }).join('');
    } else {
      grid.className = 'photos-grid';
      grid.innerHTML = list.map(function (p, i) {
        return '<button class="photo-tile" type="button" data-photo-idx="' + i + '" aria-label="' + p.title + '">' +
          '<img src="' + p.src + '" alt="' + p.title + '" loading="lazy"></button>';
      }).join('');
    }
    grid._list = list;
  }

  /* ---------- Quick Look Lightbox ---------- */
  function openQuickLook(list, idx) {
    qlList = list || PHOTOS;
    qlIndex = Math.max(0, Math.min(qlList.length - 1, idx || 0));
    var p = qlList[qlIndex];
    if (!p) return;
    $('#qlTitle').textContent = p.title || '미리보기';
    $('#qlImg').src = p.src;
    $('#qlImg').alt = p.title || '';
    $('#qlMeta').textContent = (p.date ? p.date + ' · ' : '') + (qlIndex + 1) + ' / ' + qlList.length;
    $('#quickLook').hidden = false;
  }
  function closeQuickLook() { $('#quickLook').hidden = true; }
  function stepQuickLook(delta) {
    if ($('#quickLook').hidden) return;
    openQuickLook(qlList, (qlIndex + delta + qlList.length) % qlList.length);
  }

  /* ---------- Q&A Accordion App (v10.5) ---------- */
  var QA_ITEMS = [
    {
      q: '📌 주로 어떤 업무를 해왔나요?',
      a: '언론홍보(PR)를 중심으로, 브랜드 이벤트와 공식 SNS 채널 운영까지 함께 담당해 왔습니다. 보도자료·기획 자료 작성과 언론 대응, 포토콜·시상식·팬 프로그램 등 현장 운영, 인스타그램·유튜브 콘텐츠 기획과 확산까지 한 흐름으로 수행했습니다.'
    },
    {
      q: '💪 5년 차 PR 실무자로서 가장 큰 강점은?',
      a: '프로스포츠(KPGA)와 기업(한국타이어) 양쪽 인하우스를 모두 경험했다는 점입니다. 기획안 작성부터 보도자료 배포, 기자 응대, 현장 운영, 사후 모니터링·결과보고까지 실무 한 사이클을 직접 수행했으며, 단순 사무 업무를 넘어 현장에서 다양한 이해관계자와 직접 커뮤니케이션하며 쌓은 실무 감각이 가장 큰 강점입니다.'
    },
    {
      q: '🤖 AI 활용 어떻게 하고 있나요? 어느 정도 활용할 수 있는지도 궁금합니다.',
      a: '자료 조사·기획 정리·팩트 점검·프로토타입 구현까지 업무 속도를 높이는 파트너로 활용합니다. 지금 보시는 이 포트폴리오도 직접 구조를 설계하고 AI와 협업해 기획부터 화면 완성까지 이끌어 본 결과물입니다. 다만 PR은 결국 사람의 신뢰와 맥락을 다루는 ‘휴먼 터치’가 핵심인 직무라고 생각하기 때문에, 최종 메시지에 대한 판단과 이해관계자 소통은 반드시 직접 챙깁니다.'
    },
    {
      q: '🎯 어떤 팀·포지션을 찾고 있나요?',
      a: '지금까지의 경력을 바탕으로 한 홍보(PR) 포지션은 물론, 이벤트·SNS 운영 경험을 살린 커뮤니케이션·브랜드 이벤트 포지션도 희망합니다. 한 브랜드의 결을 깊이 이해하며, 쌓아 온 경력을 확장하고 지속적으로 성장할 수 있는 팀과 함께하고 싶습니다.'
    }
  ];

  function renderNotes() {
    var body = $('#qaAccordionBody');
    if (!body) return;
    body.innerHTML =
      '<div class="ios-notes-sheet">' +
        '<div class="ios-notes-topbar">' +
          '<span class="ios-notes-back">‹ 메모</span>' +
          '<span class="ios-notes-date">자주 묻는 질문 · Q&amp;A</span>' +
          '<span class="ios-notes-spacer" aria-hidden="true"></span>' +
        '</div>' +
        '<h3 class="ios-notes-title">Q&amp;A</h3>' +
        '<div class="qa-list ios-notes-list">' +
          QA_ITEMS.map(function (item, idx) {
            return '<details class="qa-item ios-notes-item"' + (idx === 0 ? ' open' : '') + '>' +
              '<summary>' + item.q + '</summary>' +
              '<div class="qa-answer">' + item.a + '</div>' +
            '</details>';
          }).join('') +
        '</div>' +
        '<div class="qa-cta ios-notes-cta">' +
          '<span>더 궁금하신 점이 있으신가요?</span>' +
          '<button class="mac-btn mac-btn--primary mac-btn--sm" type="button" data-open-contact-pop="1">연락하기 →</button>' +
        '</div>' +
      '</div>';
  }

  /* ---------- Spotlight Search (⌘K · v13.0 synced) ---------- */
  var spotlightIndex = [
    { title: '한국타이어앤테크놀로지(주) PR', sub: 'Finder · PR · 보도자료 4건', target: 'doc:pr:pr-hankook' },
    { title: '국가품질경영대회 대통령 표창', sub: 'PR · 한국타이어 · 수상', target: 'doc:pr:doc-hkp-1' },
    { title: '롯데웰푸드 졸음번쩍 껌 콜라보', sub: 'PR · 한국타이어 · 브랜드 콜라보', target: 'doc:pr:doc-hkp-2' },
    { title: 'IAA 트랜스포테이션 2026 성료', sub: 'PR · 한국타이어 · 글로벌 전시', target: 'doc:pr:doc-hkp-3' },
    { title: '타이어가 만드는 선순환 (ESG)', sub: 'PR · 한국타이어 · 기획자료', target: 'doc:pr:doc-hke-4' },
    { title: '(주)한국프로골프투어 PR', sub: 'Finder · PR · 보도자료 4건', target: 'doc:pr:pr-kpga' },
    { title: '2025 시즌 KPGA 투어 총 결산', sub: 'PR · KPGA · 투어 결산', target: 'doc:pr:doc-kpga-1' },
    { title: '2025 렉서스 마스터즈 조인식', sub: 'PR · KPGA · 조인식', target: 'doc:pr:doc-sign-1' },
    { title: '을사년 ‘푸른 뱀의 해’ 뱀띠 선수', sub: 'PR · KPGA · 신년 기획', target: 'doc:pr:doc-feat-2' },
    { title: '군산CC 오픈 역대 최초 반바지 허용', sub: 'PR · KPGA · 화제성 기획', target: 'doc:pr:doc-feat-3' },
    { title: '한국타이어 ‘B라거 제로’ 포토콜', sub: 'Events · 총 108건 보도 · MBN 뉴스7', target: 'doc:events:ev-barager' },
    { title: '故 연덕춘 고문 기록 복원 행사', sub: 'Events · KBS·SBS·MBN 보도', target: 'doc:events:ev-yeon' },
    { title: '2022~2025 KPGA 제네시스 대상 시상식', sub: 'Events · 4년 연속 개최 · 생방송', target: 'doc:events:ev-awards' },
    { title: 'KPGA 어나운스 키즈', sub: 'Events · 유소년 체험 프로그램', target: 'doc:events:ev-announce' },
    { title: 'KPGA 프로골프 구단리그', sub: 'Events · 구단 창설 · 올스타전', target: 'doc:events:ev-allstar' },
    { title: 'KPGA 공식 SNS 채널 운영', sub: 'Digital Marketing · Before/After', target: 'doc:sns:dm-overview' },
    { title: '중계 영상 기반 숏폼 (100만 조회)', sub: 'Digital Marketing · 숏폼 3종', target: 'doc:sns:dm-shorts' },
    { title: 'KPGA 최초 다큐 [온 앤 오프 그린]', sub: 'Digital Marketing · 김비오 · 김홍택', target: 'doc:sns:dm-doc' },
    { title: '예능형 기획 콘텐츠', sub: 'Digital Marketing · 4편', target: 'doc:sns:dm-skills' },
    { title: 'Profile & Contact (경력 · 연락처)', sub: 'Safari · 이력 · 대외활동 · 연락처', target: 'safari:contact' },
    { title: 'making · AI 제작기', sub: 'Safari · 비개발자, AI와 협업으로 웹사이트 만들다!', target: 'safari:making' },
    { title: '자주 묻는 질문 (Q&A)', sub: 'Q&A 메모장 · 4문 4답', target: 'win:notes' },
    { title: '첫 화면 스티커 메모', sub: '인사말 · 바로가기', target: 'win:sticky' }
  ];

  function openSpotlight() {
    var ov = $('#spotlightOverlay');
    if (!ov) return;
    ov.hidden = false;
    renderSpotlight('');
    setTimeout(function () { var inp = $('#spInput'); if (inp) { inp.value = ''; inp.focus(); } }, 20);
  }
  function closeSpotlight() { var ov = $('#spotlightOverlay'); if (ov) ov.hidden = true; }
  function renderSpotlight(q) {
    var res = $('#spResults');
    if (!res) return;
    var term = (q || '').trim().toLowerCase();
    var hits = spotlightIndex.filter(function (it) {
      return !term || it.title.toLowerCase().indexOf(term) >= 0 || it.sub.toLowerCase().indexOf(term) >= 0;
    });
    res.innerHTML = hits.length
      ? hits.map(function (it, i) {
          return '<button class="sp-row ' + (i === 0 ? 'is-active' : '') + '" type="button" data-sp-target="' + it.target + '">' +
            '<div><strong>' + it.title + '</strong><small>' + it.sub + '</small></div><span>↵</span></button>';
        }).join('')
      : '<div style="padding:18px;text-align:center;color:var(--text-tertiary);font-size:13px;">검색 결과가 없어요</div>';
  }

  /* ---------- Menus & Popovers ---------- */
  function closeAllMenus() {
    $$('.mac-menu').forEach(function (m) { m.hidden = true; });
    $$('.mb-btn').forEach(function (b) { b.classList.remove('is-open'); });
    var cc = $('#controlCenter');
    if (cc) cc.hidden = true;
  }

  /* ---------- Global Event Delegation ---------- */
  document.addEventListener('click', function (e) {
    var target = e.target;

    // Close open menus when clicking outside
    if (!target.closest('.mac-menu, .mb-btn, .control-center')) {
      closeAllMenus();
    }

    // Menu bar triggers
    var ccBtn = target.closest('#ccBtn');
    if (ccBtn) {
      var cc = $('#controlCenter');
      var wasHidden = cc.hidden;
      closeAllMenus();
      cc.hidden = !wasHidden;
      ccBtn.classList.toggle('is-open', wasHidden);
      return;
    }
    var spBtn = target.closest('#spBtn');
    if (spBtn) { openSpotlight(); return; }

    var menuTrig = target.closest('[data-menu-open]');
    if (menuTrig) {
      var mid = menuTrig.dataset.menuOpen;
      var menu = $('#' + mid);
      var openNow = menu.hidden;
      closeAllMenus();
      if (openNow) {
        var r = menuTrig.getBoundingClientRect();
        menu.style.left = Math.max(8, Math.min(window.innerWidth - 220, r.left)) + 'px';
        menu.style.top = (r.bottom + 3) + 'px';
        menu.hidden = false;
        menuTrig.classList.add('is-open');
      }
      return;
    }

    // Menu actions
    var mAction = target.closest('[data-action]');
    if (mAction) {
      closeAllMenus();
      handleTarget(mAction.dataset.action);
      return;
    }

    // Wallpaper / Theme controls
    var wallBtn = target.closest('[data-set-wall]');
    if (wallBtn) { applyWallpaper(wallBtn.dataset.setWall, true); showToast('배경화면을 바꿨어요'); return; }
    var themeBtn = target.closest('[data-theme-btn]');
    if (themeBtn) { applyTheme(themeBtn.dataset.themeBtn, true); return; }
    if (target.closest('#ccDarkToggle')) {
      var isDarkNow = document.documentElement.getAttribute('data-theme') === 'dark';
      applyTheme(isDarkNow ? 'light' : 'dark', true);
      return;
    }

    // Traffic Lights
    var tl = target.closest('[data-win-act]');
    if (tl) {
      var w = tl.closest('.mac-win');
      var wid = w && w.dataset.winId;
      var act = tl.dataset.winAct;
      if (act === 'close') closeWin(wid);
      else if (act === 'min') minimizeWin(wid);
      else if (act === 'max') toggleMaximize(wid);
      return;
    }

    // Dock Open
    var dockBtn = target.closest('.dock-item[data-open-win]');
    if (dockBtn) {
      var id = dockBtn.dataset.openWin;
      var el = $('#win-' + id);
      if (el && !el.classList.contains('is-closed') && !el.classList.contains('is-minimized') && focusedWin === id) {
        minimizeWin(id);
      } else {
        openWin(id, true);
      }
      return;
    }

    // Desktop icon select (single) / open (mobile single or double click below)
    var dIcon = target.closest('.desk-icon');
    if (dIcon) {
      $$('.desk-icon').forEach(function (di) { di.classList.remove('is-selected'); });
      dIcon.classList.add('is-selected');
      if (window.innerWidth < 768) handleTarget(dIcon.dataset.diTarget);
      return;
    } else if (!target.closest('.mac-win')) {
      $$('.desk-icon').forEach(function (di) { di.classList.remove('is-selected'); });
    }

    // Safari tabs & navigation
    var sfTab = target.closest('.sf-tab');
    if (sfTab) { showSafari(sfTab.dataset.sfTab, null); return; }
    var sfGo = target.closest('[data-sf-go]');
    if (sfGo) { showSafari(sfGo.dataset.sfGo, null); return; }
    var caseOpen = target.closest('[data-case-open]');
    if (caseOpen) { showSafari('events', caseOpen.dataset.caseOpen); return; }
    if (target.closest('#sfCaseBack')) { showSafari('events', null); return; }
    if (target.closest('#sfBack') && safariHistIdx > 0) {
      safariHistIdx--;
      var st = safariHistory[safariHistIdx];
      showSafari(st.tab, st.caseId, true);
      return;
    }
    if (target.closest('#sfFwd') && safariHistIdx < safariHistory.length - 1) {
      safariHistIdx++;
      var st2 = safariHistory[safariHistIdx];
      showSafari(st2.tab, st2.caseId, true);
      return;
    }
    if (target.closest('#sfReload')) {
      showToast('새로고침 완료');
      return;
    }

    // Segmented controls inside Safari
    var seg = target.closest('[data-seg-btn]');
    if (seg) {
      var group = seg.closest('[data-seg-group]');
      var gname = group.dataset.segGroup;
      var val = seg.dataset.segBtn;
      $$('[data-seg-btn]', group).forEach(function (b) { b.classList.toggle('is-active', b === seg); });
      $$('[data-seg-panel="' + gname + '"]').forEach(function (p) {
        p.hidden = p.dataset.segVal !== val;
      });
      return;
    }

    // Finder sidebar & view & items
    var fs = target.closest('[data-fs-folder]');
    if (fs) {
      var fk = fs.dataset.fsFolder;
      currentFinderFolder = fk;
      if (fk === 'pr') { finderExpanded.pr = true; finderExpanded['pr-hankook'] = true; finderExpanded['pr-kpga'] = false; selectedTreeId = 'pr-hankook'; }
      else if (fk === 'events') { finderExpanded.events = true; selectedTreeId = 'ev-barager'; }
      else if (fk === 'sns') { finderExpanded.sns = true; selectedTreeId = 'dm-overview'; }
      renderFinder();
      return;
    }
    var fv = target.closest('[data-finder-view]');
    if (fv) { currentFinderView = fv.dataset.finderView; renderFinder(); return; }
    var fi = target.closest('[data-fi-target]');
    if (fi) { handleTarget(fi.dataset.fiTarget); return; }

    // Photos album & tile
    var alb = target.closest('[data-album]');
    if (alb) { currentAlbum = alb.dataset.album; renderPhotos(); return; }
    var pt = target.closest('[data-photo-idx]');
    if (pt) {
      var grid = $('#photosGrid');
      openQuickLook(grid._list || PHOTOS, parseInt(pt.dataset.photoIdx, 10));
      return;
    }

    // Click any zoomable image in Safari
    var zoomImg = target.closest('[data-zoom]');
    if (zoomImg) {
      var src = zoomImg.dataset.zoom;
      var idx = PHOTOS.findIndex(function (p) { return p.src === src; });
      openQuickLook(PHOTOS, idx >= 0 ? idx : 0);
      return;
    }

    // Notes
    var noteBtn = target.closest('[data-note-id]');
    if (noteBtn) { renderNotes(noteBtn.dataset.noteId); return; }

    // Copy buttons
    var cp = target.closest('[data-copy]');
    if (cp) { copyText(cp.dataset.copy, cp.dataset.copyLabel || '내용'); return; }

    // Quick Look
    if (target.closest('#qlClose') || target === $('#quickLook')) { closeQuickLook(); return; }
    if (target.closest('#qlPrev')) { stepQuickLook(-1); return; }
    if (target.closest('#qlNext')) { stepQuickLook(1); return; }

    // Spotlight
    if (target === $('#spotlightOverlay')) { closeSpotlight(); return; }
    var spRow = target.closest('[data-sp-target]');
    if (spRow) { closeSpotlight(); handleTarget(spRow.dataset.spTarget); return; }
  });

  // Double-click desktop icons on desktop
  document.addEventListener('dblclick', function (e) {
    var dIcon = e.target.closest('.desk-icon');
    if (dIcon) handleTarget(dIcon.dataset.diTarget);
  });

  // Right-click desktop context menu
  document.addEventListener('contextmenu', function (e) {
    if (e.target.closest('.mac-win, .menubar, .dock-wrap, input, textarea')) return;
    e.preventDefault();
    closeAllMenus();
    var m = $('#ctxMenu');
    m.style.left = Math.min(window.innerWidth - 220, e.clientX) + 'px';
    m.style.top = Math.min(window.innerHeight - 200, e.clientY) + 'px';
    m.hidden = false;
  });

  // Spotlight live input
  var spInput = $('#spInput');
  if (spInput) {
    spInput.addEventListener('input', function () { renderSpotlight(spInput.value); });
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if ($('#spotlightOverlay').hidden) openSpotlight();
      else closeSpotlight();
      return;
    }
    if (e.key === 'Escape') {
      closeAllMenus();
      closeSpotlight();
      closeQuickLook();
      return;
    }
    if (!$('#quickLook').hidden) {
      if (e.key === 'ArrowLeft') stepQuickLook(-1);
      if (e.key === 'ArrowRight') stepQuickLook(1);
    }
  });

  // iOS Home Screen navigation (< 768px)
  var IOS_TITLES = {
    'about': '소개',
    'events': 'Events',
    'pr': 'PR',
    'sns': 'SNS',
    'career': '경력',
    'contact': '연락처',
    'preview': '경력기술서.pdf',
    'photos': '사진',
    'notes': '메모',
    'settings': '설정',
    'finder': '파일'
  };

  function goIosHome() {
    var desk = $('#desktop');
    if (desk) desk.classList.add('ios-at-home');
    var t = $('#iosAppTitle');
    if (t) t.textContent = '';
  }

  function launchIosApp(spec) {
    var desk = $('#desktop');
    if (desk) desk.classList.remove('ios-at-home');
    var parts = spec.split(':');
    var titleEl = $('#iosAppTitle');
    if (parts[0] === 'safari') {
      ['finder', 'photos', 'preview', 'notes', 'sticky', 'settings'].forEach(function (w) { closeWin(w); });
      showSafari(parts[1], null);
      if (titleEl) titleEl.textContent = parts[1] === 'making' ? 'making' : (parts[1] === 'contact' ? 'Profile & Contact' : (IOS_TITLES[parts[1]] || ''));
    } else if (parts[0] === 'finder') {
      ['safari', 'photos', 'preview', 'notes', 'sticky', 'settings'].forEach(function (w) { closeWin(w); });
      var folderMap = { pr: 'pr', events: 'events', sns: 'sns' };
      var fk = folderMap[parts[1]] || 'pr';
      currentFinderFolder = fk;
      if (fk === 'pr') {
        finderExpanded.pr = true; finderExpanded['pr-hankook'] = true; finderExpanded['pr-kpga'] = false; selectedTreeId = 'pr-hankook';
      } else if (fk === 'events') {
        finderExpanded.events = true; selectedTreeId = 'ev-barager';
      } else if (fk === 'sns') {
        finderExpanded.sns = true; selectedTreeId = 'dm-overview';
      }
      renderFinder();
      openWin('finder', false);
      var titleMap = { pr: 'PR', events: 'Events', sns: 'Digital Marketing' };
      if (titleEl) titleEl.textContent = titleMap[fk] || 'Finder';
    } else if (parts[0] === 'win') {
      ['safari', 'finder', 'photos', 'preview', 'notes', 'sticky', 'settings'].forEach(function (w) {
        if (w !== parts[1]) closeWin(w);
      });
      openWin(parts[1], false);
      if (titleEl) titleEl.textContent = parts[1] === 'notes' ? 'Q&A' : (parts[1] === 'sticky' ? '메모' : (IOS_TITLES[parts[1]] || ''));
    }
  }

  $$('[data-ios-launch]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      launchIosApp(btn.dataset.iosLaunch);
    });
  });

  var iosBack = $('#iosHomeBack');
  if (iosBack) iosBack.addEventListener('click', goIosHome);
  var iosHomeInd = $('#iosHomeIndicator');
  if (iosHomeInd) iosHomeInd.addEventListener('click', goIosHome);

  // When tapping links inside Safari About (e.g. '현장 사례 보기 →', '경력기술서.pdf', '연락처', quick rows), keep mobile header synced
  document.addEventListener('click', function (e) {
    if (window.innerWidth >= 768) return;
    var go = e.target.closest('[data-sf-go]');
    if (go) {
      var desk = $('#desktop');
      if (desk) desk.classList.remove('ios-at-home');
      var t = $('#iosAppTitle');
      if (t) t.textContent = IOS_TITLES[go.dataset.sfGo] || '';
      return;
    }
    var act = e.target.closest('[data-action="win:preview"]');
    if (act) {
      var d = $('#desktop');
      if (d) d.classList.remove('ios-at-home');
      var ti = $('#iosAppTitle');
      if (ti) ti.textContent = '경력기술서.pdf';
    }
    var co = e.target.closest('[data-case-open]');
    if (co) {
      var d2 = $('#desktop');
      if (d2) d2.classList.remove('ios-at-home');
      var ti2 = $('#iosAppTitle');
      if (ti2) ti2.textContent = 'Events';
    }
  });

  // Keep iOS clock synced
  function tickIosClock() {
    var el = $('#iosClock');
    if (!el) return;
    var now = new Date();
    var h = now.getHours();
    var m = String(now.getMinutes()).padStart(2, '0');
    el.textContent = (h % 12 || 12) + ':' + m;
  }
  tickIosClock();
  setInterval(tickIosClock, 30000);

  // Start mobile on the real iPhone Home Screen!
  if (window.innerWidth < 768) {
    goIosHome();
  }

  /* ---------- In-App Article Reader / Live Embed / YouTube Player Window ---------- */
  var READER_ITEMS = {
    hk_esg_pitch: {
      source: '기획자료 원문 · 메트로신문',
      date: '2026.12.14',
      url: 'metroseoul.co.kr/article/20261214500020',
      href: 'https://m.metroseoul.co.kr/article/20261214500020',
      headline: '한국타이어앤테크놀로지, 기술 혁신을 지속가능한 가치로 잇다',
      summary: '2025/26 ESG 보고서·금산공장 자가소비형 태양광(5MW)·순환경제 ‘E.서클’·타이어보이·글로벌 CSR까지 한 편의 기획 기사로 구조화한 원문입니다. (아래는 실제 발행된 메트로신문 기사 화면)',
      img: 'assets/press_hk_esg_metro.jpg'
    },
    barager_news: {
      source: '한국타이어 공식',
      date: '2026.08.12',
      url: 'hankooktire.com/kr/ko/company/media-list/media-detail.633724.html',
      href: 'https://www.hankooktire.com/kr/ko/company/media-list/media-detail.633724.html',
      headline: '한국타이어, 아티스트보틀클럽과 알코올 0.00% ‘B라거 제로’ 출시',
      summary: '취재요청문(사진부) + 공식 보도자료(산업부) + 협업사 자료(유통부) 3트랙 배포 결과입니다.',
      img: 'assets/barager-news.jpg'
    },
    barager_print: {
      source: '지면 보도 4건',
      date: '2026.08.13',
      url: '결과보고서 지면 커버리지 · 세계일보 · 전자신문 · 경향신문',
      href: 'https://n.news.naver.com/mnews/article/025/0003543883?sid=101',
      headline: '세계일보 16면 · 전자신문 10면 · 경향신문 19면 동시 지면 게재',
      summary: '사진부 17개사 참석 포토세션 결과물입니다. (결과보고서 기준 총 108건 — 지면 4건 · 온라인 104건)',
      img: 'assets/blager_print_clips.jpg'
    },
    barager_coverage: {
      source: '포털 뉴스 검색',
      date: '2026.08.12',
      url: 'search.naver.com · 한국타이어 B라거 제로',
      href: 'https://n.news.naver.com/mnews/article/009/0005719969?sid=103',
      headline: '포털 산업·사진·유통 섹션 커버리지 확산 화면',
      summary: '취재요청문(사진부) + 공식 보도자료(산업부) + 협업사 보도자료(유통부) 3트랙 동시 배포 결과입니다.',
      img: 'assets/barager-coverage.jpg'
    }
  };

  function openReaderEmbed(url, label, extHref, isWeb) {
    var wrap = $('#readerEmbedWrap');
    var isKpga = /kpga\.co\.kr/i.test(url || '');
    $('#readerStatic').hidden = true;
    wrap.hidden = false;
    wrap.classList.toggle('is-scaled-web', !!isWeb && !isKpga);
    wrap.classList.toggle('is-scaled-kpga', isKpga);
    $('#readerUrl').textContent = label || url;
    $('#readerExtLink').setAttribute('href', extHref || url);
    $('#readerIframe').setAttribute('src', url);
    openWin('reader', true);
  }

  document.addEventListener('click', function (e) {
    var facade = e.target.closest('[data-yt-facade]');
    if (facade) {
      var fid = facade.getAttribute('data-yt-facade');
      var ftitle = facade.getAttribute('data-yt-title') || 'YouTube';
      var box = document.createElement('div');
      box.className = 'fql-yt-inline';
      box.innerHTML = '<iframe src="https://www.youtube.com/embed/' + fid + '?autoplay=1&rel=0" title="' + ftitle + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      facade.replaceWith(box);
      return;
    }
    var inlineYt = e.target.closest('[data-yt-inline]');
    if (inlineYt) {
      var sid = inlineYt.getAttribute('data-yt-inline');
      var stitle = inlineYt.getAttribute('data-yt-title') || 'YouTube Shorts';
      var smodal = $('#shortsModal');
      var sframe = $('#shortsModalFrame');
      if (smodal && sframe) {
        $('#shortsModalTitle').textContent = stitle;
        $('#shortsModalExt').setAttribute('href', 'https://www.youtube.com/shorts/' + sid);
        sframe.innerHTML = '<iframe src="https://www.youtube.com/embed/' + sid + '?autoplay=1&controls=0&rel=0&playsinline=1" title="' + stitle.replace(/"/g, '&quot;') + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        smodal.hidden = false;
      }
      return;
    }
    if (e.target.closest('#shortsModalClose') || (e.target.id === 'shortsModal')) {
      var sm = $('#shortsModal');
      var sf = $('#shortsModalFrame');
      if (sm) sm.hidden = true;
      if (sf) sf.innerHTML = '';
      return;
    }
    var popOpen = e.target.closest('[data-open-contact-pop], #qaContactPopTrigger');
    if (popOpen) {
      var pop = $('#contactPopover');
      if (pop) pop.hidden = false;
      $$('.mac-menu').forEach(function (m) { m.hidden = true; });
      return;
    }
    if (e.target.closest('#closeContactPop') || e.target.id === 'contactPopover') {
      var pop2 = $('#contactPopover');
      if (pop2) pop2.hidden = true;
      return;
    }
    if (e.target.closest('#quitPortfolioBtn')) {
      $$('.mac-menu').forEach(function (m) { m.hidden = true; });
      var ov = $('#shutdownOverlay');
      if (ov) ov.hidden = false;
      try { window.close(); } catch (err) {}
      return;
    }
    if (e.target.closest('#mpnCopyBtn')) {
      var cbtn = $('#mpnCopyBtn');
      var shareUrl = 'https://yeokyung-choi.github.io/';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).catch(function () {});
      }
      if (cbtn) {
        cbtn.textContent = '링크 복사 완료! ✓';
        cbtn.classList.add('is-copied');
        setTimeout(function () {
          cbtn.textContent = '포트폴리오 링크 복사';
          cbtn.classList.remove('is-copied');
        }, 2200);
      }
      return;
    }
    if (e.target.closest('#reopenPortfolioBtn')) {
      var ov2 = $('#shutdownOverlay');
      if (ov2) ov2.hidden = true;
      return;
    }
    var embedBtn = e.target.closest('[data-embed-url]');
    if (embedBtn) {
      var eu = embedBtn.getAttribute('data-embed-url');
      var et = embedBtn.getAttribute('data-embed-title') || eu;
      openReaderEmbed(eu, et, eu, true);
      return;
    }
    var ytBtn = e.target.closest('[data-yt-id]');
    if (ytBtn) {
      var yid = ytBtn.getAttribute('data-yt-id');
      var ytitle = ytBtn.getAttribute('data-yt-title') || 'YouTube 영상';
      openReaderEmbed('https://www.youtube.com/embed/' + yid + '?autoplay=1&rel=0', ytitle, 'https://youtu.be/' + yid, false);
      return;
    }
    var btn = e.target.closest('[data-reader]');
    if (!btn) return;
    var item = READER_ITEMS[btn.getAttribute('data-reader')];
    if (!item) return;
    $('#readerIframe').setAttribute('src', 'about:blank');
    $('#readerEmbedWrap').hidden = true;
    $('#readerStatic').hidden = false;
    $('#readerSource').textContent = item.source;
    $('#readerDate').textContent = item.date;
    $('#readerUrl').textContent = item.url;
    $('#readerExtLink').setAttribute('href', item.href);
    $('#readerHeadline').textContent = item.headline;
    $('#readerSummary').textContent = item.summary;
    $('#readerImg').setAttribute('src', item.img);
    openWin('reader', true);
  });

  // Stop iframe audio when closing reader window
  document.addEventListener('click', function (e) {
    var closeBtn = e.target.closest('#win-reader [data-win-act="close"]');
    if (closeBtn) {
      var ifr = $('#readerIframe');
      if (ifr) ifr.setAttribute('src', 'about:blank');
    }
  });

  /* ---------- Initial Boot (v11.0 Desktop Sticky Note + Profile & Contact First) ---------- */
  renderFinder();
  renderPhotos();
  renderNotes('note1');
  showSafari('contact', null, false);
  closeWin('finder');
  closeWin('photos');
  closeWin('preview');
  closeWin('notes');
  closeWin('settings');
  closeWin('reader');
  closeWin('quick');
  if (window.innerWidth >= 768) {
    closeWin('safari');
    openWin('sticky', true);
  } else {
    closeWin('sticky');
    closeWin('safari');
  }

  /* ---------- v8.0 PR 2-Company Hierarchy ---------- */
  var PR_DATA = {
    kpga: {
      subs: [
        {
          id: 'tour',
          label: '대회 보도자료',
          items: [
            { tag: '1부 투어 · 2025', title: '2025년 KPGA 투어 일정 발표 — 평균상금 역대 최고 12.9억 원', desc: '시즌 개막 전 주요 지표·규모 정리 및 투어 결산 보도.' },
            { tag: '1부 투어 · 2025', title: '2025 시즌 상반기 종료 · 하반기 개막 D-6 관전 포인트 ‘여섯’', desc: '10개 대회 기록 총정리 및 하반기 흥행 포인트 제안.' },
            { tag: '1부 투어 · 2026', title: '‘10년의 기다림’ 이상엽, 개막전 대역전극', desc: '프로미오픈 최종일, 6언더파 66타.', url: 'https://www.dailian.co.kr/news/view/1635285/', outlet: '데일리안 ↗' },
            { tag: '2부 · 챌린지', title: '2022~2026 스릭슨·챌린지투어 개막·반환점·시즌 결산', desc: '상위 10명 1부 직행 레이스 등 연중 수십 건 배포.' },
            { tag: '시니어 · 챔피언스', title: '박성필, KPGA 챔피언스투어 최초 한 시즌 상금 1억 원 돌파', desc: '시니어 선수권대회·최종전 우승 보도 및 시즌 결산.' }
          ]
        },
        {
          id: 'signing',
          label: '조인식',
          items: [
            { tag: '개최 조인식 · 2025', title: 'KPGT-렉서스코리아, ‘2025 렉서스 마스터즈’ 개최 조인식', desc: '개막 기자간담회·16번 홀 ‘어메이징 브릿지’ 연계.', url: 'https://sports.donga.com/sports/article/all/20251029/132662777/1', outlet: '스포츠동아 ↗' },
            { tag: '프로골프단 · 2025', title: '(주)경희 프로골프단 창단 · 쥬간도그룹 팀속초아이 출범식', desc: '선수단 7인·5인 신규 합류 및 협약 취재 대응.' },
            { tag: '파트너 협약 · 2025', title: 'KPGA × 라쉬반 투어 파트너 협약', desc: '공식 파트너 지정 보도자료 작성·배포.', url: 'https://www.yna.co.kr/view/AKR20250801055000007', outlet: '연합뉴스 ↗' },
            { tag: '파트너·대회 · 2022', title: '㈜이씨티(클래딘) · 이지스카이CC · 아시아드CC 협약', desc: '공식 주방용품 지정 및 시니어 대회 개최 조인식.' }
          ]
        },
        {
          id: 'feature',
          label: '기획',
          items: [
            { tag: '역사 복원 · 2025.08.12', title: '故 연덕춘 고문 기록 정정 · 트로피 복원 행사', desc: '서울 한국프레스센터 · 광복절 사흘 전 공개 · 방송 뉴스 및 주요 매체 확산.', url: 'https://www.yna.co.kr/view/AKR20250812072300007', outlet: '연합뉴스 ↗' },
            { tag: '제도 기획 · 2025', title: 'KPGA 투어 2025 시즌 새로운 경기 속도(Pace of Play) 규정 발표', desc: '리그 운영 정책을 팬·기자 눈높이에 맞춰 쉽게 풀어낸 기획 보도.' },
            { tag: '화제성 기획 · 2024', title: '챌린지·챔피언스투어 7~9월 반바지 착용 허용', desc: '혹서기 선수 보호 취지 및 투어 문화 변화 이슈화.' },
            { tag: '기관 · 인물', title: '제19대 김원섭 회장 시무식·신년사 / 선수 인터뷰(강성훈·박성필·이승배)', desc: '주요 기관 메시지 및 인물 기획 기사 제작.' }
          ],
          note: '경영진 메시지 · 임원 인사말 작성: 시무식 신년사, 故 연덕춘 복원행사 기념사, 미디어가이드북·방송 인사말 등 다수 작성(원문은 내부·대필 성격으로 비공개).'
        }
      ]
    },
    hankook: {
      subs: [
        {
          id: 'brand',
          label: '브랜드 · 캠페인',
          items: [
            { tag: '대표 캠페인 · 2026.08.12', title: '무알콜 맥주 0.00% ‘B라거 제로’ 출시', desc: '결과보고서 기준 총 108건(지면 4·온라인 104). *포토콜 현장은 Events 폴더 참조.', reader: 'barager_news', outlet: '보도자료 보기' },
            { tag: '안전 캠페인 · 2026.07~09', title: '망상해수욕장·대전시청 ‘타이어보이·튜브숍’', desc: '매체별 인터뷰 멘트 4버전(vari) 분리 작성 · 6일간 760대 점검.', url: 'https://www.mk.co.kr/news/business/12122785', outlet: '매일경제 ↗' },
            { tag: '콜라보 · 2026.07.28', title: '롯데웰푸드 협업 ‘졸음번쩍 껌’ 출시', desc: '졸음운전 예방 캠페인 + 타이어 30% 할인 연계.', url: 'https://www.yna.co.kr/view/AKR20260728056200030', outlet: '연합뉴스 ↗' },
            { tag: '공간 · 필름 · 2026', title: '판교 복합문화공간 0142(공일사이) 조성 · 브랜드 필름', desc: '올마이티 서비스 · 다이나프로 Rough Terrain 등.' }
          ]
        },
        {
          id: 'product',
          label: '제품 · 기술 · 전시',
          items: [
            { tag: 'OE 파트너십 · 2026.09.21', title: '유럽 트레일러 제조사 ‘슈미츠 카고불’ OE 파트너십 체결', desc: '직접 작성·배포한 글로벌 상용차 OE 파트너십 보도자료.' },
            { tag: '신규 규격 · 2026.07.02', title: '준대형 카고 전륜용 타이어 ‘AH30+’ 신규 규격 출시', desc: '상용차 제품 특성과 규격 확장을 명확히 전달.' },
            { tag: '글로벌 전시 · 2026.09.21', title: '세계 최대 상용차 전시회 ‘IAA 트랜스포테이션 2026’ 성료', desc: '유럽 핵심 전시회 참가 결과 및 주요 전시 제품 소개.' }
          ],
          note: '※ 본인이 직접 작성한 건만 선별했습니다 (미작성 신차용 승용 OE 자료는 제외).'
        },
        {
          id: 'motorsport',
          label: '모터스포츠 · 스포츠',
          items: [
            { tag: '글로벌 축구 · 2026.08.24', title: '독일 명문 ‘도르트문트’ 공식 파트너십 연장 · 발롱도르', desc: '유럽 대표 스포츠 스폰서십 확장 및 브랜드 위상 홍보.' },
            { tag: 'FIA · WRC · 2026', title: 'WRC(그리스·에스토니아·칠레·이탈리아·미국 타이틀) · FIA Awards', desc: '글로벌 랠리 라운드별 성료 보도자료 정시 배포.' },
            { tag: '전동화 레이싱 · 2026', title: '포뮬러 E 시즌 12 (상하이 · 도쿄 E-PRIX)', desc: '전기차 레이싱 기술력 및 대회 결과 보도.' },
            { tag: '지역 · 오프로드 · 2026', title: '카타르 스타스 리그 · 벨기에 랠리 · 미국 브롱코/지프 오프로드', desc: '다양한 글로벌 권역별 파트너십 커버리지 확보.' }
          ]
        },
        {
          id: 'award',
          label: '수상 · ESG · 평판',
          items: [
            { tag: '국가 포상 · 2026.11', title: '제52회 국가품질경영대회 대통령 표창 등 8점 수상', desc: '국가 단위 품질 경영 성과 대외 커뮤니케이션.' },
            { tag: '디자인 · 광고 · 2026', title: '레드닷 디자인 어워드 6관왕 · 대한민국 디지털 광고 대상 7관왕', desc: '출품작 수상 쾌거 및 브랜드 크리에이티브 강조.', url: 'https://www.yna.co.kr/view/AKR20260826060800003', outlet: '연합뉴스 ↗' },
            { tag: '글로벌 평가 · 2026', title: '독일 아우토 빌트 1위 · 타임지 선정 · 왓타이어 어워드', desc: '해외 권위 매체 테스트·선정 결과 국내 확산.' },
            { tag: 'ESG · CSR · 2026', title: '2025/26 ESG 보고서 · 금산 태양광 · FIA 3-Star · 적십자사 기증', desc: '지속가능경영 소재 킥오프 및 메트로신문 기획자료 연계.', url: 'https://www.mt.co.kr/industry/2026/06/05/2026060513344610314', outlet: '머니투데이 ↗' }
          ]
        }
      ]
    }
  };
  var activePrCo = 'kpga';
  var activePrSub = 'tour';

  function renderPrExplorer() {
    var tabsEl = $('#prSubTabs');
    var bodyEl = $('#prSubBody');
    if (!tabsEl || !bodyEl) return;
    var co = PR_DATA[activePrCo];
    if (!co.subs.some(function (s) { return s.id === activePrSub; })) {
      activePrSub = co.subs[0].id;
    }
    $$('[data-pr-co]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-pr-co') === activePrCo);
    });
    tabsEl.innerHTML = co.subs.map(function (s) {
      return '<button class="pr-sub-tab ' + (s.id === activePrSub ? 'is-active' : '') + '" type="button" data-pr-sub="' + s.id + '">' + s.label + '</button>';
    }).join('');
    var sub = co.subs.find(function (s) { return s.id === activePrSub; });
    bodyEl.innerHTML = '<div class="pr-rel-grid">' + sub.items.map(function (it) {
      var act = it.reader
        ? '<button class="pr-item-btn" type="button" data-reader="' + it.reader + '">' + it.outlet + '</button>'
        : (it.url ? '<a class="pr-item-btn" href="' + it.url + '" target="_blank" rel="noopener noreferrer">' + it.outlet + '</a>' : '');
      return '<article class="pr-rel-card"><div class="pr-rel-top"><span class="pr-rel-tag">' + it.tag + '</span>' + act + '</div>' +
        '<h4>' + it.title + '</h4><p>' + it.desc + '</p></article>';
    }).join('') + '</div>' + (sub.note ? '<p class="pr-sub-note">' + sub.note + '</p>' : '');
  }
  renderPrExplorer();

  document.addEventListener('click', function (e) {
    var sc = e.target.closest('.sticky-chip[data-di-target]');
    if (sc) {
      handleTarget(sc.getAttribute('data-di-target'));
      return;
    }
    var coBtn = e.target.closest('[data-pr-co]');
    if (coBtn) {
      activePrCo = coBtn.getAttribute('data-pr-co');
      activePrSub = PR_DATA[activePrCo].subs[0].id;
      renderPrExplorer();
      return;
    }
    var subBtn = e.target.closest('[data-pr-sub]');
    if (subBtn) {
      activePrSub = subBtn.getAttribute('data-pr-sub');
      renderPrExplorer();
      return;
    }
    var rToggle = e.target.closest('[data-pr-routine-toggle]');
    if (rToggle) {
      var box = $('#prRoutineBox');
      if (box) {
        box.hidden = !box.hidden;
        if (!box.hidden) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }
  });

  /* ---------- v9.3 Drag-to-resize Finder Panes & Columns ---------- */
  (function initFinderResizers() {
    var layout = document.querySelector('.finder-layout--tree');
    var treeMain = document.querySelector('.finder-tree-main');
    if (!layout || !treeMain) return;
    var sideW = 162;
    var qlW = Math.round(Math.max(420, Math.min(600, window.innerWidth * 0.40)));
    var dateW = 104;
    var kindW = 112;

    function applyPanes() {
      if (window.innerWidth < 768) return;
      layout.style.setProperty('--f-side-w', sideW + 'px');
      layout.style.setProperty('--f-ql-w', qlW + 'px');
    }
    function applyCols() {
      treeMain.style.setProperty('--ft-date-w', dateW + 'px');
      treeMain.style.setProperty('--ft-kind-w', kindW + 'px');
    }
    applyPanes();
    applyCols();

    function startDrag(e, onMove) {
      e.preventDefault();
      e.stopPropagation();
      var startX = e.clientX;
      document.body.style.cursor = 'col-resize';
      function move(ev) { onMove(ev.clientX - startX); }
      function up() {
        document.body.style.cursor = '';
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
      }
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    }

    var sLeft = $('#splitLeft');
    if (sLeft) {
      sLeft.addEventListener('pointerdown', function (e) {
        var base = sideW;
        startDrag(e, function (dx) {
          sideW = Math.max(120, Math.min(280, base + dx));
          applyPanes();
        });
      });
    }
    var sRight = $('#splitRight');
    if (sRight) {
      sRight.addEventListener('pointerdown', function (e) {
        var base = qlW;
        startDrag(e, function (dx) {
          qlW = Math.max(200, Math.min(440, base - dx));
          applyPanes();
        });
      });
    }
    document.addEventListener('pointerdown', function (e) {
      var r = e.target.closest('[data-col-resize]');
      if (!r) return;
      var which = r.getAttribute('data-col-resize');
      var baseDate = dateW, baseKind = kindW;
      startDrag(e, function (dx) {
        if (which === 'name') {
          /* dragging name|date border right narrows date+kind? Better: shifts date column width smoothly */
          dateW = Math.max(66, Math.min(180, baseDate - dx));
        } else if (which === 'date') {
          kindW = Math.max(64, Math.min(200, baseKind - dx));
        }
        applyCols();
      });
    });
  })();

  /* ---------- v9.0 Digital Marketing PPT Deck & Content Folders ---------- */
  var DM_CASES = {
    short1m: {
      title: '“창의적으로 그림을 그린 이태훈” — 100만 조회 숏폼',
      why: '10분짜리 경기 하이라이트는 끝까지 보는 비율이 낮았습니다. 선수의 한 샷이 만들어 내는 의외성과 감정선을 첫 3초 안에 배치해 골프 비팬까지 유입시키고자 기획했습니다.',
      result: '누적 1,099,971회 (2025 공식 SNS 조회수 1위)',
      img: 'assets/yt-thumb-1m-vertical.jpg',
      link: 'https://www.youtube.com/shorts/KNZN_p-Iaqw',
      linkLabel: 'YouTube 숏폼 보기 ↗',
      extraLink: 'https://www.newsis.com/view/NISX20251203_0003426593',
      extraLabel: '뉴시스 보도 ↗'
    },
    doc: {
      title: '미니 다큐 [온 앤 오프 그린] 김홍택',
      why: '단순 우승 소식만으로는 선수 개인의 매력이 남지 않습니다. 경기장 안과 밖의 온도차를 인터뷰 중심으로 담아 팬덤과 선수 서사를 동시에 쌓기 위해 제작했습니다.',
      result: '브랜드 아카이브 · 오리지널 시리즈 포맷',
      img: 'assets/yt-thumb-doc.jpg',
      link: 'https://www.youtube.com/watch?v=MCO0zLfC4VI',
      linkLabel: 'YouTube 레퍼런스 ↗'
    },
    skills: {
      title: '스킬스 챌린지 — 3클럽 · 블라인드 퍼트',
      why: '진지한 토너먼트와 달리 선수들의 재치와 친근한 매력을 끌어낼 수 있는 예능형 미션 포맷을 도입해, 젊은 층 시청자의 댓글·공유 반응을 끌어올렸습니다.',
      result: '2026 시즌 연작 숏폼·미드폼 기획',
      img: 'assets/yt-thumb-skills.jpg',
      link: 'https://www.youtube.com/watch?v=nDAOXAmqZ6o',
      linkLabel: '3클럽 편 보기 ↗',
      extraLink: 'https://www.youtube.com/watch?v=6KT5xHtJz3c',
      extraLabel: '블라인드 퍼트 보기 ↗'
    }
  };
  function renderDmCase(key) {
    var panel = $('#dmCasePanel');
    var c = DM_CASES[key] || DM_CASES.short1m;
    if (!panel) return;
    $$('[data-dm-case]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-dm-case') === key);
    });
    panel.innerHTML =
      '<div class="dm-case-grid">' +
        '<img src="' + c.img + '" alt="' + c.title + '">' +
        '<div>' +
          '<h4>' + c.title + '</h4>' +
          '<p class="dm-why"><strong>제작 의도</strong> ' + c.why + '</p>' +
          '<p class="dm-res"><strong>성과</strong> ' + c.result + '</p>' +
          '<div class="link-row">' +
            '<a class="mac-btn mac-btn--primary mac-btn--sm" href="' + c.link + '" target="_blank" rel="noopener noreferrer">' + c.linkLabel + '</a>' +
            (c.extraLink ? '<a class="mac-btn mac-btn--secondary mac-btn--sm" href="' + c.extraLink + '" target="_blank" rel="noopener noreferrer">' + c.extraLabel + '</a>' : '') +
          '</div>' +
        '</div>' +
      '</div>';
  }
  renderDmCase('short1m');

  document.addEventListener('click', function (e) {
    var dc = e.target.closest('[data-dm-case]');
    if (dc) {
      renderDmCase(dc.getAttribute('data-dm-case'));
      return;
    }
    var dj = e.target.closest('[data-dm-jump]');
    if (dj) {
      var id = dj.getAttribute('data-dm-jump');
      $$('[data-dm-jump]').forEach(function (b) { b.classList.toggle('is-active', b === dj); });
      var targetEl = document.getElementById(id);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  });

  /* ---------- Top-Right Notification Banner (90s dwell, 8s auto-close) ---------- */
  var macNotif = $('#macNotif');
  var notifAutoTimer = null;
  function showNotifBanner(force) {
    if (!macNotif) return;
    if (!force && sessionStorage.getItem('yk_notif_shown') === '1') return;
    sessionStorage.setItem('yk_notif_shown', '1');
    clearTimeout(notifAutoTimer);
    macNotif.hidden = false;
    requestAnimationFrame(function () { macNotif.classList.add('is-show'); });
    notifAutoTimer = setTimeout(function () { hideNotifBanner(); }, 8000);
  }
  function hideNotifBanner() {
    if (!macNotif) return;
    clearTimeout(notifAutoTimer);
    macNotif.classList.remove('is-show');
    setTimeout(function () { macNotif.hidden = true; }, 320);
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-notif-close]')) { hideNotifBanner(); return; }
    if (e.target.closest('[data-preview-notif]')) { showNotifBanner(true); return; }
  });
  setTimeout(function () { showNotifBanner(false); }, 90000);
})();
