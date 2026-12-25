// Vedic (sidereal) astronomy. Positions come from Astronomy Engine; everything else is computed here.
// Longitudes are Lahiri sidereal degrees. Houses are whole-sign from the lagna.
const A = globalThis.Astronomy;
const D = Math.PI / 180;
export const mod = (x, n = 360) => ((x % n) + n) % n;

export const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
export const [SU, MO, MA, ME, JU, VE, SA, RA, KE] = [0, 1, 2, 3, 4, 5, 6, 7, 8];
export const SIGN_LORD = [MA, VE, ME, MO, SU, ME, VE, MA, JU, SA, SA, JU];
const EXALT = [0, 1, 9, 5, 3, 11, 6]; // debilitation is the opposite sign
const COMBUST = [0, 12, 17, 14, 11, 10, 15];
export const DASHA_ORDER = [KE, VE, SU, MO, MA, RA, JU, SA, ME];
export const DASHA_YEARS = { [KE]: 7, [VE]: 20, [SU]: 6, [MO]: 10, [MA]: 7, [RA]: 18, [JU]: 16, [SA]: 19, [ME]: 17 };
const YEAR = 365.25 * 864e5;
export const NAK = 360 / 27;

/* ---------- time zones ---------- */
// UTC offset in ms of an IANA zone at an instant, including historical changes the browser knows about.
export function zoneOffset(ms, zone) {
  const p = {};
  for (const { type, value } of new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', second: 'numeric',
  }).formatToParts(ms)) p[type] = +value;
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
}
export function localToUTC(date, time, zone) {
  const [y, m, d] = date.split('-').map(Number), [h, mi] = time.split(':').map(Number);
  const wall = Date.UTC(y, m - 1, d, h, mi);
  let t = wall - zoneOffset(wall, zone);
  t = wall - zoneOffset(t, zone);
  return new Date(t);
}

/* ---------- positions ---------- */
// Lahiri (Chitrapaksha) mean ayanamsa: J2000 value plus IAU precession in longitude.
export function ayanamsa(tt) {
  const T = tt / 36525;
  return 23.85709 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
}
// Observer frame for an instant: what is needed for the lagna and for drawing the sky.
export function frame(date, lat, lon) {
  const t = A.MakeTime(date), tilt = A.e_tilt(t);
  return { ay: ayanamsa(t.tt), nut: tilt.dpsi / 3600, eps: tilt.tobl, lst: mod(A.SiderealTime(t) * 15 + lon), lat };
}
export function lagna(date, lat, lon) {
  const f = frame(date, lat, lon), r = f.lst * D, e = f.eps * D;
  const asc = Math.atan2(Math.cos(r), -(Math.sin(r) * Math.cos(e) + Math.tan(lat * D) * Math.sin(e))) / D;
  return mod(asc - f.nut - f.ay);
}
export function positions(date) {
  const t = A.MakeTime(date), rot = A.Rotation_EQJ_ECT(t), nut = A.e_tilt(t).dpsi / 3600, ay = ayanamsa(t.tt);
  const out = PLANETS.slice(0, 7).map(b => {
    const v = A.RotateVector(rot, A.GeoVector(b, t, true));
    return { lon: mod(Math.atan2(v.y, v.x) / D - nut - ay), lat: Math.atan2(v.z, Math.hypot(v.x, v.y)) / D };
  });
  const T = t.tt / 36525; // mean lunar node (Meeus)
  const node = mod(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + T ** 3 / 467441 - ay);
  out.push({ lon: node, lat: 0 }, { lon: mod(node + 180), lat: 0 });
  return out;
}
const signed = x => mod(x + 180) - 180;

export function dignity(p, sign) {
  if (p > SA) return '';
  if (EXALT[p] === sign) return 'exalted';
  if ((EXALT[p] + 6) % 12 === sign) return 'debilitated';
  return SIGN_LORD[sign] === p ? 'own' : '';
}
// Full planetary positions with sign, nakshatra, house, motion and dignity.
export function planets(date, lagnaSign) {
  const now = positions(date), next = positions(new Date(+date + 36e5));
  return now.map((q, i) => {
    const sign = Math.floor(q.lon / 30), nak = Math.floor(q.lon / NAK);
    return {
      id: i, ...q, sign, deg: q.lon % 30, nak, pada: Math.floor((q.lon % NAK) / (NAK / 4)) + 1,
      house: mod(sign - lagnaSign, 12) + 1,
      retro: i < RA && i > MO && signed(next[i].lon - q.lon) < 0,
      combust: i > 0 && i < RA && Math.abs(signed(q.lon - now[0].lon)) < COMBUST[i],
      dignity: dignity(i, sign), navamsa: Math.floor(q.lon / (10 / 3)) % 12,
    };
  });
}

/* ---------- drishti (aspects) ---------- */
export function aspectHouses(p) { // counted from the planet's own house
  return { [MA]: [4, 7, 8], [JU]: [5, 7, 9], [SA]: [3, 7, 10], [RA]: [5, 7, 9], [KE]: [5, 7, 9] }[p] || [7];
}
export const aspectedSigns = q => aspectHouses(q.id).map(n => (q.sign + n - 1) % 12);

/* ---------- vimshottari dasha ---------- */
export function dashas(moonLon, birth) {
  const n = Math.floor(moonLon / NAK), done = (moonLon % NAK) / NAK, k = n % 9;
  let start = +birth - done * DASHA_YEARS[DASHA_ORDER[k]] * YEAR;
  const out = [];
  for (let i = 0; i < 9; i++) {
    const lord = DASHA_ORDER[(k + i) % 9], len = DASHA_YEARS[lord] * YEAR, sub = [];
    let s = start;
    for (let j = 0; j < 9; j++) {
      const l = DASHA_ORDER[(k + i + j) % 9], e = s + len * DASHA_YEARS[l] / 120;
      sub.push({ lord: l, start: s, end: e });
      s = e;
    }
    out.push({ lord, start, end: start + len, sub });
    start += len;
  }
  return out;
}
export function dashaAt(list, ms) {
  const m = list.find(d => ms < d.end) || list.at(-1);
  return { maha: m, antar: m.sub.find(d => ms < d.end) || m.sub.at(-1) };
}

/* ---------- panchang ---------- */
export function panchang(date, pl, place) {
  const diff = mod(pl[MO].lon - pl[SU].lon), k = Math.floor(diff / 6);
  const local = +date + zoneOffset(+date, place.zone), day0 = Math.floor(local / 864e5) * 864e5;
  const midnight = new Date(day0 - zoneOffset(+date, place.zone));
  const rise = A.SearchRiseSet('Sun', new A.Observer(place.lat, place.lon, 0), 1, midnight, 1)?.date;
  let vara = new Date(day0).getUTCDay();
  if (rise && date < rise) vara = (vara + 6) % 7; // the Vedic day begins at sunrise
  return {
    tithi: Math.floor(diff / 12), yoga: Math.floor(mod(pl[MO].lon + pl[SU].lon) / NAK),
    karana: k === 0 ? 10 : k > 56 ? k - 50 : (k - 1) % 7, vara, rise,
  };
}

/* ---------- Saturn over the natal Moon ---------- */
export function sadeSati(moonSign, from, years = 32) {
  const runs = [];
  for (let ms = +from - 8 * YEAR; ms < +from + years * YEAR; ms += 10 * 864e5) {
    const h = mod(Math.floor(positions(new Date(ms))[SA].lon / 30) - moonSign, 12);
    if (h !== 11 && h > 1) continue;
    const last = runs.at(-1);
    if (last && ms - last.end < YEAR) last.end = ms; else runs.push({ start: ms, end: ms });
  }
  return runs.find(r => r.end >= +from && r.end - r.start > 3 * YEAR || r.start > +from) || null;
}

/* ---------- the whole chart ---------- */
export function makeChart({ name = '', date, time, place }) {
  const known = !!time, birth = localToUTC(date, time || '12:00', place.zone);
  const lag = known ? lagna(birth, place.lat, place.lon) : null;
  const moonSign = Math.floor(positions(birth)[MO].lon / 30);
  const lagnaSign = known ? Math.floor(lag / 30) : moonSign; // no time: read houses from the Moon
  const pl = planets(birth, lagnaSign);
  return {
    name, date, time, place, birth, known, lagna: lag, lagnaSign, moonSign, planets: pl,
    lagnaNavamsa: known ? Math.floor(lag / (10 / 3)) % 12 : null,
    dashas: dashas(pl[MO].lon, birth), panchang: panchang(birth, pl, place),
  };
}
