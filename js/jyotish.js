// Classical Parashari judgement rules, kept apart from both the astronomy and the wording.
import { SU, MO, MA, ME, JU, VE, SA, RA, KE, SIGN_LORD, DASHA_ORDER, mod, dignity, aspectedSigns, positions, dashaAt } from './astro.js';

/* ---------- friendships ---------- */
const FRIEND = { [SU]: [MO, MA, JU], [MO]: [SU, ME], [MA]: [SU, MO, JU], [ME]: [SU, VE], [JU]: [SU, MO, MA], [VE]: [ME, SA], [SA]: [ME, VE] };
const ENEMY = { [SU]: [VE, SA], [MO]: [], [MA]: [ME], [ME]: [MO], [JU]: [ME, VE], [VE]: [SU, MO], [SA]: [SU, MO, MA] };
const natural = (a, b) => FRIEND[a]?.includes(b) ? 1 : ENEMY[a]?.includes(b) ? -1 : 0;
// natural + temporary friendship: -2 great enemy … +2 great friend
export function friendship(a, b, pl) {
  const n = mod(pl[b].sign - pl[a].sign, 12) + 1;
  return natural(a, b) + ([2, 3, 4, 10, 11, 12].includes(n) ? 1 : -1);
}

/* ---------- ashtakavarga (benefic places from Sun … Saturn, lagna) ---------- */
const BAV = [
  '1,2,4,7,8,9,10,11|3,6,10,11|1,2,4,7,8,9,10,11|3,5,6,9,10,11,12|5,6,9,11|6,7,12|1,2,4,7,8,9,10,11|3,4,6,10,11,12',
  '3,6,7,8,10,11|1,3,6,7,10,11|2,3,5,6,9,10,11|1,3,4,5,7,8,10,11|1,4,7,8,10,11,12|3,4,5,7,9,10,11|3,5,6,11|3,6,10,11',
  '3,5,6,10,11|3,6,11|1,2,4,7,8,10,11|3,5,6,11|6,10,11,12|6,8,11,12|1,4,7,8,9,10,11|1,3,6,10,11',
  '5,6,9,11,12|2,4,6,8,10,11|1,2,4,7,8,9,10,11|1,3,5,6,9,10,11,12|6,8,11,12|1,2,3,4,5,8,9,11|1,2,4,7,8,9,10,11|1,2,4,6,8,10,11',
  '1,2,3,4,7,8,9,10,11|2,5,7,9,11|1,2,4,7,8,10,11|1,2,4,5,6,9,10,11|1,2,3,4,7,8,10,11|2,5,6,9,10,11|3,5,6,12|1,2,4,5,6,7,9,10,11',
  '8,11,12|1,2,3,4,5,8,9,11,12|3,5,6,9,11,12|3,5,6,9,11|5,8,9,10,11|1,2,3,4,5,8,9,10,11|3,4,5,8,9,10,11|1,2,3,4,5,8,9,11',
  '1,2,4,7,8,10,11|3,6,11|3,5,6,10,11,12|6,8,9,10,11,12|5,6,11,12|6,11,12|3,5,6,11|1,3,4,6,10,11',
].map(r => r.split('|').map(c => c.split(',').map(Number)));
export function ashtakavarga(pl, lagnaSign) {
  const from = [...pl.slice(0, 7).map(p => p.sign), lagnaSign];
  const bav = BAV.map(row => {
    const s = Array(12).fill(0);
    row.forEach((places, i) => places.forEach(n => s[(from[i] + n - 1) % 12]++));
    return s;
  });
  return { bav, sav: Array.from({ length: 12 }, (_, i) => bav.reduce((t, r) => t + r[i], 0)) };
}

/* ---------- planet strength ---------- */
const EXALT_LORD = { 0: MA, 1: VE, 9: SA, 5: ME, 3: MO, 11: JU, 6: VE };
const EXALT_SIGN = [0, 1, 9, 5, 3, 11, 6];
const KENDRA = [1, 4, 7, 10], TRIKONA = [1, 5, 9], DUSTHANA = [6, 8, 12];
const DIGBALA = { [SU]: 10, [MA]: 10, [MO]: 4, [VE]: 4, [ME]: 1, [JU]: 1, [SA]: 7 };
const fromSign = (sign, ref) => mod(sign - ref, 12) + 1;

function neechaBhanga(c, p) {
  if (p.dignity !== 'debilitated') return false;
  const helpers = [SIGN_LORD[p.sign], EXALT_LORD[EXALT_SIGN[p.id]]];
  return helpers.some(h => h !== p.id && (KENDRA.includes(c.planets[h].house) || KENDRA.includes(fromSign(c.planets[h].sign, c.moonSign))));
}
export const housesRuled = (c, id) => id > SA ? [] : [...Array(12).keys()].filter(h => SIGN_LORD[(c.lagnaSign + h) % 12] === id).map(h => h + 1);

// Role by lordship: +2 yogakaraka, +1 trikona lord, 0 neutral, -0.5 lord of 3/11, -1 dusthana lord
function role(c, id) {
  const h = housesRuled(c, id);
  if (h.some(x => x === 5 || x === 9) && h.some(x => [4, 7, 10].includes(x))) return 2;
  if (h.some(x => TRIKONA.includes(x))) return 1;
  if (h.some(x => DUSTHANA.includes(x))) return -1;
  return h.some(x => x === 3 || x === 11) ? -0.5 : 0;
}

function strength(c, p) {
  const why = [];
  const add = (v, k) => { why.push([k, v]); return v; };
  let s = 0;
  if (p.id > SA) { // the nodes act through the lord of the sign they occupy
    const d = c.planets[SIGN_LORD[p.sign]];
    s += (d.dignity === 'exalted' ? 1.5 : d.dignity === 'own' ? 1 : d.dignity === 'debilitated' ? -1.5 : 0);
    s += [3, 6, 10, 11].includes(p.house) ? add(1, 'upachaya') : 0;
    return { score: s, why };
  }
  if (p.dignity === 'exalted') s += add(3, 'exalted');
  else if (p.dignity === 'own') s += add(2, 'own');
  else if (p.dignity === 'debilitated') s += p.neechaBhanga ? add(0.5, 'neechaBhanga') : add(-2.5, 'debilitated');
  else {
    const f = friendship(p.id, SIGN_LORD[p.sign], c.planets);
    if (f) s += add(f * 0.6, f > 0 ? 'friendSign' : 'enemySign');
  }
  if (p.navamsa === p.sign) s += add(1, 'vargottama');
  const nd = dignity(p.id, p.navamsa);
  if (nd) s += add(nd === 'debilitated' ? -1 : 1, nd === 'debilitated' ? 'navamsaWeak' : 'navamsaStrong');
  if (c.known && DIGBALA[p.id] === p.house) s += add(1, 'digbala');
  if (p.combust) s += add(-1.2, 'combust');
  const b = c.av.bav[p.id][p.sign];
  if (b !== 4) s += add((b - 4) * 0.35, b > 4 ? 'bavHigh' : 'bavLow');
  return { score: s, why };
}

/* ---------- houses ---------- */
const isBenefic = (c, id) => id === JU || id === VE || id === ME && !c.planets.some(p => [SU, MA, SA, RA, KE].includes(p.id) && p.sign === c.planets[ME].sign)
  || id === MO && mod(c.planets[MO].lon - c.planets[SU].lon) > 72 && mod(c.planets[MO].lon - c.planets[SU].lon) < 288;

function judgeFrom(c, ref, h) {
  const sign = (ref + h - 1) % 12, lord = c.planets[SIGN_LORD[sign]], at = fromSign(lord.sign, ref);
  let s = lord.strength * 0.5 + (at === h || KENDRA.includes(at) || TRIKONA.includes(at) ? 0.8 : DUSTHANA.includes(at) ? -1 : 0.2);
  for (const p of c.planets) {
    const good = isBenefic(c, p.id), upa = [3, 6, 10, 11].includes(h);
    if (p.sign === sign && p !== lord) s += good ? 0.8 : upa ? 0.5 : -0.6;
    if (p !== lord && p.id < RA && aspectedSigns(p).includes(sign)) s += p.id === JU ? 0.8 : good ? 0.4 : -0.3;
  }
  return s;
}
export function judgeHouse(c, h, karaka) {
  const sign = (c.lagnaSign + h - 1) % 12, lord = SIGN_LORD[sign];
  let s = c.known ? judgeFrom(c, c.lagnaSign, h) * 0.7 + judgeFrom(c, c.moonSign, h) * 0.3 : judgeFrom(c, c.moonSign, h);
  s += (c.av.sav[sign] - 28) * 0.12;
  if (karaka != null) s += c.planets[karaka].strength * 0.25;
  return {
    house: h, sign, lord, lordHouse: c.planets[lord].house, sav: c.av.sav[sign], score: s,
    level: s >= 1.5 ? 2 : s >= -0.2 ? 1 : 0,
    inside: c.planets.filter(p => p.sign === sign).map(p => p.id),
    seenBy: c.planets.filter(p => aspectedSigns(p).includes(sign)).map(p => p.id),
  };
}

/* ---------- yogas and doshas ---------- */
export function yogas(c) {
  const P = c.planets, out = [], add = (key, ids = [], good = true, soft = false) => out.push({ key, ids, good, soft });
  const fromMoon = id => fromSign(P[id].sign, c.moonSign);
  const together = (a, b) => P[a].sign === P[b].sign;
  const linked = (a, b) => together(a, b) || mod(P[a].sign - P[b].sign, 12) === 6 || SIGN_LORD[P[a].sign] === b && SIGN_LORD[P[b].sign] === a;
  if (KENDRA.includes(fromMoon(JU)) && P[JU].dignity !== 'debilitated') add('gajakesari', [JU, MO]);
  if (together(SU, ME)) add('budhaditya', [SU, ME], true, P[ME].combust);
  if (together(MO, MA)) add('chandraMangal', [MO, MA]);
  for (const p of P) if (p.neechaBhanga) add('neechaBhanga', [p.id]);
  if (c.known) {
    [[MA, 'ruchaka'], [ME, 'bhadra'], [JU, 'hamsa'], [VE, 'malavya'], [SA, 'shasha']].forEach(([id, k]) => {
      if (KENDRA.includes(P[id].house) && ['own', 'exalted'].includes(P[id].dignity)) add(k, [id]);
    });
    const L = h => SIGN_LORD[(c.lagnaSign + h - 1) % 12];
    for (const p of P.slice(0, 7)) if (p.role === 2) add('yogakaraka', [p.id], true, p.strength < 0);
    const pairs = (as, bs) => {
      const seen = new Set();
      for (const a of as) for (const b of bs) {
        const x = L(a), y = L(b), k = [x, y].sort().join();
        if (x !== y && !seen.has(k) && linked(x, y)) seen.add(k);
      }
      return [...seen].map(k => k.split(',').map(Number));
    };
    pairs([1, 4, 7, 10], [5, 9]).slice(0, 2).forEach(ids => add('raja', ids));
    pairs([2, 11], [1, 5, 9]).slice(0, 2).forEach(ids => add('dhana', ids));
    const v = [6, 8, 12].map(L).filter(id => DUSTHANA.includes(P[id].house) && P[id].role < 1);
    if (v.length) add('viparita', [...new Set(v)]);
    if ([1, 2, 4, 7, 8, 12].includes(P[MA].house)) {
      const cancelled = ['own', 'exalted'].includes(P[MA].dignity) || together(MA, JU) || aspectedSigns(P[JU]).includes(P[MA].sign) || [4, 10].includes(P[MA].sign);
      add('manglik', [MA], false, cancelled);
    }
  }
  const near = P.filter(p => ![SU, MO, RA, KE].includes(p.id));
  if (!near.some(p => [1, 2, 12].includes(fromMoon(p.id)))) add('kemadruma', [MO], false, near.some(p => KENDRA.includes(fromMoon(p.id)) || KENDRA.includes(p.house)));
  const arc = P.slice(0, 7).map(p => mod(p.lon - P[RA].lon));
  if (arc.every(a => a < 180) || arc.every(a => a > 180)) add('kaalSarpa', [RA, KE], false);
  return out;
}

/* ---------- periods ---------- */
export function judgePeriod(c, maha, antar) {
  const m = c.planets[maha], a = c.planets[antar];
  const one = p => p.strength * 0.4 + (p.role ?? 0) * 0.7 + (DUSTHANA.includes(p.house) ? -0.8 : KENDRA.includes(p.house) || TRIKONA.includes(p.house) || p.house === 11 ? 0.6 : 0);
  const rel = mod(a.sign - m.sign, 12) + 1;
  const s = one(m) * 0.4 + one(a) * 0.6 + (maha === antar ? 0 : [6, 8, 12, 2].includes(rel) ? -0.4 : 0.3);
  return { score: s, level: s >= 0.7 ? 2 : s >= -0.3 ? 1 : 0 };
}
export function periodsAhead(c, from, n = 8) {
  const list = c.dashas.flatMap(d => d.sub.map(s => ({ maha: d.lord, antar: s.lord, start: s.start, end: s.end })));
  const i = Math.max(0, list.findIndex(s => s.end > +from));
  return list.slice(i, i + n).map(s => ({ ...s, ...judgePeriod(c, s.maha, s.antar) }));
}
// Slow planets now, counted from the natal Moon (gochar), weighed by the natal ashtakavarga.
export function transits(c, date) {
  const GOOD = { [JU]: [2, 5, 7, 9, 11], [SA]: [3, 6, 11], [RA]: [3, 6, 10, 11] };
  const now = positions(date);
  return [JU, SA, RA].map(id => {
    const sign = Math.floor(now[id].lon / 30), house = fromSign(sign, c.moonSign);
    const b = id < RA ? c.av.bav[id][sign] : Math.round(c.av.sav[sign] / 7);
    const s = (GOOD[id].includes(house) ? 1 : -1) + (b - 4) * 0.5;
    return { id, sign, house, bindus: b, level: s >= 0.75 ? 2 : s >= -0.75 ? 1 : 0 };
  });
}

// Adds every judgement to a chart made by astro.makeChart()
export function analyse(c) {
  c.av = ashtakavarga(c.planets, c.lagnaSign);
  for (const p of c.planets) {
    p.neechaBhanga = neechaBhanga(c, p);
    p.role = p.id > SA ? 0 : role(c, p.id);
    const s = strength(c, p);
    p.strength = s.score;
    p.why = s.why;
  }
  c.yogas = yogas(c);
  return c;
}
export { DASHA_ORDER, dashaAt };
