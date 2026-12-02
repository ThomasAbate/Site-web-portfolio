/* ============================================================
   analysis.js : fenêtre d'analyse des jeux favoris (page About)
   N'ajoute rien à la page tant qu'aucune analyse n'a ready: true.
   Contenu : js/analyses.js    Style : css/analysis.css
   ============================================================ */
(function () {
  const cards = [...document.querySelectorAll('.fg[data-game]')];
  if (!cards.length) return;
  const { esc, light, calm } = UI;
  const PAD = { tri: 'M12 3.5 22 20.5H2Z', cir: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18Z', cro: 'M4 4 20 20M20 4 4 20', squ: 'M4 4H20V20H4Z' };
  const pad = k => `<svg class="ga-pad pad-${k}" aria-hidden="true" viewBox="0 0 24 24"><path d="${PAD[k]}"/></svg>`;
  const block = (label, text) => text ? `<div class="ga-k"><span class="lab">${label}</span><p>${esc(text)}</p></div>` : '';
  const head = (kick, a, b) => `<span class="kick">${kick}</span><h3 class="ga-h">${a} <span class="gt">${b}</span></h3>`;
  const has = a => Array.isArray(a) && a.length > 0;
  /* Un dessin <svg> écrit dans analyses.js, ou le chemin d'une image */
  const art = s => !s ? '' : s.trim().startsWith('<svg') ? s : `<img src="${esc(encodeURI(s))}" alt="">`;

  const cover = c => `<span class="ga-cov${c.imgs.length > 1 ? ' duo' : ''}">${c.imgs.map(s => `<img src="${esc(s)}" alt="">`).join('')}</span>`;

  /* ── Onglets : seuls ceux qui ont du contenu existent ───── */
  const TABS = [
    { name: 'In short', ok: a => a.question || has(a.short), html: a => head('In short', has(a.short) && a.short.length === 3 ? 'Three things to' : 'What to', 'remember')
      + (a.question ? `<p class="ga-q">${esc(a.question)}</p>` : '')
      + `<div class="ga-g3">${(a.short || []).map((s, i) => `<div class="ga-k">${pad(['squ', 'cro', 'tri'][i % 3])}<h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join('')}</div>`
      + (has(a.terms) ? `<div class="ga-terms"><span class="lab">Terminology</span><dl>${a.terms.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></div>` : '') },
    { name: 'Game Design', ok: a => has(a.loop), html: a => {
      const n = a.loop.length;
      return head('Game Design', 'The core', 'loop') + `<div class="ga-two"><div class="ga-loop"><svg class="ga-ring" aria-hidden="true" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49"/></svg>${a.loop.map((s, i) => {
        const t = -Math.PI / 2 + i * 2 * Math.PI / n;
        return `<button type="button" class="ga-nd" data-pick="loop" data-i="${i}" style="left:${50 + 38 * Math.cos(t)}%;top:${50 + 38 * Math.sin(t)}%;--d:${i * 110}ms">${esc(s.title)}</button>`;
      }).join('')}<span class="lab ga-ce">Core loop</span></div><div class="ga-pan" data-pan="loop" aria-live="polite"></div></div>`
      + (a.rule || a.behaviour || a.feeling ? `<div class="ga-mda">${[block('The rule', a.rule), block('The behaviour', a.behaviour), block('The feeling', a.feeling)].filter(Boolean).join('<span aria-hidden="true">→</span>')}</div>` : '');
    } },
    { name: 'Level Design', ok: a => a.map && a.map.base, html: a => head('Level Design', 'Reading the', 'space')
      + (a.map.note ? `<p class="ga-hint">${esc(a.map.note)}</p>` : '')
      + `<div class="ga-two"><div><div class="ga-map">${art(a.map.base)}${(a.map.layers || []).map((l, i) => `<div class="ga-lay" data-lay="${i}">${art(l.art)}</div>`).join('')}${(a.map.points || []).map((p, i) => `<button type="button" class="ga-pin" data-pick="pin" data-i="${i}" aria-label="Point ${i + 1}: ${esc(p.title)}" style="left:${+p.x}%;top:${+p.y}%;--d:${i * 110}ms">${i + 1}</button>`).join('')}</div>
        <div class="ga-lg">${(a.map.layers || []).map((l, i) => `<button type="button" class="ga-tg" data-flip="${i}" aria-pressed="true"><i style="background:${esc(l.color)}"></i>${esc(l.name)}</button>`).join('')}</div></div><div class="ga-pan" data-pan="pin" aria-live="polite"></div></div>` },
    { name: 'Pacing', ok: a => has(a.beats) && a.beats.length > 1, html: a => {
      const P = a.beats.map((b, i) => [60 + i * 1080 / (a.beats.length - 1), 330 - 3 * Math.max(0, Math.min(100, +b.tension))]);
      const d = P.map((p, i) => i ? `C${(P[i - 1][0] + p[0]) / 2} ${P[i - 1][1]} ${(P[i - 1][0] + p[0]) / 2} ${p[1]} ${p[0]} ${p[1]}` : `M${p[0]} ${p[1]}`).join('');
      return head('Pacing', 'Tension, beat by', 'beat') + `<div class="ga-pc"><svg viewBox="0 0 1200 360" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gaGrad" gradientUnits="userSpaceOnUse" x1="60" x2="1140"><stop stop-color="#D07EE0"/><stop offset="1" stop-color="#7E9BFF"/></linearGradient></defs><path class="ga-grid" d="M0 330H1200M0 230H1200M0 130H1200M0 30H1200"/><path class="ga-area" d="${d}V345H60Z"/><path class="ga-line" d="${d}"/></svg>${a.beats.map((b, i) => `<button type="button" class="ga-bt" data-pick="beat" data-i="${i}" aria-label="Beat ${i + 1}: ${esc(b.title)}" style="left:${P[i][0] / 12}%;top:${P[i][1] / 3.6}%;--d:${i * 160}ms"><i></i></button>`).join('')}</div><div class="ga-beat" data-pan="beat" aria-live="polite"></div>`;
    } },
    { name: 'What I made of it', ok: a => a.mine, html: (a, c) => {
      const p = a.mine.project && getProjectById(a.mine.project);
      return head('What I made of it', 'From analysis to', p ? 'prototype' : 'design')
        + `<div class="ga-bri${p ? '' : ' one'}"><div class="ga-p">${cover(c)}<div><span class="lab">What I studied</span><h4>${esc(a.mine.studied)}</h4></div></div>${p ? `<span class="ga-ar" aria-hidden="true">→</span><div class="ga-p"><img src="${esc(light(p.mainImageSlug))}" data-full="${esc(encodeURI(p.mainImageSlug))}" alt=""><div><span class="lab">What I built</span><h4>${esc(p.name)}</h4><p>${esc(p.shortDesc)}</p><a class="btn" href="project.html?id=${esc(p.id)}">View project <span class="ar" aria-hidden="true">→</span></a></div></div>` : ''}</div>`
        + `<div class="ga-g3">${block('What I would change', a.mine.change)}${block('How I would test it', a.mine.test)}</div>`;
    } },
  ];
  /* Blocs des onglets libres (a.sections) */
  const BLOCK = {
    p: b => `<p class="ga-t">${esc(b.p)}</p>`,
    h: b => `<h4 class="ga-st">${esc(b.h)}</h4>`,
    note: b => `<div class="ga-note"><h4>${esc(b.note)}</h4><p>${esc(b.text)}</p></div>`,
    cards: b => `<div class="ga-g3 n${b.cards.length}">${b.cards.map(c => `<div class="ga-k">${c.big ? `<span class="ga-big gt">${esc(c.big)}</span>` : ''}<h4>${esc(c.title)}</h4>${c.text ? `<p>${esc(c.text)}</p>` : ''}${(c.rows || []).map(r => `<div class="ga-row"><span class="lab">${esc(r[0])}</span><p>${esc(r[1])}</p></div>`).join('')}</div>`).join('')}</div>`,
    table: b => `<div class="ga-tb" role="region" tabindex="0" aria-label="${esc(b.table[0][0])} table"><table><thead><tr>${b.table[0].map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${b.table.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`,
    steps: b => `<ol class="ga-ol">${b.steps.map(s => `<li><h4>${esc(s[0])}</h4><p>${esc(s[1])}</p></li>`).join('')}</ol>`,
    bars: b => { const m = Math.max(...b.data.map(d => d[1])); return `<div class="ga-bars"><span class="lab">${esc(b.bars)}</span>${b.data.map((d, i) => `<div><span>${esc(d[0])}</span><i style="--w:${d[1] / m * 100}%;--d:${i * 120}ms"></i><b>${d[1].toLocaleString('en-US')}</b></div>`).join('')}</div>`; },
    stakes: b => `<div class="ga-stk">${b.stakes.map((s, i) => `<button type="button" data-stake="${i}" style="--c:${esc(s[1])}" aria-pressed="true"><i></i><b>${esc(s[0])}</b><span>${esc(s[2])}</span></button>`).join('')}</div>`,
    rings: b => `<div class="ga-two"><div class="ga-rings">${b.rings.map((r, i) => `<button type="button" data-pick="ring" data-i="${i}" style="--s:${100 - i * 18}%;--d:${i * 110}ms"><span>${esc(r.name)}</span></button>`).join('')}</div><div class="ga-pan" data-pan="ring" aria-live="polite"></div></div>`,
  };
  const tabsOf = a => TABS.filter(t => t.ok(a)).concat((a.sections || []).map(s => ({ name: s.tab, html: () => head(esc(s.tab), esc(s.title[0]), esc(s.title[1])) + `<div class="ga-sec">${s.blocks.map(b => b.fig ? ANALYSIS_FIGS[b.fig](b) : BLOCK[Object.keys(b)[0]](b)).join('')}</div>` })));
  const rings = a => (a.sections || []).flatMap(s => s.blocks).find(b => b.rings).rings;

  const PAN = {
    ring: (a, i) => { const r = rings(a)[i]; return `<h4>${esc(r.name)}</h4>${block('Duration', r.duration)}${block('Content', r.content)}${block('Key decision', r.decision)}`; },
    loop: (a, i) => { const s = a.loop[i]; return `<span class="lab">Step ${i + 1} of ${a.loop.length}</span><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p>${block('Feedback to the player', s.feedback)}`; },
    pin: (a, i) => { const p = (a.map.points || [])[i]; return p ? `<span class="lab">Point ${i + 1}</span><h4>${esc(p.title)}</h4><p>${esc(p.text)}</p>${block('Why it works', p.why)}${p.image ? `<img class="ga-shot" src="${esc(encodeURI(p.image))}" alt="${esc(p.title)}">` : ''}` : ''; },
    beat: (a, i) => { const b = a.beats[i]; return `<div><span class="lab">Beat ${i + 1} of ${a.beats.length}</span><h4>${esc(b.title)}</h4></div><p>${esc(b.text)}</p>`; },
  };

  const list = [];
  let dlg, pop, cur = null, tabs = [], k = 0, seen = {}, timer = 0, hold = 0;
  const $ = s => pop.querySelector(s);

  /* Courbe des intérêts : glisse du plafond actuel au nouveau */
  function morph(g, i, label) {
    const to = +g.dataset.caps.split(',')[i], from = +(g.dataset.cur || g.dataset.now), t0 = performance.now(), T = calm() ? 0 : 650;
    const [fi, cu, st] = g.querySelectorAll('path'), dot = g.querySelector('circle'), txt = g.querySelector('text');
    g.dataset.now = to; txt.textContent = 'cap: ' + label;
    cancelAnimationFrame(+g.dataset.raf || 0);
    const tick = now => {
      const p = T ? Math.min(1, (now - t0) / T) : 1, e = 1 - Math.pow(1 - p, 3), c = from + (to - from) * e, d = ANALYSIS_FIGS.capPaths(c);
      g.dataset.cur = c;
      fi.setAttribute('d', d.fi); cu.setAttribute('d', d.cu); st.setAttribute('d', d.st);
      dot.setAttribute('cx', d.cx); dot.setAttribute('cy', d.cy); txt.setAttribute('y', d.cy - 9);
      if (p < 1) g.dataset.raf = requestAnimationFrame(tick);
    };
    g.dataset.raf = requestAnimationFrame(tick);
  }

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'ga';
    dlg.setAttribute('aria-labelledby', 'gaName');
    dlg.innerHTML = `<div class="ga-pop"><div class="ga-hd"><span class="ga-cov"></span><div><span class="lab">Game analysis</span><h2 id="gaName"></h2></div></div><button type="button" class="arw ga-x" aria-label="Close" autofocus>✕</button>
      <div class="ga-bar"><div class="ga-tabs" role="tablist" aria-label="Analysis"><span class="ga-pill" aria-hidden="true"></span></div></div><div class="ga-bd" id="gaPanel" role="tabpanel" tabindex="0"><div></div></div></div><button type="button" class="arw ga-nav prev" data-nav="-1"><span aria-hidden="true">←</span></button><button type="button" class="arw ga-nav next" data-nav="1"><span aria-hidden="true">→</span></button>`;
    document.body.appendChild(dlg);
    pop = dlg.firstElementChild;
    $('.ga-x').addEventListener('click', close);
    dlg.querySelectorAll('.ga-nav').forEach(b => b.addEventListener('click', () => other(+b.dataset.nav)));
    /* Flèches du clavier : jeu précédent / suivant (dans les onglets, elles changent d'onglet) */
    dlg.addEventListener('keydown', e => {
      const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!n || e.target.closest('.ga-tabs') || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      other(n);
    });
    dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
    dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
    /* Échap reste animé même si le navigateur force la fermeture */
    dlg.addEventListener('close', () => { unclip(); clearTimeout(timer); dlg.classList.remove('out'); document.documentElement.style.overflow = ''; cur.card.querySelector('.ga-open').focus({ preventScroll: true }); $('.ga-bd > div').innerHTML = ''; cur = null; });
    pop.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.tab) go(+b.dataset.tab);
      else if (b.dataset.pick) pick(b.dataset.pick, +b.dataset.i);
      else if (b.dataset.stake) {
        pop.querySelectorAll('[data-stake]').forEach(x => { x.setAttribute('aria-pressed', +x.dataset.stake <= +b.dataset.stake); x.classList.toggle('cur', x === b); });
        pop.querySelectorAll('[data-eff]').forEach(x => { x.classList.toggle('on', +x.dataset.eff <= +b.dataset.stake); });
      }
      else if ('clip' in b.dataset) { const v = b.querySelector('video'); if (v.dataset.on === '1') { hush(v); v.dataset.back = '0'; } else { v.dataset.back = '1'; wake(v); } }
      else if (b.dataset.cap) {
        pop.querySelectorAll('[data-cap]').forEach(x => x.setAttribute('aria-pressed', x === b));
        morph(b.closest('.gf-fig').querySelector('[data-caps]'), +b.dataset.cap, b.querySelector('b').textContent);
      }
      else if (b.dataset.flip) {
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', on);
        $(`[data-lay="${b.dataset.flip}"]`).classList.toggle('off', !on);
      }
    });
    /* Lecture continue : le sommaire suit le défilement */
    $('.ga-bd').addEventListener('scroll', () => {
      if (!cur || !cur.a.read || Date.now() < hold) return;
      const bd = $('.ga-bd'), top = bd.scrollTop;
      let n = 0;
      pop.querySelectorAll('.ga-sect').forEach((s, i) => { if (s.offsetTop - 140 <= top) n = i; });
      if (top + bd.clientHeight >= bd.scrollHeight - 4) n = tabs.length - 1;
      if (n !== k) mark(n);
    }, { passive: true });
    $('.ga-tabs').addEventListener('keydown', e => {
      if (cur.a.read) return;
      const n = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      go((n + tabs.length) % tabs.length);
      $(`[data-tab="${k}"]`).focus();
    });
  }

  function pick(kind, i) {
    const pan = $(`[data-pan="${kind}"]`);
    if (!pan) return;
    pan.innerHTML = PAN[kind](cur.a, i);
    pop.querySelectorAll(`[data-pick="${kind}"]`).forEach((b, n) => { b.classList.toggle('on', n === i); b.setAttribute('aria-pressed', n === i); });
  }

  /* Lecture continue : allume la bonne ligne du sommaire */
  function mark(n) {
    k = n;
    $('.ga-pill').style.transform = `translateX(${n * 100}%)`;
    pop.querySelectorAll('[data-tab]').forEach((b, i) => { if (i === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    const bar = $('.ga-bar'), b = $(`[data-tab="${n}"]`);
    if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2, behavior: calm() ? 'auto' : 'smooth' });
  }

  /* Vidéos courtes : lues entières (blob), car l'hébergement ne sert pas de plages et Safari en exige */
  let eye;
  const unclip = () => { if (eye) eye.disconnect(); pop.querySelectorAll('.gf-clip video').forEach(v => { v.pause(); if (v.src) URL.revokeObjectURL(v.src); }); };
  async function play(v) {
    if (!v.src && !v.dataset.wait) {
      v.dataset.wait = '1';
      try { const r = await fetch(v.dataset.src); if (r.ok && v.isConnected) v.src = URL.createObjectURL(await r.blob()); } catch (e) { /* l'image fixe reste */ }
      delete v.dataset.wait;
    }
    if (v.src && v.dataset.on === '1') v.play().catch(() => {});
  }
  const hush = v => { v.dataset.on = '0'; v.pause(); v.parentElement.classList.add('off'); };
  const wake = v => { v.dataset.on = '1'; v.parentElement.classList.remove('off'); play(v); };
  function clips(bd) {
    if (eye) eye.disconnect();
    eye = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (!e.isIntersecting) { if (v.dataset.on === '1') { hush(v); v.dataset.back = '1'; } }
      else if (v.dataset.back !== '0') { if (v.src) v.currentTime = 0; wake(v); }
    }), { root: bd, threshold: .4 });
    bd.querySelectorAll('.gf-clip video').forEach(v => { if (calm()) { v.dataset.back = '0'; v.parentElement.classList.add('off'); } eye.observe(v); });
  }

  function read(n, first) {
    const bd = $('.ga-bd');
    if (first) {
      const pane = document.createElement('div');
      pane.className = typeof first === 'string' ? first : 'ga-late';
      pane.innerHTML = tabs.map(t => `<section class="ga-sect">${t.html(cur.a, cur)}</section>`).join('');
      bd.replaceChildren(pane);
      bd.scrollTop = 0;
      clips(bd);
    }
    const y = n ? pop.querySelectorAll('.ga-sect')[n].offsetTop - 14 : 0;
    hold = first ? 0 : Date.now() + 900;
    bd.scrollTo({ top: y, behavior: first || calm() ? 'instant' : 'smooth' });
    mark(n);
  }

  /* Premier passage : le contenu se construit. Ensuite : simple glissement. */
  function go(n, first) {
    if (cur.a.read) return read(n, first);
    if (n === k && !first) return;
    const cls = typeof first === 'string' ? first : seen[n] ? (n > k ? 'ga-r' : 'ga-l') : 'ga-new' + (first ? ' ga-late' : '');
    k = n; seen[n] = 1;
    $('.ga-pill').style.transform = `translateX(${n * 100}%)`;
    pop.querySelectorAll('[data-tab]').forEach((b, i) => {
      b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1;
      if (i === n && !first) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm() ? 'auto' : 'smooth' });
    });
    $('.ga-hd').classList.toggle('small', n > 0);
    const bd = $('.ga-bd'), pane = document.createElement('div');
    bd.setAttribute('aria-labelledby', 'gaTab' + n);
    pane.className = cls;
    pane.innerHTML = tabs[n].html(cur.a, cur);
    bd.replaceChildren(pane);
    bd.scrollTop = 0;
    Object.keys(PAN).forEach(x => pick(x, x === 'ring' ? pop.querySelectorAll('[data-pick="ring"]').length - 1 : 0));
  }

  /* La fenêtre part de la carte et y retourne */
  function from(card) {
    const r = card.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, x = (innerWidth - w) / 2, y = (innerHeight - h) / 2;
    const seenCard = r.bottom > 0 && r.top < innerHeight;
    const v = seenCard ? [r.left - x, r.top - y, r.width / w, r.height / h] : [w * .1, h * .1, .8, .8];
    ['--x', '--y', '--a', '--b'].forEach((p, i) => pop.style.setProperty(p, v[i] + (i < 2 ? 'px' : '')));
  }

  function open(c) {
    if (!dlg) build();
    if (dlg.open) return;
    show(c);
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
    from(c.card);
    go(0, true);
  }

  /* Remplit la fenêtre avec un jeu */
  function show(c) {
    cur = c; seen = {}; k = 0;
    tabs = tabsOf(c.a);
    $('.ga-hd .ga-cov').outerHTML = cover(c);
    $('#gaName').textContent = c.name;
    const box = $('.ga-tabs'), bd = $('.ga-bd'), rd = !!c.a.read;
    dlg.classList.toggle('wide', rd);
    pop.classList.toggle('read', rd);
    box.setAttribute('role', rd ? 'navigation' : 'tablist');
    bd.setAttribute('role', rd ? 'region' : 'tabpanel');
    if (rd) bd.setAttribute('aria-labelledby', 'gaName');
    box.style.setProperty('--n', tabs.length);
    box.querySelectorAll('button').forEach(b => b.remove());
    box.insertAdjacentHTML('beforeend', tabs.map((t, i) => `<button type="button" ${rd ? '' : 'role="tab" '}id="gaTab${i}" data-tab="${i}" aria-controls="gaPanel">${t.name}</button>`).join(''));
    dlg.querySelectorAll('.ga-nav').forEach(b => {
      const o = near(+b.dataset.nav);
      b.hidden = list.length < 2;
      b.dataset.name = o.name;
      b.setAttribute('aria-label', (b.dataset.nav > 0 ? 'Next' : 'Previous') + ' analysis: ' + o.name);
    });
  }

  const near = n => list[(list.indexOf(cur) + n + list.length) % list.length];

  /* Jeu voisin : on reste sur le même onglet pour comparer */
  function other(n) {
    if (list.length < 2 || dlg.classList.contains('out')) return;
    const name = tabs[k].name;
    show(near(n));
    const i = Math.max(0, tabs.findIndex(t => t.name === name));
    go(i, n > 0 ? 'ga-r' : 'ga-l');
    if (!cur.a.read) $(`[data-tab="${i}"]`).scrollIntoView({ block: 'nearest', inline: 'center' });
    const hd = $('.ga-hd');
    hd.classList.remove('ga-swap'); void hd.offsetWidth; hd.classList.add('ga-swap');
  }

  function close() {
    if (!dlg.open || dlg.classList.contains('out')) return;
    if (calm()) { dlg.close(); return; }
    from(cur.card);
    dlg.classList.add('out');
    timer = setTimeout(() => dlg.close(), 380);
  }

  /* ── Seules les cartes dont l'analyse est prête deviennent cliquables ── */
  function init() {
    cards.forEach(card => {
      const a = ANALYSES[card.dataset.game];
      /* Pas encore d'analyse : la carte le dit, sans être cliquable */
      if (!a || !a.ready || !TABS.some(t => t.ok(a))) {
        card.classList.add('wip');
        card.querySelector('.im').insertAdjacentHTML('beforeend', '<div class="ga-cue"><b>Work in progress</b></div>');
        return;
      }
      const h = card.querySelector('h3'), c = { a, card, name: h.textContent, imgs: [...card.querySelectorAll('.im img')].map(i => i.getAttribute('src')) };
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ga-open';
      b.setAttribute('aria-label', 'Open the analysis of ' + c.name);
      b.setAttribute('aria-haspopup', 'dialog');
      b.addEventListener('click', () => open(c));
      /* Au survol : l'image annonce l'analyse et ce qu'elle contient */
      const parts = (a.sections ? tabsOf(a).slice(1, 4) : TABS.slice(1, 4).filter(t => t.ok(a))).map(t => `<span>${t.name}</span>`).join('');
      card.querySelector('.im').insertAdjacentHTML('beforeend', `<div class="ga-cue" aria-hidden="true"><b>View analysis <i>→</i></b><small>${parts}</small></div>`);
      card.parentElement.classList.add('ga-some');
      card.classList.add('has');
      list.push(c);
      card.appendChild(b);
    });
  }

  /* Aperçu avec de faux textes : sur ton PC seulement, jamais en ligne */
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  if (local && new URLSearchParams(location.search).get('preview') === 'analysis') {
    const s = document.createElement('script');
    s.src = 'js/analyses-demo.js?' + Date.now();
    s.onload = init;
    document.head.appendChild(s);
  } else init();
})();
