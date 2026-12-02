/* ============================================================
   analysis-figs.js : schémas des analyses (fenêtre de la page About)
   Utilisés par un bloc de js/analyses.js qui porte fig: 'nom'.
   Images : picture/balatro/    Style : css/analysis-figs.css
   ============================================================ */
const ANALYSIS_FIGS = (function () {
  const { esc } = UI;
  /* Change ce numéro quand tu remplaces une image */
  const V = '?v=5';
  const DIR = 'picture/balatro/';
  const lab = t => `<span class="lab">${esc(t)}</span>`;
  const fig = (html, title) => `<div class="gf-fig">${title ? lab(title) : ''}${html}</div>`;
  const pics = (v, up) => { const a = [].concat(v || []); return a.length ? `<span class="gf-ims${a.length > 1 ? ' gf-stk' : ''}">${a.map(s => `<img src="${esc(s)}" alt="">`).join('')}${up ? '<b class="gf-upb" aria-hidden="true">↗</b>' : ''}</span>` : ''; };
  /* Escalier des intérêts : $0 à $120 tenus, $0 à $20 d'intérêts. c peut être décimal pendant l'animation */
  const cx = v => +(40 + v * 2.9).toFixed(1), cy = v => +(170 - v * 7).toFixed(1);
  const capPaths = c => {
    const st = `M${cx(0)} ${cy(0)}` + Array.from({ length: 20 }, (_, k) => `H${cx((k + 1) * 5)}V${cy(Math.min(k + 1, c))}`).join('') + `H${cx(120)}`;
    return { st, fi: `${st}V${cy(0)}Z`, cu: `M${cx(c * 5)} ${cy(0)}V${cy(c)}`, cx: cx(c * 5), cy: cy(c) };
  };
  const arrow = '<svg class="gf-ar" aria-hidden="true" viewBox="0 0 40 16"><path d="M1 8H36M30 2l7 6-7 6"/></svg>';

  /* ── Scènes du bento : x, y et largeur sur un cadre de 320 × 180 ── */
  const ROUND = ['small', 'big', 'hook', 'ox', 'wall', 'psychic', 'plant', 'serpent', 'fish', 'tooth', 'heart', 'coin'];
  const pic = (n, x, y, w, a, c) => `<span class="gf-as ${ROUND.includes(n) ? 'gf-round' : n.startsWith('stake-') ? 'gf-px' : 'gf-card'} ${c || ''}" style="left:${(x / 3.2).toFixed(2)}%;top:${(y / 1.8).toFixed(2)}%;width:${(w / 3.2).toFixed(2)}%;--a:${a || 0}deg"><img src="${DIR}${n}.png${V}" alt=""></span>`;
  const lines = s => `<svg class="gf-ln" viewBox="0 0 320 180" aria-hidden="true">${s}</svg>`;
  const step = x => `<path d="M${x} 86h14m-5-5l5 5-5 5"/>`;
  /* Un groupe réagit d'un bloc au survol. Chaque élément : [image, x, y, largeur, angle, classe] */
  const group = (...items) => {
    const box = items.map(([n, x, y, w]) => { const h = w * (ROUND.includes(n) || n.startsWith('stake-') ? 1 : 1.37); return [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; });
    const l = Math.min(...box.map(b => b[0])), t = Math.min(...box.map(b => b[1])), r = Math.max(...box.map(b => b[2])), d = Math.max(...box.map(b => b[3]));
    const px = v => (v / 3.2).toFixed(2) + '%', py = v => (v / 1.8).toFixed(2) + '%';
    return `<span class="gf-g" style="transform-origin:${px((l + r) / 2)} ${py((t + d) / 2)};--hit:${py(t)} ${px(320 - r)} ${py(180 - d)} ${px(l)}">${items.map(a => pic(...a)).join('')}</span>`;
  };
  const SCENES = {
    core: () => {
      const hand = ['4s', '10h', 'jh', 'qh', 'kh', 'ah', '7c', '9d'].map((n, i) => {
        const up = i > 0 && i < 6;
        return [n, 28 + i * 38, (up ? 78 : 112) + Math.abs(i - 3.5) * 2.6, 62, Math.round((i - 3.5) * 4.5), up ? 'gf-up' : 'gf-dim'];
      });
      return group(hand[0]) + group(...hand.slice(1, 6)) + group(...hand.slice(6));
    },
    secondary: () => lines(`<g stroke="#B9C8FF">${step(66)}${step(150)}${step(219)}<path d="M282 140q0 28-34 28H70q-38 0-38-40m-7 9l7-10 7 10"/></g>`)
      + group(['small', 32, 86, 58])
      + group(...['qh', 'kh', 'ah'].map((n, i) => [n, 100 + i * 16, 88 + Math.abs(i - 1) * 3, 40, (i - 1) * 12]))
      + group(['coin', 184, 98, 30], ['coin', 200, 86, 30], ['coin', 188, 70, 30])
      + group(['earth', 256, 88, 42, -10], ['magician', 278, 86, 42], ['joker', 298, 90, 44, 10]),
    ante: () => lines('<path stroke="#F2A0B4" stroke-dasharray="2 8" d="M50 96H250"/>') + group(['small', 48, 96, 74]) + group(['big', 146, 96, 88]) + group(['wall', 260, 96, 112]),
    run: () => lines('<path stroke="#E9A23B" d="M24 152A136 124 0 0 1 296 152"/>')
      + ['hook', 'fish', 'tooth', 'plant', 'serpent', 'ox', 'psychic', 'heart'].map((n, i) => { const t = Math.PI + i * Math.PI / 7; return group([n, 160 + 136 * Math.cos(t), 152 + 124 * Math.sin(t), n === 'heart' ? 56 : 44]); }).join('')
      + group(...['joker', 'jester', 'mime', 'gros', 'king'].map((n, i) => [n, 98 + i * 31, 132 + Math.abs(i - 2) * 3, 48, (i - 2) * 7])),
    meta: () => group(['locked', 52, 90, 82])
      + group(...['white', 'red', 'green', 'black', 'blue', 'purple', 'orange', 'gold'].map((n, i) => ['stake-' + n, 160, 134 - i * 13, 62]))
      + group(...['joker', 'blue', 'earth', 'king'].map((n, i) => [n, 240 + i % 2 * 52, 48 + (i >> 1) * 78, 48])),
  };

  return {
    /* Une carte illustrée par boucle, de la plus courte à la plus longue */
    bento: b => `<div class="gf-bento">${b.rings.slice().reverse().map((r, i) => `<div class="gf-b gf-b${i}"><div class="gf-sc" aria-hidden="true">${SCENES[r.scene] ? SCENES[r.scene]() : ''}</div><div class="gf-bt"><div class="gf-bh"><h4>${esc(r.name)}</h4><span class="gf-chip">${esc(r.duration)}</span></div><p>${esc(r.content)}</p><p class="gf-kd">${esc(r.decision)}</p></div></div>`).join('')}</div>`,

    capPaths: c => capPaths(c),

    /* D'où vient l'argent, où il part, puis l'escalier des intérêts */
    flow: b => {
      /* Même échelle pour tous les plafonds : $0 à $120 tenus, $0 à $20 d'intérêts */
      const x = v => +(40 + v * 2.9).toFixed(1), y = v => +(170 - v * 7).toFixed(1);
      const caps = b.caps.map(c => +c[1].replace(/\D/g, ''));
      const step = c => `M${x(0)} ${y(0)}` + Array.from({ length: c }, (_, k) => `H${x((k + 1) * 5)}V${y(k + 1)}`).join('') + `H${x(120)}`;
      return fig(`<div class="gf-flow"><div class="gf-col">${b.cards.map((c, i) => `<div class="gf-n${i === 2 ? ' gf-save' : ''}"><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div>`).join('')}</div>${arrow}<div class="gf-pot"><img src="${DIR}coin.png${V}" alt="">${lab('Money')}</div>${arrow}<div class="gf-col">${b.out.map((o, i) => `<div class="gf-n ${i ? 'gf-save' : 'gf-spend'}"><h4>${esc(o[0])}</h4><p>${esc(o[1])}</p></div>`).join('')}</div></div>`)
        + fig(`<svg class="gf-ch gf-int" viewBox="0 0 400 200" role="img" aria-label="Interest by money held, by cap: ${esc(b.caps.map(c => c[0] + ' ' + c[1]).join(', '))}"><path class="gf-gr" d="${[0, 5, 10, 15, 20].map(v => `M40 ${y(v)}H${x(120)}`).join('')}"/>${[0, 5, 10, 15, 20].map(v => `<text x="32" y="${y(v) + 4}" text-anchor="end">$${v}</text>`).join('')}${[0, 25, 50, 75, 100].map(v => `<text x="${x(v)}" y="192" text-anchor="middle">$${v}</text>`).join('')}${caps.map((c, i) => `<path class="gf-gh" d="${step(c)}"/>`).join('')}${(p => `<g class="gf-cap on" data-caps="${caps.join(',')}" data-now="${caps[0]}"><path class="gf-fi" d="${p.fi}"/><path class="gf-cu" d="${p.cu}"/><path class="gf-st" pathLength="1" d="${p.st}"/><circle cx="${p.cx}" cy="${p.cy}" r="4.5"/><text class="gf-hi" x="${x(120)}" y="${p.cy - 9}" text-anchor="end">cap: ${esc(b.caps[0][1])}</text></g>`)(capPaths(caps[0]))}</svg><div class="gf-caps">${b.caps.map((c, i) => `<button type="button" data-cap="${i}" aria-pressed="${!i}"><img${i ? '' : ' class="gf-c"'} src="${DIR}${['coin', 'seed-money', 'money-tree'][i]}.png${V}" alt=""><span>${lab(c[0])}<b>${esc(c[1])}</b><em>reached at ${esc(c[2])}</em></span></button>`).join('')}</div>`, 'Interest per money held');
    },

    versus: b => fig(`<div class="gf-vs"><div>${lab(b.sides[0][0])}<b>${esc(b.sides[0][1])}</b></div><svg class="gf-ar gf-ar2" aria-hidden="true" viewBox="0 0 90 16"><path d="M3 8H87M9 2 2 8l7 6M81 2l7 6-7 6"/></svg><div>${lab(b.sides[1][0])}<b>${esc(b.sides[1][1])}</b></div></div>`),

    shelf: b => fig(`<div class="gf-shelf">${b.areas.map((a, i) => `<div><span class="gf-pk" aria-hidden="true">${[['voucher'], ['pack-arcana', 'pack-celestial', 'pack-buffoon'], ['joker', 'earth']][i].map(n => `<img src="${DIR}${n}.png${V}" alt="">`).join('')}</span><b>${esc(a[0])}</b>${a[1] ? `<p>${esc(a[1])}</p>` : ''}</div>`).join('')}</div>`, 'Three areas'),

    types: b => fig(`<div class="gf-types">${b.table.slice(1).map((r, i) => `<div><img src="${DIR}${['joker', 'magician', 'earth', 'aura'][i]}.png${V}" alt=""><h4>${esc(r[0])}</h4>${lab(b.targets[i])}<p>${esc(r[1])}</p><span class="gf-chip">${esc(r[2])}</span></div>`).join('')}</div>`, 'What each card changes'),

    ante: b => fig(`<div class="gf-ante"><div><img src="${DIR}small.png${V}" alt=""><b>Small Blind</b><span>×1</span></div><i></i><div><img src="${DIR}big.png${V}" alt=""><b>Big Blind</b><span>×1.5</span></div><i></i><div><img src="${DIR}wall.png${V}" alt=""><b>Boss</b><span>×2</span></div><svg aria-hidden="true" viewBox="0 0 800 90" preserveAspectRatio="none"><path d="M60 88C120 -20 640 -20 730 70"/></svg><em>revealed at the start of the Ante</em></div>
      <div class="gf-two">${b.cards.map((c, i) => `<div class="gf-way${i ? ' gf-skip' : ''}"><h4>${esc(c.title)}</h4>${c.rows.map(r => `<div class="ga-row">${lab(r[0])}<p>${esc(r[1])}</p></div>`).join('')}</div>`).join('')}</div>`),

    curve: b => {
      const X = b.data.map((_, i) => 70 + i * 690 / (b.data.length - 1)), Y = b.data.map(d => 230 - d[1] / 1000);
      const p = `M${X[0]} ${Y[0]}` + X.slice(1).map((x, i) => `C${X[i] + 115} ${Y[i]} ${x - 115} ${Y[i + 1]} ${x} ${Y[i + 1]}`).join('');
      return fig(`<svg class="gf-ch" viewBox="0 0 830 275" role="img" aria-label="${esc(b.data.map(d => d[0] + ': ' + d[1].toLocaleString('en-US')).join(', '))}"><defs><linearGradient id="gfG" x1="0" x2="1"><stop stop-color="#D07EE0"/><stop offset="1" stop-color="#7E9BFF"/></linearGradient></defs><path class="gf-gr" d="M30 230H810M30 130H810M30 30H810"/><path d="${p}V230H70Z" fill="rgba(150,110,255,.14)"/><path d="${p}" fill="none" stroke="url(#gfG)" stroke-width="4"/>${b.data.map((d, i) => `<g class="gf-pt"><circle cx="${X[i]}" cy="${Y[i]}" r="30" fill="transparent"/><circle class="gf-dot" cx="${X[i]}" cy="${Y[i]}" r="7" fill="#FFFBED"/><text class="gf-v" x="${X[i]}" y="${Y[i] - 18}" text-anchor="middle">${d[1].toLocaleString('en-US')}</text><text x="${X[i]}" y="262" text-anchor="middle">${esc(d[0])}</text></g>`).join('')}</svg>`, b.bars);
    },

    /* Escalier : un clic montre les effets cumulés jusqu'à ce niveau */
    stair: b => fig(`<div class="gf-stair">${b.stakes.map((s, i) => `<button type="button"${i === 5 ? ' class="cur"' : ''} data-stake="${i}" aria-pressed="${i <= 5}" style="--c:${esc(s[1])};--i:${i}"><img src="${DIR}stake-${esc(s[0].toLowerCase())}.png${V}" alt=""><b>${esc(s[0])}</b></button>`).join('')}</div><div class="gf-eff">${b.stakes.map((s, i) => `<div data-eff="${i}" class="${i <= 5 ? 'on' : ''}"><img src="${DIR}stake-${esc(s[0].toLowerCase())}.png${V}" alt=""><b>${esc(s[0])}</b><span>${esc(s[2])}</span></div>`).join('')}</div>`, b.label),

    /* Deux causes de part et d'autre du mur ; chaque côté peut lister ses faits */
    wall: b => fig(`<div class="gf-vs gf-wall">${[0, 1].map(i => `${i ? `<div class="gf-brick"><b>${esc(b.wall || 'The wall')}</b></div>` : ''}<div class="gf-ws${i ? ' gf-dn' : ' gf-upw'}">${lab(b.sides[i][0])}<b>${esc(b.sides[i][1])} ${i ? '↘' : '↗'}</b>${b.sides[i][2] ? `<ul>${b.sides[i][2].map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div>`).join('')}</div>`, b.title),

    /* Surfaces proportionnelles aux nombres */
    bubbles: b => { const v = b.cards.map(c => +c.big.replace(/\D/g, '')), m = Math.max(...v); return fig(`<div class="gf-bub">${b.cards.map((c, i) => `<div><span style="--s:${Math.round(170 * Math.sqrt(v[i] / m))}px;--c:${['#7E9BFF', '#FF8A9B', '#B58BF0', '#7FD3A0'][i % 4]}"></span><b>${esc(c.big)}</b><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div>`).join('')}</div>`, 'Four counters, at the same scale'); },

    link: b => fig(`<div class="gf-onb"><svg viewBox="0 0 500 70" preserveAspectRatio="none" aria-hidden="true"><path d="M50 68C70 0 430 0 450 68"/></svg><em>${esc(b.label)}</em>${b.items.map((t, i) => `<div class="${b.hot.includes(i) ? 'gf-hot' : ''}"><i>${i + 1}</i><span>${esc(t)}</span></div>`).join('')}</div>`),

    /* Boucle muette : chargée à l'arrivée sur la section, un clic met en pause */
    clip: b => `<button type="button" class="gf-clip" data-clip aria-label="${esc(b.alt)}. Play or pause"><video muted loop playsinline preload="none" width="704" height="374" poster="${DIR}${b.src}.jpg${V}" data-src="${DIR}${b.src}.mp4${V}"></video></button>`,

    /* ── Dofus ─────────────────────────────────────────────── */
    /* Une image ou plusieurs empilées ; up ajoute une flèche montante */
    /* Images facultatives : chemin depuis la racine du site */
    /* Chaîne quotidienne de l'Almanax, avec le jour raté qui ne remet rien à zéro */
    daily: b => fig(`<div class="gf-day">${b.steps.map((s, i) => (i ? arrow : '') + `<div class="gf-n${i === b.steps.length - 1 ? ' gf-goal' : ''}">${pics(s[2])}${lab(s[0])}<h4>${esc(s[1])}</h4></div>`).join('')}</div><div class="gf-miss"><svg class="gf-ar" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/></svg><div>${lab(b.miss[0])}<p>${esc(b.miss[1])}</p></div></div>`, b.title),

    /* Boucle en 4 temps, chaque étape mène à la suivante */
    cycle: b => fig(`<div class="gf-cyc"><svg class="gf-cyr" viewBox="0 0 200 200" aria-hidden="true"><defs><marker id="gfHead" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z"/></marker></defs>${[0, 1, 2, 3].map(i => { const a = (i * 90 - 66) * Math.PI / 180, z = (i * 90 - 30) * Math.PI / 180; return `<path marker-end="url(#gfHead)" d="M${(100 + 80 * Math.cos(a)).toFixed(1)} ${(100 + 80 * Math.sin(a)).toFixed(1)}A80 80 0 0 1 ${(100 + 80 * Math.cos(z)).toFixed(1)} ${(100 + 80 * Math.sin(z)).toFixed(1)}"/>`; }).join('')}</svg><em>${esc(b.label)}</em>${b.steps.map((s, i) => `<div class="gf-cn gf-c${i}"><i>${i + 1}</i>${pics(s.img, s.up)}<h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join('')}</div>`, b.title),

    /* Bilan des solutions : coût pour les joueurs honnêtes et verdict */
    score: b => fig(`<div class="gf-sco"><div class="gf-sh">${b.head.map(lab).join('')}</div>${b.rows.map(r => `<div class="gf-sr gf-${esc(r[2])}"><h4>${esc(r[0])}</h4><p>${esc(r[1])}</p><span class="gf-chip">${esc(r[3])}</span></div>`).join('')}</div>`, b.title),

    /* Même objet pour tous, effort découpé selon le niveau (largeurs proportionnelles aux tranches) */
    levels: b => {
      const span = b.max - b.min + 1;
      return fig(`<div class="gf-lv"><div class="gf-lvi">${b.item[2] ? `<img src="${esc(b.item[2])}" alt="">` : ''}<div>${lab(b.item[0])}<b>${esc(b.item[1])}</b></div></div><div class="gf-lvb">${b.rows.map((r, i) => { const [a, z] = r[1].split('–').map(Number); return `<div style="--w:${((z - a + 1) / span * 100).toFixed(2)}%;--c:${['#7FD3A0', '#7E9BFF', '#B58BF0', '#E39AE8', '#FF8A9B'][i % 5]}">${r[2] ? `<img src="${esc(r[2])}" alt="">` : ''}<b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`; }).join('')}</div><div class="gf-lvx"><span>Level ${b.min}</span><span>Level ${b.max}</span></div></div>`, b.title);
    },

    /* Du plus prévisible au plus exceptionnel, avec le FOMO qui monte */
    spectrum: b => fig(`<div class="gf-spc">${b.cols.map((c, i) => `<div style="--c:${['#7FD3A0', '#7E9BFF', '#E39AE8', '#FF8A9B'][i % 4]}">${lab(c[1])}<h4>${esc(c[0])}</h4><ul>${c[2].map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>`).join('')}</div><div class="gf-spx"><div>${lab(b.ends[0][0])}<b>${esc(b.ends[0][1])}</b></div><i aria-hidden="true"></i><div>${lab(b.ends[1][0])}<b>${esc(b.ends[1][1])}</b></div></div>`, b.title),

    credit: b => `<p class="gf-cr">${esc(b.text)}</p>`,
  };
})();
