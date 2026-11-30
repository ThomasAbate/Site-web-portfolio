/* ============================================================
   ui.js : outils partagés par les pages du nouveau design
   (chargé après data.js et app.js, avant project.js / works.js)
   ============================================================ */
const UI = {
  esc: s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
  calm: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  /* Version légère : picture/x/nom.png -> picture/web/x/nom.webp */
  light: slug => encodeURI(slug.replace(/^picture\//, 'picture/web/').replace(/\.[^.]+$/, '.webp')),
  imgTag: (src, full, alt, extra = '') => `<img src="${UI.esc(src)}" data-full="${UI.esc(encodeURI(full))}" alt="${UI.esc(alt)}" ${extra}>`,
};

/* Si la version légère d'une image manque, on affiche l'originale */
document.addEventListener('error', e => {
  const im = e.target;
  if (im.tagName === 'IMG' && im.dataset.full) { im.src = im.dataset.full; delete im.dataset.full; }
}, true);

/* Copier l'adresse. Le message n'apparaît que si la copie a vraiment réussi. */
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
  catch { b.textContent = b.dataset.copy; return; }
  setTimeout(() => { b.textContent = 'Copy email'; }, 1800);
}));

/* Petite explosion au clic : touches de manette */
document.addEventListener('click', e => {
  if (UI.calm() || !e.clientX || !e.target.closest('a, button, .chip') || e.target.closest('.col.lk, .lb')) return;
  const s = document.createElement('span');
  s.className = 'burst';
  s.setAttribute('aria-hidden', 'true');
  s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`;
  s.innerHTML = '<b></b>' + [['tri', -34, -30, 'M12 3.5 22 20.5H2Z'], ['cir', 36, -26, 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18Z'], ['squ', -26, 34, 'M4 4H20V20H4Z'], ['cro', 30, 32, 'M4 4 20 20M20 4 4 20']]
    .map(([k, x, y, d]) => `<svg class="pad-${k}" viewBox="0 0 24 24" style="--dx:${x}px;--dy:${y}px"><path d="${d}"/></svg>`).join('');
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
});

/* Lien vers une section de la page : elle s'allume à l'arrivée */
const lightUp = h => {
  const el = h.length > 1 && document.getElementById(h.slice(1));
  if (!el || !el.matches('.card')) return;
  el.classList.remove('hit');
  setTimeout(() => el.classList.add('hit'), 600);
  setTimeout(() => el.classList.remove('hit'), 2200);
};
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) lightUp(a.hash); });
if (location.hash) lightUp(location.hash);

/* Le portrait s'incline vers la souris */
document.querySelectorAll('.aph').forEach(a => {
  a.addEventListener('mousemove', e => {
    if (UI.calm()) return;
    const r = a.getBoundingClientRect();
    a.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 10).toFixed(1) + 'deg');
    a.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 12).toFixed(1) + 'deg');
  });
  a.addEventListener('mouseleave', () => { a.style.removeProperty('--rx'); a.style.removeProperty('--ry'); });
});

/* Fond du site : des touches de manette dérivent, tournent, puis disparaissent.
   ← MODIFIABLE : BG.opacity = visibilité, BG.every = une nouvelle toutes les x ms */
(function () {
  const BG = { opacity: .2, every: 700, life: [5000, 8000], size: [14, 30] };
  const P = { tri: 'M12 3.5 22 20.5H2Z', cir: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18Z', cro: 'M4 4 20 20M20 4 4 20', squ: 'M4 4H20V20H4Z' };
  if (UI.calm() || !document.body.animate) return;
  const box = document.createElement('div'), keys = Object.keys(P), rnd = (a, b) => a + Math.random() * (b - a);
  box.className = 'bgp';
  box.setAttribute('aria-hidden', 'true');
  document.body.prepend(box);
  let n = 0;
  const spawn = () => {
    if (document.hidden || UI.calm() || document.documentElement.classList.contains('intro')) return;
    const k = keys[n++ % 4], w = innerWidth, size = rnd(...BG.size);
    /* 2 sur 3 naissent dans les marges, là où le fond est toujours visible */
    const side = Math.max(24, w * .05), where = n % 3;
    const x = where === 0 ? rnd(0, w) : where === 1 ? rnd(0, side) : w - rnd(0, side);
    box.insertAdjacentHTML('beforeend', `<svg class="pad-${k}" viewBox="0 0 24 24" style="width:${size}px;left:${x - size / 2}px;top:${rnd(5, 95)}%"><path d="${P[k]}"/></svg>`);
    const s = box.lastElementChild, r = rnd(0, 360), turn = rnd(90, 220) * (Math.random() < .5 ? -1 : 1);
    const dx = rnd(-26, 26), dy = rnd(-150, -60);
    const at = (t, o) => ({ offset: t, opacity: o, transform: `translate(${dx * t}px,${dy * t}px) rotate(${r + turn * t}deg)` });
    s.animate([at(0, 0), at(.25, BG.opacity), at(.7, BG.opacity), at(1, 0)], { duration: rnd(...BG.life) }).onfinish = () => s.remove();
  };
  for (let i = 0; i < 4; i++) spawn();
  setInterval(spawn, BG.every);
})();

/* Menu : devient une barre flottante dès qu'on descend */
(function () {
  const top = document.querySelector('.top');
  if (!top) return;
  const set = () => top.classList.toggle('on', scrollY > 30);
  addEventListener('scroll', set, { passive: true });
  set();
})();
