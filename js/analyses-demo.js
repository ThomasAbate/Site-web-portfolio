/* ============================================================
   analyses-demo.js : modèle à copier dans analyses.js
   Chargé seulement en aperçu sur ton PC (about.html?preview=analysis),
   jamais sur le site en ligne. Rien ici ne décrit un vrai jeu.
   ============================================================ */
(function () {
  const model = {
    ready: true,
    question: '[Your question: what do you want to understand in this game?]',

    /* Onglet "In short" : 3 choses à retenir (game design, level design, ce que tu gardes) */
    short: [
      { title: '[Game design takeaway]', text: '[One sentence: the rule, and what it makes the player do.]' },
      { title: '[Level design takeaway]', text: '[One sentence: how the space supports that rule.]' },
      { title: '[What I keep for my work]', text: '[One sentence: where you reused it.]' },
    ],

    /* Onglet "Game Design" : 3 à 5 étapes */
    loop: [
      { title: 'Observe', text: '[What the player does at this step]', feedback: '[Sound, light, animation or UI that confirms it]' },
      { title: 'Plan', text: '[What the player does at this step]', feedback: '[Feedback]' },
      { title: 'Act', text: '[What the player does at this step]', feedback: '[Feedback]' },
      { title: 'Adapt', text: '[What the player does at this step]', feedback: '[Feedback]' },
    ],
    rule: '[What the system does]',
    behaviour: '[What the player starts doing]',
    feeling: '[What the player feels]',

    /* Onglet "Level Design" : plan + calques + points (x et y en % du plan).
       base et chaque calque : le chemin d'une image transparente, ou un dessin <svg>. */
    map: {
      note: 'Example plan. Show or hide each layer, and select a number.',
      base: '<svg viewBox="0 0 960 600" preserveAspectRatio="none"><g fill="#1B1728" stroke="rgba(255,251,237,.28)" stroke-width="2"><path d="M40 360H300V560H40Z"/><path d="M300 420H420V500H300Z"/><path d="M420 220H700V560H420Z"/><path d="M500 90H600V220H500Z"/><path d="M700 300H800V380H700Z"/><path d="M800 60H920V480H800Z"/></g></svg>',
      layers: [
        { name: 'Light', color: '#FFCF6E', art: '<svg viewBox="0 0 960 600" preserveAspectRatio="none"><g fill="rgba(255,207,110,.3)"><circle cx="170" cy="440" r="85"/><circle cx="600" cy="320" r="95"/><circle cx="860" cy="140" r="58"/></g></svg>' },
        { name: 'Cover', color: '#8FA8FF', art: '<svg viewBox="0 0 960 600" preserveAspectRatio="none"><path fill="rgba(143,168,255,.5)" d="M230 380h44v44h-44zM80 500h60v34H80zM455 270h44v70h-44zM455 440h70v36h-70zM620 460h44v70h-44zM825 260h34v70h-34z"/></svg>' },
        { name: 'Enemies', color: '#FF8A9B', art: '<svg viewBox="0 0 960 600" preserveAspectRatio="none"><g fill="none" stroke="#FF8A9B" stroke-width="3" stroke-dasharray="4 9" stroke-linecap="round"><path d="M540 260H660V420H560Z"/><path d="M860 100V420"/><circle cx="540" cy="260" r="11" fill="#FF8A9B"/><circle cx="860" cy="420" r="11" fill="#FF8A9B"/></g></svg>' },
        { name: 'Player path', color: '#7FD3A0', art: '<svg viewBox="0 0 960 600" preserveAspectRatio="none"><path class="ga-draw" pathLength="1" fill="none" stroke="#7FD3A0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M80 420C130 540 240 530 290 460H420C440 540 560 540 600 520S690 420 690 340H800C880 330 890 220 880 90"/></svg>' },
      ],
      points: [
        { x: 10, y: 70, title: 'Entry', text: '[What the player sees here, and where their eye goes first]', why: '[The design intention]', image: '' },
        { x: 46, y: 72, title: 'Choice', text: '[What the player sees here]', why: '[The design intention]', image: '' },
        { x: 66, y: 52, title: 'Pressure', text: '[What the player sees here]', why: '[The design intention]', image: '' },
        { x: 91, y: 18, title: 'Reward', text: '[What the player sees here]', why: '[The design intention]', image: '' },
      ],
    },

    /* Onglet "Pacing" : tension de 0 (calme) à 100 (maximum), de gauche à droite */
    beats: [
      { title: 'Arrival', tension: 10, text: '[What happens, and why the tension rises or falls]' },
      { title: 'First threat', tension: 45, text: '[What happens]' },
      { title: 'Breath', tension: 26, text: '[What happens]' },
      { title: 'Complication', tension: 75, text: '[What happens]' },
      { title: 'Regroup', tension: 40, text: '[What happens]' },
      { title: 'Climax', tension: 95, text: '[What happens]' },
    ],

    /* Onglet "What I made of it" : project = identifiant d'un projet de data.js (ou '' ) */
    mine: {
      studied: '[The mechanic you analysed]',
      project: '',
      change: '[One limit of the game, and your design proposal]',
      test: '[What you would observe in a playtest]',
    },
  };
  ['splinter-cell', 'halo', 'dofus', 'balatro'].forEach(k => { if (!ANALYSES[k]) ANALYSES[k] = { ...model }; });
  if (ANALYSES['splinter-cell'].mine) ANALYSES['splinter-cell'].mine = { ...model.mine, project: 'splinter-cell-prototype' };
})();
