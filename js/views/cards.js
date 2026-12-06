// Cards tab: Age cards by Age + number of players, the Leaders and the Cities icon guide.
import { esc, openModal } from '../ui.js';
import { fxRow, costTokens, resIcon } from '../icons.js';
import { LEADERS, LEADER_GROUPS, WHEN, CARD_COLORS } from '../leaders.js';
import { TYPES, PLAYER_COUNTS, CHART_PAGES, CITIES_ICONS, CITIES_NOTES, cardsFor, deckSize } from '../cards-data.js';

const KEY = 'sw_cards_state';
const ROMAN = { 1: 'I', 2: 'II', 3: 'III' };
const SECTIONS = [['ages', 'Age cards'], ['leaders', 'Leaders'], ['cities', 'Cities']];

function loadState() {
  const d = { section: 'ages', age: 1, players: 4, group: 'all' };
  try { Object.assign(d, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* ignore */ }
  if (!SECTIONS.some(([k]) => k === d.section)) d.section = 'ages';
  if (![1, 2, 3].includes(d.age)) d.age = 1;
  if (!PLAYER_COUNTS.includes(d.players)) d.players = 4;
  if (!LEADER_GROUPS.some((g) => g.key === d.group)) d.group = 'all';
  return d;
}
const saveState = (s) => { try { localStorage.setItem(KEY, JSON.stringify({ section: s.section, age: s.age, players: s.players, group: s.group })); } catch { /* ignore */ } };

const RES_LEGEND = [['wood', 'Wood'], ['stone', 'Stone'], ['clay', 'Clay'], ['ore', 'Ore'], ['loom', 'Loom'], ['glass', 'Glass'], ['papyrus', 'Papyrus']];

// Card faces as printed in the game: background colour + readable ink.
const FACE = {
  brown: ['#643319', '#fff'], grey: ['#928d8a', '#1d1b19'], blue: ['#0176b3', '#fff'], yellow: ['#faa91b', '#2a1d00'],
  red: ['#c61b21', '#fff'], green: ['#01914b', '#fff'], purple: ['#634883', '#fff'], black: ['#2b2b2b', '#fff'],
};
const TYPE_FACE = { raw: 'brown', manufactured: 'grey', civilian: 'blue', commercial: 'yellow', military: 'red', science: 'green', guild: 'purple' };
const faceStyle = (name) => { const f = FACE[name]; return f ? `--tc:${f[0]};--tx:${f[1]}` : ''; };

export function cardsView(root) {
  const st = loadState();
  let q = '';
  let chartPage = 0;
  const infos = []; // explanations behind the little "i" buttons, filled while rendering
  const infoBtn = (title, text, fx) => { infos.push({ title, text, fx }); return `<button class="info-btn" data-info="${infos.length - 1}" aria-label="What does ${esc(title)} do?">i</button>`; };

  const needle = () => q.trim().toLowerCase();

  /* ------------------------------------------------------------ Age cards */
  const ageCardHtml = (c) => {
    const links = [
      c.freeWith.length ? `<span class="lnk">Free with: <b>${c.freeWith.map(esc).join(' or ')}</b></span>` : '',
      c.leadsTo.length ? `<span class="lnk">Frees: <b>${c.leadsTo.map(esc).join(', ')}</b></span>` : '',
    ].join('');
    return `
      <div class="card kcard tinted" style="${faceStyle(TYPE_FACE[c.type])}">
        <div class="kc-top">
          <div class="kc-title"><b class="kc-name">${esc(c.name)}</b>${c.copies > 1 ? `<span class="kc-n">×${c.copies}</span>` : ''}</div>
          <div class="kc-fxbox">${fxRow(c.fx)}${c.info ? infoBtn(c.name, c.effect, c.fx) : ''}</div>
        </div>
        <div class="kc-cost">${c.cost.length ? fxRow(costTokens(c.cost)) : '<span class="free">Free</span>'}</div>
        ${links ? `<div class="kc-links">${links}</div>` : ''}
      </div>`;
  };

  const agesHtml = () => {
    const size = deckSize(st.age, st.players);
    const all = cardsFor(st.age, st.players);
    const nd = needle();
    const list = nd ? all.filter((c) => c.name.toLowerCase().includes(nd) || c.effect.toLowerCase().includes(nd)) : all;
    const groups = TYPES.map((t) => ({ t, cards: list.filter((c) => c.type === t.key) })).filter((g) => g.cards.length);
    const counts = TYPES.map((t) => {
      const n = all.filter((c) => c.type === t.key).reduce((s, c) => s + (t.key === 'guild' ? 0 : c.copies), 0);
      return t.key === 'guild' ? (st.age === 3 ? `${size.guildsUsed} guilds` : null) : (n ? `${n} ${t.label.toLowerCase()}` : null);
    }).filter(Boolean).join(' · ');
    return `
      <div class="deck-sum"><b>Age ${ROMAN[st.age]} · ${st.players} players</b> — ${size.total} cards
        <small>${counts}</small>
        ${st.age === 3 ? `<small>Guilds: ${size.guildsUsed} of the ${size.guildsAvailable} are shuffled into the deck at random.</small>` : ''}
      </div>
      ${groups.length ? groups.map((g) => `
        <h3 class="kc-h"><span class="dot" style="background:${g.t.color}"></span>${g.t.label}
          <span class="muted">${g.t.key === 'guild' ? '' : g.cards.reduce((s, c) => s + c.copies, 0)}</span></h3>
        ${g.cards.map(ageCardHtml).join('')}`).join('') : '<div class="empty"><div class="big">🔍</div><p>No card matches.</p></div>'}`;
  };

  const agesControls = () => `
    <div class="seg" id="kage" style="margin-bottom:10px">
      ${[1, 2, 3].map((a) => `<button class="${a === st.age ? 'on' : ''}" data-age="${a}">Age ${ROMAN[a]}</button>`).join('')}
    </div>
    <div class="scroller" id="kplayers" style="padding-bottom:6px">
      ${PLAYER_COUNTS.map((n) => `<button class="pill ${n === st.players ? 'on' : ''}" data-players="${n}">${n} players</button>`).join('')}
    </div>
    <div class="res-legend">${RES_LEGEND.map(([k, l]) => `<span class="lg">${resIcon(k)}${l}</span>`).join('')}</div>
    <input class="input" id="kq" type="search" placeholder="Search cards" autocomplete="off" enterkeyhint="search" style="width:100%;margin:12px 0" aria-label="Search cards" value="${esc(q)}">`;

  /* ------------------------------------------------------------ Leaders */
  const leaderHtml = (l) => `
    <div class="card kcard ${l.card ? 'tinted' : ''}" style="${l.card ? faceStyle(l.card) : ''}">
      <div class="kc-top">
        <div class="kc-title"><b class="kc-name">${esc(l.name)}</b><span class="leader-when w-${l.when}">${WHEN[l.when]}</span></div>
        <div class="kc-fxbox">${fxRow(l.fx)}${infoBtn(l.name, l.text, l.fx)}</div>
      </div>
    </div>`;

  const leadersList = () => {
    const nd = needle();
    const list = LEADERS.filter((l) => (st.group === 'all' || l.group === st.group)
      && (!nd || l.name.toLowerCase().includes(nd) || l.text.toLowerCase().includes(nd)));
    return list.length ? list.map(leaderHtml).join('') : '<div class="empty"><div class="big">🔍</div><p>No leader matches.</p></div>';
  };

  const leadersControls = () => `
    <input class="input" id="kq" type="search" placeholder="Search leaders" autocomplete="off" enterkeyhint="search" style="width:100%;margin-bottom:12px" aria-label="Search leaders" value="${esc(q)}">
    <div class="scroller" id="kgroups">${LEADER_GROUPS.map((g) => `<button class="pill ${g.key === st.group ? 'on' : ''}" data-group="${g.key}">${g.label}</button>`).join('')}</div>`;

  /* ------------------------------------------------------------ Cities */
  const citiesHtml = () => {
    const nd = needle();
    const list = CITIES_ICONS.filter((c) => !nd || c.title.toLowerCase().includes(nd) || c.text.toLowerCase().includes(nd));
    return `
      <div class="card" style="margin-bottom:14px">${CITIES_NOTES.map((t) => `<p class="kc-text" style="margin:0 0 8px">${esc(t)}</p>`).join('')}</div>
      <h3 class="kc-h"><span class="dot" style="background:#4a4a4a"></span>What each symbol does</h3>
      ${list.length ? list.map((c) => `
        <div class="card kcard tinted" style="${faceStyle('black')}">
          <div class="kc-top">
            <div class="kc-title"><b class="kc-name">${esc(c.title)}</b></div>
            <div class="kc-fxbox">${fxRow(c.fx)}${infoBtn(c.title, c.text, c.fx)}</div>
          </div>
        </div>`).join('') : '<div class="empty"><div class="big">🔍</div><p>No symbol matches.</p></div>'}`;
  };
  const citiesControls = () => `<input class="input" id="kq" type="search" placeholder="Search Cities symbols" autocomplete="off" enterkeyhint="search" style="width:100%;margin-bottom:12px" aria-label="Search Cities symbols" value="${esc(q)}">`;

  /* ------------------------------------------------------------ chart overlay */
  const chartHtml = () => `
    <div class="sheet" id="kchart" role="dialog" aria-label="Card chart">
      <div class="sheet-bar">
        <button class="btn ghost small" data-act="chartClose" aria-label="Close chart">✕ Close</button>
        <div class="seg" style="flex:1;max-width:320px">
          ${CHART_PAGES.map((p, i) => `<button class="${i === chartPage ? 'on' : ''}" data-act="chartPage" data-i="${i}">${esc(p.label)}</button>`).join('')}
        </div>
        <a class="btn ghost small" href="${CHART_PAGES[chartPage].src}" target="_blank" rel="noopener" aria-label="Open image in a new tab">Open</a>
      </div>
      <div class="sheet-hint">Tap the chart to zoom in or out</div>
      <div class="sheet-body"><img src="${CHART_PAGES[chartPage].src}" alt="List of cards and chains, page ${chartPage + 1}"></div>
    </div>`;

  /* ------------------------------------------------------------ shell */
  const controls = () => (st.section === 'ages' ? agesControls() : st.section === 'leaders' ? leadersControls() : citiesControls());
  const body = () => { infos.length = 0; return st.section === 'ages' ? agesHtml() : st.section === 'leaders' ? leadersList() : citiesHtml(); };

  const shell = () => {
    root.innerHTML = `
      <div class="page">
        <header class="head" style="display:flex;align-items:center;justify-content:space-between">
          <h1 class="h1 big">Cards</h1>
          <button class="icon-btn" data-act="chart" aria-label="View the card chart" title="View the card chart">${chartIcon}</button>
        </header>
        <div class="seg" id="ksec" style="margin:8px 0 14px">${SECTIONS.map(([k, l]) => `<button class="${k === st.section ? 'on' : ''}" data-sec="${k}">${l}</button>`).join('')}</div>
        <div id="kctl">${controls()}</div>
        <div id="kbody">${body()}</div>
      </div>
      <div id="kover"></div>`;
  };

  const chartIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 10v10"/></svg>';

  const refreshBody = () => { root.querySelector('#kbody').innerHTML = body(); };
  const refreshAll = () => { root.querySelector('#kctl').innerHTML = controls(); refreshBody(); bindSearch(); };
  const bindSearch = () => {
    const inp = root.querySelector('#kq');
    if (inp) inp.addEventListener('input', (e) => { q = e.target.value; refreshBody(); });
  };

  shell();
  bindSearch();

  root.onclick = (e) => {
    const img = e.target.closest('.sheet-body img');
    if (img) { // tap the chart: toggle between fit-to-screen and a zoomed-in view centred on the tap
      const box = img.parentElement, r = img.getBoundingClientRect();
      const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      const zoomed = img.classList.toggle('zoomed');
      requestAnimationFrame(() => {
        if (zoomed) {
          const nr = img.getBoundingClientRect();
          box.scrollLeft = fx * nr.width - box.clientWidth / 2;
          box.scrollTop = fy * nr.height - box.clientHeight / 2;
        } else { box.scrollLeft = 0; box.scrollTop = 0; }
      });
      return;
    }
    const b = e.target.closest('button, a');
    if (!b) return;
    const d = b.dataset;
    if (d.info !== undefined) {
      const it = infos[Number(d.info)];
      if (it) openModal(`<h3>${esc(it.title)}</h3><div class="info-fx">${fxRow(it.fx)}</div><p>${esc(it.text)}</p><div class="modal-actions"><button class="btn primary" data-r="x">Got it</button></div>`,
        (m, close) => m.querySelector('[data-r]').addEventListener('click', close));
      return;
    }
    if (d.sec) { st.section = d.sec; q = ''; saveState(st); shell(); bindSearch(); }
    else if (d.age) { st.age = Number(d.age); saveState(st); refreshAll(); }
    else if (d.players) { st.players = Number(d.players); saveState(st); refreshAll(); }
    else if (d.group) { st.group = d.group; saveState(st); refreshAll(); }
    else if (d.act === 'chart') { root.querySelector('#kover').innerHTML = chartHtml(); document.body.classList.add('no-scroll'); }
    else if (d.act === 'chartClose') { root.querySelector('#kover').innerHTML = ''; document.body.classList.remove('no-scroll'); }
    else if (d.act === 'chartPage') { chartPage = Number(d.i); root.querySelector('#kover').innerHTML = chartHtml(); }
  };

  return () => document.body.classList.remove('no-scroll');
}
