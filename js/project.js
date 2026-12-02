/* ============================================================
   project.js : page projet (nouveau design)
   Lit les données dans data.js. Réutilise initHlsTrailer et initLazyVideo (app.js).
   1. Outils   2. Rendu de la page   3. Galerie   4. Visionneuse
   ============================================================ */
(function () {
  const root = document.getElementById('pRoot');
  if (!root) return;

  /* ── 1. OUTILS ─────────────────────────────────────────── */
  const { esc, calm, light, imgTag } = UI;
  const label = t => esc(t).replace(/ – /g, ' · ');
  const pad = n => String(n).padStart(2, '0');

  const thumb = (p, slug) => p.galleryThumbs ? encodeURI(galleryThumbUrl(p, slug)) : light(slug);
  const id = new URLSearchParams(location.search).get('id');
  const p = id ? getProjectById(id) : null;
  if (!p) {
    root.innerHTML = '<section class="card none"><h1 class="sh">Project not found</h1><a class="btn" href="works.html">Back to Works</a></section>';
    return;
  }
  document.title = `${p.name} | Thomas Abate`;

  /* ── 2. RENDU DE LA PAGE ───────────────────────────────── */
  const gallery = p.gallery || [];
  const colors = ['c1', 'c2', 'c3'];
  const videos = [];
  if (!p.noTrailer) {
    if (p.trailerHls) videos.push({ hls: p.trailerHls });
    else if (p.trailerID) videos.push({ yt: youtubeEmbedUrl(p.trailerID, p.trailerStart) });
    if (p.trailerID2) videos.push({ yt: youtubeEmbedUrl(p.trailerID2) });
  }

  /* Le gras en début de puce ("<strong>X</strong> :") devient un titre de ligne */
  const rich = html => html.replace(/<li><strong>(.*?)<\/strong>\s*:\s*/g, '<li><strong class="k">$1</strong>');

  const steps = (p.process || []).map(s => ({ ...s, i: gallery.findIndex(g => g.slug === s.slug) })).filter(s => s.i >= 0);
  const sections = [];
  if (steps.length) sections.push(['process', 'Process', steps.length]);
  sections.push(['overview', 'Overview', p.bullets.length]);
  if (videos.length) sections.push(['trailer', videos.length > 1 ? 'Videos' : 'Trailer', '']);
  if (gallery.length) sections.push(['gallery', 'Gallery', gallery.length]);

  /* Boutons de téléchargement, avec le logo de la plateforme */
  const pf = ic => `<i class="pf" style="-webkit-mask-image:url(picture/icons-${ic}.png);mask-image:url(picture/icons-${ic}.png)" aria-hidden="true"></i>`;
  const links = [['steamURL', 'Play on Steam', 'steam'], ['itchURL', 'itch.io page', 'itch-io'], ['ggjURL', 'Global Game Jam', 'game-jam']]
    .filter(([k]) => p[k] && p[k] !== 'placeholder')
    .map(([k, t, ic], i) => `<a class="${i ? 'ghost' : 'btn'}" href="${esc(p[k])}" target="_blank" rel="noopener">${pf(ic)}${t}${i ? '' : ' <span class="ar" aria-hidden="true">→</span>'}</a>`);

  const all = getProjectsByCategory('all');
  const at = all.findIndex(x => x.id === p.id);
  const pv = all[(at - 1 + all.length) % all.length];
  const nx = all[(at + 1) % all.length];

  const stepHtml = (s, n) => {
    const g = gallery[s.i];
    return `<div class="step">
      <button type="button" class="shot" data-open="${s.i}" aria-label="Open image: ${esc(g.title)}">${imgTag(light(g.slug), g.slug, g.alt || g.title, 'loading="lazy" decoding="async" width="960" height="540"')}</button>
      <div class="step-t"><span class="n gt" aria-hidden="true">${pad(n + 1)}</span><span class="kick">${esc(s.label)}</span><h3>${label(g.title)}</h3>
        <p class="i">${esc(g.intent)}</p><p class="d">${esc(s.text || g.desc)}</p>${s.loop ? `<p class="loop"><b aria-hidden="true">↺</b>${esc(s.loop)}</p>` : ''}</div></div>`;
  };
  const slide = (g, i, n) => `<button type="button" class="sl" data-open="${i}" style="--i:${n}">
      <span class="md">${imgTag(thumb(p, g.slug), g.slug, g.alt || g.title, 'loading="lazy" decoding="async" width="960" height="720"')}${g.wip ? '<span class="chip wip">Work in progress</span>' : ''}</span>
      <span class="stt">${label(g.title)}</span>${g.intent ? `<span class="sin">${esc(g.intent)}</span>` : ''}</button>`;
  const navCard = (q, cls, kick, inner) => `<a class="nxt ${cls}" href="project.html?id=${q.id}">${imgTag(light(q.mainImageSlug), q.mainImageSlug, '', 'loading="lazy" decoding="async"')}
      <span class="nt"><span class="kick">${kick}</span><span class="nn">${inner}</span><span class="ns">${esc(q.shortDesc)}</span></span></a>`;

  root.innerHTML = `
  <section class="card p-hero">
    <div class="blobs" aria-hidden="true"><i style="left:-140px;bottom:-160px"></i></div>
    <div class="p-head">
      <a class="ghost" href="works.html"><span class="ar l" aria-hidden="true">←</span> All projects</a>
      <div class="p-titles">
        <div class="chips"><span class="chip">${esc(p.categoryLabel)}</span>${p.wip ? '<span class="chip wip">Work in progress</span>' : ''}${p.factLine && p.shortDesc.length < 24 ? `<span class="chip c3">${esc(p.shortDesc)}</span>` : ''}${(p.focus || []).map((f, i) => `<span class="chip ${colors[i % 3]}">${esc(f)}</span>`).join('')}</div>
        <h1 class="p-title">${esc(p.name)}</h1>
        ${p.factLine ? `<p class="p-line">${p.factLine.map(f => `<span>${esc(f)}</span>`).join('')}</p>` : `<p class="p-sub">${esc(p.shortDesc)}</p>`}
      </div>
      <div class="p-facts">
        <div><span class="lab">Category</span><b>${esc(p.categoryLabel)}</b></div>
        <div><span class="lab">Year</span><b>${esc(p.year)}</b></div>
        <div><span class="lab">Engine</span><b>${esc(p.engineName || 'Unreal Engine 5')}</b></div>
      </div>
    </div>
    <div class="p-img">${imgTag(light(p.mainImageSlug), p.mainImageSlug, `${p.name} key art`, 'fetchpriority="high"')}</div>
  </section>

  <div class="p-lay">
    <aside class="card side">
      <nav class="toc" aria-label="On this page"><span class="lab">On this page</span>${sections.map(([h, t, n]) => `<a href="#${h}"><span>${t}</span><span aria-hidden="true">${n}</span></a>`).join('')}</nav>
      ${links.length ? `<div class="p-links">${links.join('')}</div>` : ''}
    </aside>
    <div class="p-main">
      ${steps.length ? `<section id="process" class="card sec"><h2 class="sh">Process</h2><div class="steps">${steps.map(stepHtml).join('')}</div></section>` : ''}
      <section id="overview" class="card sec">
        <div class="blobs" aria-hidden="true"><i style="right:-140px;top:-160px"></i></div>
        <div style="position:relative"><h2 class="kick">Overview</h2><p class="p-intro">${esc(p.intro)}</p>
        ${p.bullets.map((b, i) => `<div class="ovr"><div><span class="n gt" aria-hidden="true">${pad(i + 1)}</span><h3>${esc(b.title)}</h3></div><div class="ovt"><div>${rich(b.text)}</div></div></div>`).join('')}</div>
      </section>
      ${videos.map((v, i) => `<section ${i ? '' : 'id="trailer"'} class="card sec" data-video="${i}"><div class="sec-h"><h2 class="sh">${i ? 'Gameplay video' : 'Trailer'}</h2></div>
        <div class="trailer-box">${v.yt ? `<iframe ${i ? '' : 'id="trailerFrame"'} title="${esc(p.name)} video" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>` : ''}</div></section>`).join('')}
      ${gallery.length ? `<section id="gallery" class="card sec">
        <div class="sec-h"><h2 class="sh">Gallery</h2><div class="g-ctl"><span class="g-cnt" aria-live="polite"></span>
          <button type="button" class="arw" data-dir="-1" aria-label="Previous images">←</button><button type="button" class="arw" data-dir="1" aria-label="Next images">→</button></div></div>
        <div class="gw"></div>
        <div class="g-all"><button type="button" class="ghost" aria-expanded="false"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg><span></span></button></div>
      </section>` : ''}
    </div>
  </div>
  <nav class="pn" aria-label="Other projects">
    ${navCard(pv, 'lft', 'Previous project', `<span class="ar" aria-hidden="true">←</span> ${esc(pv.name)}`)}
    ${navCard(nx, 'rgt', 'Next project', `${esc(nx.name)} <span class="ar" aria-hidden="true">→</span>`)}
  </nav>
  <div class="center"><a class="ghost" href="works.html">See all projects</a></div>`;

  /* Vidéos : chargées seulement quand on arrive dessus */
  root.querySelectorAll('[data-video]').forEach(el => {
    const v = videos[el.dataset.video];
    if (v.hls) initHlsTrailer(el, v.hls, light(p.trailerPoster || p.mainImageSlug));
    else initLazyVideo(el.querySelector('iframe'), v.yt, el);
  });

  /* Sommaire : la section en cours s'allume, la section d'arrivée aussi */
  const toc = [...root.querySelectorAll('.toc a')];
  const spy = () => {
    let cur = null;
    toc.forEach(a => { if (root.querySelector(a.hash).getBoundingClientRect().top < innerHeight * .4) cur = a; });
    toc.forEach(a => { a.classList.toggle('cur', a === cur); a === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  };
  let tick = false;
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; spy(); }); } }, { passive: true });
  spy();
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();

  /* ── 3. GALERIE ────────────────────────────────────────── */
  let last = -1; /* dernière image ouverte */
  const mark = () => root.querySelectorAll('.sl').forEach(b => b.classList.toggle('on', +b.dataset.open === last));
  const g = root.querySelector('#gallery');
  if (g) {
    const gw = g.querySelector('.gw'), cnt = g.querySelector('.g-cnt'), arrows = [...g.querySelectorAll('.g-ctl .arw')];
    const btn = g.querySelector('.g-all button'), ctl = g.querySelector('.g-ctl');
    const main = gallery.map((x, i) => [x, i]).filter(([x]) => !x.more);
    const hasAll = gallery.length > 3;
    let open = false, busy = false;
    const strip = () => gw.querySelector('.fs');
    const stepW = () => { const s = strip(); return s.children.length > 1 ? s.children[1].offsetLeft - s.children[0].offsetLeft : s.clientWidth; };
    const info = () => {
      const s = strip();
      if (!s) return;
      const first = Math.round(s.scrollLeft / stepW()), vis = Math.max(1, Math.round(s.clientWidth / stepW()));
      cnt.textContent = `${first + 1}${vis > 1 ? ` - ${Math.min(first + vis, main.length)}` : ''} / ${main.length}`;
      arrows[0].disabled = s.scrollLeft < 4;
      arrows[1].disabled = s.scrollLeft > s.scrollWidth - s.clientWidth - 4;
      ctl.hidden = main.length <= vis;
    };
    const draw = () => {
      gw.innerHTML = open ? `<div class="ga">${gallery.map((x, i) => slide(x, i, i)).join('')}</div>`
        : `<div class="fs">${main.map(([x, i], n) => slide(x, i, n)).join('')}</div>`;
      ctl.hidden = open;
      btn.querySelector('span').textContent = open ? 'Show less' : `See all images (${gallery.length})`;
      btn.setAttribute('aria-expanded', open);
      if (!open) { strip().addEventListener('scroll', info, { passive: true }); info(); }
      mark();
    };
    btn.parentElement.hidden = !hasAll;
    draw();
    addEventListener('resize', info);
    arrows.forEach(a => a.addEventListener('click', () => strip().scrollBy({ left: a.dataset.dir * stepW(), behavior: calm() ? 'auto' : 'smooth' })));
    btn.addEventListener('click', async () => {
      if (busy) return;
      busy = true;
      const h = gw.offsetHeight;
      gw.firstElementChild.classList.add('out');
      await new Promise(r => setTimeout(r, calm() ? 0 : 240));
      open = !open;
      draw();
      gw.classList.add('swap');
      const h2 = gw.firstElementChild.offsetHeight;
      gw.style.height = h + 'px';
      void gw.offsetHeight;
      gw.style.height = h2 + 'px';
      if (!open) g.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
      setTimeout(() => { gw.style.height = ''; gw.classList.remove('swap'); busy = false; }, calm() ? 30 : 1000);
    });
  }

  /* ── 4. VISIONNEUSE ────────────────────────────────────── */
  let lb = null, idx = 0, list = [], opener = null, z = 1, x = 0, y = 0, token = 0, resume = null;
  const pts = new Map();
  let drag = null, pinch = null;
  const $ = s => lb.querySelector(s);

  function apply() {
    const st = $('.lbs'), mx = st.clientWidth * (z - 1) / 2, my = st.clientHeight * (z - 1) / 2;
    x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y));
    $('.lbi').style.transform = z > 1 ? `translate(${x}px,${y}px) scale(${z})` : '';
    lb.classList.toggle('zm', z > 1);
    $('.zl').textContent = Math.round(z * 100) + '%';
    $('.zo').disabled = z <= 1; $('.zi').disabled = z >= 4;
  }
  /* Zoom centré sur un point (souris ou doigts) */
  function zoomTo(n, cx, cy) {
    n = Math.max(1, Math.min(4, n));
    const r = $('.lbs').getBoundingClientRect();
    const px = (cx ?? r.left + r.width / 2) - r.left - r.width / 2, py = (cy ?? r.top + r.height / 2) - r.top - r.height / 2;
    x = px - (px - x) * n / z; y = py - (py - y) * n / z; z = n;
    apply();
  }
  function show() {
    const it = gallery[list[idx]], im = $('.lbi'), t = ++token, full = encodeURI(it.slug);
    z = 1; x = y = 0; pts.clear(); drag = pinch = null; lb.classList.remove('zd');
    im.alt = it.alt || it.title;
    im.src = thumb(p, it.slug); im.classList.add('pre');
    const hi = new Image();
    hi.onload = () => { if (t === token) { im.src = full; im.classList.remove('pre'); } };
    hi.onerror = () => { if (t === token) im.classList.remove('pre'); };
    hi.src = full;
    $('.lbinfo').innerHTML = `<span class="kick">${idx + 1} / ${list.length}</span>${it.wip ? '<span class="chip wip">Work in progress</span>' : ''}<h2>${label(it.title)}</h2>
      ${it.intent ? `<p class="i">${esc(it.intent)}</p>` : ''}${it.desc ? `<p class="d">${esc(it.desc)}</p>` : ''}
      ${it.legend ? `<ul class="leg" aria-label="Map legend">${it.legend.map(l => `<li><span class="sw sw-${l.s || 'dot'}" style="--sw:${l.c}"></span>${esc(l.t)}</li>`).join('')}</ul>` : ''}
      <span class="hint">Scroll or double-click to zoom, drag to move</span>`;
    $('.lbinfo').scrollTop = 0;
    last = list[idx]; mark(); apply();
  }
  const move = d => { idx = (idx + d + list.length) % list.length; show(); };

  function build() {
    lb = document.createElement('div');
    lb.className = 'lb'; lb.hidden = true;
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Image viewer');
    lb.innerHTML = `<div class="lbw"><div class="lbs"><img class="lbi" alt="" draggable="false"></div><aside class="lbinfo" aria-live="polite" tabindex="0"></aside></div>
      <div class="lbz"><button type="button" class="zo" aria-label="Zoom out">−</button><button type="button" class="zl" aria-label="Reset zoom">100%</button><button type="button" class="zi" aria-label="Zoom in">+</button></div>
      <button type="button" class="arw pv" aria-label="Previous image">←</button><button type="button" class="arw nx" aria-label="Next image">→</button><button type="button" class="arw x" aria-label="Close">✕</button>`;
    document.body.appendChild(lb);
    const st = $('.lbs');
    $('.x').onclick = close; $('.pv').onclick = () => move(-1); $('.nx').onclick = () => move(1);
    $('.zo').onclick = () => zoomTo(z - .5); $('.zi').onclick = () => zoomTo(z + .5); $('.zl').onclick = () => zoomTo(1);
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lbw')) close(); });
    lb.addEventListener('wheel', e => {
      if (e.target.closest('.lbinfo') && !e.ctrlKey) return;
      e.preventDefault();
      zoomTo(z * Math.exp(-e.deltaY * .0016), e.clientX, e.clientY);
    }, { passive: false });
    st.addEventListener('dblclick', e => zoomTo(z > 1 ? 1 : 2.5, e.clientX, e.clientY));
    const dist = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 }; };
    st.addEventListener('pointerdown', e => {
      st.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { const k = dist(); pinch = { d: k.d, z }; drag = null; }
      else if (pts.size === 1) drag = { sx: e.clientX, sy: e.clientY, x, y, z };
    });
    st.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size === 2) { const k = dist(); lb.classList.add('zd'); zoomTo(pinch.z * k.d / pinch.d, k.cx, k.cy); }
      else if (drag && z > 1) { lb.classList.add('zd'); x = drag.x + e.clientX - drag.sx; y = drag.y + e.clientY - drag.sy; apply(); }
    });
    const up = e => {
      if (!pts.delete(e.pointerId)) return;
      lb.classList.remove('zd');
      /* Glisser à un doigt, sans zoom : image suivante / précédente */
      if (drag && z === 1 && e.type === 'pointerup' && e.pointerType === 'touch') {
        const dx = e.clientX - drag.sx;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - drag.sy) * 1.5) { move(dx < 0 ? 1 : -1); return; }
      }
      drag = null;
      if (pts.size < 2) pinch = null;
      if (pts.size === 1) { const q = [...pts.values()][0]; drag = { sx: q.x, sy: q.y, x, y, z }; }
    };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      const k = e.key;
      if (k === 'Escape') close();
      else if (k === 'ArrowLeft') move(-1);
      else if (k === 'ArrowRight') move(1);
      else if (k === '+' || k === '=') zoomTo(z + .5);
      else if (k === '-') zoomTo(z - .5);
      else if (k === '0') zoomTo(1);
      else if (k === 'Tab') { /* Le focus reste dans la visionneuse */
        const f = [...lb.querySelectorAll('button:not(:disabled), [tabindex="0"]')], a = document.activeElement;
        if (!lb.contains(a) || (e.shiftKey ? a === f[0] : a === f[f.length - 1])) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
      }
    });
    addEventListener('resize', () => { if (!lb.hidden) apply(); });
  }
  const outside = () => [...document.body.children].filter(el => el !== lb && el.tagName !== 'SCRIPT');

  function openAt(i, btn) {
    if (!lb) build();
    /* Image de la galerie repliée : on navigue parmi les principales ; sinon parmi toutes */
    const all = !!btn.closest('.ga') || gallery[i].more;
    list = gallery.map((_, n) => n).filter(n => all || !gallery[n].more);
    idx = list.indexOf(i); opener = btn;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.paddingRight = Math.max(0, innerWidth - document.documentElement.clientWidth) + 'px';
    const v = document.getElementById('trailerVideo');
    resume = v && !v.paused ? v : null;
    v?.pause();
    root.querySelectorAll('iframe').forEach(f => f.src && f.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: '' }), '*'));
    lb.hidden = false;
    outside().forEach(el => { el.inert = true; });
    show();
    $('.x').focus({ preventScroll: true });
  }
  function close() {
    lb.hidden = true; token++;
    pts.clear(); drag = pinch = null;
    outside().forEach(el => { el.inert = false; });
    document.documentElement.style.overflow = ''; document.body.style.paddingRight = '';
    resume?.play().catch(() => {});
    const back = opener?.isConnected ? opener : root.querySelector(`[data-open="${last}"]`);
    back?.focus({ preventScroll: true });
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-open]');
    if (b) openAt(+b.dataset.open, b);
  });
})();
