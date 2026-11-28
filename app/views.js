// HTML for each page, built from the deal data. Every value is escaped before it goes
// into the page. A deal's signal is shown as a badge on the card and explained on its
// own page, with the evidence the agent read.

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

const SIGNAL = {
  'new-low': 'New low',
  strong: 'Strong price',
  routine: 'Routine',
};

function signalBadge(d) {
  return `<span class="signal ${d.signal}">${SIGNAL[d.signal] ?? d.signal}</span>`;
}

export function rows(list) {
  if (list.length === 0) return '<li class="empty">No deal matches those filters. Try widening the search or clearing a filter.</li>';
  return list
    .map(
      (d) => `<li class="card">
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <div class="meta">${escape(d.store)} &middot; ${escape(d.category)}</div>
  <div class="price-row"><span class="price">${usd(d.price)}</span><span class="was">${usd(d.was)}</span><span class="off">${percentOff(d)}% off</span></div>
  ${signalBadge(d)}
  <div class="save">You save ${usd(saved(d))}</div>
  <a class="go" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)}</a>
</li>`,
    )
    .join('');
}

export function listPage(deals, state) {
  const categories = ['All', ...new Set(deals.map((d) => d.category))];
  const stores = ['All', ...new Set(deals.map((d) => d.store))];
  const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
  const avgOff = Math.round(deals.reduce((s, d) => s + (1 - d.price / d.was), 0) / deals.length * 100);
  const best = [...deals].sort((a, b) => b.was - b.price - (a.was - a.price))[0];
  const newLows = deals.filter((d) => d.signal === 'new-low').length;
  return `<h1>Black Friday deals, checked one by one</h1>
<p class="lede">Every price below was read on Black Friday itself, 28 November 2026, in a deals source that names the store. Use the search and filters to find what you want — and read the verdict on each deal before you buy.</p>
<section class="stats" aria-label="Sale at a glance">
  <div class="stat"><b>${deals.length}</b><span>deals checked</span></div>
  <div class="stat"><b>${avgOff}%</b><span>average discount</span></div>
  <div class="stat"><b>${usd(Math.round(totalSaved))}</b><span>total you could save</span></div>
  <div class="stat"><b>${newLows}</b><span>new lows</span></div>
</section>
<div class="controls">
  <input type="search" placeholder="Search deals, stores, categories&hellip;" aria-label="Search deals">
  <select id="store" aria-label="Filter by store">${stores.map((s) => `<option${s === state.store ? ' selected' : ''}>${escape(s)}</option>`).join('')}</select>
  <select id="minoff" aria-label="Minimum discount">
    <option value="0">Any discount</option>
    <option value="20">20% off or more</option>
    <option value="40">40% off or more</option>
    <option value="60">60% off or more</option>
  </select>
  <select id="sort" aria-label="Sort deals">
    <option value="off">Biggest discount first</option>
    <option value="saved">Biggest saving first</option>
    <option value="low">Lowest price first</option>
    <option value="high">Highest price first</option>
  </select>
</div>
<div class="chips" role="group" aria-label="Filter by category">${categories.map((c) => `<button class="chip" data-category="${escape(c)}" aria-pressed="${c === state.category}">${escape(c)}</button>`).join('')}</div>
<p class="count">${deals.length} of ${deals.length} deals</p>
<ul class="grid">${rows(deals)}</ul>
<p class="lede" style="margin-top:18px">Biggest single saving: <a href="#/deal/${encodeURIComponent(best.id)}">${escape(best.title)}</a> — ${usd(saved(best))} off at ${escape(best.store)}.</p>`;
}

export function dealPage(d) {
  return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail">
  <h1>${escape(d.title)}</h1>
  <div class="price-row"><span class="price">${usd(d.price)}</span><span class="was">${usd(d.was)}</span><span class="off">${percentOff(d)}% off</span></div>
  ${signalBadge(d)}
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>You save</dt><dd>${usd(saved(d))}</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <div class="verdict"><strong>Verdict: ${SIGNAL[d.signal] ?? d.signal}.</strong><p>${escape(d.signalNote)}</p></div>
  <p><a class="go" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)}</a></p>
  <p class="meta" style="color:var(--muted);font-size:13.5px">Prices move fast around Black Friday — confirm the price at the store before you buy.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
