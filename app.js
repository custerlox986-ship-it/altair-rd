'use strict';
(function () {
  const DATA = window.DATA || {};
  const $ = s => document.querySelector(s);
  const app = () => document.getElementById('app');

  const GROUPS = {
    usa:    { title: 'USA',    icon: '🇺🇸', cls: 'usa',   desc: 'Geography, history, literature, science, people, education and culture.' },
    uk:     { title: 'UK',     icon: '🇬🇧', cls: 'uk',    desc: 'Geography, history, literature, science, people, culture, education and economy.' },
    idioms: { title: 'Idioms', icon: '🗯️', cls: 'idiom', desc: 'Idioms by theme, proverbs and their Russian equivalents.' }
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

  // ============ HOME ============
  function renderHome() {
    setTitle('Country Studies');
    const v = el('div', 'view');
    let totalBlocks = 0, totalQ = 0;
    Object.keys(DATA).forEach(k => {
      totalBlocks += (DATA[k].blocks || []).length;
      totalQ += (DATA[k].quiz || []).length;
    });
    v.innerHTML =
      '<div class="hero">' +
        '<span class="tag">Olympiad prep · ВсОШ & перечневые</span>' +
        '<h1>Country Studies for Olympiads</h1>' +
        '<p>Everything an olympiad needs about the USA and the UK — plus idioms by theme. Every topic has a full theory article and a test.</p>' +
      '</div>' +
      '<div class="menu-cards">' +
        Object.keys(GROUPS).map(g => {
          const m = GROUPS[g];
          const n = keysOf(g).length;
          return '<button class="menu-card ' + m.cls + '" data-g="' + g + '">' +
            '<div class="mc-ico">' + m.icon + '</div>' +
            '<div><div class="mc-title">' + m.title + '</div>' +
            '<div class="mc-desc">' + m.desc + '</div>' +
            '<div class="mc-meta">' + n + ' topics</div></div>' +
          '</button>';
        }).join('') +
      '</div>' +
      '<p class="note">' + Object.keys(DATA).length + ' topics · ' + totalBlocks + ' theory blocks · ' + totalQ +
      ' test questions. Compiled from the ЦПМ country-studies syllabus (2023), Upwego and olympiad papers.</p>';
    v.querySelectorAll('[data-g]').forEach(b => {
      b.onclick = () => renderGroup(b.getAttribute('data-g'));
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
      '<span class="home-link" id="back">‹ Menu</span>' +
      '<div class="article-head"><h2>' + m.icon + ' ' + m.title + '</h2><div class="sub">' + m.desc + '</div></div>' +
      '<div class="sec-grid">' + keys.map(k => {
        const d = DATA[k];
        return '<button class="sec-card" data-s="' + k + '">' +
          '<span class="sec-ico">' + d.icon + '</span>' +
          '<span class="sec-txt"><span class="sec-name">' + esc(d.title) + '</span>' +
          '<span class="sec-count">' + (d.blocks || []).length + ' chapters · ' + (d.quiz || []).length + ' questions</span></span>' +
          '<span class="sec-arrow">›</span>' +
        '</button>';
      }).join('') + '</div>';
    v.querySelector('#back').onclick = renderHome;
    v.querySelectorAll('.sec-card').forEach(b => {
      b.onclick = () => renderSection(b.getAttribute('data-s'), 'theory');
    });
    mount(v);
  }

  // ============ SECTION (theory / test) ============
  function renderSection(key, tab) {
    const d = DATA[key];
    if (!d) { renderHome(); return; }
    setTitle(d.title);
    const v = el('div', 'view');
    const parent = d.group;
    v.innerHTML =
      '<span class="home-link" id="back">‹ ' + GROUPS[parent].title + '</span>' +
      '<div class="article-head"><h2>' + d.icon + ' ' + esc(d.title) + '</h2>' +
      '<details class="sub-det"><summary class="sub-sum"><span class="sub-txt">' + esc(d.desc || '') +
        '</span><span class="chev">›</span></summary><p class="sub-p">' + esc(d.intro || '') + '</p></details></div>' +
      '<div class="tabs">' +
        '<button class="tab' + (tab === 'theory' ? ' on' : '') + '" data-tab="theory">📖 Theory</button>' +
        '<button class="tab' + (tab === 'test' ? ' on' : '') + '" data-tab="test">✅ Test</button>' +
      '</div>' +
      '<div id="pane"></div>';
    v.querySelector('#back').onclick = () => renderGroup(parent);
    v.querySelectorAll('.tab').forEach(t => {
      t.onclick = () => renderSection(key, t.getAttribute('data-tab'));
    });
    mount(v);
    const pane = document.getElementById('pane');
    if (tab === 'test') renderTest(pane, d, key);
    else renderTheory(pane, d, key);
  }

  // ---- theory ----
  function renderTheory(pane, d, key) {
    const blocks = d.blocks || [];
    let html = '';

    if (blocks.length) {
      html += '<details class="toc-box">' +
        '<summary class="toc-sum"><span class="toc-cap">📑 Contents</span>' +
        '<span class="toc-sub">' + blocks.length + ' chapters — tap to open the list</span>' +
        '<span class="chev">›</span></summary>' +
        '<div class="tool-row"><button class="mini" id="expandAll">＋ Open all chapters</button>' +
        '<button class="mini" id="collapseAll">－ Close all</button></div>' +
        '<nav class="toc">' + blocks.map((b, i) =>
          '<button class="toc-row" data-i="' + i + '"><span class="toc-n">' + (i + 1) + '</span>' +
          '<span class="toc-t">' + esc(b.h) + '</span></button>').join('') + '</nav>' +
        '</details>';
    }

    blocks.forEach((b, i) => {
      html += '<details class="block' + (b.list ? ' blist' : '') + '" id="b' + i + '">' +
        '<summary class="block-head">' +
          '<span class="block-num">Ch. ' + (i + 1) + '</span>' +
          '<span class="block-h">' + esc(b.h) + '</span>' +
          '<span class="chev">›</span>' +
        '</summary><div class="block-body">';
      if (b.img) {
        html += '<figure class="fig"><img loading="eager" decoding="async" src="img/' + esc(b.img) + '" alt="' + esc(b.h) + '"></figure>';
      }
      if (!b.list) html += (b.p || []).map(p => '<p>' + esc(p) + '</p>').join('');
      if (b.f && b.f.length) {
        html += '<div class="fact-box"><div class="fact-title">' + (b.list ? 'Points to remember' : 'Key facts') + '</div><ul class="facts">' +
          b.f.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>';
      }
      if (b.ex && b.ex.length) {
        html += '<div class="ex-box"><div class="fact-title">Usage examples</div>' +
          b.ex.map(x => '<div class="ex-line">“' + esc(x) + '”</div>').join('') + '</div>';
      }
      if (b.mq && b.mq.length) {
        html += '<div class="mini-qz"><div class="fact-title">\u2714 Check yourself</div>' +
          b.mq.map((m, mi) => '<div class="mq" data-a="' + m.a + '"><div class="mq-q">' + esc(m.q) + '</div>' +
            '<div class="mq-opts">' + m.o.map((o, oi) =>
              '<button class="mq-o" data-i="' + oi + '">' + esc(o) + '</button>').join('') +
            '</div><div class="mq-fb"></div></div>').join('') + '</div>';
      }
      html += '</div></details>';
    });

    html += '<details class="block srcs"><summary class="block-head">' +
      '<span class="block-num" style="background:var(--muted-2)">Src</span>' +
      '<span class="block-h">Where this comes from</span><span class="chev">›</span></summary>' +
      '<div class="block-body"><p>Compiled for olympiad preparation from the ЦПМ country-studies syllabus (Moscow, 2023), Upwego\'s culture- and idiom-banks, <i>An Illustrated History of Britain</i> (McDowall), <i>An Illustrated History of the USA</i> (O\'Callaghan), <i>Spotlight on Britain/the USA</i> and past papers of ВсОШ and Russian olympiads. Use it for study; check a fact before you quote it in an essay.</p></div></details>';
    html += '<button class="btn" id="toTest">✅ Test yourself on this topic</button>';

    pane.innerHTML = html;

    pane.querySelectorAll('.mq').forEach(mq => {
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
    pane.querySelectorAll('.toc-row').forEach(row => {
      row.onclick = () => {
        const box = document.getElementById('b' + row.getAttribute('data-i'));
        if (!box) return;
        box.open = true;
        box.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
    const exp = document.getElementById('expandAll');
    const col = document.getElementById('collapseAll');
    if (exp) exp.onclick = () => pane.querySelectorAll('details.block').forEach(x => { x.open = true; });
    if (col) col.onclick = () => pane.querySelectorAll('details.block').forEach(x => { x.open = false; });

    document.getElementById('toTest').onclick = () => renderSection(key, 'test');
  }

  // ---- test engine ----
  function renderTest(pane, d, key) {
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
      document.getElementById('againBtn').onclick = () => renderTest(pane, d, key);
      document.getElementById('theoryBtn').onclick = () => renderSection(key, 'theory');
    }

    draw();
  }

  document.getElementById('homeBtn').onclick = renderHome;
  window.addEventListener('keydown', e => {
    const a = document.activeElement;
    if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) return;
    if (e.key === 'Enter' || e.key === ' ') return; // let focused buttons work normally
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const next = document.getElementById('nextBtn');
      if (next && next.style.display !== 'none') {
        e.preventDefault();
        next.click();
      }
    }
  });
  renderHome();
})();
