// Run: node test/check.mjs
// Reference longitudes: Swiss Ephemeris (Moshier), Lahiri, mean node. Ashtakavarga totals: classical values.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
globalThis.Astronomy = createRequire(import.meta.url)('../vendor/astronomy.browser.min.js');
const A = await import('../js/astro.js'), J = await import('../js/jyotish.js');
const REF = [
  {"date": "1947-08-15", "time": "00:01", "place": {"lat": 28.65, "lon": 77.23, "zone": "Asia/Kolkata"}, "lagna": 38.04916, "lon": [117.98969, 93.99401, 67.45669, 103.67553, 205.87776, 112.56206, 110.4731, 35.06969, 215.06969]},
  {"date": "1992-08-15", "time": "07:45", "place": {"lat": 20, "lon": 73.79, "zone": "Asia/Kolkata"}, "lagna": 138.67806, "lon": [118.74723, 316.83523, 49.05324, 102.43939, 144.18829, 135.86531, 290.80556, 244.02243, 64.02243]},
  {"date": "1943-05-01", "time": "18:20", "place": {"lat": 18.52, "lon": 73.86, "zone": "Asia/Kolkata"}, "lagna": 175.8028, "lon": [17.16786, 341.02926, 317.54387, 37.72887, 85.86414, 55.37044, 48.25941, 118.07002, 298.07002]},
  {"date": "1975-07-04", "time": "23:10", "place": {"lat": 40.71, "lon": -74.0, "zone": "America/New_York"}, "lagna": 312.65914, "lon": [78.98434, 27.97937, 9.29855, 57.61169, 358.60105, 123.17357, 87.62612, 215.27358, 35.27358]},
  {"date": "2024-02-29", "time": "12:00", "place": {"lat": -33.87, "lon": 151.2, "zone": "Australia/Sydney"}, "lagna": 21.35346, "lon": [315.73412, 184.7318, 287.98184, 316.32427, 16.95821, 291.11344, 315.60279, 353.55731, 173.55731]},
  {"date": "1920-03-03", "time": "04:00", "place": {"lat": 51.5, "lon": -0.12, "zone": "Europe/London"}, "lagna": 254.42724, "lon": [319.54863, 117.58645, 195.5211, 337.64674, 106.93102, 288.27522, 135.21917, 206.3473, 26.3473]},
];
for (const r of REF) {
  const c = J.analyse(A.makeChart({ date: r.date, time: r.time, place: r.place }));
  c.planets.forEach((p, i) => assert.ok(Math.abs(A.mod(p.lon - r.lon[i] + 180) - 180) < 15 / 3600, `${r.date} ${A.PLANETS[i]}`));
  assert.ok(Math.abs(A.mod(c.lagna - r.lagna + 180) - 180) < 5 / 3600, `${r.date} lagna`);
  assert.deepEqual(c.av.bav.map(b => b.reduce((x, y) => x + y)), [48, 49, 39, 54, 56, 52, 39]);
  assert.equal(c.dashas.reduce((t, d) => t + A.DASHA_YEARS[d.lord], 0), 120);
}
console.log(`${REF.length} charts match`);
