/* ============================================================
   works.js : page Works (nouveau design). Données : data.js
   ============================================================ */
(function () {
  const grid = document.getElementById('wGrid');
  if (!grid) return;
  const { esc, light, imgTag, calm } = UI;
  const btns = [...document.querySelectorAll('.flt button')];
  const title = document.getElementById('wTitle'), count = document.getElementById('wCount');
  /* Titre affiché selon le filtre ← MODIFIABLE */
  const TITLES = { all: 'All', personal: 'Personal', school: 'School', gamejam: 'Game Jam' };
  const COLOR = { personal: 'c1', school: 'c2', gamejam: 'c3' };
  let cur = null, timer = 0;

  /* La première image est visible tout de suite, les autres se chargent en arrivant dessus */
  const card = (p, i) => `<a class="wk" href="project.html?id=${p.id}" style="--i:${i}">
    <span class="wim">${imgTag(light(p.mainImageSlug), p.mainImageSlug, '', `${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" width="1600" height="900"`)}
      <span class="chips"><span class="chip ${COLOR[p.category] || ''}">${esc(p.categoryLabel)}</span>${p.wip ? '<span class="chip wip">Work in progress</span>' : ''}</span></span>
    <span class="wtx">
      <span class="wmeta">${esc(p.year)} · ${esc(p.engineName || 'Unreal Engine 5')}</span>
      <span class="wnm">${esc(p.name)}</span>
      <span class="wsd">${esc(p.factLine ? p.factLine.filter(f => f !== 'Unreal Engine 5').join(' · ') : p.shortDesc)}</span>
      <span class="wfc">${(p.focus || []).slice(0, 4).map(f => `<span>${esc(f)}</span>`).join('')}</span>
      <span class="wgo">View project <span class="ar" aria-hidden="true">→</span></span>
    </span></a>`;

  function draw(cat) {
    const list = getProjectsByCategory(cat);
    /* Vue complète : la première carte prend deux colonnes (met FTJ en avant, remplit la grille) */
    grid.className = 'wgrid' + (cat === 'all' ? ' lead' : '');
    grid.innerHTML = list.map(card).join('');
    title.textContent = TITLES[cat];
    count.textContent = `${list.length} project${list.length > 1 ? 's' : ''}`;
  }
  function pick(cat, first) {
    if (cat === cur) return;
    cur = cat;
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === cat));
    clearTimeout(timer);
    if (first) { draw(cat); return; }
    /* Le filtre reste dans l'adresse : retour arrière et F5 le retrouvent */
    history.replaceState(null, '', cat === 'all' ? location.pathname : `?cat=${cat}`);
    grid.classList.add('out');
    timer = setTimeout(() => draw(cat), calm() ? 0 : 220);
  }
  btns.forEach(b => {
    const n = b.dataset.cat === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.category === b.dataset.cat).length;
    b.insertAdjacentHTML('beforeend', ` <span class="n">${n}</span>`);
    b.addEventListener('click', () => pick(b.dataset.cat));
  });
  const asked = new URLSearchParams(location.search).get('cat');
  pick(btns.some(b => b.dataset.cat === asked) ? asked : 'all', true);
})();
