/* ============================================================
   analyses.js : tes analyses GD / LD des jeux favoris ← MODIFIABLE
   ------------------------------------------------------------
   Un jeu absent d'ici affiche « Work in progress » sur sa carte (page About).

   Pour publier une analyse :
   1. copie un jeu depuis js/analyses-demo.js dans ANALYSES ci-dessous
   2. remplace tous les textes entre [crochets]
   3. mets ready: true

   Clés des jeux : 'splinter-cell', 'halo', 'dofus', 'balatro'
   Une partie absente (loop, map, beats, mine...) retire simplement son onglet.

   Aperçu avec de faux textes, sur ton PC seulement :
   about.html?preview=analysis
   ============================================================ */
const ANALYSES = {

  balatro: {
    ready: true,
    read: true, /* tout à la suite, sommaire à gauche */
    short: [
      { title: 'Game loops', text: 'Balatro is built on nested loops, distinguished by the time horizon of the player\'s decisions: loops that repeat, and an arc, the run, that has a beginning and an end.' },
      { title: 'Economy', text: 'The player constantly trades off spending to get stronger against saving so money compounds.' },
      { title: 'Onboarding', text: 'Balatro brings players in through poker, then teaches them to unlearn poker.' },
    ],
    terms: [
      ['Blind', 'A single encounter: Small Blind, Big Blind or Boss Blind'],
      ['Ante', 'A group of 3 blinds; a run has 8'],
      ['Stake', 'Difficulty level, from White to Gold'],
      ['Run', 'One full attempt, from Ante 1 to Ante 8'],
    ],

    /* Un onglet par section. Types de blocs : p, cards, rings, table, bars, stakes, steps, note.
       fig: 'nom' remplace l'affichage simple par un schéma de js/analysis-figs.js */
    sections: [
      { tab: 'Game loops', title: ['Game', 'loops'], blocks: [
        { p: 'Balatro is built on nested loops, distinguished by the time horizon of the player\'s decisions: loops that repeat, and an arc, the run, that has a beginning and an end.' },
        { fig: 'bento', rings: [
          { name: 'Meta loop', scene: 'meta', duration: 'Many runs', content: 'Unlocks, Stakes, collection', decision: 'What to unlock, which Stake to attempt?' },
          { name: 'Run (arc)', scene: 'run', duration: '30–60 min', content: 'Ante 1 to 8, then optional Endless mode', decision: 'Which build to aim for? When to switch from economy to power?' },
          { name: 'Ante progression', scene: 'ante', duration: '3 blinds', content: 'Small Blind, Big Blind, Boss revealed in advance', decision: 'How to prepare for the boss? Play or skip?' },
          { name: 'Secondary loop', scene: 'secondary', duration: '1–3 min', content: 'Select the blind, beat it, cash out, visit the shop', decision: 'How to spend right now?' },
          { name: 'Core loop', scene: 'core', duration: 'A few seconds', content: 'Select cards, play a hand or discard, score', decision: 'Which cards to play, which to discard?' },
        ] },
        { p: 'The run is won at Ante 8. Endless mode is a bonus: the player can leave it without losing the win.' },
        { fig: 'credit', text: 'Balatro artwork: LocalThunk' },
      ] },
      { tab: 'Feedback', title: ['Feedback and', 'game feel'], blocks: [
        { p: 'The game never says "good combo": it makes you feel it. Feedback amplifies success and creates a strong sense of reward.' },
        { fig: 'clip', src: 'score', alt: 'Balatro score counter: chips and mult rise, and the flames grow with the score' },
        { steps: [
          ['Sound', 'Every element that adds to the score plays a sound whose pitch rises as scoring goes on. The player feels the build-up before even reading the number.'],
          ['Speed', 'Scoring speeds up when many elements trigger. It is a reward, but also a practical necessity: with a big build, slow scoring would become tedious.'],
          ['Suspense', 'The score builds card by card, joker by joker. The player does not yet know if they will make it, and that wait creates anticipation.'],
          ['Flames', 'When a single hand beats the blind\'s target, the score counter catches fire. It is the strongest visual reward in the game.'],
          ['Music', 'The soundtrack shifts to a different variation when the player moves from a blind to the shop, and again when the Boss Blind starts. Without even looking at the interface, the player knows exactly where they are in their progression.'],
        ] },
        { p: 'The stronger the build, the higher the sounds climb and the faster scoring runs, all the way to the flames. The player\'s satisfaction grows with the quality of the combo they found.' },
      ] },
      { tab: 'Economy', title: ['The', 'economy'], blocks: [
        { p: 'The game rewards efficiency and saving.' },
        { fig: 'flow', caps: [['Base cap', '$5', '$25 held'], ['Seed Money', '$10', '$50 held'], ['Money Tree', '$20', '$100 held']], out: [['Spending', 'to get stronger'], ['Saving', 'so money compounds']], cards: [
          { title: 'Blind reward', text: '$3 (Small), $4 (Big), $5 (Boss), $8 (final boss).' },
          { title: 'Remaining hands', text: '$1 per unplayed hand. Three hands left pay $3; zero pay nothing.' },
          { title: 'Interest', text: '$1 per $5 held, capped at $5. Two vouchers raise the cap: Seed Money and Money Tree.' },
        ] },
        { p: 'The player constantly trades off spending to get stronger against saving so money compounds.' },
        { fig: 'versus', sides: [['Base rule', 'Finish fast'], ['Joker economy', 'Play more hands']] },
        { note: 'Counterpoint: the alternative joker economy', text: 'Some jokers pay out when face cards are played. They push the player to play more hands, contradicting the base rule that rewards finishing fast. The player has to arbitrate between the two systems.' },
      ] },
      { tab: 'Shop', title: ['Shop and card', 'types'], blocks: [
        { p: 'The shop has three areas: a voucher (permanent upgrade, one per Ante, refreshed after the boss), booster packs, and card slots that can be rerolled ($5, then +$1 each time).' },
        { fig: 'shelf', areas: [['Voucher', 'permanent upgrade, one per Ante, refreshed after the boss'], ['Booster packs', ''], ['Card slots', 'can be rerolled ($5, then +$1 each time)']] },
        { fig: 'types', targets: ['Scoring', 'Deck', 'Poker hand', 'Powerful effect'], table: [['Type', 'Role', 'Duration'],
          ['Joker', 'Modifies scoring; most trigger during scoring, some in the shop or at end of round', 'Whole run, 5 slots, can be sold'],
          ['Tarot', 'Modifies the deck: enhances, changes suit or rank, destroys, copies, gives money', 'Single use'],
          ['Planet', 'Permanently levels up a poker hand', 'Single use, permanent effect'],
          ['Spectral', 'Powerful effect, often with a drawback, but not always', 'Single use']] },
        { h: 'Joker stickers (higher Stakes)' },
        { cards: [
          { title: 'Eternal', text: 'Cannot be sold or destroyed. Forces commitment to a build.' },
          { title: 'Perishable', text: 'The joker is debuffed after 5 rounds.' },
          { title: 'Rental', text: 'Costs money every round. The real cost includes lost interest and forgone rerolls (opportunity cost).' },
        ] },
        { note: 'Conditional pool', text: 'Some jokers only appear when the deck supports them. The Glass Joker is only offered if the player owns at least one Glass card, so the shop avoids dead offers. This check applies in every run, even after the joker has been unlocked.' },
      ] },
      { tab: 'Bosses', title: ['Skipping and', 'bosses'], blocks: [
        { p: 'Before each Small or Big Blind, the player chooses between two paths:' },
        { fig: 'ante', cards: [
          { title: 'Play', rows: [['Gain', 'Reward, remaining-hand money, interest, shop access'], ['Cost', 'A round to play']] },
          { title: 'Skip', rows: [['Gain', 'A Tag (immediate bonus)'], ['Cost', 'No reward, no interest, no shop']] },
        ] },
        { p: 'The boss imposes a rule constraint rather than a simple score check. It is revealed at the start of the Ante, so the player can plan around it.' },
      ] },
      { tab: 'Stakes', title: ['Scaling and', 'Stakes'], blocks: [
        { p: 'At Ante 8, the base score required goes from 100,000 on Green Stake to 200,000 on Purple Stake: ×2.' },
        { p: 'Within an Ante: Small Blind ×1 the base score, Big Blind ×1.5, most bosses ×2.' },
        { fig: 'curve', bars: 'Across Antes, on Purple Stake', data: [['Ante 5', 25000], ['Ante 6', 60000], ['Ante 7', 110000], ['Ante 8', 200000]] },
        { p: 'The game has already been rebalanced: on Purple Stake, patch 1.0.1 lowered the required scores of Antes 2 to 4, but raised them from Ante 6 onwards.' },
        { fig: 'stair', label: 'Added effect (cumulative)', stakes: [['White', '#F1EEE6', 'Base difficulty'], ['Red', '#F2635A', 'Small Blind gives no reward money'], ['Green', '#5FBF86', 'Required score scales faster each Ante'], ['Black', '#5A5868', 'Shop can have Eternal jokers'], ['Blue', '#5C9BF0', '−1 discard'], ['Purple', '#A77BE8', 'Required score scales even faster'], ['Orange', '#F29A4A', 'Shop can have Perishable jokers'], ['Gold', '#E8C35A', 'Shop can have Rental jokers']] },
        { fig: 'wall', sides: [['Required scores', 'accelerate'], ['Economy', 'has already degraded']] },
        { note: 'Analysis: the Purple Stake wall', text: 'Players often see Purple as the main difficulty step. Hypothesis: required scores accelerate while the economy has already degraded (Red removes the Small Blind reward, Blue removes a discard, the base interest cap stays at $5). That gap is what creates the wall.' },
      ] },
      { tab: 'Meta', title: ['Meta-progression and', '100%'], blocks: [
        { p: 'Meta-progression is designed to last hundreds of hours: joker stickers alone account for 1,200 completions. Total progress combines four counters:' },
        { fig: 'bubbles', cards: [
          { big: '340', title: 'Collection', text: 'Every item discovered' },
          { big: '20', title: 'Challenges', text: 'Runs with imposed rules' },
          { big: '1,200', title: 'Joker stickers', text: 'Win with every joker on every Stake (150 × 8)' },
          { big: '120', title: 'Stake wins', text: 'Win with every deck on every Stake (15 × 8)' },
        ] },
        { p: 'Stakes are optional to win a run, required to unlock some decks, and central to 100% completion. Winning on a Stake unlocks the next one for that deck. Choosing among 15 decks adds variety and limits repetition.' },
        { p: 'Jokers also have their own unlock conditions. Example: the Glass Joker unlocks once the deck holds at least 5 Glass cards.' },
      ] },
      { tab: 'Onboarding', title: ['The', 'onboarding'], blocks: [
        { p: 'Balatro brings players in through poker, then teaches them to unlearn poker.' },
        { fig: 'link', label: 'The core tension', hot: [0, 4], items: ['Tutorial', 'Prior knowledge', 'Progressive unlocks', 'Progressive difficulty', 'Weak point: trigger order'] },
        { steps: [
          ['Tutorial', 'It explains how to beat the first blind, what chips, hands and the shop are, then lets the player explore. The fun comes from discovering combos on your own.'],
          ['Prior knowledge', 'Players already know the hand rankings, and card values echo blackjack (Ace = 11 chips, face cards = 10). But a levelled-up Pair can beat a Flush, and secret hands (Five of a Kind, Flush House, Flush Five) stay hidden until played.'],
          ['Progressive unlocks', 'Fewer jokers at the start means fewer interactions to understand and lower cognitive load. The collection, with its empty slots, makes players want to discover more.'],
          ['Progressive difficulty', 'Each Stake adds one rule on top of the previous ones. Players master one constraint before the next, but cognitive load keeps growing. This is intended; the open question is at which Stake it becomes too heavy.'],
          ['Weak point: trigger order', 'The tutorial does not explain that the left-to-right order of jokers and cards changes the score. The scoring animation shows it, but does a beginner watch closely enough?'],
        ] },
        { note: 'The core tension', text: 'Points 1 and 5 answer each other. Letting players discover is a strength; leaving things unexplained can frustrate. Where does the game draw the line?' },
      ] },
    ],
  },

};
