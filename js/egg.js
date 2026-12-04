/* ============================================================
   egg.js : easter egg
   7 clics sur "Montpellier, France" (carte Location, page About) = traînée de
   touches de manette derrière la souris ou le doigt.
   Elle reste active d'une page à l'autre (sessionStorage),
   mais disparaît si le visiteur actualise la page.
   ============================================================ */
(function () {
  var KEY = 'ta-egg';
  var P = ['tri|M12 3.5 22 20.5H2Z', 'cir|M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18Z', 'cro|M4 4 20 20M20 4 4 20', 'squ|M4 4H20V20H4Z'];
  var C = { tri: '127,211,160', cir: '255,138,155', cro: '143,168,255', squ: '227,154,232' };
  var on = false, k = 0;

  /* Actualisation de la page = on oublie l'easter egg */
  try {
    var nav = performance.getEntriesByType('navigation')[0];
    if (nav && nav.type === 'reload') sessionStorage.removeItem(KEY);
    if (sessionStorage.getItem(KEY)) start();
  } catch (e) {}

  /* Activation : 7 clics À LA SUITE sur la localisation (page About uniquement).
     Plus de 0,7 s entre deux clics = le compteur repart à zéro, pour que des clics
     éparpillés (ex. sélectionner le texte) ne finissent pas par l'activer. */
  var el = document.getElementById('egg'), n = 0, lastClick = 0;
  if (el) {
    el.style.cursor = 'default';
    el.addEventListener('click', function () {
      var now = performance.now();
      if (now - lastClick > 700) n = 0;
      lastClick = now;
      if (on || ++n !== 7) return;
      feedback(el);
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      start();
    });
  }

  /* Feedback : le texte pulse, les 4 touches jaillissent et un petit message monte */
  function feedback(el) {
    el.style.display = 'inline-block';
    el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }], { duration: 400 });
    var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (var i = 0; i < 12; i++) {
      var p = P[i % 4].split('|'), b = document.createElement('div'), a = i / 12 * Math.PI * 2, dist = 70 + Math.random() * 40;
      b.setAttribute('aria-hidden', 'true');
      b.innerHTML = '<svg class="pad-' + p[0] + '" viewBox="0 0 24 24" width="20" height="20"><path d="' + p[1] + '"/></svg>';
      b.style.cssText = 'position:fixed;left:' + (cx - 10) + 'px;top:' + (cy - 10) + 'px;pointer-events:none;z-index:200';
      document.body.appendChild(b);
      b.animate([{ opacity: 1, transform: 'translate(0,0) scale(.5)' }, { opacity: 0, transform: 'translate(' + Math.cos(a) * dist + 'px,' + Math.sin(a) * dist + 'px) scale(1.1) rotate(180deg)' }], { duration: 800, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = function () { this.effect.target.remove(); };
    }
    var m = document.createElement('div');
    m.setAttribute('role', 'status');
    m.textContent = 'Combo unlocked!';
    m.style.cssText = 'position:fixed;left:' + cx + 'px;top:' + (r.top - 14) + 'px;translate:-50% -100%;pointer-events:none;z-index:201;font:600 15px Inter,sans-serif;color:#FFFBED;background:#1E1A2E;border:1px solid rgba(185,168,255,.5);border-radius:999px;padding:6px 14px;white-space:nowrap';
    document.body.appendChild(m);
    m.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)', offset: .15 }, { opacity: 1, transform: 'translateY(-6px)', offset: .8 }, { opacity: 0, transform: 'translateY(-14px)' }], { duration: 1800, easing: 'ease-out' }).onfinish = function () { m.remove(); };
  }

  /* Traînée : une touche tous les ~26 px parcourus. Chaque touche apparaît en "pop",
     garde un peu de l'élan du curseur, flotte vers le haut en tournant, puis s'éteint en douceur. */
  function start() {
    if (on) return;
    on = true;
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var live = [], px = null, py = 0, vx = 0, vy = 0, acc = 0, raf = 0, prev = 0;
    function spawn(x, y, nx, ny) {
      /* Tailles variées : 6 à 12 px, ~14 px max au rebond */
      var p = P[k++ % 4].split('|'), s = 6 + Math.pow(Math.random(), 2) * 6, d = document.createElement('div');
      d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<svg class="pad-' + p[0] + '" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" style="display:block;stroke-width:2.4;filter:drop-shadow(0 0 6px rgba(' + C[p[0]] + ',.85))"><path d="' + p[1] + '"/></svg>';
      d.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:200;will-change:transform,opacity';
      document.body.appendChild(d);
      /* Décalage sur le côté du trajet : côté et distance au hasard */
      var side = (Math.random() * 2 - 1) * 22; /* ← MODIFIABLE : entre -22 et +22 px */
      x += nx * side; y += ny * side;
      live.push({ d: d, x: x - s / 2, y: y - s / 2, vx: vx * .12 + (Math.random() - .5) * .6, vy: vy * .12 - .4 - Math.random() * .5,
        r: Math.random() * 360, vr: (Math.random() - .5) * 9, t: 0, life: 900 + Math.random() * 450 });
      /* Trop de touches à l'écran : on retire la plus ancienne au lieu de bloquer la traînée */
      for (var o = 0, alive = 0; o < live.length; o++) if (live[o].kill === undefined) alive++;
      for (o = 0; alive > 45 && o < live.length; o++) if (live[o].kill === undefined) { live[o].kill = live[o].t; alive--; }
      if (!raf) raf = requestAnimationFrame(step);
    }
    function step(now) {
      var dt = Math.min(32, now - (prev || now)); prev = now;
      live = live.filter(function (q) {
        q.t += dt;
        var u = q.t / q.life;
        /* Touche en trop : fondu rapide (180 ms) au lieu de disparaître d'un coup */
        var fade = q.kill === undefined ? 1 : 1 - (q.t - q.kill) / 180;
        if (u >= 1 || fade <= 0) { q.d.remove(); return false; }
        q.vy -= .004 * dt; q.vx *= .985; q.vy *= .985;
        q.x += q.vx * dt / 16; q.y += q.vy * dt / 16; q.r += q.vr * dt / 16;
        var pop = u < .12 ? .4 + u / .12 * .75 : 1.15 - (u - .12) * .55; /* apparaît, rebondit, puis rétrécit */
        q.d.style.transform = 'translate(' + q.x + 'px,' + q.y + 'px) rotate(' + q.r + 'deg) scale(' + pop + ')';
        q.d.style.opacity = (u < .6 ? 1 : 1 - (u - .6) / .4) * fade;
        return true;
      });
      raf = live.length ? requestAnimationFrame(step) : 0;
      if (!raf) prev = 0;
    }
    /* Souris : pointermove. Doigt : touchmove, car le défilement de la page coupe les pointermove */
    addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') move(e.clientX, e.clientY); });
    addEventListener('touchstart', function () { px = null; }, { passive: true });
    addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) move(t.clientX, t.clientY); }, { passive: true });
    function move(cx, cy) {
      if (px === null) { px = cx; py = cy; return; }
      var dx = cx - px, dy = cy - py, dist = Math.hypot(dx, dy);
      /* Élan hérité limité : un aller-retour très rapide ne projette plus les touches au loin */
      var lim = 14, sp = dist > lim ? lim / dist : 1;
      vx = dx * sp; vy = dy * sp; acc += dist;
      var gap = calm ? 60 : 26;
      /* Au plus 4 touches par mouvement, réparties sur tout le trajet */
      var cnt = Math.min(4, Math.floor(acc / gap));
      for (var j = 1; j <= cnt; j++) {
        var f = j / cnt;
        spawn(px + dx * f, py + dy * f, -dy / (dist || 1), dx / (dist || 1));
      }
      acc = cnt === 4 ? 0 : acc - cnt * gap;
      px = cx; py = cy;
    }
  }
})();
