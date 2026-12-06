import { TRIP, CITIES, DAYS } from './data/trip.js';
import { PLACES } from './data/places.js';
import { STAYS } from './data/stays.js';
import { LEGS } from './data/transport.js';
import { WINTER } from './data/winter.js';
import { WALKS } from './data/walks.js';

const view = document.getElementById('view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('rw26.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('rw26.' + k, JSON.stringify(v)); } catch {} }
};
const placeById = Object.fromEntries(PLACES.map(p => [p.id, p]));
const stayById = Object.fromEntries(STAYS.map(s => [s.id, s]));
const dayLabel = (iso, opts = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { ...opts, timeZone: 'UTC' });
const mapsUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const dirUrl = q => 'https://www.google.com/maps/dir/?api=1&travelmode=transit&destination=' + encodeURIComponent(q);
const cityName = c => CITIES[c]?.name || c;
// "Today" is judged on European time once we are travelling.
const todayISO = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Amsterdam' });

// Gentle snowfall.
document.querySelector('.snow').innerHTML = Array.from({ length: 26 }, (_, k) =>
  `<i style="left:${(k * 3.9) % 100}%;--s:${2 + (k % 3)}px;animation-duration:${12 + (k % 6) * 3}s;animation-delay:-${(k * 1.3) % 18}s"></i>`).join('');

function todayChip() {
  const t = todayISO(), el = document.getElementById('today');
  if (t < TRIP.start) { const n = Math.ceil((Date.parse(TRIP.start) - Date.parse(t)) / 864e5); el.innerHTML = `<b>${n}</b><small>day${n === 1 ? '' : 's'} to go</small>`; }
  else if (t <= TRIP.end) { const d = DAYS.find(x => x.date === t); el.innerHTML = `<a href="#day/${t}"><b>Today</b><small>${d ? CITIES[d.city].flag + ' ' + cityName(d.city) : ''}</small></a>`; }
  else el.innerHTML = '<b>🏠</b><small>Home safe</small>';
}

// ---------- Photos: a small reference photo from Wikipedia, cached on the phone ----------
const photoCache = store.get('photos', {});
async function loadPhoto(el) {
  const q = el.dataset.photo; if (!q) return;
  let hit = photoCache[q];
  if (hit === undefined) {
    try {
      const u = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&prop=pageimages|info&piprop=thumbnail&pithumbsize=480&inprop=url&gsrsearch=' + encodeURIComponent(q);
      const page = Object.values((await (await fetch(u)).json()).query?.pages || {})[0];
      hit = page?.thumbnail ? { src: page.thumbnail.source, url: page.fullurl, title: page.title } : null;
    } catch { return; }
    photoCache[q] = hit; store.set('photos', photoCache);
  }
  if (hit) el.innerHTML = `<img src="${esc(hit.src)}" alt="Photo of ${esc(el.dataset.name)}" loading="lazy"><a class="credit" href="${esc(hit.url)}" target="_blank" rel="noopener">Photo: Wikipedia · ${esc(hit.title)}</a>`;
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); loadPhoto(e.target); } }), { rootMargin: '200px' }) : null;
const wirePhotos = () => view.querySelectorAll('[data-photo]').forEach(el => io ? io.observe(el) : loadPhoto(el));
const photoBox = (p, cls = '') => `<div class="photo ${cls}" data-photo="${esc(p.photo)}" data-name="${esc(p.name)}"><span>${p.emoji}</span></div>`;

// ---------- Transport legs: plan from the data file, edits saved on this phone ----------
const legEdits = () => store.get('legs', {});
const legsAll = () => { const e = legEdits(); return [...LEGS.map(l => ({ ...l, ...(e[l.id] || {}), edited: !!e[l.id] })), ...store.get('extraLegs', [])].sort((a, b) => (a.date + (a.depart || '')).localeCompare(b.date + (b.depart || ''))); };
const legById = id => legsAll().find(l => l.id === id);

// Where each place appears on the plan.
const onPlan = id => DAYS.flatMap(d => d.stops.filter(s => s[2] === id).map(s => ({ date: d.date, time: s[0] })));

function placeCard(p, { full = false } = {}) {
  const when = onPlan(p.id), q = `${p.name}, ${cityName(p.city)}`;
  return `<article class="card place" id="p-${p.id}">
    ${photoBox(p)}
    <div class="kicker">${CITIES[p.city].flag} ${cityName(p.city)} · ${esc(p.cat)}${p.optional ? ' · <b class="badge opt">⭐ Optional</b>' : ''}</div>
    <h3>${full ? esc(p.name) : `<a href="#place/${p.id}">${esc(p.name)}</a>`}</h3>
    <p>${esc(p.about)}</p>
    ${full ? `<dl>
      <dt>📍 Where</dt><dd>${esc(p.where)}</dd>
      <dt>🚶 How to get there</dt><dd>${esc(p.get)}</dd>
      <dt>✅ What to do</dt><dd>${esc(p.todo)}</dd>
      <dt>💡 Tip</dt><dd>${esc(p.tip)}</dd>${p.optional ? `<dt>⭐ When it could fit</dt><dd>${esc(CITIES[p.city].fits)}</dd>` : ''}</dl>` : `<p class="tip">💡 ${esc(p.tip)}</p>`}
    ${when.length ? `<div class="when">${when.map(w => `<a class="chip" href="#day/${w.date}">🗓️ ${dayLabel(w.date)}${w.time ? ' · ' + w.time : ''}</a>`).join('')}</div>` : ''}
    <div class="actions"><a class="btn" href="${mapsUrl(q)}" target="_blank" rel="noopener">🗺️ Map</a><a class="btn" href="${dirUrl(q)}" target="_blank" rel="noopener">🧭 Directions</a>${full ? '' : `<a class="btn ghost" href="#place/${p.id}">More ›</a>`}</div>
  </article>`;
}

function stayCard(s, { compact = false } = {}) {
  const notes = store.get('stayNotes', {})[s.id] || '', t = todayISO(), tonight = t >= s.in && t < s.out && !s.visit;
  const nights = Math.round((Date.parse(s.out) - Date.parse(s.in)) / 864e5);
  return `<article class="card stay" id="s-${s.id}">
    <div class="kicker">${CITIES[s.city].flag} ${cityName(s.city)} · ${s.visit ? 'Visit' : `${nights} night${nights > 1 ? 's' : ''}`}${tonight ? ' · <b class="badge">Tonight</b>' : ''}</div>
    <h3>${esc(s.name)}</h3>
    <p class="dates">${s.visit ? '' : `🛬 ${dayLabel(s.in)} → 🛫 ${dayLabel(s.out)}`}</p>
    <dl><dt>📍 Address</dt><dd>${esc(s.address)}</dd>
      <dt>🕒 Times</dt><dd>${esc(s.times)}</dd>
      ${compact ? '' : `<dt>🚉 Nearby</dt><dd>${esc(s.near)}</dd><dt>🧳 Arriving</dt><dd>${esc(s.arrive)}</dd><dt>ℹ️ Good to know</dt><dd>${esc(s.notes)}</dd>`}</dl>
    ${compact ? '' : `<label class="note">📝 My notes (booking ref, room, address) — saved on this phone<textarea data-stay-note="${s.id}" rows="2" placeholder="e.g. booking ref, room number…">${esc(notes)}</textarea></label>`}
    <div class="actions"><a class="btn" href="${mapsUrl(s.visit && notes ? notes : s.name + ', ' + s.address)}" target="_blank" rel="noopener">🗺️ Map</a>
      ${s.phone ? `<a class="btn" href="tel:${s.phone.replace(/\s/g, '')}">📞 Call</a>` : ''}${compact ? `<a class="btn ghost" href="#stay">All stays ›</a>` : ''}</div>
  </article>`;
}

const FIELDS = [['date', 'Date', 'date'], ['from', 'From (city)'], ['to', 'To (city)'], ['depart', 'Departs', 'time-ish'], ['arrive', 'Arrives', 'time-ish'],
  ['fromStation', 'From station'], ['toStation', 'To station'], ['platform', 'Platform'], ['ref', 'Train / flight / seat'], ['notes', 'Notes']];
function legCard(l, editing = false) {
  if (editing) return `<form class="card leg editing" data-leg-form="${l.id}">
    <div class="kicker">${l.mode} Editing · saved on this phone</div>
    <div class="grid">${FIELDS.map(([k, label, type]) => `<label>${label}<input name="${k}" ${type === 'date' ? 'type="date"' : ''} value="${esc(l[k])}" ${k === 'notes' ? 'class="wide"' : ''}></label>`).join('')}</div>
    <div class="actions"><button class="btn" type="submit">💾 Save</button><button class="btn ghost" type="button" data-leg-cancel>Cancel</button>
      ${l.custom ? `<button class="btn danger" type="button" data-leg-del="${l.id}">🗑️ Delete</button>` : l.edited ? `<button class="btn ghost" type="button" data-leg-reset="${l.id}">↩︎ Back to plan</button>` : ''}</div></form>`;
  return `<article class="card leg" id="l-${l.id}">
    <div class="kicker">${dayLabel(l.date)}${l.edited ? ' · <b class="badge">Updated</b>' : ''}${l.custom ? ' · <b class="badge">Added</b>' : ''}</div>
    <h3><span class="mode">${l.mode}</span> ${esc(l.from)} → ${esc(l.to)}</h3>
    <div class="times"><div><small>Departs</small><b>${esc(l.depart) || '—'}</b><span>${esc(l.fromStation)}</span></div><i>➜</i><div><small>Arrives</small><b>${esc(l.arrive) || '—'}</b><span>${esc(l.toStation)}</span></div></div>
    <p class="meta"><span>🚏 Platform <b>${esc(l.platform) || 'tbc'}</b></span>${l.ref ? `<span>🎫 ${esc(l.ref)}</span>` : ''}</p>
    ${l.notes ? `<p class="tip">${esc(l.notes)}</p>` : ''}
    <div class="actions"><button class="btn" data-leg-edit="${l.id}">✏️ Update</button></div>
  </article>`;
}


// ---------- Walking routes ----------
const rad = d => d * Math.PI / 180;
const km = (a, b) => { const dl = rad(b[4] - a[4]), dp = rad(b[3] - a[3]), h = Math.sin(dp / 2) ** 2 + Math.cos(rad(a[3])) * Math.cos(rad(b[3])) * Math.sin(dl / 2) ** 2; return 6371 * 2 * Math.asin(Math.sqrt(h)); };
const STREET = 1.3; // streets are longer than a straight line
const walkLegs = w => w.stops.slice(1).map((s, i) => km(w.stops[i], s) * STREET);
const walkKm = w => walkLegs(w).reduce((a, b) => a + b, 0);
const walkSpan = w => { const c = [0, 0, 0, w.stops.reduce((a, s) => a + s[3], 0) / w.stops.length, w.stops.reduce((a, s) => a + s[4], 0) / w.stops.length]; return Math.max(...w.stops.map(s => km(c, s))); };
const mins = k => Math.round(k / 4.5 * 60);
const fmtKm = k => k < .975 ? Math.round(k * 1000 / 50) * 50 + ' m' : k.toFixed(1) + ' km';
const fmtMin = m => m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
const gmapsWalk = (from, to, via = []) => 'https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=' + encodeURIComponent(from) + '&destination=' + encodeURIComponent(to) + (via.length ? '&waypoints=' + via.map(encodeURIComponent).join('%7C') : '');
const embedWalk = w => 'https://maps.google.com/maps?saddr=' + encodeURIComponent(w.stops[0][2]) + '&daddr=' + w.stops.slice(1).map(s => encodeURIComponent(s[2])).join('+to:') + '&dirflg=w&output=embed';
const walksFor = date => WALKS.filter(w => w.days.includes(date));
const walksWith = id => WALKS.filter(w => w.stops.some(s => s[0] === id));

function walkCard(w, { full = false } = {}) {
  const legs = walkLegs(w), total = walkKm(w), q = w.stops.map(s => s[2]);
  const stopLink = s => s[0]?.startsWith('stay:') ? `#stay/${s[0].slice(5)}` : s[0] && placeById[s[0]] ? `#place/${s[0]}` : null;
  return `<article class="card walk" id="w-${w.id}">
    <div class="kicker">${CITIES[w.city].flag} ${cityName(w.city)} · ${w.optional ? '<b class="badge opt">⭐ Optional</b>' : w.days.map(d => dayLabel(d)).join(', ')}</div>
    <h3>${full ? esc(w.title) : `<a href="#walks/${w.id}">${esc(w.title)}</a>`}</h3>
    <p class="walkstats"><span>🚶 about <b>${fmtKm(total)}</b></span><span>⏱️ about <b>${fmtMin(mins(total))}</b> walking</span><span>📍 ${w.stops.length} stops, all within ${fmtKm(walkSpan(w))} of the centre</span></p>
    <p>${esc(w.note)}</p>${w.optional ? `<p class="tip">⭐ ${esc(CITIES[w.city].fits)}</p>` : ''}
    ${full ? `<div class="mapframe"><iframe title="Walking route map: ${esc(w.title)}" src="${embedWalk(w)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>` : ''}
    <ol class="stops">${w.stops.map((s, i) => { const l = stopLink(s); return `<li><span class="num">${i + 1}</span><div>${l ? `<a href="${l}">${esc(s[1])}</a>` : esc(s[1])}
      ${full && i < legs.length ? `<a class="leg-walk" href="${gmapsWalk(s[2], w.stops[i + 1][2])}" target="_blank" rel="noopener">↓ ${fmtKm(legs[i])} · ${fmtMin(Math.max(1, mins(legs[i])))} walk to ${i + 2}</a>` : ''}</div></li>`; }).join('')}</ol>
    <div class="actions"><a class="btn" href="${gmapsWalk(q[0], q.at(-1), q.slice(1, -1))}" target="_blank" rel="noopener">🗺️ Open walking route in Google Maps</a>${full ? '' : `<a class="btn ghost" href="#walks/${w.id}">Map & stops ›</a>`}</div>
  </article>`;
}

function renderWalks(id) {
  if (id) {
    const w = WALKS.find(x => x.id === id); if (!w) return renderWalks();
    view.innerHTML = `<div class="pager"><a href="javascript:history.back()">‹ Back</a><a href="#walks">All walks</a><span></span></div>${walkCard(w, { full: true })}
      <p class="muted small">Tip: tap a “walk to” line for turn-by-turn directions between two stops. Google Maps opens the route in its app; on some phones only the first few stops show in the browser.</p>`;
    return;
  }
  const cities = [...new Set(WALKS.filter(w => !w.optional).map(w => w.city))];
  view.innerHTML = `<h2>🚶 Walking routes</h2><p class="lead">A suggested walk for each area, kept short and compact. Tap a walk for the map, stops and directions.</p>
    ${cities.map(c => `<h3 class="sec light">${CITIES[c].flag} ${cityName(c)}</h3>${WALKS.filter(w => w.city === c).map(w => walkCard(w)).join('')}`).join('')}
    <h3 class="sec">⭐ Optional day trips</h3><p class="muted">Not on the plan yet. Each says which day it could fit.</p>${WALKS.filter(w => w.optional).map(w => walkCard(w)).join('')}`;
}

// ---------- Screens ----------
function renderDays() {
  const t = todayISO();
  const intro = t < TRIP.start ? `<p class="lead">Sixteen days, six cities, one family. Tap a day for its plan, places and travel.</p>` : '';
  view.innerHTML = `<h2>🗓️ Itinerary</h2>${intro}
    <div class="days">${DAYS.map(d => {
      const c = CITIES[d.city], st = d.stay && stayById[d.stay], first = d.stops.filter(s => s[0]).slice(0, 3);
      return `<a class="card day ${d.date === t ? 'is-today' : ''} ${d.date < t ? 'is-past' : ''}" href="#day/${d.date}">
        <div class="dhead"><div class="ddate"><b>${dayLabel(d.date, { day: 'numeric' })}</b><small>${dayLabel(d.date, { weekday: 'short' })}</small></div>
          <div><div class="kicker">${c.flag} ${c.name}${d.date === t ? ' · <b class="badge">Today</b>' : ''}</div><h3>${esc(d.title)}</h3></div></div>
        <ul class="peek">${first.map(s => `<li><time>${s[0]}</time>${esc(s[1])}</li>`).join('')}${d.stops.length > 3 ? `<li class="more">+${d.stops.length - 3} more</li>` : ''}</ul>
        ${st ? `<div class="sleep">🛏️ ${esc(st.name)}</div>` : ''}</a>`; }).join('')}</div>
    <a class="card extras" href="#walks"><div class="kicker">⭐ Optional extras</div><h3>Den Haag · Delft · Zwolle · Gouda · Zaanse Schans</h3><p class="muted">Ideas to add if you have time, with walks and suggestions for the best day.</p></a>`;
  const el = view.querySelector('.is-today'); if (el) el.scrollIntoView({ block: 'center' });
}

function renderDay(date) {
  const i = DAYS.findIndex(d => d.date === date); if (i < 0) return renderDays();
  const d = DAYS[i], c = CITIES[d.city], prev = DAYS[i - 1], next = DAYS[i + 1], st = d.stay && stayById[d.stay];
  const wn = WINTER.find(w => w.city === d.city);
  const stop = ([time, text, ref]) => {
    let extra = '';
    if (ref?.startsWith('stay:')) extra = `<a class="link" href="#stay/${ref.slice(5)}">🏨 ${esc(stayById[ref.slice(5)].name)} ›</a>`;
    else if (ref?.startsWith('leg:')) { const l = legById(ref.slice(4)); if (l) extra = `<a class="link" href="#transport/${l.id}">${l.mode} ${esc(l.fromStation)} ${esc(l.depart)} → ${esc(l.toStation)} · platform ${esc(l.platform) || 'tbc'} ›</a>`; }
    else if (ref && placeById[ref]) { const p = placeById[ref]; extra = `<a class="mini" href="#place/${p.id}">${photoBox(p, 'small')}<span><b>${esc(p.name)}</b><small>${esc(p.cat)} · tap for details</small></span></a>`; }
    return `<li><time>${time || '•'}</time><div><p>${esc(text)}</p>${extra}</div></li>`;
  };
  view.innerHTML = `<div class="pager">${prev ? `<a href="#day/${prev.date}">‹ ${dayLabel(prev.date)}</a>` : '<span></span>'}<a href="#days">All days</a>${next ? `<a href="#day/${next.date}">${dayLabel(next.date)} ›</a>` : '<span></span>'}</div>
    <section class="dayhero"><div class="kicker">${c.flag} ${c.name} · Day ${i + 1} of ${DAYS.length}</div><h2>${dayLabel(d.date, { weekday: 'long', day: 'numeric', month: 'long' })}</h2><p>${esc(d.title)}</p></section>
    <ol class="timeline">${d.stops.map(stop).join('')}</ol>
    ${walksFor(d.date).length ? `<h3 class="sec">🚶 Walking route${walksFor(d.date).length > 1 ? 's' : ''} for today</h3>${walksFor(d.date).map(w => walkCard(w)).join('')}` : ''}
    ${st ? `<h3 class="sec">🛏️ Sleeping tonight</h3>${stayCard(st, { compact: true })}` : ''}
    ${wn ? `<h3 class="sec">❄️ Winter notes for ${c.name}</h3><div class="card winter">${wn.items.map(([h, t]) => `<p><b>${h}</b><br>${esc(t)}</p>`).join('')}</div>` : ''}`;
  wirePhotos();
}

let placeFilter = { city: 'all', q: '' };
function renderPlaces() {
  const cities = [...new Set(PLACES.map(p => p.city))];
  const list = PLACES.filter(p => (placeFilter.city === 'all' || p.city === placeFilter.city || (placeFilter.city === 'optional' && p.optional)) && (!placeFilter.q || (p.name + p.cat + p.about).toLowerCase().includes(placeFilter.q.toLowerCase())));
  view.innerHTML = `<h2>📍 Places of interest</h2>
    <input class="search" type="search" placeholder="Search places, e.g. market, tower, museum" value="${esc(placeFilter.q)}" aria-label="Search places">
    <div class="chips"><button class="chip ${placeFilter.city === 'all' ? 'on' : ''}" data-city="all">All (${PLACES.length})</button>${cities.filter(c => !CITIES[c].optional).map(c => `<button class="chip ${placeFilter.city === c ? 'on' : ''}" data-city="${c}">${CITIES[c].flag} ${cityName(c)}</button>`).join('')}<button class="chip opt ${placeFilter.city === 'optional' ? 'on' : ''}" data-city="optional">⭐ Optional extras</button>${cities.filter(c => CITIES[c].optional).map(c => `<button class="chip ${placeFilter.city === c ? 'on' : ''}" data-city="${c}">⭐ ${cityName(c)}</button>`).join('')}</div>
    ${placeFilter.city === 'optional' || CITIES[placeFilter.city]?.optional ? `<p class="lead">Not on the plan yet: ideas you could add. Each card says which day it could fit.</p>` : ''}
    <div class="grid-cards">${list.map(p => placeCard(p)).join('') || '<p class="muted">No places match.</p>'}</div>`;
  view.querySelectorAll('[data-city]').forEach(b => b.onclick = () => { placeFilter.city = b.dataset.city; renderPlaces(); });
  const s = view.querySelector('.search'); s.oninput = () => { placeFilter.q = s.value; const pos = s.selectionStart; renderPlaces(); const n = view.querySelector('.search'); n.focus(); n.setSelectionRange(pos, pos); };
  wirePhotos();
}

function renderPlace(id) {
  const p = placeById[id]; if (!p) return renderPlaces();
  const same = PLACES.filter(x => x.city === p.city && x.id !== p.id);
  view.innerHTML = `<div class="pager"><a href="javascript:history.back()">‹ Back</a><a href="#places">All places</a><span></span></div>
    ${placeCard(p, { full: true }).replace('class="photo ', 'class="photo big ')}
    ${walksWith(p.id).length ? `<h3 class="sec">🚶 On these walks</h3><div class="chips">${walksWith(p.id).map(w => `<a class="chip" href="#walks/${w.id}">🚶 ${esc(w.title)}</a>`).join('')}</div>` : ''}
    <h3 class="sec">More in ${cityName(p.city)}</h3><div class="chips">${same.map(x => `<a class="chip" href="#place/${x.id}">${x.emoji} ${esc(x.name)}</a>`).join('')}</div>`;
  wirePhotos();
}

function renderStay(focus) {
  view.innerHTML = `<h2>🏨 Accommodation</h2><p class="lead">Seven hotels and one visit. Your notes are saved on this phone only.</p>${STAYS.map(s => stayCard(s)).join('')}`;
  view.querySelectorAll('[data-stay-note]').forEach(t => t.oninput = () => { const n = store.get('stayNotes', {}); n[t.dataset.stayNote] = t.value; store.set('stayNotes', n); });
  if (focus) document.getElementById('s-' + focus)?.scrollIntoView({ block: 'start' });
}

let editing = null;
function renderTransport(focus) {
  const legs = legsAll();
  view.innerHTML = `<h2>🚆 Transport changes</h2>
    <p class="lead">Every big move of the trip. Tap <b>Update</b> to add the real times, stations and platforms; changes are saved on this phone.</p>
    <div class="actions top"><button class="btn" data-share>📤 Share all as text</button><button class="btn ghost" data-add>➕ Add a journey</button></div>
    ${legs.map(l => legCard(l, editing === l.id)).join('')}
    <details class="card"><summary>🔁 Move my updates to another phone</summary><p class="muted">Copy this code on one phone and paste it on another.</p>
      <div class="actions"><button class="btn" data-export>Copy my updates</button><button class="btn ghost" data-import>Paste updates</button></div></details>`;
  const save = (id, data) => {
    const base = LEGS.find(l => l.id === id);
    if (base) { const e = legEdits(); e[id] = { ...data, mode: base.mode }; store.set('legs', e); }
    else store.set('extraLegs', store.get('extraLegs', []).map(l => l.id === id ? { ...l, ...data } : l));
  };
  view.querySelectorAll('[data-leg-edit]').forEach(b => b.onclick = () => { editing = b.dataset.legEdit; renderTransport(editing); });
  view.querySelectorAll('[data-leg-cancel]').forEach(b => b.onclick = () => { editing = null; renderTransport(); });
  view.querySelectorAll('[data-leg-reset]').forEach(b => b.onclick = () => { const e = legEdits(); delete e[b.dataset.legReset]; store.set('legs', e); editing = null; renderTransport(); });
  view.querySelectorAll('[data-leg-del]').forEach(b => b.onclick = () => { store.set('extraLegs', store.get('extraLegs', []).filter(l => l.id !== b.dataset.legDel)); editing = null; renderTransport(); });
  view.querySelectorAll('[data-leg-form]').forEach(f => f.onsubmit = e => {
    e.preventDefault(); const id = f.dataset.legForm, data = Object.fromEntries(new FormData(f));
    save(id, data);
    editing = null; renderTransport(id);
  });
  view.querySelector('[data-add]').onclick = () => {
    const id = 'x' + Date.now().toString(36), extra = store.get('extraLegs', []);
    extra.push({ id, custom: true, date: todayISO() < TRIP.start ? TRIP.start : todayISO(), mode: '🚆', from: '', to: '', depart: '', arrive: '', fromStation: '', toStation: '', platform: '', ref: '', notes: '' });
    store.set('extraLegs', extra); editing = id; renderTransport(id);
  };
  view.querySelector('[data-share]').onclick = async () => {
    const text = '🚆 ReisjeWinter2026 — transport\n\n' + legsAll().map(l => `${dayLabel(l.date)} ${l.mode} ${l.from} → ${l.to}\n  ${l.depart || '?'} ${l.fromStation} → ${l.arrive || '?'} ${l.toStation}\n  Platform: ${l.platform || 'tbc'}${l.ref ? ' · ' + l.ref : ''}${l.notes ? '\n  ' + l.notes : ''}`).join('\n\n');
    try { if (navigator.share) await navigator.share({ title: 'ReisjeWinter2026 transport', text }); else { await navigator.clipboard.writeText(text); toast('Copied — paste it in your chat'); } } catch {}
  };
  view.querySelector('[data-export]').onclick = async () => { try { await navigator.clipboard.writeText(btoa(unescape(encodeURIComponent(JSON.stringify({ legs: legEdits(), extra: store.get('extraLegs', []) }))))); toast('Code copied'); } catch { toast('Could not copy'); } };
  view.querySelector('[data-import]').onclick = () => {
    const code = prompt('Paste the update code'); if (!code) return;
    try { const d = JSON.parse(decodeURIComponent(escape(atob(code.trim())))); store.set('legs', { ...legEdits(), ...d.legs }); const ex = store.get('extraLegs', []); store.set('extraLegs', [...ex, ...d.extra.filter(x => !ex.some(y => y.id === x.id))]); renderTransport(); toast('Updates added'); }
    catch { toast('That code did not work'); }
  };
  if (focus) document.getElementById('l-' + focus)?.scrollIntoView({ block: 'center' }) || view.querySelector(`[data-leg-form="${focus}"]`)?.scrollIntoView({ block: 'center' });
}

function renderWinter() {
  view.innerHTML = `<h2>❄️ Winter notes</h2><p class="lead">Special winter attractions and seasonal tips, place by place.</p>
    ${WINTER.map(w => `<section class="card winter"><div class="kicker">${w.city === 'general' ? '🧭 Whole trip' : CITIES[w.city].flag + ' ' + cityName(w.city) + ' · ' + w.visit}</div>
      <h3>${w.city === 'general' ? 'Good to know everywhere' : cityName(w.city)}</h3>${w.items.map(([h, t]) => `<p><b>${h}</b><br>${esc(t)}</p>`).join('')}</section>`).join('')}`;
}

function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 2200); }

function route() {
  const [tab, arg] = (location.hash.slice(1) || 'days').split('/');
  const nav = { days: 'days', day: 'days', places: 'places', place: 'places', stay: 'stay', transport: 'transport', winter: 'winter', walks: 'walks' }[tab] || 'days';
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === nav));
  ({ day: () => renderDay(arg), places: renderPlaces, place: () => renderPlace(arg), stay: () => renderStay(arg), transport: () => renderTransport(arg), winter: renderWinter, walks: () => renderWalks(arg) }[tab] || renderDays)();
  if (tab !== 'days' && !arg) scrollTo(0, 0); else if (tab === 'day' || tab === 'place' || tab === 'walks') scrollTo(0, 0);
  todayChip();
}
addEventListener('hashchange', route);
route();
