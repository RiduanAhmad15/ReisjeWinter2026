// Vintage travel-poster drawings for the Story tab: flat inks on cream paper, bold outlines,
// sun/moon discs, layered hills and a printed grain. Each scene is built from small pieces.
export const INK = { paper: '#f2e4c4', paper2: '#e8d3a6', ink: '#2e2418', rust: '#b4532a', red: '#9e3b2c', teal: '#2f6464',
  sea: '#4f7f86', navy: '#24364a', mustard: '#d9a23e', cream: '#fbf3dd', moss: '#6b7a43', night: '#1e2a3a', dusk: '#c9774a', snow: '#fffaf0' };
const K = INK;
const o = `stroke="${K.ink}" stroke-width="1.6" stroke-linejoin="round"`;

// shared defs: paper grain + halftone dots (drawn once per page)
export const STORY_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="rwGrain"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.18  0 0 0 0 0.14  0 0 0 0 0.09  0 0 0 .55 0"/><feComposite operator="in" in2="SourceGraphic"/></filter>
  <pattern id="rwDots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".9" fill="${K.ink}" opacity=".22"/></pattern>
  <pattern id="rwHatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="${K.ink}" stroke-width=".7" opacity=".28"/></pattern>
</defs></svg>`;

// deterministic pseudo-random so drawings stay the same on every visit
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const sky = (top, bottom, id) => `<defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
  <rect width="360" height="210" fill="url(#sk${id})"/>${[0, 1, 2, 3].map(i => `<rect y="${18 + i * 16}" width="360" height="5" fill="${K.cream}" opacity="${0.07 + i * 0.03}"/>`).join('')}`;
const sun = (x, y, r, c = K.mustard) => `<circle cx="${x}" cy="${y}" r="${r + 9}" fill="${c}" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${o}/>`;
const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K.cream}" ${o}/><circle cx="${x + r * 0.45}" cy="${y - r * 0.2}" r="${r * 0.85}" fill="${K.night}"/>`;
const stars = (n, seed) => { const r = rng(seed); return Array.from({ length: n }, () => `<circle cx="${(r() * 360).toFixed(0)}" cy="${(r() * 90).toFixed(0)}" r="${(0.6 + r() * 1.1).toFixed(1)}" fill="${K.cream}"/>`).join(''); };
const snowfall = (n, seed) => { const r = rng(seed); return Array.from({ length: n }, () => `<circle cx="${(r() * 360).toFixed(0)}" cy="${(r() * 200).toFixed(0)}" r="${(0.8 + r() * 1.6).toFixed(1)}" fill="${K.snow}" opacity=".85"/>`).join(''); };
const hills = (y, amp, c, seed) => { const r = rng(seed); let d = `M0 ${y}`; for (let x = 0; x <= 360; x += 40) d += ` Q${x + 20} ${y - amp * (0.4 + r())} ${x + 40} ${y + (r() - 0.5) * amp * 0.6}`; return `<path d="${d} V210 H0Z" fill="${c}" ${o}/>`; };
const ground = (y, c) => `<rect y="${y}" width="360" height="${210 - y}" fill="${c}"/><line x1="0" y1="${y}" x2="360" y2="${y}" stroke="${K.ink}" stroke-width="1.6"/>`;
const water = (y, c = K.sea) => `<rect y="${y}" width="360" height="${210 - y}" fill="${c}"/><line x1="0" y1="${y}" x2="360" y2="${y}" stroke="${K.ink}" stroke-width="1.6"/>${[0, 1, 2, 3].map(i => `<path d="M${10 + i * 37} ${y + 9 + i * 7} q10 -4 20 0 t20 0" fill="none" stroke="${K.cream}" stroke-width="1.2" opacity=".7"/><path d="M${190 + i * 41} ${y + 6 + i * 8} q10 -4 20 0 t20 0" fill="none" stroke="${K.cream}" stroke-width="1.2" opacity=".7"/>`).join('')}`;
const win = (x, y, w = 4, h = 6, c = K.mustard) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${K.ink}" stroke-width=".8"/>`;

// buildings
const gable = (x, base, w, h, c, step = true) => {
  const top = base - h, mid = x + w / 2;
  const roof = step ? `M${x} ${top + 10} h${w * 0.15} v-5 h${w * 0.15} v-5 h${w * 0.4} v5 h${w * 0.15} v5 h${w * 0.15}` : `M${x} ${top + 10} L${mid} ${top - 6} L${x + w} ${top + 10}`;
  const wins = []; for (let yy = top + 16; yy < base - 10; yy += 12) for (let i = 0; i < 2; i++) wins.push(win(x + w * 0.22 + i * w * 0.38, yy, w * 0.18, 7));
  return `<path d="${roof} V${base} H${x}Z" fill="${c}" ${o}/>${wins.join('')}`;
};
const row = (x0, base, list, step = true) => { let x = x0; return list.map(([w, h, c]) => { const s = gable(x, base, w, h, c, step); x += w; return s; }).join(''); };
const spire = (x, base, w, h, c = K.paper2, roof = K.teal) => `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${c}" ${o}/><path d="M${x - 2} ${base - h} L${x + w / 2} ${base - h - w * 2.2} L${x + w + 2} ${base - h}Z" fill="${roof}" ${o}/>${win(x + w / 2 - 2, base - h + 8, 4, 9, K.ink)}${win(x + w / 2 - 2, base - h * 0.5, 4, 9, K.ink)}`;
const cathedral = (x, base) => `<rect x="${x + 16}" y="${base - 46}" width="60" height="46" fill="${K.paper2}" ${o}/><path d="M${x + 16} ${base - 46} L${x + 46} ${base - 66} L${x + 76} ${base - 46}Z" fill="${K.teal}" ${o}/>
  ${[0, 1, 2].map(i => `<path d="M${x + 26 + i * 16} ${base} v-20 a5 5 0 0 1 10 0 v20" fill="${K.ink}" opacity=".75"/>`).join('')}${spire(x, base, 16, 92, K.paper2, K.ink)}${spire(x + 76, base, 16, 92, K.paper2, K.ink)}
  <circle cx="${x + 46}" cy="${base - 34}" r="6" fill="${K.mustard}" ${o}/>`;
const tower = (x, base, w, h, c = K.paper2, cap = 'spire') => {
  const t = base - h; let top = '';
  if (cap === 'spire') top = `<path d="M${x - 2} ${t} L${x + w / 2} ${t - w * 1.6} L${x + w + 2} ${t}Z" fill="${K.teal}" ${o}/>`;
  if (cap === 'onion') top = `<path d="M${x + w * 0.15} ${t} C${x - w * 0.15} ${t - w * 0.7} ${x + w * 0.3} ${t - w * 0.9} ${x + w / 2} ${t - w * 1.5} C${x + w * 0.7} ${t - w * 0.9} ${x + w * 1.15} ${t - w * 0.7} ${x + w * 0.85} ${t}Z" fill="${K.teal}" ${o}/>`;
  if (cap === 'lantern') top = `<rect x="${x + w * 0.2}" y="${t - 14}" width="${w * 0.6}" height="14" fill="${c}" ${o}/><path d="M${x + w * 0.15} ${t - 14} L${x + w / 2} ${t - 30} L${x + w * 0.85} ${t - 14}Z" fill="${K.teal}" ${o}/>`;
  if (cap === 'flat') top = `<path d="M${x - 3} ${t} h${w + 6} v-5 h-${w + 6}Z" fill="${K.ink}"/>`;
  return `<rect x="${x}" y="${t}" width="${w}" height="${h}" fill="${c}" ${o}/>${top}<circle cx="${x + w / 2}" cy="${t + 12}" r="${Math.min(5, w / 3)}" fill="${K.cream}" ${o}/>${win(x + w / 2 - 2, t + 26, 4, 10, K.ink)}`;
};
const mosque = (x, base) => `<rect x="${x}" y="${base - 34}" width="70" height="34" fill="${K.cream}" ${o}/><path d="M${x + 12} ${base - 34} a23 23 0 0 1 46 0Z" fill="${K.teal}" ${o}/><line x1="${x + 35}" y1="${base - 57}" x2="${x + 35}" y2="${base - 66}" stroke="${K.ink}" stroke-width="1.6"/><path d="M${x + 33} ${base - 70} a3 3 0 1 0 4 0" fill="${K.mustard}" stroke="${K.ink}" stroke-width="1"/>
  ${[0, 1, 2].map(i => `<path d="M${x + 14 + i * 18} ${base} v-14 a5 5 0 0 1 10 0 v14" fill="${K.ink}" opacity=".7"/>`).join('')}
  <rect x="${x + 76}" y="${base - 82}" width="9" height="82" fill="${K.cream}" ${o}/><path d="M${x + 74} ${base - 82} L${x + 80.5} ${base - 100} L${x + 87} ${base - 82}Z" fill="${K.teal}" ${o}/><rect x="${x + 74}" y="${base - 58}" width="13" height="4" fill="${K.mustard}" ${o}/>`;
const bridge = (x1, x2, y, n, c = K.rust, under = K.ink) => { const w = (x2 - x1) / n; return `<rect x="${x1}" y="${y - 10}" width="${x2 - x1}" height="26" fill="${c}" ${o}/><rect x="${x1 - 3}" y="${y - 14}" width="${x2 - x1 + 6}" height="5" fill="${K.ink}"/>${Array.from({ length: n }, (_, i) => `<path d="M${x1 + i * w + w * 0.15} ${y + 16} v-8 a${w * 0.35} ${w * 0.3} 0 0 1 ${w * 0.7} 0 v8Z" fill="${under}" opacity=".85"/>`).join('')}`; };
const archBridge = (x1, x2, y) => `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y - 50} ${x2} ${y}" fill="none" stroke="${K.ink}" stroke-width="4"/><path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y - 50} ${x2} ${y}" fill="none" stroke="${K.rust}" stroke-width="2"/><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${K.ink}" stroke-width="3"/>${Array.from({ length: 9 }, (_, i) => { const t = (i + 1) / 10, xx = x1 + (x2 - x1) * t, yy = y - 100 * t * (1 - t); return `<line x1="${xx}" y1="${yy}" x2="${xx}" y2="${y}" stroke="${K.ink}" stroke-width="1"/>`; }).join('')}`;
const train = (x, y, c = K.red) => `<rect x="${x}" y="${y - 18}" width="70" height="18" rx="6" fill="${c}" ${o}/><rect x="${x + 72}" y="${y - 18}" width="60" height="18" rx="3" fill="${c}" ${o}/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => win(x + 14 + i * 15 + (i > 3 ? 6 : 0), y - 14, 9, 6, K.cream)).join('')}<line x1="${x - 10}" y1="${y + 2}" x2="${x + 150}" y2="${y + 2}" stroke="${K.ink}" stroke-width="2"/>`;
const plane = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(-8)"><path d="M0 0 h56 q10 0 10 5 q0 5 -10 5 h-56 l-8 -10Z" fill="${K.cream}" ${o}/><path d="M22 5 l-10 22 h9 l16 -22Z" fill="${K.rust}" ${o}/><path d="M24 4 l-8 -14 h7 l13 14Z" fill="${K.rust}" ${o}/><path d="M-6 0 l-6 -12 h7 l9 12Z" fill="${K.rust}" ${o}/>${[0, 1, 2, 3].map(i => `<circle cx="${32 + i * 7}" cy="4" r="1.5" fill="${K.ink}"/>`).join('')}</g><path d="M${x - 70} ${y + 18} q35 -10 62 -14" fill="none" stroke="${K.cream}" stroke-width="2" stroke-dasharray="4 5"/>`;
const gondola = (x, y) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 8}" stroke="${K.ink}" stroke-width="1.4"/><rect x="${x - 8}" y="${y + 8}" width="16" height="13" rx="3" fill="${K.rust}" ${o}/>${win(x - 5, y + 11, 4, 4, K.cream)}${win(x + 1, y + 11, 4, 4, K.cream)}`;
const fortress = (x, y, w) => `<path d="M${x} ${y} h${w} v-22 ${Array.from({ length: Math.floor(w / 10) }, () => 'h-5 v-5 h-5 v5').join(' ')} Z" fill="${K.paper2}" ${o}/><rect x="${x + w * 0.4}" y="${y - 44}" width="${w * 0.18}" height="22" fill="${K.paper2}" ${o}/><path d="M${x + w * 0.4 - 2} ${y - 44} h${w * 0.18 + 4} l-${w * 0.09 + 2} -10Z" fill="${K.red}" ${o}/>${[0.12, 0.28, 0.7, 0.85].map(t => win(x + w * t, y - 14, 4, 7, K.ink)).join('')}`;
const ferris = (x, y, r) => `<line x1="${x}" y1="${y}" x2="${x - r * 0.55}" y2="${y + r * 1.15}" stroke="${K.ink}" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + r * 0.55}" y2="${y + r * 1.15}" stroke="${K.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${K.ink}" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="${r - 3}" fill="none" stroke="${K.mustard}" stroke-width="1.4"/>
  ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r; return `<line x1="${x}" y1="${y}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${K.ink}" stroke-width=".8"/><rect x="${(cx - 4).toFixed(1)}" y="${(cy).toFixed(1)}" width="8" height="7" rx="2" fill="${i % 2 ? K.rust : K.teal}" stroke="${K.ink}" stroke-width=".9"/>`; }).join('')}<circle cx="${x}" cy="${y}" r="4" fill="${K.mustard}" ${o}/>`;
const windmill = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})"><path d="M-12 0 L-7 -46 h14 L12 0Z" fill="${K.paper2}" ${o}/><path d="M-9 -46 Q0 -58 9 -46Z" fill="${K.teal}" ${o}/>${win(-2, -30, 4, 8, K.ink)}<g transform="translate(0 -46) rotate(18)">${[0, 90, 180, 270].map(a => `<g transform="rotate(${a})"><rect x="-3" y="-46" width="6" height="42" fill="url(#rwHatch)" stroke="${K.ink}" stroke-width="1.2"/><rect x="-3" y="-46" width="6" height="42" fill="${K.cream}" opacity=".5"/></g>`).join('')}<circle r="3.5" fill="${K.ink}"/></g></g>`;
const stall = (x, base, c) => `<rect x="${x}" y="${base - 22}" width="30" height="22" fill="${K.paper2}" ${o}/><path d="M${x - 4} ${base - 22} L${x + 15} ${base - 36} L${x + 34} ${base - 22}Z" fill="${c}" ${o}/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${x + 3 + i * 6}" cy="${base - 20}" r="1.6" fill="${K.mustard}"/>`).join('')}`;
const tree = (x, base, h = 34) => `<path d="M${x} ${base - h} l10 14 h-5 l9 12 h-5 l8 ${h - 26} h-34 l8 -${h - 26} h-5 l9 -12 h-5Z" fill="${K.moss}" ${o}/><rect x="${x - 2}" y="${base - 2}" width="4" height="4" fill="${K.ink}"/>${[0, 1, 2].map(i => `<circle cx="${x - 6 + i * 6}" cy="${base - 12 - i * 5}" r="1.6" fill="${K.mustard}"/>`).join('')}`;
const gate = (x, base) => `<rect x="${x}" y="${base - 56}" width="50" height="56" fill="${K.rust}" ${o}/><path d="M${x + 17} ${base} v-20 a8 8 0 0 1 16 0 v20Z" fill="${K.ink}"/>${tower(x - 10, base, 14, 66, K.rust, 'spire')}${tower(x + 46, base, 14, 66, K.rust, 'spire')}<path d="M${x + 15} ${base - 56} h20 v-14 h-20Z" fill="${K.paper2}" ${o}/><path d="M${x + 13} ${base - 70} L${x + 25} ${base - 90} L${x + 37} ${base - 70}Z" fill="${K.teal}" ${o}/>`;
const cliff = (x, w, top, c = K.moss) => `<path d="M${x} 210 V${top + 20} q${w * 0.1} -${20} ${w * 0.3} -${18} q${w * 0.2} -6 ${w * 0.35} 4 q${w * 0.2} 6 ${w * 0.35} -4 V210Z" fill="${c}" ${o}/>${[0.2, 0.45, 0.7].map(t => `<line x1="${x + w * t}" y1="${top + 26}" x2="${x + w * t + 6}" y2="${top + 60}" stroke="${K.ink}" stroke-width="1" opacity=".5"/>`).join('')}`;
const banner = (txt, c = K.rust) => `<path d="M30 182 h300 l-10 9 l10 9 h-300 l10 -9Z" fill="${c}" ${o}/><text x="180" y="195" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="11.5" letter-spacing="2.2" fill="${K.cream}">${txt}</text>`;
const frame = `<rect x="4" y="4" width="352" height="202" fill="none" stroke="${K.ink}" stroke-width="3"/><rect x="9" y="9" width="342" height="192" fill="none" stroke="${K.cream}" stroke-width="1.2" opacity=".8"/>`;

// the scenes, one per chapter
const SCENES = {
  depart: () => sky(K.night, K.navy, 'a') + stars(40, 3) + moon(300, 40, 16) + plane(110, 62, 1.1) +
    row(10, 150, [[22, 50, K.navy], [16, 74, K.teal], [24, 40, K.navy], [14, 96, K.sea], [20, 58, K.navy]], false) +
    `<rect x="20" y="40" width="0" height="0"/>` + water(150, K.night) + tower(210, 150, 18, 60, K.paper2, 'flat') + tower(232, 150, 14, 40, K.paper2, 'flat') +
    `<path d="M255 150 l25 -46 25 46" fill="none" stroke="${K.cream}" stroke-width="2"/>` + banner('SINGAPORE  ·  FRANKFURT  ·  MAINZ', K.teal) + frame,
  frankfurt: () => sky(K.dusk, K.mustard, 'b') + sun(70, 70, 22, K.cream) + plane(130, 40, 0.8) +
    tower(190, 140, 20, 98, K.navy, 'flat') + tower(214, 140, 16, 120, K.teal, 'spire') + tower(236, 140, 22, 84, K.navy, 'flat') + tower(262, 140, 14, 104, K.sea, 'flat') +
    row(20, 140, [[24, 40, K.red], [20, 46, K.paper2], [26, 38, K.rust], [22, 44, K.paper2], [24, 40, K.red], [22, 36, K.mustard]]) + water(140) + bridge(10, 350, 158, 7, K.paper2, K.sea) +
    [40, 90, 140, 200, 250, 300].map(x => `<circle cx="${x}" cy="143" r="2.4" fill="${K.mustard}" stroke="${K.ink}" stroke-width=".8"/>`).join('') + banner('SINGAPORE  ·  FRANKFURT  ·  MAINZ') + frame,
  koln: () => sky(K.navy, K.dusk, 'c') + stars(18, 8) + sun(300, 120, 16, K.mustard) + cathedral(150, 138) + row(20, 138, [[22, 34, K.paper2], [20, 40, K.rust], [24, 30, K.mustard], [22, 38, K.red]]) +
    water(138, K.sea) + archBridge(20, 140, 150) + archBridge(140, 260, 150) + archBridge(260, 350, 150) + train(110, 148, K.red) + snowfall(26, 5) + banner('KÖLN  ·  DOM  ·  HOHENZOLLERN', K.red) + frame,
  koblenz: () => sky(K.sea, K.paper2, 'd') + sun(60, 54, 18) + hills(120, 26, K.moss, 4) + fortress(210, 104, 110) + water(150) +
    `<line x1="40" y1="148" x2="300" y2="90" stroke="${K.ink}" stroke-width="1.6"/>` + gondola(110, 132) + gondola(220, 107) +
    row(14, 150, [[20, 34, K.paper2], [18, 40, K.rust], [22, 30, K.mustard]]) + tower(10, 150, 10, 44, K.paper2, 'spire') + banner('BONN  ·  KOBLENZ  ·  EHRENBREITSTEIN', K.teal) + frame,
  welcome: () => sky(K.navy, K.dusk, 'e') + stars(14, 12) + plane(200, 48, 1) + windmill(80, 150, 1) + ground(150, K.moss) +
    stall(150, 165, K.red) + stall(190, 165, K.teal) + stall(230, 165, K.rust) + tree(290, 165) + `<path d="M140 128 q60 -26 120 0" fill="none" stroke="${K.ink}" stroke-width="1"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${148 + i * 17}" cy="${126 - Math.sin((i + 1) / 8 * Math.PI) * 12}" r="2.6" fill="${K.mustard}" stroke="${K.ink}" stroke-width=".8"/>`).join('')}` +
    snowfall(20, 9) + banner('SCHIPHOL  ·  LEIDEN  ·  DE VINK', K.rust) + frame,
  delft: () => sky(K.paper2, K.cream, 'f') + sun(300, 50, 18, K.rust) + tower(40, 140, 26, 104, K.paper2, 'lantern') + mosque(170, 140) +
    row(76, 140, [[22, 40, K.red], [24, 46, K.paper2], [20, 36, K.rust]]) + row(270, 140, [[24, 44, K.paper2], [26, 38, K.red], [20, 46, K.mustard]]) + water(140, K.teal) + bridge(120, 240, 156, 3, K.paper2, K.teal) +
    banner('UTRECHT  ·  DELFT  ·  SULTAN AHMET', K.teal) + frame,
  brussels: () => sky(K.mustard, K.cream, 'g') + sun(70, 50, 16, K.cream) + tower(160, 148, 22, 110, K.paper2, 'spire') +
    row(16, 148, [[24, 62, K.mustard], [22, 54, K.red], [26, 66, K.paper2], [24, 58, K.rust], [20, 50, K.teal]]) + row(190, 148, [[26, 60, K.paper2], [22, 66, K.mustard], [24, 54, K.red], [24, 62, K.teal], [24, 50, K.rust], [24, 58, K.paper2]]) +
    ground(148, K.paper2) + `<rect y="148" width="360" height="62" fill="url(#rwDots)"/>` + train(110, 176, K.navy) + banner('BRUSSELS  ·  GRAND-PLACE  ·  LILLE', K.navy) + frame,
  dinant: () => sky(K.sea, K.cream, 'h') + cliff(180, 180, 40) + fortress(250, 66, 80) + tower(150, 150, 24, 70, K.paper2, 'onion') +
    row(20, 150, [[22, 44, K.paper2], [20, 38, K.rust], [24, 46, K.mustard], [22, 40, K.red], [20, 36, K.paper2]]) + water(150, K.teal) +
    `<g transform="translate(70 160)">${[0, 1, 2].map(i => `<path d="M${i * 40} 0 q-4 -16 6 -22 l4 -6 v-6" fill="none" stroke="${K.mustard}" stroke-width="3"/>`).join('')}</g>` + banner('DINANT  ·  GENT  ·  BRUSSELS', K.red) + frame,
  amsterdam: () => sky(K.night, K.navy, 'i') + stars(30, 21) + moon(60, 44, 13) + row(20, 140, [[24, 70, K.rust], [20, 76, K.paper2], [26, 64, K.teal], [22, 80, K.red], [24, 68, K.mustard], [20, 74, K.paper2], [26, 66, K.rust], [22, 78, K.teal], [24, 70, K.paper2], [22, 72, K.red], [24, 66, K.mustard], [22, 76, K.paper2], [24, 70, K.rust]]) +
    water(140, K.navy) + bridge(110, 250, 156, 3, K.paper2, K.navy) + `<path d="M110 141 q70 -18 140 0" fill="none" stroke="${K.ink}" stroke-width="1"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${116 + i * 18}" cy="${140 - Math.sin((i + 0.5) / 8 * Math.PI) * 11}" r="2.4" fill="${K.mustard}"/>`).join('')}` +
    snowfall(30, 17) + banner('AMSTERDAM  ·  MUSEUMPLEIN  ·  ZUID', K.rust) + frame,
  groningen: () => sky(K.navy, K.dusk, 'j') + stars(16, 31) + ferris(240, 92, 46) + tower(70, 150, 26, 118, K.paper2, 'lantern') + row(110, 150, [[22, 46, K.red], [20, 40, K.paper2], [24, 50, K.mustard]]) +
    ground(150, K.paper2) + `<rect y="150" width="360" height="60" fill="url(#rwDots)"/>` + stall(30, 175, K.teal) + stall(290, 175, K.red) + plane(160, 30, 0.6) + snowfall(24, 33) + banner('GRONINGEN  ·  WINTERSTAD  ·  FORUM', K.navy) + frame,
  zwolle: () => sky(K.paper2, K.cream, 'k') + sun(290, 52, 18, K.rust) + gate(140, 140) + tower(60, 140, 22, 96, K.paper2, 'onion') + row(230, 140, [[24, 40, K.red], [22, 46, K.paper2], [24, 38, K.mustard]]) +
    ground(140, K.moss) + train(20, 176, K.mustard) + banner('ZWOLLE  ·  LEIDEN  ·  AMSTERDAM RAI', K.rust) + frame,
  zandvoort: () => sky(K.sea, K.paper2, 'l') + sun(300, 44, 15, K.cream) +
    [0, 1, 2, 3, 4].map(i => `<path d="M${20 + i * 60} ${30 + i * 9} q20 -6 40 0 t40 0" fill="none" stroke="${K.cream}" stroke-width="2" stroke-linecap="round" opacity=".8"/>`).join('') +
    `<rect y="128" width="360" height="82" fill="${K.teal}"/><line x1="0" y1="128" x2="360" y2="128" stroke="${K.ink}" stroke-width="1.6"/>${[0, 1, 2].map(i => `<path d="M${-10 + i * 20} ${138 + i * 12} q20 -8 40 0 t40 0 t40 0 t40 0" fill="none" stroke="${K.cream}" stroke-width="1.6"/>`).join('')}` +
    hills(176, 16, K.mustard, 52) + `<path d="M150 210 Q190 120 360 128 V210Z" fill="${K.moss}" ${o}/>` +
    `<path d="M170 210 Q205 140 360 146" fill="none" stroke="${K.ink}" stroke-width="13"/><path d="M170 210 Q205 140 360 146" fill="none" stroke="${K.navy}" stroke-width="10"/><path d="M164 208 Q199 136 360 139" fill="none" stroke="${K.red}" stroke-width="3" stroke-dasharray="6 6"/><path d="M164 208 Q199 136 360 139" fill="none" stroke="${K.cream}" stroke-width="3" stroke-dasharray="6 6" stroke-dashoffset="6"/>` +
    `<rect x="250" y="96" width="90" height="30" fill="${K.paper2}" ${o}/><path d="M246 96 h98 l-8 -12 h-82Z" fill="${K.rust}" ${o}/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${256 + i * 12}" y1="102" x2="${256 + i * 12}" y2="122" stroke="${K.ink}" stroke-width="1" opacity=".5"/>`).join('')}` +
    `<line x1="220" y1="140" x2="220" y2="96" stroke="${K.ink}" stroke-width="2"/><g transform="translate(220 96)">${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${c * 5}" y="${r * 5}" width="5" height="5" fill="${(r + c) % 2 ? K.cream : K.ink}"/>`).join('')).join('')}<rect width="25" height="20" fill="none" stroke="${K.ink}" stroke-width="1.2"/></g>` +
    `<line x1="40" y1="172" x2="40" y2="122" stroke="${K.ink}" stroke-width="2"/><path d="M40 122 l30 6 l-30 8Z" fill="${K.rust}" ${o}/>` + banner('ZANDVOORT  ·  ARENA  ·  MUSEUMPLEIN', K.navy) + frame,
  books: () => sky(K.paper2, K.cream, 'm') + sun(300, 40, 14, K.rust) + plane(90, 34, 0.6) +
    row(10, 130, [[24, 64, K.rust], [22, 70, K.paper2], [26, 60, K.teal], [22, 74, K.red], [24, 66, K.mustard], [22, 70, K.paper2], [24, 62, K.rust], [26, 72, K.teal], [22, 66, K.paper2], [24, 70, K.red], [22, 64, K.mustard], [24, 68, K.paper2], [26, 62, K.rust], [22, 70, K.teal]]) +
    water(130, K.teal) + stall(30, 150, K.red) + stall(70, 150, K.teal) + `<rect x="20" y="150" width="96" height="6" fill="${K.ink}"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${34 + i * 13}" cy="146" r="2.4" fill="${i % 2 ? K.red : K.mustard}" stroke="${K.ink}" stroke-width=".7"/>`).join('')}` +
    [[200, 160, 96, 14, K.red], [206, 146, 84, 14, K.teal], [196, 132, 90, 14, K.mustard], [212, 118, 70, 14, K.navy]].map(([x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}" ${o}/><line x1="${x + 6}" y1="${y + 3}" x2="${x + 6}" y2="${y + h - 3}" stroke="${K.mustard}" stroke-width="1.4"/><line x1="${x + w - 6}" y1="${y + 3}" x2="${x + w - 6}" y2="${y + h - 3}" stroke="${K.mustard}" stroke-width="1.4"/>`).join('') +
    `<rect x="304" y="136" width="34" height="38" rx="3" fill="${K.cream}" ${o}/><path d="M304 146 h34" stroke="${K.ink}" stroke-width="1.2"/>${[0, 1, 2].map(i => `<circle cx="${313 + i * 8}" cy="${158 + (i % 2) * 6}" r="4" fill="${K.rust}" stroke="${K.ink}" stroke-width=".8"/>`).join('')}` +
    banner('SCHIPHOL  ·  BLOEMENMARKT  ·  BOOKS', K.teal) + frame,
  rain: () => sky(K.navy, K.sea, 'n') + `<path d="M0 50 q40 -26 80 -6 q30 -22 70 0 q40 -24 80 2 q30 -20 70 -2 q30 -12 60 4 V0 H0Z" fill="${K.paper2}" opacity=".55"/>` +
    tower(250, 150, 16, 70, K.cream, 'flat') + `<rect x="240" y="72" width="36" height="12" rx="3" fill="${K.teal}" ${o}/>` + `<rect x="150" y="128" width="210" height="22" fill="${K.paper2}" ${o}/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => win(158 + i * 22, 134, 12, 8, K.mustard)).join('')}` +
    plane(70, 70, 0.9) + ground(150, K.moss) + train(30, 176, K.mustard) +
    `<g transform="translate(200 150)"><path d="M0 18 Q20 8 40 14 Q60 8 80 18 V24 Q60 14 40 20 Q20 14 0 24Z" fill="${K.cream}" ${o}/><line x1="40" y1="14" x2="40" y2="20" stroke="${K.ink}"/><rect x="52" y="2" width="5" height="14" fill="${K.red}"/></g>` +
    (() => { const r = rng(61); return Array.from({ length: 70 }, () => { const x = r() * 380, y = r() * 200; return `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 6).toFixed(0)}" y2="${(y + 14).toFixed(0)}" stroke="${K.cream}" stroke-width="1.2" opacity=".7"/>`; }).join(''); })() +
    banner('AMSTERDAM RAI  ·  SCHIPHOL  ·  HOME', K.rust) + frame,
  home: () => sky(K.dusk, K.mustard, 'o') + sun(180, 150, 34, K.cream) + [0, 1, 2].map(i => `<path d="M${30 + i * 90} ${40 + i * 14} q15 -8 30 0 t30 0" fill="none" stroke="${K.cream}" stroke-width="1.6" opacity=".8"/>`).join('') +
    plane(120, 58, 1) + `<path d="M190 52 l6 -4 m-2 10 l7 0 m-5 8 l6 4" stroke="${K.ink}" stroke-width="1.4"/>` +
    tower(40, 160, 16, 70, K.navy, 'flat') + tower(60, 160, 20, 92, K.teal, 'flat') + tower(84, 160, 14, 60, K.navy, 'flat') +
    `<g>${[0, 1, 2].map(i => `<rect x="${230 + i * 30}" y="96" width="18" height="64" fill="${K.paper2}" ${o}/>`).join('')}<path d="M222 92 h112 q6 0 6 4 h-124 q0 -4 6 -4Z" fill="${K.teal}" ${o}/></g>` +
    tree(140, 160, 34) + tree(190, 160, 30) + water(160, K.sea) + banner('HOME  ·  SINGAPORE  ·  THE END', K.red) + frame,
  next: () => sky(K.cream, K.paper2, 'z') + sun(180, 112, 30, K.mustard) + hills(150, 18, K.moss, 41) + `<path d="M40 200 Q180 120 320 200" fill="none" stroke="${K.ink}" stroke-width="2" stroke-dasharray="6 6"/>` + plane(220, 50, 0.9) + banner('CHAPTERS STILL TO COME', K.teal) + frame
};

export const storyArt = (scene, label) => `<svg class="story-art" viewBox="0 0 360 210" role="img" aria-label="${label}"><g>${(SCENES[scene] || SCENES.next)()}</g><rect width="360" height="210" fill="${INK.paper}" filter="url(#rwGrain)" opacity=".55"/><rect width="360" height="210" fill="none" style="mix-blend-mode:multiply"/></svg>`;
