// DealHound: a deal finder. Hash routes:
//   #/            the list, with search, category chips, store and discount filters, sort
//   #/deal/<id>   one deal, with the verdict on whether it is really a deal
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.
import { deals } from './data.js';
import { dealPage, listPage, missing, rows } from './views.js';

const app = document.getElementById('app');

const state = { q: '', category: 'All', store: 'All', minOff: 0, sort: 'off' };

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    const off = 1 - d.price / d.was;
    if (off * 100 < state.minOff) return false;
    return true;
  });
  const by = {
    off: (a, b) => a.price / a.was - b.price / b.was,
    saved: (a, b) => b.was - b.price - (a.was - a.price),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
  }[state.sort];
  return [...shown].sort(by);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | DealHound`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else {
    document.title = 'DealHound — Black Friday 2026 deals, checked';
    app.innerHTML = listPage(deals, state);
    const shown = app.querySelector('.grid');
    const count = app.querySelector('.count');
    const refresh = () => {
      const list = applyFilters();
      shown.innerHTML = rows(list);
      count.textContent = `${list.length} of ${deals.length} deals`;
    };
    app.querySelector('input[type="search"]').addEventListener('input', (e) => {
      state.q = e.target.value;
      refresh();
    });
    app.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.category = chip.dataset.category;
        app.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        refresh();
      });
    });
    app.querySelector('#store').addEventListener('change', (e) => {
      state.store = e.target.value;
      refresh();
    });
    app.querySelector('#minoff').addEventListener('change', (e) => {
      state.minOff = Number(e.target.value);
      refresh();
    });
    app.querySelector('#sort').addEventListener('change', (e) => {
      state.sort = e.target.value;
      refresh();
    });
    refresh();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
