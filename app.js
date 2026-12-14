(function () {
  var MAIL = 'svr@kakao.com';

  // 주제별 차시 목록: 앞쪽이 입문, 뒤로 갈수록 심화. [제목, 설명, 방식]
  var LIB = {
    doc: { name: '보고서·문서 작성', items: [
      ['생성형 AI 첫걸음과 질문(프롬프트) 요령', '역할·맥락·형식을 넣어 원하는 답을 얻는 법', '실습'],
      ['보고서 개요와 초안 작성', '주제 → 목차 → 초안 → 다듬기까지 한 번에', '실습'],
      ['보도자료·공문·회의록 정리', '기관 문체에 맞춘 문서 작성과 요약', '실습'],
      ['한컴 AI 어시스턴트·NotebookLM 활용', '한글 문서와 긴 자료를 AI로 정리', '실습'],
      ['나만의 문서 작성 도우미 만들기', '반복 문서를 양식화해 재사용', '실습']
    ]},
    data: { name: '엑셀·데이터 자동화', items: [
      ['엑셀 함수와 수식을 AI에게 묻기', '모르는 함수도 말로 설명하면 해결', '실습'],
      ['표·통계 자료 분석과 그래프', '데이터를 올리고 핵심 수치와 차트 얻기', '실습'],
      ['통계 기반 보고서 작성', '숫자를 문장으로, 근거 있는 보고서로', '실습'],
      ['반복 업무 자동화 사례', '납품서·취합 업무를 AI로 자동 처리', '시연+실습'],
      ['공공데이터 활용과 시각화', '공개 데이터로 현황판 만들기', '실습']
    ]},
    agent: { name: 'AI 에이전트·자동화', items: [
      ['AI 에이전트란 무엇인가', '챗봇과 에이전트의 차이, 실제 업무 사례', '강의+시연'],
      ['맞춤형 AI 비서 만들기', 'GPTs·프로젝트 기능으로 우리 부서 전용 비서', '실습'],
      ['NotebookLM으로 자료 기반 Q&A', '규정·매뉴얼을 학습시켜 질의응답', '실습'],
      ['업무 자동화 워크플로 설계', 'n8n으로 수집 → 정리 → 보고 흐름 만들기', '실습'],
      ['AI와 업무 도구 연결(MCP)', '문서·일정·데이터를 AI에 연결하는 구조', '시연+실습']
    ]},
    media: { name: 'AI 이미지·영상', items: [
      ['AI 이미지 생성 기초', '홍보용 이미지·일러스트 프롬프트', '실습'],
      ['카드뉴스·포스터 제작', 'Canva AI로 바로 쓰는 홍보물 만들기', '실습'],
      ['AI 영상 생성', 'Veo·Kling 프롬프트로 짧은 영상 만들기', '실습'],
      ['기관 홍보영상 기획과 편집', '기획안 → 장면 → 자막·음악까지', '실습'],
      ['유튜브·SNS 채널 운영 실무', '업로드 주기, 썸네일, 제목 전략', '강의+실습']
    ]},
    mkt: { name: '온라인 마케팅', items: [
      ['AI 시대의 온라인 마케팅 흐름', '검색·SNS·커머스가 어떻게 바뀌었나', '강의'],
      ['상권·고객 분석과 아이템 기획', 'AI로 시장을 읽고 팔릴 상품 정하기', '실습'],
      ['네이버 스마트스토어 상위노출 전략', '상품명·키워드·상세페이지 구성', '실습'],
      ['AI로 상세페이지·홍보 콘텐츠 제작', '문구·이미지·짧은 영상 한 번에', '실습'],
      ['라이브커머스 기획과 운영', '방송 구성안과 판매 화법', '실습']
    ]},
    pt: { name: '기획·발표자료', items: [
      ['AI로 기획 아이디어 넓히기', '문제 정의와 대안 도출', '실습'],
      ['사업계획서를 발표자료로 바꾸기', '긴 문서를 핵심 장표로 재구성', '실습'],
      ['AI 슬라이드 제작 도구 활용', '초안 자동 생성과 디자인 다듬기', '실습'],
      ['설득력 있는 발표 구성', '스토리라인과 한 장 요약', '강의+실습']
    ]}
  };

  var ORG = { public: '중앙부처·지자체', corp: '공기업·공단', univ: '대학 교직원', company: '기업', smb: '소상공인·농업인', school: '학교' };
  var AUD = { staff: '실무자', 'new': '신규·저연차 직원', mgr: '관리자·리더', pr: '홍보·콘텐츠 담당자', all: '전 직원' };
  var LEVEL = ['입문', '활용', '심화'];

  function sel(name) {
    return Array.prototype.map.call(
      document.querySelectorAll('.chips[data-name="' + name + '"] button.on'),
      function (b) { return b.getAttribute('data-v'); });
  }

  function opening(aud, org) {
    if (aud === 'mgr') return ['AI 트렌드와 조직의 변화', '리더가 알아야 할 생성형 AI·에이전트 흐름과 도입 사례', '강의'];
    if (org === 'smb') return ['AI, 우리 가게에 어떻게 쓸까', '소상공인 활용 사례와 무료 도구 준비', '강의+실습'];
    if (org === 'school') return ['AI 시대, 달라지는 직업과 배움', '산업 변화와 학교 현장의 활용 사례', '강의'];
    return ['AI 트렌드와 업무 활용 사례', '최신 생성형 AI 비교와 안전한 사용 원칙(보안·저작권)', '강의'];
  }
  function closing(org) {
    if (org === 'smb') return ['내 가게 적용 실습과 피드백', '오늘 만든 결과물을 실제 판매 채널에 맞게 완성', '워크숍'];
    return ['우리 업무 적용 워크숍', '각자 실제 업무 1건을 AI로 처리하고 공유·피드백', '워크숍'];
  }

  function build() {
    var org = sel('org')[0], aud = sel('aud')[0], hours = +sel('hours')[0], level = +sel('level')[0];
    var topics = sel('topics');
    if (!topics.length) topics = ['doc'];

    // 주제별 차시 큐 (수준에 따라 시작 위치 이동)
    var queues = topics.map(function (t) {
      var it = LIB[t].items, start = Math.min(level, it.length - 1);
      return it.slice(start).concat(it.slice(0, start));
    });

    var fixed = hours >= 4 ? 2 : (hours >= 2 ? 1 : 0); // 4시간 이상: 도입+워크숍, 2시간: 도입만
    var need = hours - fixed, picked = [], i = 0, guard = 0;
    while (picked.length < need && guard < 200) {
      var q = queues[i % queues.length];
      if (q.length) picked.push(q.shift());
      i++; guard++;
      if (queues.every(function (x) { return !x.length; })) break;
    }
    // 선택 주제만으로 시간이 남으면 연계 주제를 이어 붙임
    var added = [];
    Object.keys(LIB).forEach(function (t) {
      if (picked.length >= need || topics.indexOf(t) > -1) return;
      added.push(LIB[t].name);
      LIB[t].items.forEach(function (x) { if (picked.length < need) picked.push(x); });
    });
    var extra = 1;
    while (picked.length < need) {
      picked.push(['종합 실습 ' + extra, '앞에서 배운 내용을 실제 업무 과제로 연결해 완성', '실습']); extra++;
    }

    var rows = [];
    if (fixed >= 1) rows.push(opening(aud, org));
    rows = rows.concat(picked);
    if (fixed >= 2) rows.push(closing(org));

    var names = topics.map(function (t) { return LIB[t].name; });
    var title = ORG[org] + ' ' + AUD[aud] + ' 대상 AI ' + (names.length > 2 ? '실무 종합' : names.join(' · ')) + ' 과정';
    var days = Math.ceil(hours / 7);
    var meta = '총 ' + hours + '시간' + (days > 1 ? ' (' + days + '일)' : '') + ' · ' + LEVEL[level] + ' 수준 · 주제: ' + names.join(', ');
    var note = '실습은 별도 프로그램 설치 없이 웹 브라우저에서 진행합니다(무료 요금제 기준 가능). 기관 보안 환경과 실제 업무 자료에 맞춰 내용을 조정해 드립니다.';
    if (added.length) note = '교육 시간에 맞춰 연계 주제(' + added.join(', ') + ')를 함께 편성했습니다. ' + note;

    return { title: title, meta: meta, rows: rows, note: note, days: days };
  }

  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  function toText(r) {
    var out = ['[' + r.title + ']', r.meta, ''];
    r.rows.forEach(function (x, n) {
      if (r.days > 1 && n % 7 === 0) out.push('── ' + (n / 7 + 1) + '일차 ──');
      out.push((n + 1) + '교시 | ' + x[0] + ' — ' + x[1] + ' (' + x[2] + ')');
    });
    out.push('', '강사: 김성대 (www.smcu.or.kr)');
    return out.join('\n');
  }

  var current;
  function render() {
    var r = current = build(), html = '';
    r.rows.forEach(function (x, n) {
      if (r.days > 1 && n % 7 === 0) html += '<tr class="day"><td colspan="3">' + (n / 7 + 1) + '일차</td></tr>';
      html += '<tr><td>' + (n + 1) + '교시</td><td><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></td><td>' + esc(x[2]) + '</td></tr>';
    });
    document.getElementById('dtitle').textContent = r.title;
    document.getElementById('dmeta').textContent = r.meta;
    document.getElementById('dbody').innerHTML = html;
    document.getElementById('dnote').textContent = r.note;
    document.getElementById('dmail').href = 'mailto:' + MAIL +
      '?subject=' + encodeURIComponent('[강의 문의] ' + r.title) +
      '&body=' + encodeURIComponent('안녕하세요. 아래 과정으로 강의를 문의드립니다.\n\n기관명:\n담당자:\n희망 일정:\n예상 인원:\n\n' + toText(r));
  }

  document.querySelectorAll('.chips').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (g.hasAttribute('data-single')) {
        g.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
      } else {
        b.classList.toggle('on');
        if (!g.querySelector('button.on')) b.classList.add('on'); // 최소 1개 유지
      }
      render();
    });
  });

  var copyBtn = document.getElementById('dcopy');
  copyBtn.addEventListener('click', function () {
    var text = toText(current), done = function () {
      copyBtn.textContent = '복사했습니다 ✓';
      setTimeout(function () { copyBtn.textContent = '표 복사하기'; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta);
      ta.select(); try { document.execCommand('copy'); done(); } catch (err) {} document.body.removeChild(ta);
    }
  });

  // 문의 폼 → 메일 프로그램 열기
  document.getElementById('cform').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var body = '기관명: ' + f.org.value + '\n담당자: ' + f.name.value + '\n희망 일정: ' + f.date.value +
      '\n예상 인원: ' + f.size.value + '\n\n요청 내용:\n' + f.msg.value;
    location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('[강의 문의] ' + f.org.value) +
      '&body=' + encodeURIComponent(body);
  });

  render();
})();

/* ===== 화면 효과: 타이핑, 스크롤 등장, AI 네트워크 애니메이션 ===== */
(function () {
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // 1) 타이핑 효과
  var words = ['AI 보고서 작성', '엑셀 자동화', 'AI 에이전트', 'AI 홍보영상', 'AI 마케팅'];
  var el = document.getElementById('typed');
  if (el && !still) {
    var wi = 0, ci = words[0].length, del = true;
    (function tick() {
      var w = words[wi];
      ci += del ? -1 : 1;
      el.textContent = w.slice(0, ci);
      var wait = del ? 45 : 95;
      if (!del && ci === w.length) { del = true; wait = 1700; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; wait = 300; }
      setTimeout(tick, wait);
    })();
  }

  // 2) 스크롤 등장
  var targets = document.querySelectorAll('.sec h2, .sec .sub, .card, .orgs > div, .flow > div, .feature figure, .award, .dform, .dresult, .cform, .clist');
  if (!still) {
    var pending = Array.prototype.slice.call(targets);
    pending.forEach(function (t, i) { t.classList.add('rv'); t.style.transitionDelay = (i % 3) * 90 + 'ms'; });
    var check = function () {
      var vh = window.innerHeight;
      pending = pending.filter(function (t) {
        if (t.getBoundingClientRect().top < vh * 0.92) { t.classList.add('in'); return false; }
        return true;
      });
      if (!pending.length) { window.removeEventListener('scroll', check); window.removeEventListener('resize', check); }
    };
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    check();
  }

  // 3) AI 신경망 애니메이션 (첫 화면 배경)
  var cv = document.getElementById('net');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d'), W, H, pts = [], mouse = { x: -999, y: -999 }, run = true, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    var r = cv.getBoundingClientRect();
    W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.min(90, Math.round(W * H / 15000));
    pts = [];
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + 1, g: Math.random() < .18 });
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 17000) {
          ctx.strokeStyle = 'rgba(120,170,255,' + (1 - d / 17000) * .32 + ')';
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      var mx = p.x - mouse.x, my = p.y - mouse.y, md = mx * mx + my * my;
      if (md < 26000) {
        ctx.strokeStyle = 'rgba(240,199,94,' + (1 - md / 26000) * .7 + ')';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = p.g ? 'rgba(240,199,94,.95)' : 'rgba(150,195,255,.9)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    }
    if (run && !still) requestAnimationFrame(draw);
  }
  size(); draw();
  window.addEventListener('resize', function () { size(); if (still) draw(); });
  var hero = cv.parentElement;
  hero.addEventListener('mousemove', function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener('mouseleave', function () { mouse.x = mouse.y = -999; });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      var on = es[0].isIntersecting;
      if (on && !run) { run = true; if (!still) requestAnimationFrame(draw); } else if (!on) run = false;
    }).observe(hero);
  }
})();
