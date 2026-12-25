// Ties the form, the 3D stage, the timeline and the written reading together.
// All data lives in memory only: no storage, no network calls except this site's own files.
import * as A from './astro.js';
import * as J from './jyotish.js';
import * as T from './text.js';
import { adsOn, startAds } from './ads.js';
import { createScene, COLORS, HOUSE_NUM, slot } from './scene.js';

const $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const DAY = 864e5, reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
const nav = (navigator.language || 'en').slice(0, 2);
let L = Math.max(0, T.LANGS.indexOf(nav));          // language index
let chart, view = 'wheel', day = 0, sel = -1, playing = false, scene = null, moving = [];

const t = k => T.UI[k][L], dev = i => Math.min(1, i); // Hindi and Marathi share these Devanagari name lists
const pn = i => T.PLANET[i][L], sn = i => T.SIGN[i][L];
const loc = () => ['en-IN', 'hi-IN-u-nu-latn', 'mr-IN-u-nu-latn'][L];
const fmt = (ms, o = { day: 'numeric', month: 'short', year: 'numeric' }) => new Intl.DateTimeFormat(loc(), { ...o, timeZone: chart.place.zone }).format(ms);
const my = ms => fmt(ms, { month: 'short', year: 'numeric' });
const dm = d => `${Math.floor(d)}°${String(Math.floor(d % 1 * 60)).padStart(2, '0')}′`;
const list = a => a.join(', ');

/* ---------- form ---------- */
let cities = null, zones = [], place = null, options = [], active = -1;
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const loadCities = fetch('data/cities.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => {
  cities = d.cities; cities.forEach(c => (c.key = fold(c[0]) + (c[5] ? '|' + fold(c[5]) : ''))); zones = d.zones;
  $('f-zone').innerHTML = [...zones].sort().map(z => `<option${z === 'Asia/Kolkata' ? ' selected' : ''}>${esc(z)}</option>`).join('');
}).catch(() => { cities = []; $('manual').open = true; $('err').textContent = t('cityFail'); });
const cityName = c => `${c[0]}, ${c[1]}`;
function search(q) {
  q = fold(q).split(',')[0]; if (q.length < 2 || !cities) return [];
  const a = [], b = [];
  for (const c of cities) { if (c.key.startsWith(q) || c.key.includes('|' + q)) a.push(c); else if (b.length < 8 && c.key.includes(q)) b.push(c); if (a.length >= 8) break; }
  return [...a, ...b].slice(0, 8);
}
function showCities() {
  const box = $('cities'), q = $('f-place').value; options = search(q); active = options.length ? 0 : -1;
  const open = fold(q).length > 1 && !!cities; box.hidden = !open; $('f-place').setAttribute('aria-expanded', open);
  box.innerHTML = options.length ? options.map((c, i) => `<li role="option" id="c${i}" aria-selected="${!i}">${esc(c[0])}<small>${esc(c[1])}</small></li>`).join('') : `<li>${t('noCity')}</li>`;
  mark();
}
function mark() { [...$('cities').children].forEach((e, i) => { e.setAttribute('aria-selected', i === active); if (i === active) e.scrollIntoView({ block: 'nearest' }); }); active < 0 ? $('f-place').removeAttribute('aria-activedescendant') : $('f-place').setAttribute('aria-activedescendant', 'c' + active); }
function pick(i) { const c = options[i]; if (!c) return; place = { name: cityName(c), lat: c[2], lon: c[3], zone: zones[c[4]] }; $('f-place').value = place.name; closeCities(); }
function closeCities() { $('cities').hidden = true; $('f-place').setAttribute('aria-expanded', false); }
$('f-place').addEventListener('input', () => { place = null; showCities(); });
$('f-place').addEventListener('keydown', e => {
  if ($('cities').hidden) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); active = A.mod(active + (e.key === 'ArrowDown' ? 1 : -1), options.length || 1); mark(); }
  else if (e.key === 'Enter' && options.length) { e.preventDefault(); pick(active); } else if (e.key === 'Escape') closeCities();
});
$('f-place').addEventListener('blur', () => setTimeout(closeCities, 150));
$('cities').addEventListener('pointerdown', e => { const li = e.target.closest('[role=option]'); if (li) { e.preventDefault(); pick(+li.id.slice(1)); } });
$('f-unknown').addEventListener('change', e => { $('f-time').disabled = e.target.checked; });
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
$('f-date').max = today();

$('panel').addEventListener('submit', async e => {
  e.preventDefault(); await loadCities;
  const err = (k, id) => { $('err').textContent = t(k); $(id).focus(); };
  const date = $('f-date').value, time = $('f-unknown').checked ? '' : $('f-time').value;
  if (!date || date < '1800-01-01' || date > today()) return err('errDate', 'f-date');
  if (!time && !$('f-unknown').checked) return err('errTime', 'f-time');
  let where = place; const la = $('f-lat').value.trim(), lo = $('f-lon').value.trim();
  if ($('manual').open && la && lo) {
    if (!(Math.abs(+la) <= 66 && Math.abs(+lo) <= 180)) return err('errPlace', 'f-lat'); // beyond the polar circles the lagna is not always defined
    where = { name: `${+la}, ${+lo}`, lat: +la, lon: +lo, zone: $('f-zone').value };
  }
  if (!where && options.length && fold($('f-place').value) === fold(options[0][0])) { pick(0); where = place; }
  if (!where) return err('errPlace', $('manual').open ? 'f-lat' : 'f-place');
  $('err').textContent = '';
  open({ name: $('f-name').value.trim(), date, time, place: where });
  document.activeElement?.blur(); scrollTo({ top: 0 });
});

/* ---------- stage ---------- */
function open(input, sample = false) {
  chart = J.analyse(A.makeChart(input)); chart.sample = sample; sel = -1; $('card').hidden = true; setPlay(false);
  scene?.setChart(chart); scene?.select(-1); scene?.reserveRight(0); buildTimeline(); setDay(0); setView(view); renderReading();
}
const when = () => new Date(+chart.birth + day * DAY);
let lastSigns = '';
function setDay(d) {
  day = Math.max(0, Math.min(36525, Math.round(d)));
  const at = when(); moving = day ? A.planets(at, chart.lagnaSign) : chart.planets;
  scene?.setFrame(A.frame(at, chart.place.lat, chart.place.lon)); scene?.setPlanets(moving); stageText();
  const signs = moving.map(p => p.sign).join(); if (sel >= 0 && signs !== lastSigns) scene?.select(sel); lastSigns = signs;
  $('scrub').value = day; $('cursor').style.left = day / 365.25 + '%';
  const { maha, antar } = A.dashaAt(chart.dashas, +at), s = `${day ? fmt(at) : t('atBirth')} · ${T.PERIOD[L](pn(maha.lord), pn(antar.lord))}, ${T.UNTIL[L](fmt(antar.end))}`;
  $('status').textContent = s; $('scrub').setAttribute('aria-valuetext', s);
  if (sel >= 0) card();
}
function stageText() {
  scene?.setText({ planets: moving.map(p => [pn(p.id), dm(p.deg) + (p.retro ? ` ${['R', 'व', 'व'][L]}` : '')]), signs: T.SIGN.map(s => s[L]), houses: T.SIGN.map((_, i) => T.IN_HOUSE[L](A.mod(i - chart.lagnaSign, 12) + 1)), lagna: t('lagna') });
}
function setView(v) { view = v; scene?.setView(v); all('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v)); hint(); }
function hint() { $('hint').textContent = !scene ? t('no3d') : view === 'sky' ? t('hintSky') : t('hintTap'); $('hint').hidden = sel >= 0; }
function choose(i) { sel = i === sel ? -1 : i; scene?.select(sel); scene?.reserveRight(sel < 0 ? 0 : 340); $('card').hidden = sel < 0; hint(); if (sel >= 0) card(); }
const stateOf = p => [p.retro && t('retro'), p.dignity && T.WHY[p.dignity][L], p.neechaBhanga && T.WHY.neechaBhanga[L], p.combust && T.WHY.combust[L]].filter(Boolean);
function card() {
  const p = moving[sel], st = stateOf(p), signs = A.aspectedSigns(p);
  const hit = signs.map(s => { const w = moving.filter(q => q.sign === s && q !== p).map(q => pn(q.id)); return T.IN_HOUSE[L](A.mod(s - chart.lagnaSign, 12) + 1) + (w.length ? ` (${list(w)})` : ''); });
  $('card').innerHTML = `<button type="button" class="x" aria-label="${t('close')}">×</button><h2>${pn(p.id)}</h2>
    <p class="where">${sn(p.sign)} ${dm(p.deg)}, ${T.IN_HOUSE[L](p.house)}${st.length ? `, ${list(st)}` : ''}</p>
    <p>${T.NAKSHATRA[p.nak][L]}, ${t('pada')} ${p.pada}</p>
    <p>${T.SAY.signify[L](T.PLANET_TEXT[p.id][L])} ${T.SAY.focus[L](T.HOUSE[p.house - 1][L])}</p>
    <p>${T.SAY.aspects[L](list(hit))}.</p>`;
  $('card').querySelector('.x').onclick = () => choose(-1);
}

/* ---------- timeline: 100 years of dasha ---------- */
function buildTimeline() {
  const b = +chart.birth, pc = ms => Math.max(0, Math.min(100, (ms - b) / (365.25 * DAY)));
  const bar = a => a.map(d => [d.lord, pc(d.end) - pc(d.start)]).filter(x => x[1] > 0);
  $('maha').innerHTML = bar(chart.dashas).map(([l, w]) => `<i style="width:${w}%;background:${COLORS[l]}">${w > 5 ? pn(l) : ''}</i>`).join('');
  $('antar').innerHTML = bar(chart.dashas.flatMap(d => d.sub)).map(([l, w]) => `<i style="width:${w}%;background:${COLORS[l]}"></i>`).join('');
  $('todayMark').style.left = pc(Date.now()) + '%';
}
let playAt = 0, exact = 0;
function setPlay(on) { playing = on; $('play').textContent = t(on ? 'pause' : 'play'); exact = day; playAt = performance.now(); if (on) requestAnimationFrame(tick); }
function tick(now) { if (!playing) return; exact += Math.min(100, now - playAt) * .09; playAt = now; setDay(exact); if (day >= 36525) return setPlay(false); requestAnimationFrame(tick); }
$('play').onclick = () => setPlay(!playing);
$('scrub').oninput = e => { setPlay(false); setDay(+e.target.value); };
$('toBirth').onclick = () => { setPlay(false); setDay(0); };
$('toToday').onclick = () => { setPlay(false); setDay((Date.now() - chart.birth) / DAY); };
$('zin').onclick = () => scene?.zoomBy(1.2); $('zout').onclick = () => scene?.zoomBy(1 / 1.2);
all('[data-view]').forEach(b => (b.onclick = () => setView(b.dataset.view)));

/* ---------- reading ---------- */
function svgChart(signs, lagnaSign, lag) { // signs: planet id -> sign
  const by = {}; signs.forEach((s, i) => (by[A.mod(s - lagnaSign, 12) + 1] ??= []).push(i));
  const X = x => 200 + x * 192, Y = y => 200 - y * 192, short = i => L ? pn(i) : pn(i).slice(0, 2);
  let o = HOUSE_NUM.map(([x, y], h) => `<text x="${X(x)}" y="${Y(y) + 5}" fill="var(--hot)" font-size="14">${(lagnaSign + h) % 12 + 1}</text>`).join('');
  for (const h in by) by[h].forEach((id, i) => { const [x, y] = slot(+h, i, by[h].length); o += `<text x="${X(x)}" y="${Y(y) + 6}" font-size="${by[h].length > 2 && L ? 13 : 17}" font-weight="600" fill="var(--ink)">${short(id)}</text>`; });
  if (lag) o += `<text x="200" y="34" font-size="13" fill="var(--soft)">${t('lagna')}</text>`;
  return `<svg viewBox="0 0 400 400" text-anchor="middle" font-family="Mukta,sans-serif" role="img" aria-label="${t('chart')}"><path d="M8 8h384v384H8zM8 8l384 384M392 8 8 392M200 8l192 192-192 192L8 200z" fill="none" stroke="var(--soft)" stroke-width="1.6"/>${o}</svg>`;
}
function areaHTML([key, a]) {
  const j = J.judgeHouse(chart, a.h, a.k), j2 = a.h2 && J.judgeHouse(chart, a.h2, a.k);
  const level = j2 ? (s => s >= 1.5 ? 2 : s >= -.2 ? 1 : 0)((j.score + j2.score) / 2) : j.level;
  const lead = [...new Set([...j.inside, j.lord])];
  const extra = key === 'career' ? T.SAY.career[L](list(lead.slice(0, 2).map(i => T.CAREER[i][L]))) : key === 'love' ? T.SAY.partner[L](T.PARTNER[lead[0]][L]) : '';
  const lord = chart.planets[j.lord], cond = lord.why.map(w => T.WHY[w[0]][L]);
  const why = [T.SAY.lord[L](pn(j.lord), a.h, j.lordHouse, T.HOUSE[j.lordHouse - 1][L]), cond.length && `${pn(j.lord)}: ${list(cond)}${L ? (L === 1 ? '।' : '.') : '.'}`, j.inside.length && T.SAY.inside[L](list(j.inside.map(pn))), j.seenBy.length && T.SAY.seen[L](list(j.seenBy.map(pn))), T.SAY.points[L](j.sav)].filter(Boolean).join(' ');
  return `<article class="area"><div><h3>${a.title[L]}</h3><div class="meter" aria-hidden="true">${[0, 1, 2].map(i => `<i${i <= level ? ' class="f"' : ''}></i>`).join('')}</div><p>${T.LEVEL[level][L]}</p></div>
    <div><p>${a.v[level][L]}${extra ? ' ' + extra : ''}</p><p class="whyline"><b>${t('why')}:</b> ${why}</p></div></article>`;
}
const tone = l => `<span class="tone l${l}">${T.TONE[l][L]}</span>`;
function renderReading() {
  const c = chart, now = new Date(), P = c.planets, moon = P[A.MO], pan = c.panchang;
  const adult = (now - c.birth) / (365.25 * DAY) >= 18, periods = J.periodsAhead(c, now, 9), cur = periods[0];
  const sade = A.sadeSati(c.moonSign, now), running = sade && sade.start <= +now;
  const tithi = pan.tithi % 15 === 14 ? T.TITHI[dev(L)][pan.tithi === 14 ? 14 : 15] : `${t(pan.tithi < 15 ? 'shukla' : 'krishna')} ${T.TITHI[dev(L)][pan.tithi % 15]}`;
  const vara = new Intl.DateTimeFormat(loc(), { weekday: 'long', timeZone: 'UTC' }).format(Date.UTC(2023, 0, 1 + pan.vara));
  const focus = id => T.SAY.focus[L](T.HOUSE[P[id].house - 1][L]);
  const weak = [...P.slice(0, 7)].sort((a, b) => a.strength - b.strength).find(p => p.id !== cur.maha).id;
  const sav = c.av.sav, order = Array.from({ length: 12 }, (_, h) => (c.lagnaSign + h) % 12);
  const yogaList = []; // several raja or dhana pairs share one entry
  for (const y of c.yogas) { const same = yogaList.find(z => z.key === y.key); if (same) { same.pairs.push(y.ids); same.soft &&= y.soft; } else yogaList.push({ ...y, pairs: [y.ids] }); }
  const top = window.self === window.top;
  $('part1').innerHTML = `
  <section class="who"><div class="id"><div><h2>${esc(c.name || (c.sample ? t('sample') : t('chart')))}</h2>
      <p>${fmt(c.birth, { day: 'numeric', month: 'long', year: 'numeric' })}${c.known ? ', ' + fmt(c.birth, { hour: 'numeric', minute: '2-digit' }) : ''}, ${esc(c.place.name)}</p>${c.sample ? `<p>${t('sampleNote')}</p>` : ''}</div>
      <div class="acts"><button type="button" id="copy">${t('copy')}</button>${top ? `<button type="button" id="print">${t('print')}</button>` : ''}</div></div>
    <div class="facts"><div><small>${t('lagna')}</small><b>${c.known ? sn(c.lagnaSign) : '–'}</b><small>${c.known ? dm(c.lagna % 30) : t('unknown')}</small></div>
      <div><small>${t('rashi')}</small><b>${sn(moon.sign)}</b><small>${dm(moon.deg)}</small></div>
      <div><small>${t('nak')}</small><b>${T.NAKSHATRA[moon.nak][L]}</b><small>${t('pada')} ${moon.pada}</small></div></div>
    <p class="pan">${[['vara', vara], ['tithi', tithi], ['yoga', T.YOGA27[dev(L)][pan.yoga]], ['karana', T.KARANA[dev(L)][pan.karana]], pan.rise && ['sunrise', fmt(pan.rise, { hour: 'numeric', minute: '2-digit' })]].filter(Boolean).map(([k, v]) => `<span>${t(k)}: <b>${v}</b></span>`).join('')}</p>
    ${c.known ? '' : `<p class="warn">${t('noTimeNote')}</p>`}</section>

  <section class="alt"><h2>${t('bhavishya')}</h2>
    <div class="nature"><h3>${t('nature')}</h3>${c.known ? `<p class="big">${T.LAGNA_TEXT[c.lagnaSign][L]}</p>` : ''}<p class="big">${T.MOON_TEXT[c.moonSign][L]} ${T.SAY.nak[L](T.NAKSHATRA[moon.nak][L], T.NAK_TEXT[moon.nak][L])}</p></div>
    <div>${Object.entries(T.AREAS).filter(([, a]) => adult || !a.adult).map(areaHTML).join('')}</div></section>`;
  $('part2').innerHTML = `
  <section><h2>${t('now')}</h2><div class="nowp"><div><h3>${pn(cur.maha)}</h3><p>${T.UNTIL[L](my(A.dashaAt(c.dashas, +now).maha.end))}</p><p>${T.DASHA_TEXT[cur.maha][L]} ${focus(cur.maha)}</p></div>
      <div><h3>${pn(cur.maha)} – ${pn(cur.antar)}</h3><p>${T.UNTIL[L](my(cur.end))} ${tone(cur.level)}</p><p>${cur.antar === cur.maha ? '' : `${T.DASHA_TEXT[cur.antar][L]} ${focus(cur.antar)}`}</p></div></div>
    <h3 class="sub">${t('ahead')}</h3><div class="rows" style="margin-top:14px">${periods.slice(1).map(p => `<div><b>${pn(p.maha)} – ${pn(p.antar)}<small>${my(p.start)} – ${my(p.end)}</small></b><p>${T.DASHA_TEXT[p.antar][L]} ${focus(p.antar)}</p>${tone(p.level)}</div>`).join('')}</div>
    <h3 class="sub">${t('gochar')}</h3><div class="rows" style="margin-top:14px">${J.transits(c, now).map(g => `<div><b>${T.SAY.transit[L](pn(g.id), sn(g.sign), g.house)}</b><p>${T.SAY.focus[L](T.HOUSE[g.house - 1][L])}</p>${tone(g.level)}</div>`).join('')}</div>
    ${sade ? `<p class="big" style="margin-top:20px">${T.SAY[running ? 'sadeNow' : 'sadeNext'][L](my(sade.start), my(sade.end))}</p>` : ''}</section>

  <section class="alt"><h2>${t('yogas')}</h2><div class="yog">${yogaList.map(y => { const w = T.YOGA[y.key]; return `<div${y.good ? '' : ' class="bad"'}><h3>${w[L]}</h3><small>${y.pairs.map(ids => ids.map(pn).join(' – ')).join(', ')}${y.soft ? `, ${t('soft')}` : ''}</small><p>${w[L + 3]}</p></div>`; }).join('') || `<p>${t('noYogas')}</p>`}</div>
    <h3 class="sub">${t('remedies')}</h3><p class="note">${t('remedyNote')}</p><div class="rem">${[cur.maha, weak].map(i => `<div><h3>${pn(i)}</h3><p>${T.REMEDY[i][L]}</p></div>`).join('')}</div></section>

  <section><h2>${t('positions')}</h2><div class="charts"><figure><figcaption>${t(c.known ? 'chart' : 'moonChart')}</figcaption>${svgChart(P.map(p => p.sign), c.lagnaSign, c.known)}</figure>
      ${c.known ? `<figure><figcaption>${t('navamsa')}</figcaption>${svgChart(P.map(p => p.navamsa), c.lagnaNavamsa, true)}</figure>` : ''}</div>
    <table class="pos" style="margin-top:34px"><thead><tr>${['planet', 'sign', 'nak', 'house', 'state'].map(k => `<th>${t(k)}</th>`).join('')}</tr></thead><tbody>${P.map(p => `<tr><td><span class="dot" style="background:${COLORS[p.id]}"></span>${pn(p.id)}</td><td>${sn(p.sign)} ${dm(p.deg)}</td><td>${T.NAKSHATRA[p.nak][L]} ${p.pada}</td><td>${T.IN_HOUSE[L](p.house)}</td><td>${list([...(p.retro ? [t('retro')] : []), ...p.why.map(w => T.WHY[w[0]][L])]) || '–'}</td></tr>`).join('')}</tbody></table>
    <h3 class="sub">${t('sav')}</h3><p class="note">${t('savNote')}</p>
    <div class="sav">${order.map((s, h) => `<div${sav[s] >= 30 ? ' class="hi"' : ''}>${sav[s]}<i style="height:${Math.max(6, (sav[s] - 12) * 4.2)}px"></i><small>${h + 1}</small></div>`).join('')}</div></section>`;
  $('copy').onclick = async e => {
    const b = e.currentTarget; const body = `${$('part1').innerText}\n\n${$('part2').innerText}\n\n${t('note')}`;
    try { await navigator.clipboard.writeText(body); b.textContent = t('copied'); } catch { b.textContent = t('copyFail'); }
    setTimeout(() => (b.textContent = t('copy')), 2500);
  };
  if (top) $('print').onclick = () => print();
}

/* ---------- language ---------- */
function setLang(i) {
  L = i; document.documentElement.lang = T.LANGS[i];
  all('[data-t]').forEach(e => (e.textContent = t(e.dataset.t))); all('[data-a]').forEach(e => e.setAttribute('aria-label', t(e.dataset.a))); all('[data-p]').forEach(e => (e.placeholder = t(e.dataset.p)));
  all('[data-lang]').forEach(b => b.setAttribute('aria-pressed', T.LANGS[i] === b.dataset.lang));
  if (adsOn) $('privacyNote').textContent = t('privacyAds');
  $('err').textContent = ''; $('play').textContent = t(playing ? 'pause' : 'play');
  if (chart) { buildTimeline(); setDay(day); hint(); renderReading(); scene?.resize(); }
}
all('[data-lang]').forEach(b => (b.onclick = () => setLang(T.LANGS.indexOf(b.dataset.lang))));

/* ---------- start with a sample chart ---------- */
setLang(L);
try { scene = createScene($('sky'), $('labels'), { onPick: choose, reduced }); } catch (e) { console.warn('3D unavailable', e); }
open({ name: '', date: '1992-08-15', time: '07:45', place: { name: 'Nashik, Maharashtra', lat: 19.997, lon: 73.791, zone: 'Asia/Kolkata' } }, true);
startAds();
