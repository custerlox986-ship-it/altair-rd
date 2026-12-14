'use strict';
(function () {
  const DATA = window.DATA || {};
  const $ = s => document.querySelector(s);
  const app = () => document.getElementById('app');

  const GROUPS = {
    usa:    { title: 'USA',    icon: '🇺🇸', cls: 'usa',   desc: 'Geography, history, literature, science, people, education, culture, government, music, society and economy.' },
    uk:     { title: 'UK',     icon: '🇬🇧', cls: 'uk',    desc: 'Geography, history, literature, science, people, culture, education, economy, government, music, the nations, language, society, media, arts and the world.' },
    idioms: { title: 'Idioms', icon: '🗯️', cls: 'idiom', desc: 'Idioms by theme, proverbs and their Russian equivalents.' },
    exam:   { title: 'Exam lab', icon: '🎯', cls: 'exam',  desc: 'Practice with real olympiad paper formats — notions, twin toponyms and character tasks from Высшая проба / ВсОШ (explained step by step). Not new country facts, but how the exam asks them.' }
  };

  function setTitle(t) { $('#title').textContent = t; }
  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function mount(v) { app().innerHTML = ''; app().appendChild(v); window.scrollTo(0, 0); }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function keysOf(group) {
    return Object.keys(DATA).filter(k => DATA[k].group === group)
      .sort((a, b) => (DATA[a].order || 0) - (DATA[b].order || 0));
  }

  // ---------- emblem (Altair style: stars + ring + caption) ----------
  function starPath(cx, cy, r, rot) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 ? r * 0.42 : r;
      const a = (-90 + rot + i * 36) * Math.PI / 180;
      pts.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1));
    }
    return 'M' + pts.join('L') + 'Z';
  }
  function emblem() {
    const stars = [
      [112, 214, 30, -18, '#1668b4'],
      [128, 162, 22, -10, '#1c79c9'],
      [143, 122, 16, -4, '#2a8cdb'],
      [156, 90, 12, 0, '#3aa0e8'],
      [167, 66, 9, 6, '#57b6f2']
    ].map(s => '<path d="' + starPath(s[0], s[1], s[2], s[3]) + '" fill="' + s[4] + '"/>').join('');
    return (
      '<svg class="emblem" viewBox="0 0 320 320" role="img" aria-label="Altair emblem">' +
        '<defs>' +
          '<radialGradient id="eg" cx="50%" cy="46%" r="58%">' +
            '<stop offset="0%" stop-color="#b9e4ff"/><stop offset="38%" stop-color="#6dc0f2"/>' +
            '<stop offset="72%" stop-color="#2f95e0"/><stop offset="100%" stop-color="#1d7ccb"/>' +
          '</radialGradient>' +
          '<path id="arcTop" d="M 38,160 A 122,122 0 0 1 282,160"/>' +
          '<path id="arcBot" d="M 282,163 A 122,122 0 0 0 38,163"/>' +
        '</defs>' +
        '<circle cx="160" cy="160" r="150" fill="url(#eg)"/>' +
        '<circle cx="160" cy="160" r="122" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.2"/>' +
        '<polygon points="38,160 43,156 43,164" fill="#ffffff"/>' +
        '<polygon points="282,163 277,159 277,167" fill="#ffffff"/>' +
        '<text class="emb-top" font-size="12.5" letter-spacing="3.1" fill="#ffffff" font-weight="600">' +
          '<textPath href="#arcTop" startOffset="50%" text-anchor="middle">CENTER FOR TALENT DEVELOPMENT</textPath></text>' +
        '<text class="emb-bot" font-size="12.5" letter-spacing="3.4" fill="#ffffff" font-weight="600">' +
          '<textPath href="#arcBot" startOffset="50%" text-anchor="middle">REPUBLIC OF DAGESTAN</textPath></text>' +
        stars +
        '<text x="196" y="216" text-anchor="middle" class="emb-word">ALTAIR</text>' +
      '</svg>'
    );
  }

  // ============ ROUTER ============
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '');
    const p = h.split('/').filter(Boolean);
    if (p[0] === 'g' && GROUPS[p[1]]) return { view: 'group', g: p[1] };
    if (p[0] === 's' && DATA[p[1]]) {
      const key = p[1];
      const n = (DATA[key].blocks || []).length;
      if (p[2] === 'test') return { view: 'test', key };
      if (p[2] === 'c') {
        let i = parseInt(p[3], 10) - 1;
        if (isNaN(i)) i = 0;
        i = Math.max(0, Math.min(i, n - 1));
        return { view: 'chapter', key, i };
      }
      return { view: 'section', key };
    }
    return { view: 'home' };
  }
  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }
  function render() {
    const r = parseHash();
    if (r.view === 'group') return renderGroup(r.g);
    if (r.view === 'section') return renderSection(r.key);
    if (r.view === 'test') return renderTestPage(r.key);
    if (r.view === 'chapter') return renderChapter(r.key, r.i);
    renderHome();
  }

  // ============ HOME ============
  function renderHome() {
    setTitle('Country Studies');
    const v = el('div', 'view');
    let totalBlocks = 0, totalQ = 0, totalMq = 0;
    Object.keys(DATA).forEach(k => {
      totalBlocks += (DATA[k].blocks || []).length;
      totalQ += (DATA[k].quiz || []).length;
      (DATA[k].blocks || []).forEach(b => { totalMq += (b.mq || []).length; });
    });
    v.innerHTML =
      '<div class="hero">' +
        '<div class="hero-emblem">' + emblem() + '</div>' +
        '<span class="tag">Olympiad prep · ВсОШ & перечневые</span>' +
        '<h1>Country Studies for Olympiads</h1>' +
        '<p>Everything an olympiad needs about the USA and the UK, plus idioms by theme. Every chapter is a full page; every topic has a test. And last of all — the Exam lab: real Высшая проба and ВсОШ papers, solved step by step.</p>' +
      '</div>' +
      '<div class="menu-cards">' +
        Object.keys(GROUPS).map(g => {
          const m = GROUPS[g];
          const n = keysOf(g).length;
          return '<button class="menu-card ' + m.cls + '" data-g="' + g + '">' +
            '<div class="mc-ico">' + m.icon + '</div>' +
            '<div class="mc-body"><div class="mc-title">' + m.title + '</div>' +
            '<div class="mc-desc">' + m.desc + '</div>' +
            '<div class="mc-meta">' + n + (n === 1 ? ' topic' : ' topics') + '</div></div>' +
            '<span class="mc-arrow">›</span>' +
          '</button>';
        }).join('') +
      '</div>' +
      '<p class="note">' + Object.keys(DATA).length + ' topics · ' + totalBlocks + ' chapter pages · ' + totalQ +
      ' test questions · ' + totalMq + ' in-chapter questions. Compiled from the ЦПМ country-studies syllabus (2023) and real olympiad papers (ВсОШ, Высшая проба, ЧелГУ).</p>';
    v.querySelectorAll('[data-g]').forEach(b => {
      b.onclick = () => go('#/g/' + b.getAttribute('data-g'));
    });
    mount(v);
  }

  // ============ GROUP ============
  function renderGroup(g) {
    const m = GROUPS[g];
    setTitle(m.title);
    const keys = keysOf(g);
    const v = el('div', 'view');
    v.innerHTML =
      '<span class="home-link" data-go="#/">‹ Menu</span>' +
      '<div class="article-head"><h2>' + m.icon + ' ' + m.title + '</h2><div class="sub">' + m.desc + '</div></div>' +
      '<div class="sec-grid">' + keys.map(k => {
        const d = DATA[k];
        return '<button class="sec-card" data-go="#/s/' + k + '">' +
          '<span class="sec-ico">' + d.icon + '</span>' +
          '<span class="sec-txt"><span class="sec-name">' + esc(d.title) + '</span>' +
          '<span class="sec-count">' + (d.blocks || []).length + ' chapters · ' + (d.quiz || []).length + ' questions</span></span>' +
          '<span class="sec-arrow">›</span>' +
        '</button>';
      }).join('') + '</div>';
    mount(v);
    bindGo(v);
  }

  // ============ TOPIC: theory list + test tab ============
  function renderSection(key) {
    const d = DATA[key];
    if (!d) return renderHome();
    setTitle(d.title);
    const parent = d.group;
    const v = el('div', 'view');
    const blocks = d.blocks || [];
    v.innerHTML =
      '<span class="home-link" data-go="#/g/' + parent + '">‹ ' + GROUPS[parent].title + '</span>' +
      '<div class="article-head"><h2>' + d.icon + ' ' + esc(d.title) + '</h2>' +
      '<details class="sub-det"><summary class="sub-sum"><span class="sub-txt">' + esc(d.desc || '') +
        '</span><span class="chev">›</span></summary><p class="sub-p">' + esc(d.intro || '') + '</p></details></div>' +
      '<div class="tabs">' +
        '<button class="tab on" data-go="#/s/' + key + '">📖 Theory</button>' +
        '<button class="tab" data-go="#/s/' + key + '/test">✅ Test</button>' +
      '</div>' +
      '<div class="ch-list">' + blocks.map((b, i) =>
        '<button class="ch-row" data-go="#/s/' + key + '/c/' + (i + 1) + '">' +
          '<span class="ch-n">' + (i + 1) + '</span>' +
          '<span class="ch-t">' + esc(b.h) + '</span>' +
          '<span class="ch-meta">' + (b.list ? 'list' : 'page') + '</span>' +
          '<span class="ch-arrow">›</span>' +
        '</button>').join('') + '</div>' +
      '<button class="btn" data-go="#/s/' + key + '/c/1">📖 Start reading: Chapter 1</button>' +
      '<button class="btn ghost" data-go="#/s/' + key + '/test">✅ Take the test on this topic</button>' +
      '<p class="note">Each chapter opens as a separate page. Use the arrows at the bottom of a chapter to go to the next one.</p>';
    mount(v);
    bindGo(v);
  }

  // ============ CHAPTER PAGE ============
  function renderChapter(key, i) {
    const d = DATA[key];
    if (!d) return renderHome();
    const blocks = d.blocks || [];
    const b = blocks[i];
    if (!b) return go('#/s/' + key);
    setTitle(b.h);
    const parent = d.group;
    const v = el('div', 'view');
    let html =
      '<span class="home-link" data-go="#/s/' + key + '">‹ ' + esc(d.title) + '</span>' +
      '<div class="ch-top">' +
        '<span class="ch-badge">Chapter ' + (i + 1) + ' / ' + blocks.length + '</span>' +
        '<span class="ch-progress">' + blocks.map((x, j) =>
          '<i class="' + (j < i ? 'done' : j === i ? 'cur' : '') + '"></i>').join('') + '</span>' +
      '</div>' +
      '<div class="chapter">' +
        '<div class="ch-crumb">' + d.icon + ' ' + esc(d.title) + '</div>' +
        '<h1 class="ch-h1">' + esc(b.h) + '</h1>';
    if (b.img) {
      html += '<figure class="fig"><img loading="eager" decoding="async" src="img/' + esc(b.img) + '" alt="' + esc(b.h) + '"></figure>';
    }
    html += '<div class="ch-body">';
    if (!b.list) {
      html += (b.p || []).map(p => '<p>' + esc(p) + '</p>').join('');
      if (b.d && b.d.length) {
        html += '<div class="deeper">' +
          '<div class="fact-title deeper-title">Go deeper</div>' +
          b.d.map(p => '<p>' + esc(p) + '</p>').join('') +
          '</div>';
      }
    }
    if (b.f && b.f.length) {
      html += '<div class="fact-box"><div class="fact-title">' + (b.list ? 'Points to remember' : 'Key facts') + '</div><ul class="facts">' +
        b.f.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>';
    }
    if (b.ex && b.ex.length) {
      html += '<div class="ex-box"><div class="fact-title">Usage examples</div>' +
        b.ex.map(x => '<div class="ex-line">“' + esc(x) + '”</div>').join('') + '</div>';
    }
    if (b.mq && b.mq.length) {
      html += '<div class="mini-qz"><div class="fact-title">✔ Check yourself</div>' +
        b.mq.map(m => '<div class="mq" data-a="' + m.a + '"><div class="mq-q">' + esc(m.q) + '</div>' +
          '<div class="mq-opts">' + m.o.map((o, oi) =>
            '<button class="mq-o" data-i="' + oi + '">' + esc(o) + '</button>').join('') +
          '</div><div class="mq-fb"></div></div>').join('') + '</div>';
    }
    html += '</div></div>';

    // bottom navigation between chapters
    html += '<div class="chnav">' +
      (i > 0
        ? '<button class="chnav-btn prev" data-go="#/s/' + key + '/c/' + i + '"><span class="chnav-cap">‹ Previous</span><span class="chnav-t">' + esc(blocks[i - 1].h) + '</span></button>'
        : '<span class="chnav-btn disabled"><span class="chnav-cap">‹ Previous</span><span class="chnav-t">Start of the topic</span></span>') +
      (i < blocks.length - 1
        ? '<button class="chnav-btn next" data-go="#/s/' + key + '/c/' + (i + 2) + '"><span class="chnav-cap">Next ›</span><span class="chnav-t">' + esc(blocks[i + 1].h) + '</span></button>'
        : '<button class="chnav-btn next done" data-go="#/s/' + key + '/test"><span class="chnav-cap">Finish ›</span><span class="chnav-t">Take the test on this topic</span></button>') +
      '</div>';
    html += '<button class="btn ghost" data-go="#/s/' + key + '">☰ All chapters of ' + esc(d.title) + '</button>';

    v.innerHTML = html;
    mount(v);
    bindGo(v);
    bindMini(v);
  }

  function bindMini(scope) {
    scope.querySelectorAll('.mq').forEach(mq => {
      const ans = +mq.getAttribute('data-a');
      mq.querySelectorAll('.mq-o').forEach(btn => {
        btn.onclick = () => {
          if (mq.classList.contains('done')) return;
          mq.classList.add('done');
          const i = +btn.getAttribute('data-i');
          mq.querySelectorAll('.mq-o').forEach((b, j) => {
            b.disabled = true;
            if (j === ans) b.classList.add('ok');
            else if (j === i) b.classList.add('bad');
          });
          const fb = mq.querySelector('.mq-fb');
          fb.className = 'mq-fb ' + (i === ans ? 'ok' : 'bad');
          fb.textContent = i === ans ? '✓ Correct' : '✗ Not quite — the answer is highlighted.';
        };
      });
    });
  }

  function bindGo(scope) {
    scope.querySelectorAll('[data-go]').forEach(b => {
      b.onclick = () => go(b.getAttribute('data-go'));
    });
  }

  // ============ TEST PAGE ============
  function renderTestPage(key) {
    const d = DATA[key];
    if (!d) return renderHome();
    setTitle(d.title + ' · Test');
    const parent = d.group;
    const v = el('div', 'view');
    v.innerHTML =
      '<span class="home-link" data-go="#/s/' + key + '">‹ ' + esc(d.title) + '</span>' +
      '<div class="article-head"><h2>' + d.icon + ' ' + esc(d.title) + '</h2>' +
      '<div class="sub">Test on the whole topic — ' + (d.quiz || []).length + ' questions.</div></div>' +
      '<div class="tabs">' +
        '<button class="tab" data-go="#/s/' + key + '">📖 Theory</button>' +
        '<button class="tab on">✅ Test</button>' +
      '</div>' +
      '<div id="pane"></div>';
    mount(v);
    bindGo(v);
    renderQuiz(document.getElementById('pane'), d, key);
  }

  function renderQuiz(pane, d, key) {
    const qs = shuffle(d.quiz || []);
    if (!qs.length) {
      pane.innerHTML = '<p class="lead">No test for this topic yet.</p>';
      return;
    }
    let pos = 0, score = 0, answered = false;

    function draw() {
      const q = qs[pos];
      const opts = shuffle(q.o.map((text, idx) => ({ text, ok: idx === q.a })));
      pane.innerHTML =
        '<div class="quiz-head"><span class="quiz-progress">Question ' + (pos + 1) + ' / ' + qs.length + '</span>' +
        '<span class="quiz-score">Score: ' + score + '</span></div>' +
        '<div class="qbar"><div class="qbar-fill" style="width:' + (pos / qs.length * 100) + '%"></div></div>' +
        '<div class="quiz-q">' + esc(q.q) + '</div>' +
        '<div class="quiz-opts">' + opts.map((o, i) =>
          '<button class="quiz-opt" data-i="' + i + '">' + esc(o.text) + '</button>').join('') + '</div>' +
        '<div id="fb"></div>' +
        '<button class="btn" id="nextBtn" style="display:none">' +
          (pos === qs.length - 1 ? 'See result ›' : 'Next question ›') + '</button>';

      answered = false;
      const btns = pane.querySelectorAll('.quiz-opt');
      btns.forEach((btn, i) => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const chosen = opts[i];
          if (chosen.ok) score++;
          btns.forEach((b, j) => {
            if (opts[j].ok) b.classList.add('ok');
            else if (j === i) b.classList.add('bad');
            b.disabled = true;
          });
          const fb = document.getElementById('fb');
          fb.className = 'quiz-fb ' + (chosen.ok ? 'ok' : 'bad');
          fb.innerHTML = (chosen.ok ? '✓ Correct!' : '✗ Not quite.') +
            (q.why ? ' <span class="why">' + esc(q.why) + '</span>' : '');
          document.getElementById('nextBtn').style.display = 'block';
        };
      });
      document.getElementById('nextBtn').onclick = () => {
        pos++;
        if (pos >= qs.length) finish();
        else draw();
      };
    }

    function finish() {
      const pct = Math.round(score / qs.length * 100);
      const grade = pct >= 90 ? 'Excellent — olympiad level!' :
                    pct >= 70 ? 'Good — revise the misses.' :
                    pct >= 50 ? 'Halfway there — read the theory again.' :
                                'Time to re-read the theory.';
      pane.innerHTML =
        '<div class="result">' +
          '<div class="score">' + score + ' / ' + qs.length + '</div>' +
          '<div class="result-pct">' + pct + '%</div>' +
          '<div class="result-grade">' + grade + '</div>' +
        '</div>' +
        '<button class="btn" id="againBtn">↻ Try again</button>' +
        '<button class="btn ghost" id="theoryBtn">📖 Back to theory</button>';
      document.getElementById('againBtn').onclick = () => renderQuiz(pane, d, key);
      document.getElementById('theoryBtn').onclick = () => go('#/s/' + key);
    }

    draw();
  }

  document.getElementById('homeBtn').onclick = () => go('#/');
  window.addEventListener('hashchange', render);
  window.addEventListener('keydown', e => {
    const a = document.activeElement;
    if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) return;
    if (e.key === 'Enter' || e.key === ' ') return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const next = document.getElementById('nextBtn');
      if (next && next.style.display !== 'none') {
        e.preventDefault();
        next.click();
      }
    }
  });
  render();
})();
