// Leaders reference tab: searchable list of every Leader card and what it does.
import { esc } from '../ui.js';
import { LEADERS, LEADER_GROUPS, WHEN, CARD_COLORS } from '../leaders.js';

const KEY = 'sw_leaders_filter';
const load = () => { try { return localStorage.getItem(KEY) || 'all'; } catch { return 'all'; } };
const save = (v) => { try { localStorage.setItem(KEY, v); } catch { /* ignore */ } };

export function leadersView(root) {
  let group = LEADER_GROUPS.some((g) => g.key === load()) ? load() : 'all';
  let q = '';

  const matches = () => {
    const needle = q.trim().toLowerCase();
    return LEADERS.filter((l) =>
      (group === 'all' || l.group === group) &&
      (!needle || l.name.toLowerCase().includes(needle) || l.text.toLowerCase().includes(needle)));
  };

  const cardHtml = (l) => `
    <div class="card leader" style="${l.card ? `border-left:5px solid ${CARD_COLORS[l.card]}` : ''}">
      <div class="leader-top"><b class="leader-name">${esc(l.name)}</b><span class="leader-when w-${l.when}">${WHEN[l.when]}</span></div>
      <p class="leader-text">${esc(l.text)}</p>
    </div>`;

  const listHtml = () => {
    const list = matches();
    return list.length ? list.map(cardHtml).join('') : '<div class="empty"><div class="big">🔍</div><p>No leader matches.</p></div>';
  };

  const chipsHtml = () => LEADER_GROUPS.map((g) =>
    `<button class="pill ${g.key === group ? 'on' : ''}" data-group="${g.key}">${g.label}</button>`).join('');

  root.innerHTML = `
    <div class="page">
      <header class="head"><h1 class="h1 big">Leaders</h1></header>
      <p class="sub">${LEADERS.length} leaders from the Leaders expansion. Tap a filter or search by name or effect.</p>
      <input class="input" id="lq" type="search" placeholder="Search leaders" autocomplete="off" enterkeyhint="search" style="width:100%;margin-bottom:12px" aria-label="Search leaders">
      <div class="scroller" id="lchips">${chipsHtml()}</div>
      <div id="llist">${listHtml()}</div>
    </div>`;

  const list = root.querySelector('#llist');
  const chips = root.querySelector('#lchips');

  root.querySelector('#lq').addEventListener('input', (e) => { q = e.target.value; list.innerHTML = listHtml(); });
  chips.addEventListener('click', (e) => {
    const b = e.target.closest('[data-group]');
    if (!b) return;
    group = b.dataset.group;
    save(group);
    chips.innerHTML = chipsHtml();
    list.innerHTML = listHtml();
  });
}
