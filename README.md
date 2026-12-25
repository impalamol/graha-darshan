# Graha Darshan

Live site: https://impalamol.github.io/graha-darshan/

A free 3D kundli and bhavishya for the web, in English, Hindi and Marathi. Enter a name, birth date, time and place to see where the planets stood, move through dasha periods, and read a traditional Jyotish interpretation.

It is a static site: no server, no database, no build step. Optional Google AdSense units are off unless configured. What a visitor enters stays in memory and is gone when the tab closes.

## What it shows

- **Sky**: the real sky over the birthplace at that moment, with the zodiac band and horizon
- **Wheel**: the twelve signs as a 3D ring
- **Kundli**: a North Indian board. Tap a planet to see its drishti
- **Timeline**: 100 years of Vimshottari mahadasha and antardasha. Drag or play it to move the planets
- **Reading**: nature, six areas of life with reasons, current and coming periods, gochar, Sade Sati, yogas and doshas, simple remedies, D1 and D9 charts, panchang, ashtakavarga

## Publish on GitHub Pages

1. Fork this repository, or push these files to the root of your own public one, including `.nojekyll`.
2. Open **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
3. The site appears at `https://<username>.github.io/<repository>/`.

## Run locally

Browser modules need a web server, so opening `index.html` directly will not work.

```
npx serve .
npm test
```

## Ads

Put your AdSense publisher ID and two display ad slot numbers in `js/config.js`. Leave `client` empty to keep ads, and Google's script, off. AdSense also needs an `ads.txt` at the root of the domain, not inside this project's folder.

## Files

| File | Purpose |
| --- | --- |
| `js/astro.js` | Astronomy: positions, lagna, dasha, panchang, Sade Sati |
| `js/jyotish.js` | Judgement rules: strengths, houses, yogas, periods, transits |
| `js/text.js` | All wording in three languages. Edit predictions here |
| `js/scene.js` | Three.js stage. Planet surfaces are generated in code |
| `js/app.js` | Form, timeline and the written reading |
| `data/cities.json` | About 10,000 towns, including 3,500 in India |

## Method

- Lahiri (Chitrapaksha) ayanamsa, whole-sign houses, mean lunar node, 365.25-day dasha year
- Time zones use the browser's IANA data, so India's wartime clock change (1942–45) is handled
- Positions agree with Swiss Ephemeris to about 10 arcseconds in the six test charts
- Planet strength weighs dignity, compound friendship, navamsa, vargottama, digbala, combustion, neecha bhanga and bhinnashtakavarga
- Houses are judged from both lagna and Moon, with the lord, occupants, drishti, karaka and sarvashtakavarga
- The weights that combine these rules are this project's own choice. Astrologers differ, and full shadbala is not calculated
- Without a birth time, houses are read from the Moon
- Birthplaces beyond 66° latitude are not supported

Jyotish is a belief tradition, not science. Please keep the note in the footer.

## Credits

[Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT), [Three.js](https://threejs.org) (MIT), city data from [GeoNames](https://www.geonames.org) (CC BY 4.0), fonts Mukta by Ek Type and a modified Yatra One by Catherine Leigh Schmidt, renamed Graha Display (both SIL OFL 1.1).

Code licence: MIT.
