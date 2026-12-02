/* ============================================================
   home.js : accueil (nouveau design)
   1. Cartes projets   2. Reel   3. Intro
   ============================================================ */
(function () {
  const wrap = document.getElementById('hStack');
  if (!wrap) return;
  const { esc, light, imgTag } = UI;

  /* ── 1. CARTES PROJETS (homeFeatured + homeShots dans data.js) ── */
  const big = slug => encodeURI('picture/web/home/' + slug.split('/').pop().replace(/\.[^.]+$/, '.webp'));
  const COLORS = ['c1', 'c2', 'c3'];
  wrap.innerHTML = getHomeFeatured().map((p, n) => {
    const shots = [{ src: light(p.mainImageSlug), slug: p.mainImageSlug, cap: '' }].concat((p.homeShots || []).map(s => {
      const g = p.gallery.find(x => x.slug === s) || { title: '' };
      return { src: big(s), slug: s, cap: g.title.replace(/ – /g, ' · '), alt: g.alt };
    }));
    const url = `project.html?id=${p.id}`;
    return `<article class="card stack${n % 2 ? ' rev' : ''}" style="top:${96 + n * 28}px">
      <div class="blobs" aria-hidden="true"><i style="${n % 2 ? 'right:-100px;background:rgba(var(--blob2),.3)' : 'left:-100px'};top:40px"></i></div>
      <div class="st-t">
        <span class="st-k">${String(n + 1).padStart(2, '0')} · ${esc(p.categoryLabel)} · ${esc(p.year)} · ${esc(p.engineName || 'Unreal Engine 5')}</span>
        <h3>${esc(p.name)}</h3>
        ${p.factLine ? `<p class="st-f">${esc(p.factLine.filter(f => f !== 'Unreal Engine 5').join(' · '))}</p>` : ''}
        <p class="st-p">${esc(p.factLine ? p.intro : p.shortDesc)}</p>
        <div class="chips">${p.wip ? '<span class="chip wip">Work in progress</span>' : ''}${(p.focus || []).map((f, i) => `<span class="chip ${COLORS[i % 3]}">${esc(f)}</span>`).join('')}</div>
        <div class="st-a"><a class="btn" href="${url}">View project <span class="ar" aria-hidden="true">→</span></a>${p.steamURL ? `<a class="ghost" href="${esc(p.steamURL)}" target="_blank" rel="noopener"><i class="pf" style="-webkit-mask-image:url(picture/icons-steam.png);mask-image:url(picture/icons-steam.png)" aria-hidden="true"></i>Steam</a>` : ''}</div>
      </div>
      <div class="col">
        <a class="t main" href="${url}" aria-label="View ${esc(p.name)}">${shots.map((s, i) => `<span class="lay${i ? '' : ' on'}">${imgTag(s.src, s.slug, '', 'loading="lazy" decoding="async"')}${s.cap ? `<span class="cap">${esc(s.cap)}</span>` : ''}</span>`).join('')}</a>
        <div class="side-t">${shots.slice(1).map((s, i) => `<button type="button" class="t" data-k="${i + 1}" aria-label="Preview: ${esc(s.cap)}">${imgTag(s.src, s.slug, '', 'loading="lazy" decoding="async"')}</button>`).join('')}</div>
      </div></article>`;
  }).join('');

  /* Part d'un élément cachée par les cartes empilées au-dessus (0 à 1) */
  const hidden = el => {
    const r = el.getBoundingClientRect();
    let top = Infinity;
    for (let c = el.closest('.stack').nextElementSibling; c; c = c.nextElementSibling) top = Math.min(top, c.getBoundingClientRect().top);
    return r.height && top < Infinity ? Math.max(0, r.bottom - Math.max(r.top, top)) / r.height : 0;
  };
  wrap.querySelectorAll('.col').forEach(col => {
    const lays = col.querySelectorAll('.lay'), btns = col.querySelectorAll('.side-t .t');
    const show = k => { lays.forEach((l, i) => l.classList.toggle('on', i === k)); btns.forEach((b, i) => b.classList.toggle('on', i + 1 === k)); };
    /* Sécurité : une carte recouverte par la suivante ne réagit plus */
    const locked = t => { const lk = hidden(col) > .35 || (t && hidden(t) > .5); col.classList.toggle('lk', !!lk); return lk; };
    col.addEventListener('mousemove', e => { if (locked(e.target.closest('.t'))) show(0); });
    col.addEventListener('mouseleave', () => { show(0); col.classList.remove('lk'); });
    btns.forEach(b => {
      const on = () => { if (!locked(b)) show(+b.dataset.k); };
      b.addEventListener('mouseenter', on); b.addEventListener('focus', on); b.addEventListener('click', on);
    });
  });

  /* ── 2. REEL ← MODIFIABLE : identifiant YouTube ─────────── */
  const REEL = 'e88P-_075KE';
  const dlg = document.getElementById('reelDlg');
  document.getElementById('reel').addEventListener('click', () => {
    dlg.querySelector('div').innerHTML = `<iframe title="Thomas Abate Demo Reel" src="https://www.youtube-nocookie.com/embed/${REEL}?rel=0&color=white&autoplay=1" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
  });
  dlg.addEventListener('click', e => { if (!e.target.closest('iframe')) dlg.close(); });
  dlg.addEventListener('close', () => { dlg.querySelector('div').innerHTML = ''; document.documentElement.style.overflow = ''; });

  /* ── 3. INTRO : barre, "Press any key", puis le nom vole vers le titre ── */
  const html = document.documentElement, ld = document.getElementById('ld');
  if (!html.classList.contains('intro')) { ld.remove(); return; }
  const slot = ld.querySelector('.lslot'), touch = matchMedia('(hover: none) and (pointer: coarse)').matches;
  let stage = 'load', queued = false;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const press = () => {
    if (stage === 'load') { queued = true; slot.classList.add('q'); }
    else if (stage === 'prompt') go();
  };
  const onKey = e => { if (!e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); press(); } };
  const onMove = e => { if (e.cancelable) e.preventDefault(); press(); };
  addEventListener('keydown', onKey);
  addEventListener('wheel', onMove, { passive: false });
  addEventListener('touchmove', onMove, { passive: false });
  ld.addEventListener('click', press);

  const t0 = performance.now();
  (function tick() {
    if (stage !== 'load') return;
    const k = Math.max(0, Math.min(1, (performance.now() - t0 - 600) / 1400));
    slot.textContent = String(Math.round((1 - Math.pow(1 - k, 3)) * 100)).padStart(3, '0') + '%';
    requestAnimationFrame(tick);
  })();
  setTimeout(() => {
    if (queued) { slot.textContent = '100%'; go(); return; }
    stage = 'prompt';
    slot.textContent = touch ? 'Tap to continue' : 'Press any key';
    slot.classList.add('prompt');
    setTimeout(() => { if (stage === 'prompt') go(); }, 3500); /* sans action, on continue seul */
  }, 2000);

  async function go() {
    stage = 'go';
    slot.classList.remove('prompt'); slot.classList.add('go');
    await wait(300);
    await Promise.race([document.fonts?.ready, wait(600)]);
    scrollTo(0, 0);
    const hn = document.querySelector('.hn'), cs = getComputedStyle(hn), ln = ld.querySelector('.lname');
    const scale = parseFloat(getComputedStyle(ln).fontSize) / parseFloat(cs.fontSize);
    const jobs = [...hn.querySelectorAll('span')].map((to, i) => {
      const a = ln.querySelectorAll('.lw')[i].getBoundingClientRect(), b = to.getBoundingClientRect();
      const c = document.createElement('div');
      c.setAttribute('aria-hidden', 'true');
      c.textContent = to.textContent;
      /* Le titre mobile occupe toute la ligne : on vise son texte, pas son bloc */
      const r = document.createRange(); r.selectNodeContents(to);
      c.style.cssText = `position:fixed;left:0;top:0;z-index:110;pointer-events:none;white-space:nowrap;transform-origin:0 0;will-change:transform;font:${cs.fontWeight} ${cs.fontSize}/1 ${cs.fontFamily};letter-spacing:${cs.letterSpacing};color:${i ? '#B9A8FF' : '#FFFBED'};transform:translate(${a.left}px,${a.top}px) scale(${scale})`;
      document.body.appendChild(c);
      return { c, x: r.getBoundingClientRect().left, y: b.top, i };
    });
    ld.classList.add('fly');
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    jobs.forEach(({ c, x, y, i }) => {
      c.style.transition = `transform .95s ${i ? 0 : .07}s cubic-bezier(.65,0,.35,1), color .95s ease`;
      c.style.transform = `translate(${x}px,${y}px)`; c.style.color = '#FFFBED';
    });
    await wait(1080);
    removeEventListener('keydown', onKey); removeEventListener('wheel', onMove); removeEventListener('touchmove', onMove);
    html.classList.remove('intro');
    ld.remove();
    jobs.forEach(({ c }) => { c.style.transition = 'opacity .3s ease'; c.style.opacity = '0'; });
    setTimeout(() => jobs.forEach(({ c }) => c.remove()), 350);
  }
})();
