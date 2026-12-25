// Fills the two ad spaces inside the reading. Loads nothing from Google unless js/config.js has a publisher ID.
import { ADS } from './config.js';

export const adsOn = /^ca-pub-\d{16}$/.test(ADS.client);
export function startAds() {
  if (!adsOn) return;
  const s = document.createElement('script');
  s.async = true; s.crossOrigin = 'anonymous';
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS.client}`;
  document.head.append(s);
  for (const box of document.querySelectorAll('.ad')) {
    const slot = ADS.slots[box.dataset.slot];
    if (!/^\d+$/.test(slot)) continue;
    const ins = document.createElement('ins');
    ins.className = 'adsbygoogle'; ins.style.display = 'block';
    Object.assign(ins.dataset, { adClient: ADS.client, adSlot: slot, adFormat: 'auto', fullWidthResponsive: 'true' });
    box.append(ins); box.hidden = false;
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
}
