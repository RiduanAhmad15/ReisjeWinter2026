import { TRIP, CITIES, DAYS } from './data/trip.js';
import { PLACES } from './data/places.js';
import { STAYS } from './data/stays.js';
import { LEGS } from './data/transport.js';
import { WINTER } from './data/winter.js';
import { WALKS } from './data/walks.js';
import { HISTORY } from './data/history.js';
import { HALAL, HALAL_TIPS } from './data/halal.js';
import { GUIDES, GUIDE_ORDER } from './data/guides.js';
import { DECKS, COUNTRIES } from './data/cards.js';
import { PHRASES, TOPICS } from './data/phrases.js';
import { STORY_INTRO, CHAPTERS } from './data/story.js';
import { storyArt, STORY_DEFS } from './story-art.js';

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
const cc = c => 'c-' + (CITIES[c]?.country || 'sg'); // country colour class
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
  return `<article class="card place ${cc(p.city)}" id="p-${p.id}">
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
  return `<article class="card stay ${cc(s.city)}" id="s-${s.id}">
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
  return `<article class="card walk ${cc(w.city)}" id="w-${w.id}">
    <div class="kicker">${CITIES[w.city].flag} ${cityName(w.city)} · ${w.optional ? '<b class="badge opt">⭐ Optional</b>' : w.extra ? '<b class="badge opt">✨ Scenic extra</b>' : w.days.map(d => dayLabel(d)).join(', ')}</div>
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


// ---------- My stops & notes (saved on this phone) ----------
// myStops: { 'YYYY-MM-DD': [{ id, time, text, where, note, place }] }   dayNotes: { 'YYYY-MM-DD': 'text' }
const myStops = () => store.get('myStops', {});
const dayNotes = () => store.get('dayNotes', {});
const myFor = date => myStops()[date] || [];
function saveMine(date, list) { const all = myStops(); if (list.length) all[date] = list; else delete all[date]; store.set('myStops', all); }
const mineCount = date => myFor(date).length + (dayNotes()[date]?.trim() ? 1 : 0);
let stopEdit = null; // { date, id } while the form is open; id null = new stop
function placeOptions(selected, city) {
  const cities = [city, ...Object.keys(CITIES).filter(c => c !== city)];
  return `<option value="">— none —</option>` + cities.map(c => {
    const ps = PLACES.filter(p => p.city === c); if (!ps.length) return '';
    return `<optgroup label="${esc(cityName(c))}">${ps.map(p => `<option value="${p.id}" ${p.id === selected ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</optgroup>`;
  }).join('');
}
function stopForm(date, st, city) {
  st = st || { id: '', time: '', text: '', where: '', note: '', place: '' };
  return `<form class="card leg editing mystop-form" data-stop-form="${date}" data-stop-id="${st.id}">
    <h4>${st.id ? '✏️ Edit my stop' : '➕ Add my stop'}</h4>
    <div class="grid">
      <label>Time<input name="time" type="time" value="${esc(st.time)}"></label>
      <label>What<input name="text" required maxlength="140" value="${esc(st.text)}" placeholder="e.g. Coffee at the market"></label>
      <label>Where (address or name, optional)<input name="where" maxlength="160" value="${esc(st.where)}" placeholder="for the map button"></label>
      <label>Link a place card (optional)<select name="place">${placeOptions(st.place, city)}</select></label>
      <label class="wide">Note<textarea name="note" rows="3" maxlength="1000" placeholder="Tickets, opening hours, reminders…">${esc(st.note)}</textarea></label>
    </div>
    <div class="actions"><button class="btn" type="submit">💾 Save</button><button class="btn ghost" type="button" data-stop-cancel>Cancel</button>${st.id ? `<button class="btn danger" type="button" data-stop-del="${st.id}">🗑️ Delete</button>` : ''}</div></form>`;
}
function dayAsText(d) {
  const mine = myFor(d.date), note = dayNotes()[d.date];
  const items = mergedStops(d).map(x => x.mine ? `${x.time || '•'}  📝 ${x.s.text}${x.s.where ? ' (' + x.s.where + ')' : ''}${x.s.note ? '\n      ' + x.s.note : ''}` : `${x.time || '•'}  ${x.s[1]}`);
  return `🗓️ ${dayLabel(d.date, { weekday: 'long', day: 'numeric', month: 'long' })} · ${cityName(d.city)}\n${titleOf(d)}\n\n${items.join('\n')}${note?.trim() ? '\n\n📝 Notes: ' + note.trim() : ''}${mine.length ? '' : ''}`;
}
// ---------- Admin only: WhatsApp summary (point form with emoji) ----------
// Admin mode is a switch on this phone: tap the version line at the bottom 5 times to turn it on or off.
const isAdmin = () => !!store.get('admin', false);
const WA_EMOJI = [[/train|ice\b|→|depart/i, '🚆'], [/taxi/i, '🚕'], [/cable car|seilbahn/i, '🚡'], [/flight|schiphol|airport/i, '✈️'], [/breakfast|coffee|caf[eé]|java|illy/i, '☕'],
  [/lunch|dinner|frit|bowl|pizza|food/i, '🍽️'], [/christmas market|weihnachtsmarkt|winter wonders|nikolausdorf|markt der engel/i, '🎄'], [/mosque|camii|masjid/i, '🕌'], [/shopping|mall|westfield|tk maxx|haribo|catharijne/i, '🛍️'],
  [/check (in|out)|hotel|crowne|yooma|back to the/i, '🏨'], [/fortress|festung|burcht|castle/i, '🏰'], [/church|minster|basilica|cathedral|kerk|dom\b/i, '⛪'], [/laundry/i, '🧺'], [/museum|-haus|rathaus|town hall|marktplatz|square|plein/i, '🏛️'], [/welcome|surprise/i, '🎉'],
  [/walk|explore|visit|town|old town|riverside/i, '🚶'], [/run\b/i, '🏃']];
const waEmoji = t => (WA_EMOJI.find(([re]) => re.test(t)) || [0, '📍'])[1];
function waSummary(d) {
  const lines = mergedStops(d).map(x => {
    let time = x.mine ? x.time : x.s[0], text = x.mine ? x.s.text : x.s[1], seen = '';
    const m = text.match(/\s*\(maybe passed:?\s*([^)]*)\)/i); if (m) { seen = m[1].trim(); text = text.replace(m[0], ''); }
    const lead = /^\p{Extended_Pictographic}/u.test(text) ? '' : waEmoji(text) + ' ';
    return `${lead}${time ? '*' + time + '* ' : ''}${text.trim()}${seen ? `\n    👀 _${seen}_` : ''}`;
  });
  const note = dayNotes()[d.date];
  return `🗓️ *${dayLabel(d.date, { weekday: 'short', day: 'numeric', month: 'short' })} · ${cityName(d.city)}* ${CITIES[d.city]?.flag || ''}\n_${titleOf(d)}_\n\n${lines.join('\n')}${note?.trim() ? '\n\n📝 ' + note.trim() : ''}\n\n❄️ ReisjeWinter2026`;
}
// ---------- Plan edits (saved on this phone): change, remove or restore any planned stop; rename a day ----------
// planEdits: { 'YYYY-MM-DD': { 'origTime|origText': { time, text } | { removed: true } } }   dayTitles: { 'YYYY-MM-DD': 'title' }
const planEdits = () => store.get('planEdits', {});
const dayTitles = () => store.get('dayTitles', {});
const pkey = s => s[0] + '|' + s[1];
const editOf = (date, s) => (planEdits()[date] || {})[pkey(s)];
function setEdit(date, s, v) { const all = planEdits(), d = all[date] || {}; if (v) d[pkey(s)] = v; else delete d[pkey(s)]; if (Object.keys(d).length) all[date] = d; else delete all[date]; store.set('planEdits', all); }
const titleOf = d => dayTitles()[d.date] || d.title;
// the plan as it stands on this phone: edits applied, removed stops left out
const effStops = d => d.stops.map((s, i) => { const e = editOf(d.date, s); return { i, orig: s, removed: !!e?.removed, edited: !!e && !e.removed, s: e && !e.removed ? [e.time ?? s[0], e.text || s[1], s[2]] : s }; });
const liveStops = d => effStops(d).filter(x => !x.removed);
// ticks: a day with done: true in the data starts fully ticked; each stop can be ticked/unticked on this phone
const doneMap = () => store.get('doneStops', {});
const isDone = (d, orig) => { const v = (doneMap()[d.date] || {})[pkey(orig)]; return v === undefined ? (!!d.done || orig[3] === true) : v; };
function setDone(d, orig, v) { const all = doneMap(), m = all[d.date] || {}; m[pkey(orig)] = v; all[d.date] = m; store.set('doneStops', all); }
const doneCount = d => { const live = liveStops(d); return [live.filter(x => isDone(d, x.orig)).length, live.length]; };
const changedCount = date => Object.keys(planEdits()[date] || {}).length + (dayTitles()[date] ? 1 : 0);
// plan stops keep their order; my stops slot in by time (untimed ones go last)
function mergedStops(d) {
  let last = '00:00';
  const plan = liveStops(d).map(x => { const s = x.s; if (s[0]) last = s[0]; return { mine: false, s, idx: x.i, edited: x.edited, time: s[0], key: (s[0] || last) + ':' + String(x.i).padStart(3, '0') }; });
  const mine = myFor(d.date).map((s, i) => ({ mine: true, s, time: s.time, key: (s.time || '99:99') + ':5' + String(i).padStart(2, '0') }));
  return [...plan, ...mine].sort((a, b) => a.key.localeCompare(b.key));
}
async function shareText(title, text) {
  try { if (navigator.share) await navigator.share({ title, text }); else { await navigator.clipboard.writeText(text); toast('Copied — paste it in your chat'); } } catch {}
}

// ---------- Screens ----------
function renderDays() {
  const t = todayISO();
  const intro = t < TRIP.start ? `<p class="lead">Sixteen days, three countries, one family. Tap a day for its plan, places, walks and travel.</p>` : '';
  view.innerHTML = `<h2>🗓️ Itinerary</h2>${intro}${guideStrip()}
    <a class="card wxchip" href="#weather"><span>🌨️</span><div><b>Weather & snow check</b><small>Frankfurt · London · Amsterdam · Leiden · Utrecht · Groningen · Brussels · Ghent · Cologne · Vienna</small></div><i>›</i></a>
    <div class="days">${DAYS.map(d => {
      const c = CITIES[d.city], st = d.stay && stayById[d.stay], live = liveStops(d).map(x => x.s), first = live.filter(s => s[0]).slice(0, 3);
      return `<a class="card day ${cc(d.city)} ${d.date === t ? 'is-today' : ''} ${d.date < t ? 'is-past' : ''}" href="#day/${d.date}">
        <div class="dhead"><div class="ddate"><b>${dayLabel(d.date, { day: 'numeric' })}</b><small>${dayLabel(d.date, { weekday: 'short' })}</small></div>
          <div><div class="kicker">${c.flag} ${c.name}${d.date === t ? ' · <b class="badge">Today</b>' : ''}</div><h3>${esc(titleOf(d))}</h3></div></div>
        <ul class="peek">${first.map(s => `<li><time>${s[0]}</time>${esc(s[1])}</li>`).join('')}${live.length > 3 ? `<li class="more">+${live.length - 3} more</li>` : ''}</ul>${(() => { const [n, m] = doneCount(d); return n && n === m ? '<div class="minechip donechip">✅ Completed</div>' : n ? `<div class="minechip donechip">✅ ${n}/${m} done</div>` : ''; })()}${changedCount(d.date) ? '<div class="minechip edchip">✏️ plan edited</div>' : ''}
        ${st ? `<div class="sleep">🛏️ ${esc(st.name)}</div>` : ''}${mineCount(d.date) ? `<div class="minechip">📝 ${myFor(d.date).length ? `${myFor(d.date).length} my stop${myFor(d.date).length > 1 ? 's' : ''}` : ''}${myFor(d.date).length && dayNotes()[d.date]?.trim() ? ' · ' : ''}${dayNotes()[d.date]?.trim() ? 'notes' : ''}</div>` : ''}</a>`; }).join('')}</div>
    <a class="card extras" href="#walks"><div class="kicker">⭐ Optional extras</div><h3>Aachen · Monschau · Rotterdam · Eindhoven · Amersfoort · Gouda · Zaanse Schans · Vienna</h3><p class="muted">Ideas to add if you have time, plus scenic extra walks in Cologne, Brussels and Amsterdam.</p></a>
    <details class="card"><summary>📝 My stops, notes & plan edits: share, back up or move to another phone</summary>
      <p class="muted">Your own stops, day notes and changes to the plan are saved on this phone only. Copy the code to keep a backup or to paste on another phone.</p>
      <div class="actions"><button class="btn" data-mine-share>📤 Share all my notes</button><button class="btn ghost" data-mine-export>Copy backup code</button><button class="btn ghost" data-mine-import>Paste code</button></div></details>`;
  const el = view.querySelector('.is-today'); if (el) el.scrollIntoView({ block: 'center' });
  view.querySelector('[data-mine-share]').onclick = () => {
    const days = DAYS.filter(d => mineCount(d.date));
    if (!days.length) return toast('No notes yet — open a day and tap ➕ Add my stop');
    shareText('ReisjeWinter2026 — my notes', '📝 ReisjeWinter2026 — my stops & notes\n\n' + days.map(d => { const m = myFor(d.date), n = dayNotes()[d.date]?.trim();
      return `🗓️ ${dayLabel(d.date)} · ${cityName(d.city)}\n${m.sort((a, b) => (a.time || '99').localeCompare(b.time || '99')).map(x => `  ${x.time || '•'} ${x.text}${x.where ? ' (' + x.where + ')' : ''}${x.note ? '\n     ' + x.note : ''}`).join('\n')}${n ? `\n  Notes: ${n}` : ''}`; }).join('\n\n'));
  };
  view.querySelector('[data-mine-export]').onclick = async () => { try { await navigator.clipboard.writeText(btoa(unescape(encodeURIComponent(JSON.stringify({ myStops: myStops(), dayNotes: dayNotes(), planEdits: planEdits(), dayTitles: dayTitles(), doneStops: doneMap() }))))); toast('Backup code copied'); } catch { toast('Could not copy'); } };
  view.querySelector('[data-mine-import]').onclick = () => {
    const code = prompt('Paste the backup code'); if (!code) return;
    try { const d = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
      const ms = myStops(); Object.entries(d.myStops || {}).forEach(([k, list]) => { const have = ms[k] || []; ms[k] = [...have, ...list.filter(x => !have.some(y => y.id === x.id))]; }); store.set('myStops', ms);
      const dn = dayNotes(); Object.entries(d.dayNotes || {}).forEach(([k, v]) => { if (v && !dn[k]?.includes(v)) dn[k] = dn[k] ? dn[k] + '\n' + v : v; }); store.set('dayNotes', dn);
      if (d.planEdits) { const pe = planEdits(); Object.entries(d.planEdits).forEach(([k, v]) => { pe[k] = { ...(pe[k] || {}), ...v }; }); store.set('planEdits', pe); }
      if (d.dayTitles) store.set('dayTitles', { ...dayTitles(), ...d.dayTitles });
      if (d.doneStops) { const dm = doneMap(); Object.entries(d.doneStops).forEach(([k, v]) => { dm[k] = { ...(dm[k] || {}), ...v }; }); store.set('doneStops', dm); }
      renderDays(); toast('Notes and plan edits added'); } catch { toast('That code did not work'); }
  };
}

function myStopLi(st, date) {
  const p = st.place && placeById[st.place];
  const q = st.where || (p ? `${p.name}, ${cityName(p.city)}` : '');
  return `<li class="mine"><time>${esc(st.time) || '•'}</time><div><p><span class="mytag">📝 My stop</span> ${esc(st.text)}</p>
    ${st.where ? `<p class="small">📍 ${esc(st.where)}</p>` : ''}${st.note ? `<p class="mynote">${esc(st.note).replace(/\n/g, '<br>')}</p>` : ''}
    ${p ? `<a class="mini" href="#place/${p.id}">${photoBox(p, 'small')}<span><b>${esc(p.name)}</b><small>${esc(p.cat)} · tap for details</small></span></a>` : ''}
    <div class="actions">${q ? `<a class="btn small ghost" href="${mapsUrl(q)}" target="_blank" rel="noopener">🗺️ Map</a><a class="btn small ghost" href="${dirUrl(q)}" target="_blank" rel="noopener">🧭 Directions</a>` : ''}<button class="btn small ghost" data-stop-edit="${st.id}">✏️ Edit</button></div></div></li>`;
}

let planEdit = null; // { date, idx } while a planned stop is being edited
function planForm(d, idx) {
  const s = d.stops[idx], e = editOf(d.date, s), cur = e && !e.removed ? [e.time ?? s[0], e.text || s[1]] : s;
  return `<li class="planli"><form class="card leg editing planform" data-plan-form>
    <h4>✏️ Edit planned stop</h4>
    <div class="grid">
      <label>Time<input name="time" type="time" value="${esc(cur[0])}"></label>
      <label class="wide">What<textarea name="text" rows="3" required maxlength="400">${esc(cur[1])}</textarea></label>
    </div>
    ${e ? `<p class="muted small">Original: ${esc(s[0]) || '•'} ${esc(s[1])}</p>` : ''}
    <div class="actions"><button class="btn" type="submit">💾 Save</button><button class="btn ghost" type="button" data-plan-cancel>Cancel</button>${e ? '<button class="btn ghost" type="button" data-plan-orig>↩︎ Original</button>' : ''}<button class="btn danger" type="button" data-plan-remove>🗑️ Remove</button></div></form></li>`;
}
function renderDay(date) {
  const i = DAYS.findIndex(d => d.date === date); if (i < 0) return renderDays();
  const d = DAYS[i], c = CITIES[d.city], prev = DAYS[i - 1], next = DAYS[i + 1], st = d.stay && stayById[d.stay];
  const wn = WINTER.find(w => w.city === d.city);
  const stop = ([time, text, ref], idx, edited) => {
    let extra = '';
    if (ref?.startsWith('stay:')) extra = `<a class="link" href="#stay/${ref.slice(5)}">🏨 ${esc(stayById[ref.slice(5)].name)} ›</a>`;
    else if (ref?.startsWith('leg:')) { const l = legById(ref.slice(4)); if (l) extra = `<a class="link" href="#transport/${l.id}">${l.mode} ${esc(l.fromStation)} ${esc(l.depart)} → ${esc(l.toStation)} · platform ${esc(l.platform) || 'tbc'} ›</a>`; }
    else if (ref && placeById[ref]) { const p = placeById[ref]; extra = `<a class="mini" href="#place/${p.id}">${photoBox(p, 'small')}<span><b>${esc(p.name)}</b><small>${esc(p.cat)} · tap for details</small></span></a>`; }
    if (planEdit && planEdit.date === d.date && planEdit.idx === idx) return planForm(d, idx);
    const done = isDone(d, d.stops[idx]);
    return `<li class="${edited ? 'edited' : ''} ${done ? 'done' : ''}"><time>${done ? '<span class="tickmark">✅</span>' : ''}${time || '•'}</time><div><p>${edited ? '<span class="mytag edtag">✏️ Edited</span> ' : ''}${esc(text)}</p>${extra}<div class="actions plan-acts"><button class="btn small ${done ? 'tickon' : 'ghost'}" data-tick="${idx}">${done ? '✅ Done' : '☐ Tick'}</button><button class="btn small ghost" data-plan-edit="${idx}">✏️ Edit</button><button class="btn small ghost" data-plan-del="${idx}">🗑️ Remove</button></div></div></li>`;
  };
  const removed = effStops(d).filter(x => x.removed);
  view.innerHTML = `<div class="pager">${prev ? `<a href="#day/${prev.date}">‹ ${dayLabel(prev.date)}</a>` : '<span></span>'}<a href="#days">All days</a>${next ? `<a href="#day/${next.date}">${dayLabel(next.date)} ›</a>` : '<span></span>'}</div>
    <section class="dayhero ${cc(d.city)}"><div class="kicker">${c.flag} ${c.name} · Day ${i + 1} of ${DAYS.length}</div><h2>${dayLabel(d.date, { weekday: 'long', day: 'numeric', month: 'long' })}</h2><p>${esc(titleOf(d))} <button class="linkbtn" data-title-edit title="Rename this day">✏️</button></p>${(() => { const [n, m] = doneCount(d); return `<div class="progress"><span>${n === m && m ? '✅ Day completed' : `✅ ${n} of ${m} done`}</span><button class="linkbtn" data-tick-all>${n === m ? 'Clear ticks' : 'Tick all'}</button></div>`; })()}</section>
    <div class="chips daylinks">${HALAL.some(h => h.city === d.city) ? `<a class="chip" href="#halal/${d.city}">🥙 Halal food in ${c.name}</a>` : ''}${HISTORY.some(h => h.city === d.city) ? `<a class="chip" href="#history/${d.city}">📜 History of ${c.name}</a>` : ''}${deckById[d.city] ? `<a class="chip" href="#cards/${d.city}">🃏 ${c.name} travel cards</a>` : ''}<a class="chip" href="#phrases/${c.country === 'de' ? 'de' : 'nl'}">🗣️ Phrases</a><a class="chip" href="#weather">🌨️ Weather</a></div>
    <ol class="timeline ${cc(d.city)}">${mergedStops(d).map(x => x.mine ? myStopLi(x.s, d.date) : stop(x.s, x.idx, x.edited)).join('')}</ol>
    ${removed.length ? `<details class="card removed"><summary>🗑️ Removed from this day (${removed.length}): tap to restore</summary><ul>${removed.map(x => `<li><span><time>${esc(x.orig[0]) || '•'}</time> ${esc(x.orig[1])}</span><button class="btn small ghost" data-plan-restore="${x.i}">↩︎ Restore</button></li>`).join('')}</ul></details>` : ''}
    ${changedCount(d.date) ? `<p class="muted small">✏️ You changed this day’s plan on this phone. <button class="linkbtn" data-plan-reset>Reset the whole day to the original plan</button></p>` : ''}
    ${stopEdit && stopEdit.date === d.date ? stopForm(d.date, stopEdit.id ? myFor(d.date).find(x => x.id === stopEdit.id) : { id: '', time: '', text: stopEdit.text || '', where: '', note: '', place: stopEdit.place || '' }, d.city)
      : `<div class="actions mine-actions"><button class="btn" data-stop-add>➕ Add my stop</button><button class="btn ghost" data-day-share>📤 Share this day</button>${isAdmin() ? '<button class="btn ghost" data-day-wa>💬 Copy WhatsApp summary</button>' : ''}</div>`}
    <div class="card note daynote"><label>📝 My notes for ${dayLabel(d.date)}<textarea data-day-note rows="3" placeholder="Anything for this day: bookings, ideas, what we loved…">${esc(dayNotes()[d.date] || '')}</textarea></label><small class="muted">Saved on this phone as you type.</small></div>
    ${walksFor(d.date).length ? `<h3 class="sec">🚶 Walking route${walksFor(d.date).length > 1 ? 's' : ''} for today</h3>${walksFor(d.date).map(w => walkCard(w)).join('')}` : ''}
    ${st ? `<h3 class="sec">🛏️ Sleeping tonight</h3>${stayCard(st, { compact: true })}` : ''}
    ${wn ? `<h3 class="sec">❄️ Winter notes for ${c.name}</h3><div class="card winter">${wn.items.map(([h, t]) => `<p><b>${h}</b><br>${esc(t)}</p>`).join('')}</div>` : ''}`;
  wirePhotos();
  const again = (focus) => { const y = scrollY; renderDay(date); scrollTo(0, y); if (focus) view.querySelector(focus)?.scrollIntoView({ block: 'center' }); };
  view.querySelector('[data-stop-add]')?.addEventListener('click', () => { planEdit = null; stopEdit = { date, id: null }; again('.mystop-form'); view.querySelector('.mystop-form input[name=time]')?.focus(); });
  view.querySelector('[data-day-share]')?.addEventListener('click', () => shareText('ReisjeWinter2026 — ' + dayLabel(date), dayAsText(d)));
  view.querySelector('[data-day-wa]')?.addEventListener('click', async () => { const t = waSummary(d); try { await navigator.clipboard.writeText(t); toast('Copied — paste it in WhatsApp'); } catch { prompt('Copy this summary', t); } });
  view.querySelectorAll('[data-tick]').forEach(b => b.onclick = () => { const s = d.stops[+b.dataset.tick]; setDone(d, s, !isDone(d, s)); again(); });
  view.querySelector('[data-tick-all]')?.addEventListener('click', () => { const [n, m] = doneCount(d); const v = n !== m; liveStops(d).forEach(x => setDone(d, x.orig, v)); again(); toast(v ? 'Whole day ticked ✅' : 'Ticks cleared'); });
  view.querySelectorAll('[data-plan-edit]').forEach(b => b.onclick = () => { planEdit = { date, idx: +b.dataset.planEdit }; stopEdit = null; again('.planform'); });
  view.querySelectorAll('[data-plan-del]').forEach(b => b.onclick = () => { const s = d.stops[+b.dataset.planDel]; setEdit(date, s, { removed: true }); again(); toast('Removed — restore it at the bottom of the day'); });
  view.querySelectorAll('[data-plan-restore]').forEach(b => b.onclick = () => { setEdit(date, d.stops[+b.dataset.planRestore], null); again(); toast('Stop restored'); });
  view.querySelector('[data-plan-reset]')?.addEventListener('click', () => { if (!confirm('Put this day back to the original plan? Your own stops and notes stay.')) return; const all = planEdits(); delete all[date]; store.set('planEdits', all); const t = dayTitles(); delete t[date]; store.set('dayTitles', t); planEdit = null; again(); toast('Day reset to the plan'); });
  view.querySelector('[data-title-edit]')?.addEventListener('click', () => { const v = prompt('Title for this day (leave empty for the original)', titleOf(d)); if (v === null) return; const t = dayTitles(); if (v.trim() && v.trim() !== d.title) t[date] = v.trim().slice(0, 120); else delete t[date]; store.set('dayTitles', t); again(); });
  const pf = view.querySelector('[data-plan-form]');
  if (pf) {
    const s = d.stops[planEdit.idx];
    pf.onsubmit = e => { e.preventDefault(); const v = Object.fromEntries(new FormData(pf)); const text = v.text.trim(); if (!text) return toast('Add what the stop is');
      setEdit(date, s, v.time === s[0] && text === s[1] ? null : { time: v.time || '', text }); planEdit = null; again(); toast('Stop updated'); };
    pf.querySelector('[data-plan-cancel]').onclick = () => { planEdit = null; again(); };
    pf.querySelector('[data-plan-orig]')?.addEventListener('click', () => { setEdit(date, s, null); planEdit = null; again(); toast('Back to the original'); });
    pf.querySelector('[data-plan-remove]').onclick = () => { setEdit(date, s, { removed: true }); planEdit = null; again(); toast('Removed — restore it at the bottom of the day'); };
  }
  view.querySelectorAll('[data-stop-edit]').forEach(b => b.onclick = () => { stopEdit = { date, id: b.dataset.stopEdit }; again('.mystop-form'); });
  view.querySelector('[data-stop-cancel]')?.addEventListener('click', () => { stopEdit = null; again(); });
  view.querySelector('[data-stop-del]')?.addEventListener('click', e => { if (!confirm('Delete this stop?')) return; saveMine(date, myFor(date).filter(x => x.id !== e.target.dataset.stopDel)); stopEdit = null; again(); toast('Stop deleted'); });
  const f = view.querySelector('[data-stop-form]');
  if (f) f.onsubmit = e => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(f)); const id = f.dataset.stopId;
    const item = { id: id || 'm' + Date.now().toString(36), time: v.time || '', text: v.text.trim(), where: v.where.trim(), note: v.note.trim(), place: v.place || '' };
    if (!item.text) return toast('Add what the stop is');
    const list = myFor(date); saveMine(date, id ? list.map(x => x.id === id ? item : x) : [...list, item]);
    stopEdit = null; again(); toast(id ? 'Stop updated' : 'Stop added to ' + dayLabel(date));
  };
  const dn = view.querySelector('[data-day-note]');
  if (dn) dn.oninput = () => { const all = dayNotes(); if (dn.value.trim()) all[date] = dn.value; else delete all[date]; store.set('dayNotes', all); };
}

let placeFilter = { city: 'all', q: '' };
function renderPlaces() {
  const cities = [...new Set(PLACES.map(p => p.city))];
  const list = PLACES.filter(p => (placeFilter.city === 'all' || p.city === placeFilter.city || (placeFilter.city === 'optional' && p.optional)) && (!placeFilter.q || (p.name + p.cat + p.about).toLowerCase().includes(placeFilter.q.toLowerCase())));
  view.innerHTML = `<h2>📍 Places of interest</h2>${guideStrip()}<a class="card wxchip" href="#cards"><span>🃏</span><div><b>Travel cards</b><small>Germany · Netherlands · Belgium · soccer stadiums · Dutch & German phrases</small></div><i>›</i></a>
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
    <form class="card addtoday" data-addday><h4>📝 Add to my day</h4><div class="row2"><select name="date" aria-label="Day">${DAYS.map(d => `<option value="${d.date}" ${d.city === p.city ? 'selected' : ''}>${dayLabel(d.date)} · ${esc(cityName(d.city))}</option>`).join('')}</select><input name="time" type="time" aria-label="Time"><button class="btn" type="submit">➕ Add</button></div></form>
    <h3 class="sec">More in ${cityName(p.city)}</h3><div class="chips">${same.map(x => `<a class="chip" href="#place/${x.id}">${x.emoji} ${esc(x.name)}</a>`).join('')}</div>`;
  wirePhotos();
  const af = view.querySelector('[data-addday]');
  const firstDay = DAYS.find(d => d.city === p.city); if (!firstDay) af.querySelector('select').selectedIndex = 0;
  af.onsubmit = e => { e.preventDefault(); const v = Object.fromEntries(new FormData(af));
    saveMine(v.date, [...myFor(v.date), { id: 'm' + Date.now().toString(36), time: v.time || '', text: p.name, where: '', note: '', place: p.id }]);
    toast('Added to ' + dayLabel(v.date)); location.hash = '#day/' + v.date; };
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

// ---------- Weather & snow (Open-Meteo, free, no key) ----------
const WX_PLACES = [['Frankfurt', 50.11, 8.68, 'de'], ['London', 51.51, -0.13, 'uk'], ['Amsterdam', 52.37, 4.90, 'nl'], ['Leiden', 52.16, 4.49, 'nl'], ['Utrecht', 52.09, 5.12, 'nl'], ['Groningen', 53.22, 6.57, 'nl'],
  ['Brussels', 50.85, 4.35, 'be'], ['Ghent', 51.05, 3.72, 'be'], ['Cologne', 50.94, 6.96, 'de'], ['Vienna', 48.21, 16.37, 'at']];
const WX = c => c === 0 ? ['☀️', 'Clear'] : c <= 2 ? ['⛅', 'Partly cloudy'] : c === 3 ? ['☁️', 'Overcast'] : c <= 48 ? ['🌫️', 'Fog']
  : c <= 57 ? ['🌦️', 'Drizzle'] : c <= 67 ? ['🌧️', 'Rain'] : c <= 77 ? ['❄️', 'Snow'] : c <= 82 ? ['🌦️', 'Showers'] : c <= 86 ? ['🌨️', 'Snow showers'] : ['⛈️', 'Thunderstorm'];
const isSnow = c => (c >= 71 && c <= 77) || c === 85 || c === 86;
async function loadWeather() {
  const q = (i) => WX_PLACES.map(p => p[i]).join(',');
  const u = `https://api.open-meteo.com/v1/forecast?latitude=${q(1)}&longitude=${q(2)}&current=temperature_2m,apparent_temperature,weather_code,snowfall,wind_speed_10m&hourly=snow_depth&forecast_hours=1&daily=weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_probability_max&forecast_days=3&timezone=auto`;
  const r = await fetch(u); if (!r.ok) throw new Error('weather ' + r.status);
  let d = await r.json(); if (!Array.isArray(d)) d = [d];
  const data = { at: Date.now(), places: d.map((x, i) => ({ name: WX_PLACES[i][0], country: WX_PLACES[i][3], cur: x.current, depth: x.hourly?.snow_depth?.[0] ?? 0, daily: x.daily })) };
  store.set('wx2', data); return data;
}
function wxCards(data) {
  return data.places.map(p => {
    const c = p.cur, [ic, label] = WX(c.weather_code), next = (p.daily.snowfall_sum || []).reduce((a, b) => a + (b || 0), 0), depth = Math.round((p.depth || 0) * 100);
    const snowNow = c.snowfall > 0 || isSnow(c.weather_code);
    const verdict = snowNow ? '❄️ Snowing now' : depth > 0 ? `☃️ ${depth} cm snow on the ground` : next >= 0.5 ? `🌨️ Snow likely: about ${next.toFixed(1)} cm in 3 days` : '🚫 No snow expected';
    return `<article class="card wx c-${p.country}"><div class="wxtop"><span class="wxicon">${ic}</span><div><h3>${p.name}</h3><small>${label} · feels ${Math.round(c.apparent_temperature)}° · wind ${Math.round(c.wind_speed_10m)} km/h</small></div><b class="wxtemp">${Math.round(c.temperature_2m)}°</b></div>
      <p class="snow-verdict ${snowNow || depth > 0 || next >= 0.5 ? 'yes' : ''}">${verdict}</p>
      <div class="wxdays">${p.daily.time.map((t, i) => `<div><small>${i ? dayLabel(t, { weekday: 'short' }) : 'Today'}</small><span>${WX(p.daily.weather_code[i])[0]}</span><b>${Math.round(p.daily.temperature_2m_max[i])}° / ${Math.round(p.daily.temperature_2m_min[i])}°</b><small>${p.daily.snowfall_sum[i] > 0 ? '❄️ ' + p.daily.snowfall_sum[i].toFixed(1) + ' cm' : '💧 ' + (p.daily.precipitation_probability_max[i] ?? 0) + '%'}</small></div>`).join('')}</div></article>`;
  }).join('');
}
async function renderWeather(refresh = false) {
  const cached = store.get('wx2', null), fresh = cached && Date.now() - cached.at < 30 * 60e3;
  const shell = (body, note) => `<h2>🌨️ Weather & snow check</h2><p class="lead">Current weather and snow for the main places. ${note}</p>
    <div class="actions top"><button class="btn" data-wx-refresh>🔄 Refresh now</button></div><div class="grid-cards">${body}</div>
    <h2 class="sec2">❄️ Winter notes</h2><p class="lead">Special winter attractions and seasonal tips, place by place.</p>
    ${WINTER.map(w => `<section class="card winter ${w.city === 'general' ? '' : cc(w.city)}"><div class="kicker">${w.city === 'general' ? '🧭 Whole trip' : CITIES[w.city].flag + ' ' + cityName(w.city) + ' · ' + w.visit}</div>
      <h3>${w.city === 'general' ? 'Good to know everywhere' : cityName(w.city)}</h3>${w.items.map(([h, t]) => `<p><b>${h}</b><br>${esc(t)}</p>`).join('')}</section>`).join('')}
    <p class="muted small">Weather data: Open-Meteo.com (free, updated hourly). Snow depth is a model estimate.</p>`;
  const wire = () => { const b = view.querySelector('[data-wx-refresh]'); if (b) b.onclick = () => renderWeather(true); };
  const when = t => new Date(t).toLocaleString('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
  if (cached && !refresh) { view.innerHTML = shell(wxCards(cached), `Last updated ${when(cached.at)} (your phone’s time).`); wire(); if (fresh) return; }
  else view.innerHTML = shell('<p class="muted">Loading the latest weather…</p>', ''), wire();
  try { const d = await loadWeather(); if (location.hash.startsWith('#weather')) { view.innerHTML = shell(wxCards(d), `Last updated ${when(d.at)} (your phone’s time).`); wire(); if (refresh) toast('Weather updated'); } }
  catch { if (!cached) { view.innerHTML = shell('<p class="card">Could not reach the weather service. Check your connection and tap Refresh.</p>', ''); wire(); } else toast('Offline: showing the last saved weather'); }
}

// ---------- History ----------
// ---------- Story: the journey so far, illustrated like an old travel poster ----------
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI'];
const dayIsDone = date => { const d = DAYS.find(x => x.date === date); if (!d) return false; const [n, m] = doneCount(d); return !!d.done || (m > 0 && n === m); };
function renderStory() {
  const told = CHAPTERS.filter(c => c.dates.length && c.dates.every(dayIsDone));
  const doneDays = DAYS.filter(d => dayIsDone(d.date)), left = DAYS.filter(d => !dayIsDone(d.date));
  const towns = new Set(told.flatMap(c => c.towns || []));
  const span = ds => { const a = dayLabel(ds[0], { day: 'numeric', month: 'short' }); return ds.length > 1 ? `${a} – ${dayLabel(ds[ds.length - 1], { day: 'numeric', month: 'short' })}` : dayLabel(ds[0], { weekday: 'long', day: 'numeric', month: 'long' }); };
  view.innerHTML = `${STORY_DEFS}<section class="story-hero"><div class="sh-kick">✦ Volume One ✦</div><h2>${esc(STORY_INTRO.title)}</h2><p>${esc(STORY_INTRO.lead)}</p>
    <div class="sh-stats"><span><b>${doneDays.length}</b>days told</span><span><b>${told.length}</b>chapters</span><span><b>${towns.size}</b>towns</span><span><b>${left.length}</b>days to go</span></div></section>
    ${told.map((c, i) => `<article class="story-ch"><div class="sc-art">${storyArt(c.scene, c.title)}</div><div class="sc-body"><div class="sc-num">Chapter ${ROMAN[i] || i + 1} · ${span(c.dates)}</div><h3>${esc(c.title)}</h3>${c.text.map((t, j) => `<p${j === 0 ? ' class="drop"' : ''}>${esc(t)}</p>`).join('')}
      <div class="sc-links">${c.dates.map(d => `<a href="#day/${d}">🗓️ ${dayLabel(d)}</a>`).join('')}</div></div></article>`).join('')}
    ${left.length ? `<article class="story-ch next"><div class="sc-art">${storyArt('next', 'Chapters still to come')}</div><div class="sc-body"><div class="sc-num">To be continued…</div><h3>The pages still to be written</h3><p>${left.map(d => `${dayLabel(d.date)}: ${esc(titleOf(d))}`).join(' · ')}</p></div></article>` : `<p class="story-end">~ The End ~</p>`}`;
}
function renderHistory(city) {
  if (city) {
    const h = HISTORY.find(x => x.city === city); if (!h) return renderHistory();
    const ps = PLACES.filter(p => p.city === city);
    view.innerHTML = `<div class="pager"><a href="javascript:history.back()">‹ Back</a><a href="#history">All cities</a><span></span></div>
      <section class="card hist ${cc(city)}"><div class="kicker">${CITIES[city].flag} ${cityName(city)}${CITIES[city].optional ? ' · <b class="badge opt">⭐ Optional</b>' : ''}</div><h2>${esc(h.title)}</h2><p>${esc(h.intro)}</p>
        <ol class="tl">${h.timeline.map(([y, t]) => `<li><b>${esc(y)}</b><span>${esc(t)}</span></li>`).join('')}</ol>
        <p class="tip">💡 ${esc(h.fact)}</p></section>
      ${ps.length ? `<h3 class="sec">📍 Places to visit in ${cityName(city)}</h3><div class="grid-cards">${ps.map(p => placeCard(p)).join('')}</div>` : ''}
      ${HALAL.some(x => x.city === city) ? `<div class="chips"><a class="chip" href="#halal/${city}">🥙 Halal food in ${cityName(city)}</a></div>` : ''}`;
    wirePhotos(); return;
  }
  view.innerHTML = `<h2>📜 City histories</h2><p class="lead">The story of each main city in a few minutes, with key dates and the places to see.</p>
    <div class="grid-cards">${HISTORY.map(h => `<a class="card hist ${cc(h.city)}" href="#history/${h.city}"><div class="kicker">${CITIES[h.city].flag} ${cityName(h.city)}${CITIES[h.city].optional ? ' · ⭐ Optional' : ''}</div><h3>${esc(h.title)}</h3><p class="muted">${esc(h.intro.split('. ')[0])}.</p><small class="more">${h.timeline.length} key dates · ${PLACES.filter(p => p.city === h.city).length} places ›</small></a>`).join('')}</div>`;
}

// ---------- Halal ----------
function renderHalal(city) {
  const list = city ? HALAL.filter(h => h.city === city) : HALAL;
  view.innerHTML = `<h2>🥙 Halal & halal-friendly food</h2><p class="lead">Places near your route, from Zabihah listings and city guides. Always confirm on the spot.</p>
    <div class="chips"><a class="chip ${city ? '' : 'on'}" href="#halal">All</a>${HALAL.map(h => `<a class="chip ${city === h.city ? 'on' : ''}" href="#halal/${h.city}">${CITIES[h.city].flag} ${cityName(h.city)}</a>`).join('')}</div>
    ${city ? '' : `<details class="card tips" open><summary>💡 Tips for eating halal on this trip</summary>${HALAL_TIPS.map(([h, t]) => `<p><b>${h}</b><br>${esc(t)}</p>`).join('')}</details>`}
    ${list.map(h => `<section class="card halal ${cc(h.city)}"><div class="kicker">${CITIES[h.city].flag} ${cityName(h.city)}${CITIES[h.city].optional ? ' · ⭐ Optional' : ''}</div><h3>${cityName(h.city)}</h3><p class="muted">${esc(h.intro)}</p>
      ${h.places.map(([n, cu, ad, st, note]) => `<div class="hp"><div><b>${esc(n)}</b> <small>${esc(cu)}</small><br><small>📍 ${esc(ad)}</small><br><span class="hstat ${st.includes('✅') ? 'ok' : ''}">${esc(st)}</span>${note ? `<p>${esc(note)}</p>` : ''}</div>
        <a class="btn small" href="${mapsUrl(n + ', ' + ad)}" target="_blank" rel="noopener">🗺️</a></div>`).join('') || ''}</section>`).join('')}
    <p class="muted small">Sources: Zabihah.com listings, city tourism sites and restaurant pages, checked December 2026. Status labels repeat what each listing says.</p>`;
}


// ---------- City guides (v2.5): 9 quick-pick cities in a 3 × 3 grid, 3-day forecast, hidden gems, halal & kebab ----------
const gname = c => c === 'brussels' ? 'Brussel' : cityName(c);
function guideStrip(current) {
  return `<nav class="ggrid" aria-label="City guides"><div class="ggrid-h">🧭 City guides</div><div class="ggrid-b">${GUIDE_ORDER.map((c, i) => `<a class="gbtn ${cc(c)} ${current === c ? 'on' : ''}" href="#guide/${c}"><span class="gflag">${CITIES[c].flag}</span><b>${esc(gname(c))}</b><small>${i + 1}</small></a>`).join('')}</div><a class="gbtn gphoto" href="#photos">📸 Photos</a></nav>`;
}
const GWX_KEY = 'wxGuides';
async function prefetchGuideWeather(force = false) {
  const cached = store.get(GWX_KEY, null);
  if (!force && cached && Date.now() - cached.at < 60 * 60e3) return cached;
  const lat = GUIDE_ORDER.map(c => GUIDES[c].lat).join(','), lon = GUIDE_ORDER.map(c => GUIDES[c].lon).join(',');
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_probability_max,sunset&forecast_days=4&timezone=auto`);
  if (!r.ok) throw new Error('weather ' + r.status);
  let d = await r.json(); if (!Array.isArray(d)) d = [d];
  const data = { at: Date.now(), cities: Object.fromEntries(GUIDE_ORDER.map((c, i) => [c, { cur: d[i].current, daily: d[i].daily }])) };
  store.set(GWX_KEY, data); return data;
}
function guideWx(c, data) {
  const w = data?.cities?.[c]; if (!w) return '<p class="muted">Forecast not loaded yet. Connect to the internet and tap 🔄.</p>';
  const dd = w.daily, today = dd.time.indexOf(new Date().toLocaleDateString('en-CA', { timeZone: CITIES[c].tz }));
  const start = Math.max(0, today), idx = [start, start + 1, start + 2].filter(i => i < dd.time.length);
  const [ic, label] = WX(w.cur.weather_code);
  return `<div class="gnow"><span>${ic}</span><b>${Math.round(w.cur.temperature_2m)}°</b><small>now · ${label}</small></div>
    <div class="wxdays">${idx.map((i, k) => `<div><small>${k ? dayLabel(dd.time[i], { weekday: 'short', day: 'numeric' }) : 'Today'}</small><span>${WX(dd.weather_code[i])[0]}</span><b>${Math.round(dd.temperature_2m_max[i])}° / ${Math.round(dd.temperature_2m_min[i])}°</b><small>${dd.snowfall_sum[i] > 0 ? '❄️ ' + dd.snowfall_sum[i].toFixed(1) + ' cm' : '💧 ' + (dd.precipitation_probability_max[i] ?? 0) + '%'}</small></div>`).join('')}</div>
    ${dd.sunset?.[start] ? `<p class="muted small">🌇 Sunset today ${dd.sunset[start].slice(11, 16)} local time</p>` : ''}`;
}
function renderGuides() {
  const wx = store.get(GWX_KEY, null);
  view.innerHTML = `<h2>🧭 City guides</h2><p class="lead">Tap a city for the next 3 days’ weather, hidden gems and local secrets, and halal food and kebab near the sights. Everything except the weather is saved in the app, so it works offline.</p>
    <div class="grid-cards">${GUIDE_ORDER.map((c, i) => { const w = wx?.cities?.[c]; return `<a class="card gcard ${cc(c)}" href="#guide/${c}"><div class="kicker">${i + 1}. ${CITIES[c].flag} ${esc(gname(c))}${CITIES[c].optional ? ' · ⭐ Future visit' : ''}</div>
      <h3>${esc(gname(c))} ${w ? `<span class="gt">${WX(w.cur.weather_code)[0]} ${Math.round(w.cur.temperature_2m)}°</span>` : ''}</h3><p class="muted">${esc(GUIDES[c].tagline)}</p>
      <small class="more">💎 ${GUIDES[c].gems.length} hidden gems · 🥙 ${GUIDES[c].kebab.length + (HALAL.find(h => h.city === c)?.places.length || 0)} food spots ›</small></a>`; }).join('')}</div>`;
  prefetchGuideWeather().then(d => { if (location.hash === '#guides' && !wx) renderGuides(); }).catch(() => {});
}
async function renderGuide(c) {
  const g = GUIDES[c]; if (!g) return renderGuides();
  const sights = PLACES.filter(p => p.city === c), hal = HALAL.find(h => h.city === c), hist = HISTORY.find(h => h.city === c);
  const pics = await photoDB.count(c).catch(() => 0);
  const wx = store.get(GWX_KEY, null), when = t => new Date(t).toLocaleString('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
  view.innerHTML = `${guideStrip(c)}
    <section class="card gwx ${cc(c)}"><div class="kicker">${CITIES[c].flag} ${esc(gname(c))} · next 3 days</div>
      <div class="gwxhead"><h2>${esc(gname(c))}</h2><button class="btn ghost small" data-gwx>🔄</button></div><p class="muted">${esc(g.tagline)}</p>
      <div data-gwxbody>${guideWx(c, wx)}</div><p class="muted small" data-gwxat>${wx ? 'Updated ' + when(wx.at) + ' · Open-Meteo' : ''}</p></section>
    <div class="actions top"><a class="btn" href="${mapsUrl(cityName(c))}" target="_blank" rel="noopener">🗺️ Map</a><a class="btn" href="#photos/${c}">📸 Photos${pics ? ` (${pics})` : ''}</a><a class="btn ghost" href="#photos/${c}/add">➕ Add photo</a>${hist ? `<a class="btn ghost" href="#history/${c}">📜 History</a>` : ''}</div>
    <h3 class="sec">💎 Hidden gems & local secrets</h3>
    <div class="grid-cards">${g.gems.map(([e, n, what, tip, q]) => `<article class="card gem ${cc(c)}"><h3>${e} ${esc(n)}</h3><p>${esc(what)}</p><p class="tip">🤫 ${esc(tip)}</p>
      <div class="actions"><a class="btn small" href="${mapsUrl(q)}" target="_blank" rel="noopener">🗺️ Map</a><a class="btn small ghost" href="${dirUrl(q)}" target="_blank" rel="noopener">🧭 Go</a></div></article>`).join('')}</div>
    ${sights.length ? `<h3 class="sec">📍 Main sights (${sights.length})</h3><div class="chips">${sights.map(p => `<a class="chip" href="#place/${p.id}">${p.emoji} ${esc(p.name)}</a>`).join('')}</div>` : ''}
    <h3 class="sec">🥙 Halal food & kebab near the sights</h3>
    <section class="card halal ${cc(c)}">${hal ? `<p class="muted">${esc(hal.intro)}</p>` : ''}
      ${g.kebab.map(([n, near, ad, st]) => `<div class="hp"><div><b>${esc(n)}</b> <small>near ${esc(near)}</small><br><small>📍 ${esc(ad)}</small><br><span class="hstat ${st.includes('✅') ? 'ok' : ''}">${esc(st)}</span></div><a class="btn small" href="${mapsUrl(n + ', ' + ad)}" target="_blank" rel="noopener">🗺️</a></div>`).join('')}
      ${(hal?.places || []).filter(([n]) => !g.kebab.some(k => k[0] === n)).map(([n, cu, ad, st, note]) => `<div class="hp"><div><b>${esc(n)}</b> <small>${esc(cu)}</small><br><small>📍 ${esc(ad)}</small><br><span class="hstat ${st.includes('✅') ? 'ok' : ''}">${esc(st)}</span>${note ? `<p>${esc(note)}</p>` : ''}</div><a class="btn small" href="${mapsUrl(n + ', ' + ad)}" target="_blank" rel="noopener">🗺️</a></div>`).join('')}
      <a class="btn ghost small" href="${mapsUrl('halal restaurant near ' + cityName(c))}" target="_blank" rel="noopener">🔎 More halal places nearby on Google Maps</a></section>
    <p class="muted small">Halal status repeats what each listing says (Zabihah, city guides, checked Dec 2026): always confirm on the spot. Opening hours change over Christmas.</p>`;
  const refresh = async (force) => { try { const d = await prefetchGuideWeather(force); if (location.hash !== '#guide/' + c) return; view.querySelector('[data-gwxbody]').innerHTML = guideWx(c, d); view.querySelector('[data-gwxat]').textContent = 'Updated ' + when(d.at) + ' · Open-Meteo'; if (force) toast('Weather updated'); } catch { if (force) toast('Offline: showing the saved forecast'); } };
  view.querySelector('[data-gwx]').onclick = () => refresh(true);
  refresh(false);
}

// ---------- Photo gallery: photos stay on this phone (IndexedDB), resized to save space ----------
const photoDB = (() => {
  let dbp;
  const open = () => dbp ||= new Promise((res, rej) => { const r = indexedDB.open('rw26-gallery', 1); r.onupgradeneeded = () => { const s = r.result.createObjectStore('photos', { keyPath: 'id' }); s.createIndex('city', 'city'); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('photos', mode), st = t.objectStore('photos'); const out = fn(st); t.oncomplete = () => res(out?.result ?? out); t.onerror = () => rej(t.error); }); };
  return {
    all: () => tx('readonly', s => s.getAll()),
    get: id => tx('readonly', s => s.get(id)),
    put: p => tx('readwrite', s => s.put(p)),
    del: id => tx('readwrite', s => s.delete(id)),
    count: city => tx('readonly', s => city ? s.index('city').count(city) : s.count())
  };
})();
async function shrink(file, max = 1600) {
  const bmp = await createImageBitmap(file).catch(() => null);
  if (!bmp) return file;
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height)), cv = document.createElement('canvas');
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k); cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  return new Promise(r => cv.toBlob(b => r(b || file), 'image/jpeg', 0.82));
}
const galleryCities = () => [...GUIDE_ORDER, ...Object.keys(CITIES).filter(c => !GUIDE_ORDER.includes(c) && c !== 'singapore')];
const urls = []; const blobUrl = b => { const u = URL.createObjectURL(b); urls.push(u); return u; };
let galleryCity = 'all';
async function renderPhotos(city, mode) {
  urls.splice(0).forEach(u => URL.revokeObjectURL(u));
  if (city && city !== 'all' && CITIES[city]) galleryCity = city; else if (city === 'all' || !city) galleryCity = city === 'all' ? 'all' : galleryCity;
  let all = []; try { all = await photoDB.all(); } catch { view.innerHTML = '<h2>📸 Photo gallery</h2><p class="card">This browser cannot store photos (private mode?). Open the app in normal mode.</p>'; return; }
  all.sort((a, b) => (b.date + b.created).localeCompare(a.date + a.created));
  const list = galleryCity === 'all' ? all : all.filter(p => p.city === galleryCity), used = [...new Set(all.map(p => p.city))];
  const defCity = galleryCity !== 'all' ? galleryCity : (DAYS.find(d => d.date === todayISO())?.city || 'amsterdam');
  view.innerHTML = `<h2>📸 Photo gallery</h2><p class="lead">Add your trip photos with the place and date. Photos are kept privately on this phone; use Share to send one to the family chat.</p>
    <details class="card addphoto" ${mode === 'add' ? 'open' : ''}><summary>➕ Add photos</summary>
      <form data-photo-form><label class="fl">Photos<input name="files" type="file" accept="image/*" multiple required></label>
        <div class="row2"><label class="fl">City<select name="city">${galleryCities().map(c => `<option value="${c}" ${c === defCity ? 'selected' : ''}>${CITIES[c].flag} ${esc(gname(c))}</option>`).join('')}</select></label>
        <label class="fl">Date<input name="date" type="date" value="${todayISO()}"></label></div>
        <label class="fl">Spot (optional)<input name="spot" list="spots" placeholder="e.g. Römerberg, Christmas market" maxlength="80"></label><datalist id="spots"></datalist>
        <label class="fl">Caption (optional)<input name="caption" placeholder="What happened here?" maxlength="140"></label>
        <button class="btn" type="submit">💾 Save to gallery</button></form></details>
    <div class="chips"><button class="chip ${galleryCity === 'all' ? 'on' : ''}" data-gcity="all">All (${all.length})</button>${galleryCities().filter(c => used.includes(c)).map(c => `<button class="chip ${galleryCity === c ? 'on' : ''}" data-gcity="${c}">${CITIES[c].flag} ${esc(gname(c))} (${all.filter(p => p.city === c).length})</button>`).join('')}</div>
    ${list.length ? `<div class="gallery">${list.map(p => `<button class="gpic" data-pic="${p.id}"><img src="${blobUrl(p.blob)}" alt="${esc(p.caption || p.spot || gname(p.city))}" loading="lazy"><span>${CITIES[p.city]?.flag || ''} ${esc(p.spot || gname(p.city))}<small>${dayLabel(p.date)}</small></span></button>`).join('')}</div>`
      : `<p class="card muted">No photos ${galleryCity === 'all' ? 'yet' : 'for ' + esc(gname(galleryCity)) + ' yet'}. Tap “➕ Add photos”.</p>`}
    <p class="muted small">💾 ${all.length} photo${all.length === 1 ? '' : 's'} stored on this phone. Clearing the browser’s data removes them, so share your favourites as you go.</p>`;
  const f = view.querySelector('[data-photo-form]'), sel = f.city, dl = view.querySelector('#spots');
  const fillSpots = () => { dl.innerHTML = [...PLACES.filter(p => p.city === sel.value).map(p => p.name), ...(GUIDES[sel.value]?.gems.map(g => g[1]) || [])].map(n => `<option value="${esc(n)}">`).join(''); };
  sel.onchange = fillSpots; fillSpots();
  f.onsubmit = async e => {
    e.preventDefault(); const files = [...f.files.files]; if (!files.length) return;
    const btn = f.querySelector('button'); btn.disabled = true; btn.textContent = 'Saving…';
    try {
      for (const [i, file] of files.entries()) await photoDB.put({ id: 'ph' + Date.now().toString(36) + i, city: sel.value, date: f.date.value || todayISO(), spot: f.spot.value.trim(), caption: f.caption.value.trim(), created: new Date().toISOString(), blob: await shrink(file) });
      galleryCity = sel.value; toast(files.length + ' photo' + (files.length > 1 ? 's' : '') + ' saved'); location.hash = '#photos/' + sel.value; if (location.hash === '#photos/' + sel.value) renderPhotos(sel.value);
    } catch { toast('Could not save: phone storage may be full'); btn.disabled = false; btn.textContent = '💾 Save to gallery'; }
  };
  view.querySelectorAll('[data-gcity]').forEach(b => b.onclick = () => { location.hash = '#photos/' + b.dataset.gcity; });
  view.querySelectorAll('[data-pic]').forEach(b => b.onclick = () => openPhoto(b.dataset.pic));
}
async function openPhoto(id) {
  const p = await photoDB.get(id); if (!p) return;
  const u = blobUrl(p.blob), box = document.createElement('div'); box.className = 'viewer'; box.setAttribute('role', 'dialog');
  box.innerHTML = `<div class="vin"><img src="${u}" alt=""><div class="vmeta"><b>${CITIES[p.city]?.flag || ''} ${esc(p.spot || gname(p.city))}</b><small>${esc(gname(p.city))} · ${dayLabel(p.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</small>${p.caption ? `<p>${esc(p.caption)}</p>` : ''}</div>
    <form class="vedit" hidden><div class="row2"><select name="city">${galleryCities().map(c => `<option value="${c}" ${c === p.city ? 'selected' : ''}>${CITIES[c].flag} ${esc(gname(c))}</option>`).join('')}</select><input name="date" type="date" value="${p.date}"></div><input name="spot" value="${esc(p.spot)}" placeholder="Spot" maxlength="80"><input name="caption" value="${esc(p.caption)}" placeholder="Caption" maxlength="140"><button class="btn" type="submit">💾 Save</button></form>
    <div class="actions"><button class="btn" data-v="share">📤 Share</button><a class="btn ghost" href="${u}" download="${p.city}-${p.date}.jpg">⬇️ Save</a><button class="btn ghost" data-v="edit">✏️ Edit</button><button class="btn danger" data-v="del">🗑️ Delete</button><button class="btn ghost" data-v="close">✕ Close</button></div></div>`;
  document.body.append(box);
  const close = () => box.remove();
  box.onclick = e => { if (e.target === box) close(); };
  box.querySelector('[data-v=close]').onclick = close;
  box.querySelector('[data-v=edit]').onclick = () => { box.querySelector('.vedit').hidden = false; };
  box.querySelector('.vedit').onsubmit = async e => { e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)); await photoDB.put({ ...p, ...v, spot: v.spot.trim(), caption: v.caption.trim() }); close(); toast('Updated'); renderPhotos(); };
  box.querySelector('[data-v=del]').onclick = async () => { if (box.dataset.sure) { await photoDB.del(id); close(); toast('Photo deleted'); renderPhotos(); } else { box.dataset.sure = 1; box.querySelector('[data-v=del]').textContent = 'Tap again to delete'; } };
  box.querySelector('[data-v=share]').onclick = async () => {
    const file = new File([p.blob], `${p.city}-${p.date}.jpg`, { type: 'image/jpeg' }), text = `📸 ${p.spot || gname(p.city)} · ${dayLabel(p.date)}${p.caption ? '\n' + p.caption : ''}`;
    try { if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text }); else { toast('Sharing not supported: use ⬇️ Save'); } } catch {}
  };
}

// ---------- Travel cards (Country › City › Places) & phrase cards ----------
const deckById = Object.fromEntries(DECKS.map(d => [d.id, d]));
const STADIUMS = deckById.stadiums;
const openState = new Set();              // which countries/cities are open (this visit only; all start collapsed)
let cardQuery = '', cardPicksOnly = false;
const picks = () => store.get('picks', {});
const pickKey = (d, c) => d.id + '|' + c.name;
const togglePick = k => { const p = picks(); if (p[k]) delete p[k]; else p[k] = Date.now(); store.set('picks', p); return !!p[k]; };
const cardHay = c => (c.name + ' ' + c.what + ' ' + c.tip).toLowerCase();
const matchCard = (d, c) => (!cardPicksOnly || picks()[pickKey(d, c)]) && (!cardQuery || cardHay(c).includes(cardQuery) || d.name.toLowerCase().includes(cardQuery));

function travelCard(c, d, i, n) {
  const full = c.place && placeById[c.place], when = c.place ? onPlan(c.place) : [], k = pickKey(d, c), picked = !!picks()[k];
  const land = c.land ? COUNTRIES.find(x => x.id === c.land) : null;
  return `<article class="tcard c-${c.land || d.country}">
    <div class="photo tphoto" data-photo="${esc(c.photo)}" data-name="${esc(c.name)}"><span>${c.emoji}</span></div>
    <span class="tnum">${i + 1}/${n}</span>
    <button class="tpick ${picked ? 'on' : ''}" data-pick="${esc(k)}" aria-pressed="${picked}" aria-label="${picked ? 'Remove from' : 'Add to'} my picks: ${esc(c.name)}">${picked ? '★' : '☆'}</button>
    <div class="tbody"><div class="kicker">${land ? land.flag + ' ' + esc(land.name) : d.flag + ' ' + esc(d.name)}</div>
      <h3><span class="temoji">${c.emoji}</span> ${esc(c.name)}</h3>
      ${when.length ? `<p class="onplan">🗓️ On your plan: ${when.map(w => dayLabel(w.date) + (w.time ? ' ' + w.time : '')).join(', ')}</p>` : ''}
      <p>${esc(c.what)}</p>
      <div class="tmeta"><p class="tbest">🕒 ${esc(c.best)}</p><p class="tip">💡 ${esc(c.tip)}</p></div>
      <div class="actions"><a class="btn" href="${mapsUrl(c.q)}" target="_blank" rel="noopener">📍 Map</a><a class="btn ghost" href="${dirUrl(c.q)}" target="_blank" rel="noopener">🧭 Go</a>${full ? `<a class="btn ghost" href="#place/${c.place}">Full card ›</a>` : ''}</div></div></article>`;
}
const cityGroup = (key, title, note, cards) => {
  const open = openState.has(key) || !!cardQuery || cardPicksOnly;
  return `<details class="tcity" data-key="${esc(key)}" ${open ? 'open' : ''}><summary><span class="tc-name">${title}</span><span class="count">${cards.length} place${cards.length > 1 ? 's' : ''}</span></summary>
    ${note ? `<p class="muted small">${esc(note)}</p>` : ''}<div class="deckrow" tabindex="0" aria-label="${esc(title)}: swipe sideways">${cards.map((x, i) => travelCard(x.c, x.d, i, cards.length)).join('')}</div></details>`;
};
const countryGroup = (key, flag, name, cls, cities, sub) => {
  const total = cities.reduce((a, c) => a + c.cards.length, 0); if (!total) return '';
  const open = openState.has(key) || !!cardQuery || cardPicksOnly;
  return `<details class="tcountry ${cls}" data-key="${esc(key)}" ${open ? 'open' : ''}><summary><span class="flagbig">${flag}</span><span class="tc-name"><b>${esc(name)}</b><small>${sub}</small></span><span class="count">${total}</span></summary>
    <div class="tcities">${key === 'country:stadiums' && STADIUMS ? `<p class="muted small stadnote">${esc(STADIUMS.note)}</p>` : ''}${cities.map(c => cityGroup(c.key, c.title, c.note, c.cards)).join('')}</div></details>`;
};
function renderCards(focus) {
  if (focus && deckById[focus]) { const land = COUNTRIES.find(c => c.decks.includes(focus)); openState.add(land ? 'country:' + land.id : 'country:stadiums'); openState.add('city:' + focus); }
  const nPicks = Object.keys(picks()).length, total = DECKS.reduce((a, d) => a + d.cards.length, 0);
  const lands = COUNTRIES.map(L => {
    const cities = L.decks.map(id => deckById[id]).filter(Boolean).map(d => ({ key: 'city:' + d.id, title: `${d.flag} ${esc(d.name)}`, note: d.note, cards: d.cards.filter(c => matchCard(d, c)).map(c => ({ c, d })) })).filter(x => x.cards.length);
    return countryGroup('country:' + L.id, L.flag, L.name, 'c-' + L.id, cities, `${L.decks.length} cities`);
  }).join('');
  const stad = STADIUMS ? (() => {
    const cities = COUNTRIES.map(L => ({ key: 'city:stadiums-' + L.id, title: `${L.flag} ${esc(L.name)}`, note: '', cards: STADIUMS.cards.filter(c => c.land === L.id && matchCard(STADIUMS, c)).map(c => ({ c, d: STADIUMS })) })).filter(x => x.cards.length);
    return countryGroup('country:stadiums', '⚽', 'Soccer stadiums', 'c-sg', cities, 'by country');
  })() : '';
  view.innerHTML = `<h2>🃏 Travel cards</h2><p class="lead">${total} cards for scenic spots and places to go. Tap a country, then a city; swipe sideways through its cards. ☆ adds a card to your picks.</p>
    <div class="tcontrols"><input class="search" type="search" placeholder="Search cards, e.g. tower, market, castle" value="${esc(cardQuery)}" aria-label="Search travel cards">
      <div class="chips"><button class="chip ${cardPicksOnly ? 'on' : ''}" data-picks>★ My picks (${nPicks})</button><button class="chip" data-all="open">Expand all</button><button class="chip" data-all="close">Collapse all</button><a class="chip lang" href="#phrases/nl">🗣️ Dutch phrases</a><a class="chip lang" href="#phrases/de">🗣️ German phrases</a></div></div>
    <div class="ttree">${lands}${stad}</div>
    ${!lands && !stad ? `<p class="card muted">${cardPicksOnly ? 'No picks yet: tap ☆ on any card.' : 'No cards match your search.'}</p>` : ''}
    <p class="muted small">Opening hours change over Christmas and New Year: check before you go. Photos: Wikipedia.</p>`;
  view.querySelectorAll('details[data-key]').forEach(dt => dt.addEventListener('toggle', () => {
    if (cardQuery || cardPicksOnly) return;
    dt.open ? openState.add(dt.dataset.key) : openState.delete(dt.dataset.key);
    if (dt.open) dt.querySelectorAll('[data-photo]').forEach(el => io ? io.observe(el) : loadPhoto(el));
  }));
  view.querySelectorAll('[data-all]').forEach(b => b.onclick = () => { const open = b.dataset.all === 'open'; view.querySelectorAll('details[data-key]').forEach(dt => { dt.open = open; open ? openState.add(dt.dataset.key) : openState.delete(dt.dataset.key); }); if (open) wirePhotos(); });
  view.querySelector('[data-picks]').onclick = () => { cardPicksOnly = !cardPicksOnly; renderCards(); };
  view.querySelectorAll('[data-pick]').forEach(b => b.onclick = e => { e.preventDefault(); const on = togglePick(b.dataset.pick); b.classList.toggle('on', on); b.textContent = on ? '★' : '☆'; b.setAttribute('aria-pressed', on); const pc = view.querySelector('[data-picks]'); pc.textContent = `★ My picks (${Object.keys(picks()).length})`; toast(on ? 'Added to my picks' : 'Removed from my picks'); });
  const s = view.querySelector('.search'); s.oninput = () => { cardQuery = s.value.trim().toLowerCase(); const pos = s.selectionStart; renderCards(); const n = view.querySelector('.search'); n.focus(); n.setSelectionRange(pos, pos); };
  // Only load photos for cards that are visible (inside open groups).
  view.querySelectorAll('details[open] [data-photo]').forEach(el => io ? io.observe(el) : loadPhoto(el));
  if (focus) view.querySelector(`details[data-key="city:${focus}"]`)?.scrollIntoView({ block: 'start' });
}

let phraseQuery = '';
const phraseOpen = new Set(['basics']);
function renderPhrases(lang) {
  const code = PHRASES[lang] ? lang : 'nl', L = PHRASES[code], canSpeak = 'speechSynthesis' in window;
  const all = TOPICS.flatMap(([t]) => L.topics[t] || []), q = phraseQuery.toLowerCase();
  const card = ([en, ph, say], k) => `<div class="pcard c-${code}" role="button" tabindex="0" aria-label="${esc(en)}: tap to flip">
      <div class="pin"><div class="pfront"><small>English</small><b>${esc(en)}</b><span class="hint">tap to flip ↻</span></div>
      <div class="pback"><small>${L.name}</small><b>${esc(ph)}</b><i>“${esc(say)}”</i>${canSpeak ? `<button class="say" data-say="${esc(ph.split(' / ')[0])}" aria-label="Hear it">🔊</button>` : ''}</div></div></div>`;
  view.innerHTML = `<h2>🗣️ ${L.flag} Basic ${L.name} <small class="count">${all.length} phrases</small></h2><p class="small"><a href="#cards">← Travel cards</a></p>
    <p class="lead">${esc(L.note)} Tap a card to flip it${canSpeak ? ', and 🔊 to hear it' : ''}.</p>
    <div class="chips"><a class="chip ${code === 'nl' ? 'on' : ''}" href="#phrases/nl">🇳🇱 Dutch</a><a class="chip ${code === 'de' ? 'on' : ''}" href="#phrases/de">🇩🇪 German</a><button class="chip" data-flipall>↻ Flip all open</button><button class="chip" data-pall="open">Expand all</button><button class="chip" data-pall="close">Collapse all</button></div>
    <input class="search" type="search" placeholder="Search phrases, e.g. halal, train, toilet" value="${esc(phraseQuery)}" aria-label="Search phrases">
    ${TOPICS.map(([t, ic, title]) => { const list = (L.topics[t] || []).filter(p => !q || (p[0] + ' ' + p[1]).toLowerCase().includes(q)); if (!list.length) return '';
      return `<details class="ptopic" data-t="${t}" ${q || phraseOpen.has(t) ? 'open' : ''}><summary><span>${ic} ${esc(title)}</span><span class="count">${list.length}</span></summary><div class="pgrid">${list.map(card).join('')}</div></details>`; }).join('') || '<p class="card muted">No phrases match.</p>'}
    <p class="muted small">Pronunciation is a rough guide for English speakers. “kh” is a soft throaty sound; “ur” is like the “u” in “fur”.</p>`;
  view.querySelectorAll('.pcard').forEach(c => { const flip = () => c.classList.toggle('flip'); c.onclick = e => { if (!e.target.closest('.say')) flip(); }; c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } }; });
  view.querySelectorAll('.say').forEach(b => b.onclick = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(b.dataset.say); u.lang = L.voice; u.rate = 0.85; speechSynthesis.speak(u); } catch {} });
  view.querySelectorAll('.ptopic').forEach(dt => dt.addEventListener('toggle', () => { if (!phraseQuery) dt.open ? phraseOpen.add(dt.dataset.t) : phraseOpen.delete(dt.dataset.t); }));
  view.querySelector('[data-flipall]').onclick = () => view.querySelectorAll('details[open] .pcard').forEach(c => c.classList.toggle('flip'));
  view.querySelectorAll('[data-pall]').forEach(b => b.onclick = () => view.querySelectorAll('.ptopic').forEach(dt => { dt.open = b.dataset.pall === 'open'; }));
  const s = view.querySelector('.search'); s.oninput = () => { phraseQuery = s.value.trim(); const pos = s.selectionStart; renderPhrases(code); const n = view.querySelector('.search'); n.focus(); n.setSelectionRange(pos, pos); };
}

function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 2200); }

function route() {
  const [tab, arg] = (location.hash.slice(1) || 'days').split('/');
  const nav = { story: 'story', days: 'days', day: 'days', places: 'places', place: 'places', stay: 'stay', transport: 'transport', winter: 'weather', weather: 'weather', walks: 'walks', history: 'history', halal: 'halal', guides: 'places', guide: 'places', photos: 'places', cards: 'places', phrases: 'places' }[tab] || 'days';
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === nav));
  ({ story: renderStory, day: () => renderDay(arg), places: renderPlaces, place: () => renderPlace(arg), stay: () => renderStay(arg), transport: () => renderTransport(arg), winter: () => renderWeather(), weather: () => renderWeather(), walks: () => renderWalks(arg), history: () => renderHistory(arg), halal: () => renderHalal(arg), guides: renderGuides, guide: () => renderGuide(arg), photos: () => renderPhotos(arg, location.hash.split('/')[2]), cards: () => renderCards(arg), phrases: () => renderPhrases(arg) }[tab] || renderDays)();
  if (tab !== 'days' && !arg) scrollTo(0, 0); else scrollTo(0, 0);
  todayChip();
}
{ let taps = 0, tt; document.querySelector('.foot')?.addEventListener('click', () => { clearTimeout(tt); tt = setTimeout(() => taps = 0, 1500); if (++taps < 5) return; taps = 0; const v = !isAdmin(); store.set('admin', v); toast(v ? '🔑 Admin mode on' : 'Admin mode off'); route(); }); }
addEventListener('hashchange', route);
route();
// Prefetch: weather for the 10 guide cities (refreshed hourly) and keep the app files for offline use.
prefetchGuideWeather().catch(() => {});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
