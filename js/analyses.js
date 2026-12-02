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

  dofus: {
    ready: true,
    read: true, /* tout à la suite, sommaire à gauche */
    question: 'Time as a Design Tool: Systems and Live Ops in DOFUS',
    short: [
      { title: 'Almanax', text: 'A permanent daily system: a five-minute task every day, tied to a reward that takes a year to earn.' },
      { title: 'Live ops', text: 'Recurring events, seasons and one-time events like Nowel Island create activity peaks throughout the year.' },
      { title: 'The tensions', text: 'Accessibility against challenge, openness against exploitation, and novelty against production cost.' },
    ],
    terms: [
      ['Almanax', 'A daily offering system, one item per day of the year'],
      ['Dolmanax', 'The reward for 365 offerings; requires level 100 to equip'],
      ['Nowel Island', 'Île de Nowel, a seasonal zone that returns every December'],
      ['Halouine', 'A recurring event, about two weeks in late October'],
      ['Speedrush', 'A one-time XP rush to level 200, also an esports event'],
      ['Kamas', 'The in-game currency'],
      ['Hôtel de Vente', 'The player marketplace'],
    ],

    sections: [
      { tab: 'Introduction', title: ['Time as a', 'design tool'], blocks: [
        { p: 'DOFUS uses time in two opposite ways. As a player, I have experienced both, and as a designer I find the contrast between them very instructive.' },
        { cards: [
          { title: 'The Almanax', text: 'A permanent daily system. Slow, regular engagement spread over a whole year.' },
          { title: 'Live-ops events', text: 'Events like Nowel Island. Short, intense engagement.' },
        ] },
        { p: 'Together they create a rhythm: daily retention on one side, activity peaks throughout the year on the other.' },
      ] },

      { tab: 'Almanax', title: ['Systems:', 'the Almanax'], blocks: [
        { p: 'Every day, players bring a specific item, the offering, to an NPC in the Almanax temple. After 365 offerings, Théodoran Ax rewards them with the Dolmanax, which requires level 100 to equip. Each day also has a bonus that changes the game world and highlights a zone or an activity.' },
        { fig: 'daily', title: 'One year, one offering a day', steps: [['Every day, about 5 min', 'Bring the offering', 'picture/dofus/fer.png'], ['In return', 'One page', 'picture/dofus/page.png'], ['After 365 offerings', '365 pages', ['picture/dofus/page.png', 'picture/dofus/page.png', 'picture/dofus/page.png']], ['Level 100 to equip', 'Dolmanax', 'picture/dofus/dolmanax.png']], miss: ['Missed a day?', 'The missing page can be replaced by the page of another day. Progress is never reset.'] },
        { steps: [
          ['Failure tolerance', 'Missing a day does not reset progress: a missing page can be replaced by the page of another day. This reduces frustration and keeps players from quitting after a single missed day.'],
          ['Habit loop and delayed reward', 'The daily task takes about five minutes, but it is tied to a very long-term goal. A small, repeated action feeds a reward the player will only see a year later.'],
          ['A public calendar', 'The calendar is fixed and public: fan sites and apps show upcoming offerings, so players can anticipate and prepare.'],
        ] },
        { h: 'An emergent economy' },
        { p: 'Knowing tomorrow\'s offering, for example iron, creates a predictable spike in demand. Players react in three ways:' },
        { cards: [
          { title: 'Farm it', text: 'Harvest the resource themselves.' },
          { title: 'Buy it', text: 'Pay kamas for it on the Hôtel de Vente.' },
          { title: 'Speculate', text: 'Stock it in advance and sell it at a high price on the day.' },
        ] },
        { p: 'This is herd behavior and a self-fulfilling prophecy: everyone expects the price to rise, so everyone buys early, and that is exactly what makes it rise. The developers only wrote a simple rule; the players created the trading behavior around it. That is emergent gameplay.' },
        { fig: 'cycle', title: 'A self-fulfilling prophecy', label: 'Self-fulfilling prophecy', steps: [
          { title: 'Public calendar', text: 'Everyone knows tomorrow\'s offering, for example iron.', img: ['picture/dofus/page.png', 'picture/dofus/fer.png'] },
          { title: 'Everyone expects a rise', text: 'Players expect the price to go up.', img: 'picture/dofus/fer.png', up: true },
          { title: 'Everyone buys early', text: 'Players buy or stock the resource before the day.', img: ['picture/dofus/sac.png', 'picture/dofus/fer.png'] },
          { title: 'The price rises', text: 'The expectation comes true.', img: 'picture/dofus/kamas-sac.png', up: true },
        ] },
        { note: 'Not artificial scarcity', text: 'Pokémon-style limited collections rely on artificial scarcity and FOMO (fear of missing out): the item will not come back. The Almanax item is not rare at all. It is simply in high demand for one day.' },
      ] },

      { tab: 'Bots', title: ['The side effect:', 'bots'], blocks: [
        { p: 'Predictable demand, simple harvesting and real-money trading together make the Almanax an ideal target for bots.' },
        { cards: [
          { title: 'Competition', text: 'Bots and players fight over the same resources.' },
          { title: 'Price crashes', text: 'Mass harvesting floods the marketplace.' },
          { title: 'Unprofitable farming', text: 'Honest farming stops being worth the time.' },
          { title: 'Unfairness', text: 'Players feel the game is no longer fair.' },
        ] },
        { h: 'Possible solutions, and what each one costs' },
        { fig: 'score', title: 'At a glance', head: ['Solution', 'Cost for honest players', 'Verdict'], rows: [
          ['Diversify offerings', 'Locks out low levels and breaks the effort-to-reward ratio', 'no', 'Bad idea'],
          ['Reveal offerings later', 'Hurts humans more than bots', 'no', 'Does not solve it'],
          ['Account-bound offerings', 'Kills community trading', 'best', 'One of the best, with a cost'],
          ['Harvest limits', 'Unfair to crafters; inflation makes the quest unprofitable', 'no', 'Backfires'],
          ['Detection and bans', 'An endless arms race', 'on', 'Already in place'],
        ] },
        { steps: [
          ['Diversify offerings (dungeon items)', 'A bad idea. The Almanax must stay accessible to both low and high levels, and a level 200 dungeon item is impossible for a low-level player. The quest should also take about five minutes; a dungeon takes thirty minutes to an hour, for a reward seen in a year. That breaks the effort-to-reward ratio.'],
          ['Reveal offerings later', 'It does not solve the problem. A bot plays 24/7 and needs no preparation time, while a human has limited play sessions. This would hurt humans more than bots.'],
          ['Account-bound offerings', 'One of the best solutions, but it kills the community trading aspect: players selling services and resources to others. It also raises an issue if a level 100 player is asked for a level 200 item. The answer is to make the effort adapt to the player\'s level, which the game already does elsewhere (see below).'],
          ['Harvest limits', 'Unfair to players levelling their professions. The same resources are used for crafting, so limiting harvests reduces supply, prices rise (inflation), and since the quest\'s kama reward is fixed, the quest stops being profitable.'],
          ['Detection and bans', 'Already in place, but it is an endless arms race.'],
        ] },
        { h: 'The game already adapts effort to level' },
        { p: 'In the Dofus des Veilleurs questline, the quest "Le disparu de Sufokia" asks the player for a Diamant Dimensionnel (Dimensional Diamond). It drops from a boss chosen according to the player\'s level. The required item stays the same for everyone; only the effort adapts.' },
        { fig: 'levels', title: 'Same item, effort adapted to level', min: 100, max: 200, item: ['Required from everyone', 'Diamant Dimensionnel', 'picture/dofus/diamant.png'], rows: [
          ['Malléfisk', '100–114', 'picture/dofus/mallefisk.png'],
          ['Fraktale', '115–139', 'picture/dofus/fraktale.png'],
          ['Phossile', '140–164', 'picture/dofus/phossile.png'],
          ['XLII', '165–189', 'picture/dofus/xlii.png'],
          ['Toxoliath', '190–200', 'picture/dofus/toxoliath.png']] },
        { p: 'A possible extension for the Almanax: a hybrid system where players choose between the tradeable item and an account-bound version adapted to their level.' },
        { fig: 'credit', text: 'DOFUS artwork: Ankama' },
        { note: 'Why almost every solution fails', text: 'The bot performs exactly the same actions as the player, so any rule that limits the action also hits honest players. Only solutions that target what distinguishes bots really work: their behavior, such as playing 24/7, or things they cannot do on the player\'s behalf. An open, predictable system creates an economy, but it is also easier to exploit. The designer\'s job is to balance the two.' },
      ] },

      { tab: 'Nowel Island', title: ['Live ops:', 'Nowel Island'], blocks: [
        { p: 'Nowel Island (Île de Nowel) is a seasonal zone that returns every year, from early December to around mid-January: about a month and a half, with exact dates varying each year. It works as a yearly ritual.' },
        { steps: [
          ['A monetization lever', 'Access requires a subscription, so returning players have to subscribe to get in: this drives reactivation (win-back) and conversion. The December timing helps, with holidays and free time. The risk is a subscription spike followed by a drop in January; the real challenge is keeping players after the event.'],
          ['Production cost', 'Ankama reuses the existing island and adds new content each year: new quests, cosmetics, mounts. This is much cheaper than building a new zone.'],
          ['A difficulty barrier, not level gating', 'Low-level players are not blocked from entering, but a level 20 character cannot solo a level 150 dungeon. The 2026 dungeons are tiered at levels 50, 100 and 180, so every stage of progression has something to do while high levels keep a challenge. Lowering every dungeon would make them too easy for high levels.'],
          ['A volume challenge', 'One quest asks for 500 gifts, dropped by any monster. Low levels farm low-level monsters and high levels go faster, but nobody is excluded: this is horizontal difficulty rather than a skill challenge. The real goal is a time sink that keeps players engaged, and subscribed, for longer.'],
        ] },
        { p: 'The difficulty barrier creates either frustration or aspiration: the wish to level up fast. It also encourages grouping with friends or a guild, which adds a social layer. On a limited-time event, it adds FOMO too: a player who misses it has to wait a year.' },
        { p: 'The volume challenge has its limit: it can turn into a grind, and repetitive tasks are exactly what bots do best. The problem from the Almanax comes back here.' },
        { note: 'My experience', text: 'I did the event once. I have good memories of the dungeons and quests, but I was frustrated by the parts I could not do because my level was too low. That is exactly the returning or new player profile the event targets.' },
      ] },

      { tab: 'Calendar', title: ['The live-ops', 'calendar'], blocks: [
        { p: 'Nowel is only one piece of a full yearly calendar. DOFUS mixes four types of events:' },
        { fig: 'spectrum', title: 'Four types of events', ends: [['Predictable', 'Low FOMO'], ['Exceptional', 'Strong FOMO']], cols: [
          ['Recurring seasonal events', 'Every year, same time', ['Halouine', 'Nowel Island', 'Vulkania', 'Galette des Was']],
          ['Seasons', 'The year\'s common thread', ['6 seasons in 2026, for Ankama\'s 25th anniversary']],
          ['Occasional returns', 'From time to time, no fixed date', ['Les Âmes du Kolizéum', 'Moissonneuse-Batteuse']],
          ['One-time events', 'Once', ['15th anniversary of DOFUS', 'Speedrush', 'Chasseur de Chaos']],
        ] },
        { steps: [
          ['Recurring seasonal events (rituals)', 'They come back every year at the same time: Halouine (about two weeks, late October), Nowel Island (December to January), Vulkania (summer), Galette des Was (January). Predictable for players and reusable for the team. Low FOMO: if you miss one, it comes back next year.'],
          ['Seasons (the year\'s common thread)', 'In 2026, for Ankama\'s 25th anniversary, the year is split into 6 seasons, each with a different activity. A middle ground between recurring and one-time content.'],
          ['Occasional returns', 'Some events, such as Les Âmes du Kolizéum or Moissonneuse-Batteuse, come back "from time to time" with no fixed date, to revive interest between big events.'],
          ['One-time events (exceptional moments)', 'The 15th anniversary of DOFUS (October 1–29, 2019, no longer available). The Speedrush (May 30–31, 2026): an XP rush to level 200, also an esports event with a €130,000 prize pool and major esports teams. Chasseur de Chaos (April 21 – May 5, 2026): up to 7 exclusive titles, one per Chaos Boss defeated plus one for beating them all.'],
        ] },
        { cards: [
          { title: 'Recurring events', text: 'Build loyalty and habit.' },
          { title: 'One-time events', text: 'Create strong FOMO, prestige (exclusive titles are proof you were there) and external visibility: anniversaries and an esports speedrun get people talking about the game beyond its usual players.' },
        ] },
        { p: 'The cost: a one-time event is expensive content played only once. Ankama reduces it by reusing. The 20th anniversary event (July 16 – September 17, 2024) partly reused the 15th anniversary event, with new additions.' },
        { note: 'The balance', text: 'Too many one-time events and players feel forced to always be online (FOMO fatigue). Too many recurring ones and the year becomes repetitive. DOFUS mixes both, with seasons linking them.' },
      ] },

      { tab: 'Conclusion', title: ['Two uses of', 'time'], blocks: [
        { cards: [
          { title: 'The Almanax', text: 'Keeps players connected every day, through a system that runs by itself.' },
          { title: 'Live ops', text: 'Recurring events, seasons and one-time events create peaks throughout the year, through managed content.' },
        ] },
        { p: 'The two are complementary, and both show the same tensions: accessibility against challenge, openness against exploitation, and novelty against production cost.' },
      ] },
    ],
  },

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
        { fig: 'wall', title: 'The Purple Stake wall', wall: 'Purple Stake', sides: [
          ['Required scores', 'accelerate', ['Ante 8 base score: 100,000 on Green, 200,000 on Purple (×2)', 'Patch 1.0.1 raised them from Ante 6 onwards']],
          ['Economy', 'has already degraded', ['Red: the Small Blind gives no reward money', 'Blue: one discard less', 'Base interest cap still at $5']]] },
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
