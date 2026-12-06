// Little card symbols drawn as inline SVG, so cards can be shown like the printed ones (icons, not sentences).
// A card's effect/cost is a list of tokens, e.g. ['wood', '/', 'clay'] or ['card:brown:c1:v1']:
//   wood stone clay ore | loom glass papyrus          resources (round raw / octagonal manufactured)
//   coin:N  coin:-N  coin:+N                          coins
//   vp:N                                              victory points (laurel)
//   shield                                            one military shield
//   sci:compass|gear|tablet                           science symbols
//   card:COLOR[:cN][:vN][:x]                          a card colour, optional coin / VP badge, ':x' = free (crossed out)
//   pyr[:cN][:vN]                                     a Wonder stage, optional coin / VP badge
//   token:win[:N] token:defeat                        Military Victory / Defeat tokens
//   debt disc any plus1 star discard dove chain cross  misc. symbols
//   L R D                                             arrows (left / right / down)   '/'  separator

// Artwork cut from the printed cards (assets/icons/*.png); anything not in this list is drawn as SVG below.
const ART = new Set(['wood', 'stone', 'clay', 'ore', 'loom', 'glass', 'papyrus', 'shield',
  'sci-compass', 'sci-gear', 'sci-tablet', ...[1, 2, 3, 4, 5, 6].map((n) => `coin${n}`), ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `vp${n}`)]);
const art = (name) => `<img class="ic art" src="assets/icons/${name}.png" alt="" draggable="false">`;
const artOr = (name, fallback) => (ART.has(name) ? art(name) : fallback());

const RIM = '#e6c26a';
const svg = (inner, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 ${cls === 'wide' ? 36 : 28} 28" aria-hidden="true">${inner}</svg>`;
const disc = (fill, inner) => svg(`<circle cx="14" cy="14" r="12.5" fill="${fill}" stroke="${RIM}" stroke-width="1.5"/>${inner}`);
const oct = (fill, inner) => svg(`<polygon points="9,2 19,2 26,9 26,19 19,26 9,26 2,19 2,9" fill="${fill}" stroke="${RIM}" stroke-width="1.5"/>${inner}`);
const label = (txt, x, y, size, fill, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" font-family="system-ui,sans-serif" fill="${fill}" ${extra}>${txt}</text>`;

const RES = {
  wood:    () => disc('#5f8a3a', '<rect x="6" y="9.5" width="15" height="5" rx="2.5" fill="#ecc98a"/><rect x="8" y="15" width="14" height="5" rx="2.5" fill="#d4a45e"/><circle cx="7.5" cy="12" r="2" fill="#a76d33"/><circle cx="9.5" cy="17.5" r="2" fill="#8c5a28"/>'),
  stone:   () => disc('#8a929a', '<path d="M6 19l3-8h11l2 6v2z" fill="#eef1f3"/><path d="M9 11l-1 4h13" stroke="#b4bbc2" fill="none"/>'),
  clay:    () => disc('#d2643a', '<rect x="5.5" y="10" width="10" height="5.5" rx="1.3" fill="#f6b996"/><rect x="12.5" y="15" width="10" height="5.5" rx="1.3" fill="#f6b996"/>'),
  ore:     () => disc('#2e2e33', '<path d="M6 20l4.5-9 4 3 4-4 3.5 10z" fill="#a4aab2"/><path d="M14 5v4M12 7h4" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>'),
  loom:    () => oct('#b02a7e', '<path d="M7 18l2.5-7h10l-2.5 7z" fill="#fbd0ea"/><path d="M8.5 21h11" stroke="#fbd0ea" stroke-width="2" stroke-linecap="round"/>'),
  glass:   () => oct('#2d8fd1', '<path d="M11 6h6v4l4 8a2 2 0 0 1-2 3H9a2 2 0 0 1-2-3l4-8z" fill="#d6efff"/>'),
  papyrus: () => oct('#c9a566', '<rect x="8" y="7" width="12" height="14" rx="2" fill="#fff3d6"/><path d="M11 11h6M11 14h6M11 17h4" stroke="#b08a45" stroke-width="1.3"/>'),
};

const SCI = {
  compass: () => disc('#3f8f6b', '<path d="M14 6l-5 16M14 6l5 16M10.5 16.5h7" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="14" cy="6" r="2" fill="#fff"/>'),
  gear:    () => disc('#a0603a', '<circle cx="14" cy="14" r="4.3" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M14 4.5v3.2M14 20.3v3.2M4.5 14h3.2M20.3 14h3.2M7.3 7.3l2.2 2.2M18.5 18.5l2.2 2.2M20.7 7.3l-2.2 2.2M9.5 18.5l-2.2 2.2" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'),
  tablet:  () => disc('#9a8a5e', '<rect x="8" y="6" width="12" height="16" rx="2.5" fill="#fff"/><path d="M11 11h6M11 14.5h6M11 18h4" stroke="#9a8a5e" stroke-width="1.6"/>'),
};

const COLORS = { brown: '#8a6a46', grey: '#9a9a9a', blue: '#4f7fb8', yellow: '#e3b72f', green: '#4f9a5a', red: '#c0463f', purple: '#7a55a3', black: '#2b2b2b', white: '#f1f1ee' };

const coin = (n) => {
  const s = String(n).replace('-', '−');
  return svg(`<circle cx="14" cy="14" r="12.5" fill="#f1c232" stroke="#b8881a" stroke-width="1.5"/>${label(s, 14, s.length > 1 ? 18.5 : 19, s.length > 1 ? 12 : 15, '#5b3f00')}`);
};
const vp = (n) => svg(`<path d="M7 23C2 18 3 9 9.5 4M21 23C26 18 25 9 18.5 4" stroke="#6aa84f" stroke-width="2.8" fill="none" stroke-linecap="round"/>${label(n, 14, 19, n.length > 1 ? 12 : 15, '', 'style="fill:var(--text)"')}`);

// A card (or Wonder stage) with optional coin badge (cN), VP badge (vN) and "free" cross (x).
function cardLike(base, parts) {
  const badge = [];
  const c = parts.find((p) => /^c-?\d+$/.test(p));
  const v = parts.find((p) => /^v\d+$/.test(p));
  if (c) badge.push(`<circle cx="9" cy="21" r="6.2" fill="#f1c232" stroke="#b8881a" stroke-width="1.2"/>${label(c.slice(1), 9, 24.2, 9, '#5b3f00')}`);
  if (v) badge.push(`<circle cx="27" cy="21" r="6.2" fill="#fff" stroke="#6aa84f" stroke-width="1.8"/>${label(v.slice(1), 27, 24.2, 9, '#333')}`);
  const cross = parts.includes('x') ? '<path d="M12 5l12 16M24 5L12 21" stroke="#d1362b" stroke-width="2.6" stroke-linecap="round"/>' : '';
  return svg(`${base}${cross}${badge.join('')}`, 'wide');
}
const cardBase = (color) => `<rect x="11" y="2" width="14" height="21" rx="3" fill="${COLORS[color] || color}" stroke="#fff" stroke-width="1.4"/>`;
const PYR = '<path d="M18 3l9 17H9z" fill="#d9a63a" stroke="#a97a1c" stroke-width="1.2"/><path d="M13 14h10M11 17.5h14" stroke="#a97a1c" stroke-width="1.1"/>';

const MISC = {
  shield:  () => disc('#b0524a', '<path d="M8 8l12 12M20 8L8 20" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M6.5 11l3-3M21.5 11l-3-3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>'),
  debt:    () => disc('#7d2e3a', label('−1', 14, 18.5, 12, '#fff')),
  disc:    () => svg(`<circle cx="14" cy="14" r="12" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="3 2.5"/>${label('−1', 14, 18.5, 12, '', 'style="fill:var(--text)"')}`),
  any:     () => svg('<circle cx="14" cy="14" r="12.5" fill="#fff" stroke="#bbb" stroke-width="1.5"/><circle cx="9.5" cy="9.5" r="3.4" fill="#5f8a3a"/><circle cx="18.5" cy="9.5" r="3.4" fill="#8a929a"/><circle cx="9.5" cy="18.5" r="3.4" fill="#d2643a"/><circle cx="18.5" cy="18.5" r="3.4" fill="#2e2e33"/>'),
  plus1:   () => disc('#4f9a5a', label('+1', 14, 18.5, 12, '#fff')),
  star:    () => disc('#7a55a3', label('★', 14, 19.5, 15, '#fff')),
  discard: () => svg('<rect x="5" y="6" width="13" height="18" rx="2.5" fill="#9a9a9a" stroke="#fff" stroke-width="1.3" transform="rotate(-10 11 15)"/><rect x="11" y="5" width="13" height="18" rx="2.5" fill="#c4c4c4" stroke="#fff" stroke-width="1.3" transform="rotate(8 17 14)"/><path d="M9 9l10 10M19 9L9 19" stroke="#d1362b" stroke-width="2.2" stroke-linecap="round"/>'),
  dove:    () => disc('#c0463f', '<path d="M6 17c3.5 0 5.5-2 6.5-5.5 1 1.2 2.3 2 4.2 2-.8.9-1 1.9-1 3 2 0 3.3-1 4.3-2.3-1 4-4.7 7-9.5 7-2.5 0-4-1-4.5-4.2z" fill="#fff"/>'),
  chain:   () => svg('<rect x="3" y="10" width="14" height="8" rx="4" fill="none" stroke="var(--muted)" stroke-width="2.4"/><rect x="11" y="10" width="14" height="8" rx="4" fill="none" stroke="var(--muted)" stroke-width="2.4"/>'),
  cross:   () => svg('<path d="M7 7l14 14M21 7L7 21" stroke="#d1362b" stroke-width="3" stroke-linecap="round"/>'),
};

function tokenIcon(t) {
  if (t === '/') return '<span class="sl">/</span>';
  if (t === 'L') return '<span class="arw">◀</span>';
  if (t === 'R') return '<span class="arw">▶</span>';
  if (t === 'D') return '<span class="arw">▼</span>';
  const parts = t.split(':');
  const head = parts[0];
  if (RES[head]) return artOr(head, RES[head]);
  if (head === 'coin') return artOr(`coin${parts[1]}`, () => coin(parts[1]));
  if (head === 'vp') return artOr(`vp${parts[1]}`, () => vp(parts[1]));
  if (head === 'sci') return artOr(`sci-${parts[1]}`, SCI[parts[1]]);
  if (head === 'card') return cardLike(cardBase(parts[1]), parts.slice(2));
  if (head === 'pyr') return cardLike(PYR, parts.slice(1));
  if (head === 'token') {
    if (parts[1] === 'defeat') return disc('#b0524a', label('−1', 14, 18.5, 12, '#fff'));
    const n = parts[2] || '';
    return svg(`<rect x="5" y="3" width="18" height="22" rx="4.5" fill="#9c2f2f" stroke="${RIM}" stroke-width="1.5"/>${n ? label(n, 14, 19, 14, '#fff') : '<path d="M9 18l5-9 5 9z" fill="#fff"/>'}`);
  }
  if (head === 'shield') return art('shield');
  return MISC[head] ? MISC[head]() : '';
}

/** Renders a token list as a row of symbols. */
export const fxRow = (tokens, cls = '') => `<span class="fx ${cls}">${tokens.map(tokenIcon).join('')}</span>`;

/** Resource names of a parsed cost ({ch, n}) as tokens: costs show every resource as its own icon, coins as one badge. */
export const costTokens = (cost) => cost.flatMap((r) => (r.ch === '$' ? [`coin:${r.n}`] : Array(r.n).fill(RESOURCE_TOKEN[r.ch])));
const RESOURCE_TOKEN = { W: 'wood', S: 'stone', C: 'clay', O: 'ore', L: 'loom', G: 'glass', P: 'papyrus' };
export const resIcon = (name) => artOr(name, RES[name]);
