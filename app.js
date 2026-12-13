'use strict';
(function () {
  const CARDS = window.CARDS || {};
  const $ = s => document.querySelector(s);
  const app = () => document.getElementById('app');

  // Section registry: key -> { parent, title, icon, desc }
  const SECTIONS = {
    'usa-geo':  { parent: 'usa',    title: 'Geography',  icon: '🗺️', desc: 'Relief, rivers, lakes, regions, cities, national parks' },
    'usa-hist': { parent: 'usa',    title: 'History',    icon: '🏛️', desc: 'Native America to the modern USA: colonies, Revolution, Civil War, Cold War' },
    'usa-lit':  { parent: 'usa',    title: 'Literature', icon: '📚', desc: 'From the Puritans to Toni Morrison: authors, works, movements' },
    'usa-sci':  { parent: 'usa',    title: 'Science',    icon: '🔬', desc: 'Franklin to NASA: inventors, scientists, the Manhattan Project' },
    'uk-geo':   { parent: 'uk',     title: 'Geography',  icon: '🗺️', desc: 'The UK vs Great Britain, four nations, London, the Empire' },
    'uk-hist':  { parent: 'uk',     title: 'History',    icon: '🏰', desc: 'Celts and Romans to Brexit: kings, parliaments, Prime Ministers' },
    'uk-lit':   { parent: 'uk',     title: 'Literature', icon: '📖', desc: 'Beowulf to Rowling: Shakespeare, Romantics, Victorians, Modernists' },
    'uk-sci':   { parent: 'uk',     title: 'Science',    icon: '🧪', desc: 'Newton, Darwin, Faraday, Turing: discovery and invention' },
    'id-body':      { parent: 'idioms', title: 'Body idioms',        icon: '🦵', desc: 'Head, eyes, hands, heart — fixed expressions from the body' },
    'id-animal':    { parent: 'idioms', title: 'Animal idioms',      icon: '🐱', desc: 'Cats, dogs, birds, horses — the biggest thematic group' },
    'id-food':      { parent: 'idioms', title: 'Food idioms',        icon: '🍞', desc: 'Bread, cake, eggs, tea — meanings and idioms of eating' },
    'id-weather':   { parent: 'idioms', title: 'Weather idioms',     icon: '🌦️', desc: 'Rain, storm, cloud and cold — British weather in the language' },
    'id-colour':    { parent: 'idioms', title: 'Colour idioms',      icon: '🎨', desc: 'Red, blue, green, black, white — and their hidden meanings' },
    'id-money':     { parent: 'idioms', title: 'Money idioms',       icon: '💰', desc: 'Earning, spending, debt and business expressions' },
    'id-shakespeare':{ parent: 'idioms', title: 'Shakespeare idioms', icon: '🎭', desc: 'Phrases from Hamlet, Macbeth, Othello and the sonnets' },
    'id-proverbs':  { parent: 'idioms', title: 'Proverbs',           icon: '📜', desc: 'English proverbs + Russian equivalents for matching tasks' },
    'id-slang':     { parent: 'idioms', title: 'Colloquial & slang', icon: '💬', desc: 'Everyday spoken idioms, phrasal verbs, British vs American' },
    'id-more':      { parent: 'idioms', title: 'More themes',        icon: '🧩', desc: 'Numbers, nature, love, work, similes, phrasal verbs' },
    'id-people':    { parent: 'idioms', title: 'Names & characters', icon: '🧙', desc: 'Scrooge, Romeo, Jekyll and Hyde, Bible and Latin phrases' }
  };

  const GROUPS = {
    usa:    { title: 'USA',    icon: '🇺🇸', cls: 'usa',   desc: 'Country studies for the USA: geography, history, literature and science' },
    uk:     { title: 'UK',     icon: '🇬🇧', cls: 'uk',    desc: 'Country studies for Great Britain and Northern Ireland' },
    idioms: { title: 'Idioms', icon: '🗯️', cls: 'idiom', desc: 'Idioms by theme, proverbs and their Russian equivalents' }
  };

  // ---- helpers ----
  function setTitle(t) { $('#title').textContent = t; }
  function setProgress(p) { $('#progressBar').style.width = (p * 100) + '%'; }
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
  function go() { renderHome(); }

  // ---- home ----
  function renderHome() {
    setTitle('Country Studies'); setProgress(0);
    const v = el('div', 'view');
    v.innerHTML =
      '<div class="hero">' +
        '<span class="tag">Olympiad prep · ВсОШ & перечневые</span>' +
        '<h1>Country Studies for Olympiads</h1>' +
        '<p>Everything an olympiad needs about the USA and the UK — plus idioms by theme. Built from the country-studies syllabus used for ВсОШ and Russian olympiads.</p>' +
      '</div>' +
      '<div class="menu-cards">' +
        menuCard('usa', GROUPS.usa) +
        menuCard('uk', GROUPS.uk) +
        menuCard('idioms', GROUPS.idioms) +
      '</div>' +
      '<p class="note">Content compiled from the country-studies syllabus (ЦПМ, 2023), Upwego\'s culture bank and olympiad papers. 19 sections, 148 fact cards, 1,590+ facts. For study only.</p>';
    v.querySelector('[data-g="usa"]').onclick = () => renderGroup('usa');
    v.querySelector('[data-g="uk"]').onclick = () => renderGroup('uk');
    v.querySelector('[data-g="idioms"]').onclick = () => renderGroup('idioms');
    mount(v);
  }
  function menuCard(g, m) {
    return '<button class="menu-card ' + m.cls + '" data-g="' + g + '">' +
      '<div class="mc-ico">' + m.icon + '</div>' +
      '<div><div class="mc-title">' + m.title + '</div><div class="mc-desc">' + m.desc + '</div></div>' +
    '</button>';
  }

  // ---- group page: list of sections ----
  function renderGroup(g) {
    const m = GROUPS[g];
    setTitle(m.title); setProgress(0);
    const keys = Object.keys(SECTIONS).filter(k => SECTIONS[k].parent === g);
    let cards = '';
    keys.forEach(k => {
      const s = SECTIONS[k];
      const count = (CARDS[k] && CARDS[k].cards) ? CARDS[k].cards.length : 0;
      cards += '<button class="sec-card" data-s="' + k + '">' +
        '<span class="sec-ico">' + s.icon + '</span>' +
        '<span><span class="sec-name">' + s.title + '</span>' +
        '<span class="sec-count">' + count + ' cards · ' + s.desc + '</span></span>' +
        '<span class="sec-arrow">›</span>' +
      '</button>';
    });
    const v = el('div', 'view');
    v.innerHTML =
      '<span class="home-link" id="back">‹ All sections</span>' +
      '<div class="article-head"><h2>' + m.icon + ' ' + m.title + '</h2>' +
      '<div class="sub">' + m.desc + '</div></div>' +
      '<div class="sec-grid">' + cards + '</div>';
    v.querySelector('#back').onclick = renderHome;
    v.querySelectorAll('.sec-card').forEach(b => {
      b.onclick = () => renderSection(b.getAttribute('data-s'));
    });
    mount(v);
  }

  // ---- section page: expandable fact cards ----
  function renderSection(key) {
    const s = SECTIONS[key];
    const data = CARDS[key] || { cards: [] };
    setTitle(s.title); setProgress(0);
    const v = el('div', 'view');
    const groupLabel = GROUPS[s.parent].title;

    let html = '<span class="home-link" id="back">‹ ' + GROUPS[s.parent].title + '</span>' +
      '<div class="article-head"><h2>' + s.icon + ' ' + s.title + '</h2>' +
      '<div class="sub">' + s.desc + '</div></div>' +
      '<div class="bar"><span class="chip ' + GROUPS[s.parent].cls + '">' + groupLabel + '</span>' +
      '<span class="chip">' + data.cards.length + ' cards</span></div>';

    data.cards.forEach((c, i) => {
      html += '<div class="card" data-i="' + i + '">' +
        '<span class="idx">' + (i + 1) + ' / ' + data.cards.length + '</span>' +
        '<h3>' + esc(c.t) + '</h3>' +
        '<div class="card-body" style="display:none">' +
          '<p>' + esc(c.b).replace(/\n/g, '</p><p>') + '</p>' +
          '<ul class="facts">' + c.f.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
        '</div>' +
      '</div>';
    });
    v.innerHTML = html;
    v.querySelector('#back').onclick = () => renderGroup(s.parent);

    // expand / collapse all
    const controls = el('div', 'bar');
    const openBtn = el('button', 'chip', 'Expand all');
    const closeBtn = el('button', 'chip', 'Collapse all');
    controls.appendChild(openBtn); controls.appendChild(closeBtn);
    v.insertBefore(controls, v.querySelector('.card'));

    v.querySelectorAll('.card').forEach(card => {
      const body = card.querySelector('.card-body');
      card.style.cursor = 'pointer';
      card.onclick = e => {
        if (e.target.closest('.card-body')) return;
        body.style.display = body.style.display === 'none' ? 'block' : 'none';
        card.classList.toggle('open');
      };
    });
    openBtn.onclick = () => v.querySelectorAll('.card-body').forEach(b => { b.style.display = 'block'; });
    closeBtn.onclick = () => v.querySelectorAll('.card-body').forEach(b => { b.style.display = 'none'; });
    mount(v);
  }

  // ---- top bar ----
  document.getElementById('homeBtn').onclick = renderHome;

  renderHome();
  window.__altair = { renderHome, renderGroup, renderSection, SECTIONS, CARDS };
})();
