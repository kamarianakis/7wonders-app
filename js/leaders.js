// The 36 Leader cards of the original 7 Wonders: Leaders expansion.
// Effects follow the official Repos Production "Description of the Leaders" helpsheet.
// `when`: 'now' = as soon as it enters play, 'ongoing' = from then on, 'end' = end-of-game scoring.
// `group`: filter bucket. `card`: key into CARD_COLORS when the effect is about one card colour.

export const CARD_COLORS = {
  brown: '#8a6a46', grey: '#9a9a9a', blue: '#4f7fb8', yellow: '#e3b72f',
  green: '#4f9a5a', red: '#b0524a', purple: '#7a55a3',
};

export const LEADER_GROUPS = [
  { key: 'all',      label: 'All' },
  { key: 'points',   label: 'Victory points' },
  { key: 'coins',    label: 'Coins' },
  { key: 'build',    label: 'Building' },
  { key: 'military', label: 'Military' },
  { key: 'science',  label: 'Science' },
  { key: 'trade',    label: 'Trade' },
];

export const WHEN = {
  now:     'Immediate',
  ongoing: 'Ongoing',
  end:     'End of game',
};

export const LEADERS = [
  { name: 'Alexander',     group: 'points',   when: 'end',     text: 'Worth +1 VP for each Military Victory token you have (so tokens count 2, 4 and 6 instead of 1, 3 and 5).' },
  { name: 'Amytis',        group: 'points',   when: 'end',     text: 'Worth 2 VP for each Wonder stage you have built.' },
  { name: 'Archimedes',    group: 'build',    when: 'ongoing', card: 'green',  text: 'Build green structures (science) for one resource less than their written cost.' },
  { name: 'Aristotle',     group: 'science',  when: 'end',     text: 'Worth +3 VP for each set of three different science symbols (a set goes from 7 VP to 10 VP).' },
  { name: 'Bilkis',        group: 'trade',    when: 'ongoing', text: 'Once per turn, buy any one resource from the bank for 1 coin.' },
  { name: 'Caesar',        group: 'military', when: 'now',     text: 'Gives you 2 shields as soon as he enters play.' },
  { name: 'Cleopatra',     group: 'points',   when: 'end',     text: 'Worth a flat 5 VP at the end of the game.' },
  { name: 'Croesus',       group: 'coins',    when: 'now',     text: 'Immediately gives you 6 coins from the bank.' },
  { name: 'Euclid',        group: 'science',  when: 'now',     text: 'Gives you a compass science symbol, added to those of your green cards.' },
  { name: 'Hammurabi',     group: 'build',    when: 'ongoing', card: 'blue',   text: 'Build blue structures (civilian) for one resource less than their written cost.' },
  { name: 'Hannibal',      group: 'military', when: 'now',     text: 'Gives you 1 shield as soon as he enters play.' },
  { name: 'Hatshepsut',    group: 'trade',    when: 'ongoing', text: 'Each time you buy one or more resources from a neighbour, you get 1 coin from the bank (max 1 coin per neighbour per turn).' },
  { name: 'Hiram',         group: 'points',   when: 'end',     card: 'purple', text: 'Worth 2 VP for each purple card (guild) in your city.' },
  { name: 'Hypatia',       group: 'points',   when: 'end',     card: 'green',  text: 'Worth 1 VP for each green card (science) in your city.' },
  { name: 'Imhotep',       group: 'build',    when: 'ongoing', text: 'Build your Wonder stages for one resource less than their written cost.' },
  { name: 'Justinian',     group: 'points',   when: 'end',     text: 'Worth 3 VP for each set of 3 Age cards in red, blue and green in your city.' },
  { name: 'Leonidas',      group: 'build',    when: 'ongoing', card: 'red',    text: 'Build red structures (military) for one resource less than their written cost.' },
  { name: 'Maecenas',      group: 'build',    when: 'ongoing', text: 'You recruit all your future Leaders for free (in the Recruitment phase), no coin cost.' },
  { name: 'Midas',         group: 'points',   when: 'end',     text: 'Worth 1 VP for every 3 coins in your treasury, on top of the normal coin points.' },
  { name: 'Nebuchadnezzar',group: 'points',   when: 'end',     card: 'blue',   text: 'Worth 1 VP for each blue card (civilian) in your city.' },
  { name: 'Nefertiti',     group: 'points',   when: 'end',     text: 'Worth a flat 4 VP at the end of the game.' },
  { name: 'Nero',          group: 'coins',    when: 'ongoing', text: 'Each Military Victory token you gain from now on also gives you 2 coins from the bank.' },
  { name: 'Pericles',      group: 'points',   when: 'end',     card: 'red',    text: 'Worth 2 VP for each red card (military) in your city.' },
  { name: 'Phidias',       group: 'points',   when: 'end',     card: 'brown',  text: 'Worth 1 VP for each brown card (raw material) in your city.' },
  { name: 'Plato',         group: 'points',   when: 'end',     text: 'Worth 7 VP for each set of 7 different Age cards (brown, grey, blue, yellow, green, red, purple) in your city.' },
  { name: 'Praxiteles',    group: 'points',   when: 'end',     card: 'grey',   text: 'Worth 2 VP for each grey card (manufactured good) in your city.' },
  { name: 'Ptolemy',       group: 'science',  when: 'now',     text: 'Gives you a tablet science symbol, added to those of your green cards.' },
  { name: 'Pythagoras',    group: 'science',  when: 'now',     text: 'Gives you a gear science symbol, added to those of your green cards.' },
  { name: 'Ramses',        group: 'build',    when: 'ongoing', card: 'purple', text: 'Build all your Guilds (purple cards) for free, without paying their resource costs.' },
  { name: 'Sappho',        group: 'points',   when: 'end',     text: 'Worth a flat 2 VP at the end of the game.' },
  { name: 'Solomon',       group: 'build',    when: 'now',     text: 'Once in play, pick any Age card from the discard pile and put it into play for free.' },
  { name: 'Tomyris',       group: 'military', when: 'ongoing', text: 'When you lose a military conflict, your Defeat token goes to the victorious neighbour instead of you.' },
  { name: 'Varro',         group: 'points',   when: 'end',     card: 'yellow', text: 'Worth 1 VP for each yellow card (commercial) in your city.' },
  { name: 'Vitruvius',     group: 'coins',    when: 'ongoing', text: 'Each time you build a structure for free through a building chain, you get 2 coins from the bank.' },
  { name: 'Xenophon',      group: 'coins',    when: 'ongoing', card: 'yellow', text: 'Each yellow structure you build from now on gives you 2 coins from the bank.' },
  { name: 'Zenobia',       group: 'points',   when: 'end',     text: 'Worth a flat 3 VP at the end of the game.' },
];

// Symbols as printed on each Leader (see icons.js for the token language).
const LEADER_FX = {'Alexander': ['token:win:1', 'vp:1'], 'Amytis': ['pyr:v2'], 'Archimedes': ['card:green', 'disc'], 'Aristotle': ['sci:compass', 'sci:gear', 'sci:tablet', 'vp:3'], 'Bilkis': ['coin:1', 'any'], 'Caesar': ['shield', 'shield'], 'Cleopatra': ['vp:5'], 'Croesus': ['coin:6'], 'Euclid': ['sci:compass'], 'Hammurabi': ['card:blue', 'disc'], 'Hannibal': ['shield'], 'Hatshepsut': ['L', 'coin:1', 'R'], 'Hiram': ['card:purple:v2'], 'Hypatia': ['card:green:v1'], 'Imhotep': ['pyr', 'disc'], 'Justinian': ['card:red', 'card:blue', 'card:green', 'vp:3'], 'Leonidas': ['card:red', 'disc'], 'Maecenas': ['card:white:x'], 'Midas': ['coin:3', 'vp:1'], 'Nebuchadnezzar': ['card:blue:v1'], 'Nefertiti': ['vp:4'], 'Nero': ['token:win', 'coin:2'], 'Pericles': ['card:red:v2'], 'Phidias': ['card:brown:v1'], 'Plato': ['card:brown', 'card:grey', 'card:blue', 'card:yellow', 'card:green', 'card:red', 'card:purple', 'vp:7'], 'Praxiteles': ['card:grey:v2'], 'Ptolemy': ['sci:tablet'], 'Pythagoras': ['sci:gear'], 'Ramses': ['card:purple:x'], 'Sappho': ['vp:2'], 'Solomon': ['discard'], 'Tomyris': ['token:defeat', 'R'], 'Varro': ['card:yellow:v1'], 'Vitruvius': ['chain', 'coin:2'], 'Xenophon': ['card:yellow', 'coin:2'], 'Zenobia': ['vp:3']};
for (const l of LEADERS) l.fx = LEADER_FX[l.name] || [];
