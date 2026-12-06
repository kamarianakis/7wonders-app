// Base-game Age cards (Ages I-III) + the official explanation of every Cities icon.
// Card list, costs, player thresholds and effects transcribed from the "List of cards and chains" page of the
// rulebook. A threshold such as 3+ 5+ means the card is in the deck once from 3 players up and a second copy
// is added from 5 players up. (Checked: every age has exactly 7 x players cards for 3-7 players, Age III
// including players + 2 guilds.) Chains come from the same chart: the card on the left row frees the card on the right.

export const RESOURCES = {
  W: { key: 'wood',    label: 'Wood',    color: '#6f8f3f' },
  S: { key: 'stone',   label: 'Stone',   color: '#9aa0a6' },
  C: { key: 'clay',    label: 'Clay',    color: '#d2643a' },
  O: { key: 'ore',     label: 'Ore',     color: '#3b3b3b' },
  L: { key: 'loom',    label: 'Loom',    color: '#c2418f' },
  G: { key: 'glass',   label: 'Glass',   color: '#3a9fd6' },
  P: { key: 'papyrus', label: 'Papyrus', color: '#d4b27a' },
  $: { key: 'coin',    label: 'Coin',    color: '#e3b72f' },
};

export const TYPES = [
  { key: 'raw',          label: 'Raw materials', color: '#8a6a46' },
  { key: 'manufactured', label: 'Manufactured goods', color: '#9a9a9a' },
  { key: 'civilian',     label: 'Civilian', color: '#4f7fb8' },
  { key: 'commercial',   label: 'Commercial', color: '#e3b72f' },
  { key: 'military',     label: 'Military', color: '#b0524a' },
  { key: 'science',      label: 'Science', color: '#4f9a5a' },
  { key: 'guild',        label: 'Guilds', color: '#7a55a3' },
];

/** Parses a cost string such as 'WWO$' into [{ ...resource, n }] (in the order the letters first appear). */
export function parseCost(str) {
  const out = [];
  for (const ch of str) {
    const hit = out.find((x) => x.ch === ch);
    if (hit) hit.n++; else out.push({ ch, n: 1, ...RESOURCES[ch] });
  }
  return out;
}

const vp = (n) => `${n} victory points.`;
const shield = (n) => `${n} military shield${n > 1 ? 's' : ''}.`;
const SYMBOL = { compass: 'Science symbol: compass.', gear: 'Science symbol: gear.', tablet: 'Science symbol: tablet.' };
const single = (r) => `Produces 1 ${r}.`;
const dbl = (r) => `Produces 2 ${r}.`;
const either = (a, b) => `Produces 1 ${a} or 1 ${b} (your choice each turn).`;

// [age, type, name, thresholds, cost, effect]
const RAW = [
  [1, 'raw', 'Lumber Yard', [3, 4], '', single('wood')],
  [1, 'raw', 'Stone Pit', [3, 5], '', single('stone')],
  [1, 'raw', 'Clay Pool', [3, 5], '', single('clay')],
  [1, 'raw', 'Ore Vein', [3, 4], '', single('ore')],
  [1, 'raw', 'Tree Farm', [6], '$', either('wood', 'clay')],
  [1, 'raw', 'Excavation', [4], '$', either('stone', 'clay')],
  [1, 'raw', 'Clay Pit', [3], '$', either('clay', 'ore')],
  [1, 'raw', 'Timber Yard', [3], '$', either('stone', 'wood')],
  [1, 'raw', 'Forest Cave', [5], '$', either('wood', 'ore')],
  [1, 'raw', 'Mine', [6], '$', either('ore', 'stone')],
  [1, 'manufactured', 'Loom', [3, 6], '', single('loom')],
  [1, 'manufactured', 'Glassworks', [3, 6], '', single('glass')],
  [1, 'manufactured', 'Press', [3, 6], '', single('papyrus')],
  [1, 'civilian', 'Pawnshop', [4, 7], '', vp(3)],
  [1, 'civilian', 'Baths', [3, 7], 'S', vp(3)],
  [1, 'civilian', 'Altar', [3, 5], '', vp(2)],
  [1, 'civilian', 'Theater', [3, 6], '', vp(2)],
  [1, 'commercial', 'Tavern', [4, 5, 7], '', 'Gain 5 coins when built.'],
  [1, 'commercial', 'East Trading Post', [3, 7], '', 'Buy wood, stone, clay and ore from your right neighbour for 1 coin instead of 2.'],
  [1, 'commercial', 'West Trading Post', [3, 7], '', 'Buy wood, stone, clay and ore from your left neighbour for 1 coin instead of 2.'],
  [1, 'commercial', 'Marketplace', [3, 6], '', 'Buy loom, glass and papyrus from both neighbours for 1 coin instead of 2.'],
  [1, 'military', 'Stockade', [3, 7], 'W', shield(1)],
  [1, 'military', 'Barracks', [3, 5], 'O', shield(1)],
  [1, 'military', 'Guard Tower', [3, 4], 'C', shield(1)],
  [1, 'science', 'Apothecary', [3, 5], 'L', SYMBOL.compass],
  [1, 'science', 'Workshop', [3, 7], 'G', SYMBOL.gear],
  [1, 'science', 'Scriptorium', [3, 4], 'P', SYMBOL.tablet],

  [2, 'raw', 'Sawmill', [3, 4], '$', dbl('wood')],
  [2, 'raw', 'Quarry', [3, 4], '$', dbl('stone')],
  [2, 'raw', 'Brickyard', [3, 4], '$', dbl('clay')],
  [2, 'raw', 'Foundry', [3, 4], '$', dbl('ore')],
  [2, 'manufactured', 'Loom', [3, 5], '', single('loom')],
  [2, 'manufactured', 'Glassworks', [3, 5], '', single('glass')],
  [2, 'manufactured', 'Press', [3, 5], '', single('papyrus')],
  [2, 'civilian', 'Aqueduct', [3, 7], 'SSS', vp(5)],
  [2, 'civilian', 'Temple', [3, 6], 'WCG', vp(3)],
  [2, 'civilian', 'Statue', [3, 7], 'WOO', vp(4)],
  [2, 'civilian', 'Courthouse', [3, 5], 'CCL', vp(4)],
  [2, 'commercial', 'Forum', [3, 6, 7], 'CC', 'Produces 1 loom, glass or papyrus (your choice each turn).'],
  [2, 'commercial', 'Caravansery', [3, 5, 6], 'WW', 'Produces 1 wood, stone, clay or ore (your choice each turn).'],
  [2, 'commercial', 'Vineyard', [3, 6], '', 'Gain 1 coin for each brown card in your city and both neighbouring cities (when built).'],
  [2, 'commercial', 'Bazar', [4, 7], '', 'Gain 2 coins for each grey card in your city and both neighbouring cities (when built).'],
  [2, 'military', 'Walls', [3, 7], 'SSS', shield(2)],
  [2, 'military', 'Training Ground', [4, 6, 7], 'WOO', shield(2)],
  [2, 'military', 'Stables', [3, 5], 'OCW', shield(2)],
  [2, 'military', 'Archery Range', [3, 6], 'WWO', shield(2)],
  [2, 'science', 'Dispensary', [3, 4], 'OOG', SYMBOL.compass],
  [2, 'science', 'Laboratory', [3, 5], 'CCP', SYMBOL.gear],
  [2, 'science', 'Library', [3, 6], 'SSL', SYMBOL.tablet],
  [2, 'science', 'School', [3, 7], 'WP', SYMBOL.tablet],

  [3, 'civilian', 'Pantheon', [3, 6], 'CCOPLG', vp(7)],
  [3, 'civilian', 'Gardens', [3, 4], 'WCC', vp(5)],
  [3, 'civilian', 'Town Hall', [3, 5, 6], 'GOSS', vp(6)],
  [3, 'civilian', 'Palace', [3, 7], 'GPLCWOS', vp(8)],
  [3, 'civilian', 'Senate', [3, 5], 'WWOS', vp(6)],
  [3, 'commercial', 'Haven', [3, 4], 'LOW', 'Gain 1 coin for each brown card in your city (when built) and 1 victory point per brown card at the end.'],
  [3, 'commercial', 'Lighthouse', [3, 6], 'GS', 'Gain 1 coin for each yellow card in your city (when built) and 1 victory point per yellow card at the end.'],
  [3, 'commercial', 'Chamber of Commerce', [4, 6], 'CCP', 'Gain 2 coins for each grey card in your city (when built) and 2 victory points per grey card at the end.'],
  [3, 'commercial', 'Arena', [3, 5, 7], 'OSS', 'Gain 3 coins for each Wonder stage you have built (when built) and 1 victory point per stage at the end.'],
  [3, 'military', 'Fortifications', [3, 7], 'SOOO', shield(3)],
  [3, 'military', 'Circus', [4, 5, 6], 'SSSO', shield(3)],
  [3, 'military', 'Arsenal', [3, 4, 7], 'OWWL', shield(3)],
  [3, 'military', 'Siege Workshop', [3, 5], 'WCCC', shield(3)],
  [3, 'science', 'Lodge', [3, 6], 'CCLP', SYMBOL.compass],
  [3, 'science', 'Observatory', [3, 7], 'OOGL', SYMBOL.gear],
  [3, 'science', 'University', [3, 4], 'WWPG', SYMBOL.tablet],
  [3, 'science', 'Academy', [3, 7], 'SSSG', SYMBOL.compass],
  [3, 'science', 'Study', [3, 5], 'WPL', SYMBOL.gear],

  // Guilds: one copy each; (players + 2) of these 10 are shuffled into the Age III deck.
  [3, 'guild', 'Workers Guild', [3], 'OOCSW', '1 victory point per brown card in both neighbouring cities.'],
  [3, 'guild', 'Craftsmens Guild', [3], 'OOSS', '2 victory points per grey card in both neighbouring cities.'],
  [3, 'guild', 'Traders Guild', [3], 'LPG', '1 victory point per yellow card in both neighbouring cities.'],
  [3, 'guild', 'Philosophers Guild', [3], 'CCCLP', '1 victory point per green card in both neighbouring cities.'],
  [3, 'guild', 'Spies Guild', [3], 'CCCG', '1 victory point per red card in both neighbouring cities.'],
  [3, 'guild', 'Strategists Guild', [3], 'OOSL', '1 victory point per Military Defeat token in both neighbouring cities.'],
  [3, 'guild', 'Shipowners Guild', [3], 'WWWPG', '1 victory point per brown, grey and purple card in your own city.'],
  [3, 'guild', 'Scientists Guild', [3], 'WWOOP', 'Science symbol of your choice: compass, gear or tablet.'],
  [3, 'guild', 'Magistrates Guild', [3], 'WWWSL', '1 victory point per blue card in both neighbouring cities.'],
  [3, 'guild', 'Builders Guild', [3], 'SSCCG', '1 victory point per Wonder stage built in your city and both neighbouring cities.'],
];

// Chains: building the first card lets you build the second one for free later (same chart).
const CHAINS = [
  ['Baths', 'Aqueduct'], ['Altar', 'Temple'], ['Temple', 'Pantheon'], ['Theater', 'Statue'], ['Statue', 'Gardens'],
  ['East Trading Post', 'Forum'], ['West Trading Post', 'Forum'], ['Forum', 'Haven'],
  ['Marketplace', 'Caravansery'], ['Caravansery', 'Lighthouse'],
  ['Apothecary', 'Stables'], ['Apothecary', 'Dispensary'], ['Dispensary', 'Arena'], ['Dispensary', 'Lodge'],
  ['Workshop', 'Archery Range'], ['Workshop', 'Laboratory'], ['Laboratory', 'Siege Workshop'], ['Laboratory', 'Observatory'],
  ['Scriptorium', 'Courthouse'], ['Scriptorium', 'Library'], ['Library', 'Senate'], ['Library', 'University'],
  ['School', 'Academy'], ['School', 'Study'],
  ['Walls', 'Fortifications'], ['Training Ground', 'Circus'],
];

// Effect symbols as printed on the card (see icons.js for the token language).
const SPECIAL_FX = {
  'Tavern': ['coin:5'],
  'East Trading Post': ['coin:1', 'clay', 'stone', 'wood', 'ore', 'R'],
  'West Trading Post': ['L', 'coin:1', 'clay', 'stone', 'wood', 'ore'],
  'Marketplace': ['L', 'coin:1', 'loom', 'glass', 'papyrus', 'R'],
  'Forum': ['loom', '/', 'glass', '/', 'papyrus'],
  'Caravansery': ['clay', '/', 'stone', '/', 'ore', '/', 'wood'],
  'Vineyard': ['L', 'card:brown:c1', 'R', 'D'],
  'Bazar': ['L', 'card:grey:c2', 'R', 'D'],
  'Haven': ['card:brown:c1:v1'],
  'Lighthouse': ['card:yellow:c1:v1'],
  'Chamber of Commerce': ['card:grey:c2:v2'],
  'Arena': ['pyr:c3:v1'],
  'Workers Guild': ['L', 'card:brown:v1', 'R'],
  'Craftsmens Guild': ['L', 'card:grey:v2', 'R'],
  'Traders Guild': ['L', 'card:yellow:v1', 'R'],
  'Philosophers Guild': ['L', 'card:green:v1', 'R'],
  'Spies Guild': ['L', 'card:red:v1', 'R'],
  'Strategists Guild': ['L', 'token:defeat', 'R'],
  'Shipowners Guild': ['card:brown:v1', 'card:grey:v1', 'card:purple:v1'],
  'Scientists Guild': ['sci:compass', '/', 'sci:gear', '/', 'sci:tablet'],
  'Magistrates Guild': ['L', 'card:blue:v1', 'R'],
  'Builders Guild': ['L', 'pyr:v1', 'R', 'D'],
};
function fxFor(name, text) {
  if (SPECIAL_FX[name]) return SPECIAL_FX[name];
  let m;
  if ((m = text.match(/^Produces (\d) (\w+)\./))) return Array(+m[1]).fill(m[2]);
  if ((m = text.match(/^Produces 1 (\w+) or 1 (\w+) /))) return [m[1], '/', m[2]];
  if ((m = text.match(/^(\d+) victory points\./))) return [`vp:${m[1]}`];
  if ((m = text.match(/^(\d+) military shield/))) return Array(+m[1]).fill('shield');
  if ((m = text.match(/^Science symbol: (\w+)\./))) return [`sci:${m[1]}`];
  return [];
}

export const AGE_CARDS = RAW.map(([age, type, name, thresholds, cost, effect]) => ({
  age, type, name, thresholds, cost: parseCost(cost), effect,
  fx: fxFor(name, effect),
  info: type === 'commercial' || type === 'guild', // symbols that need a word of explanation
  freeWith: CHAINS.filter(([, to]) => to === name).map(([from]) => from),
  leadsTo: CHAINS.filter(([from]) => from === name).map(([, to]) => to),
}));

export const PLAYER_COUNTS = [3, 4, 5, 6, 7];

/** The cards in the deck of an Age for a number of players, with how many copies of each. */
export function cardsFor(age, players) {
  const n = Math.max(3, players); // 2 players use the 3-player deck
  return AGE_CARDS
    .filter((c) => c.age === age)
    .map((c) => ({ ...c, copies: c.thresholds.filter((t) => t <= n).length }))
    .filter((c) => c.copies > 0);
}

/** Deck size summary: { cards, guilds } (guilds = players + 2 drawn from the 10, Age III only). */
export function deckSize(age, players) {
  const n = Math.max(3, players);
  const list = cardsFor(age, n);
  const guilds = list.filter((c) => c.type === 'guild').length;
  const plain = list.filter((c) => c.type !== 'guild').reduce((s, c) => s + c.copies, 0);
  return { plain, guildsAvailable: guilds, guildsUsed: age === 3 ? n + 2 : 0, total: plain + (age === 3 ? n + 2 : 0) };
}

// Official "Description of new effects" of the Cities expansion (every symbol on the black cards).
export const CITIES_ICONS = [
  { fx: ['discard'], title: 'Take a card from the discard pile', text: 'At the end of the turn in which this symbol enters play, take all the Age cards in the discard pile, choose one and build it for free.' },
  { fx: ['dove'], title: 'Diplomacy token', text: 'Immediately take a Diplomacy token from the reserve and put it on your Wonder board.' },
  { fx: ['token:defeat', 'coin:2'], title: 'Defeats for coins', text: 'Immediately gain 2 coins for each Military Defeat token you have, then discard all your Defeat tokens.' },
  { fx: ['coin:1', 'coin:6', 'coin:1', '/', 'coin:2', 'coin:9', 'coin:2'], title: 'Coins for you and your neighbours', text: 'Immediately gain the coins shown in the centre. Your neighbours each gain the coins shown on the left and right (for example 1 · 6 · 1, or 2 · 9 · 2).' },
  { fx: ['debt', 'token:win', 'debt'], title: 'Victory token, neighbours get Debt', text: 'Immediately take a Military Victory token of the shown value (1, 3 or 5). Your neighbours each take a Debt token worth −1.' },
  { fx: ['token:win', 'coin:-1'], title: 'Others lose coins per Victory token', text: 'All players except you lose 1 coin for each Military Victory token they have, whatever its value. The coins go back to the reserve.' },
  { fx: ['pyr', 'coin:-1'], title: 'Others lose coins per Wonder stage', text: 'All players except you lose 1 coin for each Wonder stage they have built. The coins go back to the reserve.' },
  { fx: ['coin:-1', '/', 'coin:-2', '/', 'coin:-3', '/', 'coin:-5'], title: 'Others lose coins', text: 'All players except you lose the number of coins shown (1, 2, 3 or 5). The coins go back to the reserve.' },
  { fx: ['coin:+1', '/', 'coin:+2', '/', 'coin:+3'], title: 'Others gain coins', text: 'All players except you immediately gain the number of coins shown (1, 2 or 3) from the reserve.' },
  { fx: ['card:black', 'coin:1', 'vp:1'], title: 'Coins and points per Black card', text: 'Immediately gain 1 coin for each Black card you have. At the end of the game also gain 1 victory point for each Black card you have.' },
  { fx: ['token:win', 'coin:1', 'vp:1'], title: 'Coins and points per Victory token', text: 'Immediately gain 1 coin for each Military Victory token you have, whatever its value. At the end of the game also gain 1 victory point for each such token.' },
  { fx: ['pyr', 'cross'], title: 'Wonder stages without resources', text: 'From now on you no longer pay resources for your Wonder stages. You still pay any coin costs shown.' },
  { fx: ['L', 'coin:-1', 'R'], title: 'Cheaper neighbour resource (once per turn)', text: 'Once per turn, pay 1 coin less for a resource bought from the neighbour on the side of the arrow. This stacks with the Marketplace and Trading Posts, so the first resource you buy can be free.' },
  { fx: ['coin:-1', 'any'], title: 'Cheaper starting resource', text: 'Each time you buy the starting resource (brown or grey) from a neighbour’s Wonder board, pay 1 coin less.' },
  { fx: ['plus1', 'any'], title: 'Extra resource you already make (once per turn)', text: 'Once per turn, produce one extra resource of your choice among those you already produce with brown cards, grey cards or your Wonder’s starting resource. Yellow, black and Leader cards do not count.' },
  { fx: ['star', 'any'], title: 'New resource (once per turn)', text: 'Once per turn, produce one resource of your choice that you do not produce with your brown cards, grey cards or your Wonder’s starting resource. Yellow, black and Leader cards do not count.' },
  { fx: ['token:win:1', 'vp:2', '/', 'token:win:3', 'vp:3', '/', 'token:win:5', 'vp:4'], title: 'Points per Victory token value', text: 'At the end of the game gain the victory points shown for each Military Victory token of that value (value 1 → 2 VP, value 3 → 3 VP, value 5 → 4 VP).' },
  { fx: ['L', 'sci:compass', '/', 'sci:gear', '/', 'sci:tablet', 'R'], title: 'Copy a neighbour’s science symbol', text: 'At the end of the game gain 1 science symbol shown on a green card in one of your neighbours’ cities. You can combine several of these, but only one symbol per neighbour card.' },
];

export const CITIES_NOTES = [
  'Black cards are a new building type added to the Age decks: for each Age, shuffle that Age’s black cards and add as many as there are players.',
  'Debt tokens: coins you lose are paid to the bank at the end of the turn. If you cannot pay, you take a −1 (or −5) Debt token for each unpaid coin. Debts cost victory points at the end and can’t be paid off.',
  'Diplomacy: a Diplomacy token lets you skip the next military conflict resolution. You discard the token and your two neighbours fight each other instead.',
];

// Pages of the rulebook chart (images of the PDF the user supplied).
export const CHART_PAGES = [
  { src: 'assets/cards-chart-1.jpg', label: 'Brown, grey, guilds' },
  { src: 'assets/cards-chart-2.jpg', label: 'Blue, yellow, red, green' },
];
