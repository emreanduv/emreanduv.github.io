// Bütün kanunlarda madde arama: BM25, başlık yolu ağırlıklı (app/mevzuat/arama.py ile aynı puanlama).
"use strict";

const Arama = (() => {
  let kanunlar = [];          // dizin.json → kanunlar
  const maddeler = [];        // {kod, no, ust, yol, metin, dipnot}
  const sira = new Map();     // "kod|no" → indeks
  let docs = [], uz = [], idf = new Map(), ort = 1;
  let hazir = false;

  async function yukle(dizin, ilerleme) {
    kanunlar = dizin.kanunlar;
    let biten = 0;
    const paketler = await Promise.all(kanunlar.map(async (k) => {
      const r = await fetch(`veri/k/${k.kod}.json`);
      const veri = await r.json();
      biten++;
      ilerleme && ilerleme(biten / kanunlar.length);
      return [k.kod, veri];
    }));
    for (const [kod, liste] of paketler) {
      for (const [no, ust, yol, metin, dipnot] of liste) {
        sira.set(`${kod}|${no}`, maddeler.length);
        maddeler.push({ kod, no, ust, yol, metin, dipnot });
      }
    }
    await dizinKur();
    hazir = true;
  }

  // Dizini parça parça kurar; telefonda ekran donmasın.
  async function dizinKur() {
    const df = new Map();
    let toplam = 0;
    for (let i = 0; i < maddeler.length; i++) {
      const m = maddeler[i];
      const d = new Map();
      const metin = `${m.ust} ${(m.yol + " ").repeat(3)} ${m.metin}`;
      for (const t of Dil.kelimeler(metin)) d.set(t, (d.get(t) || 0) + 1);
      let L = 0;
      for (const [t, c] of d) { L += c; df.set(t, (df.get(t) || 0) + 1); }
      docs.push(d); uz.push(L); toplam += L;
      if (i % 600 === 599) await new Promise((r) => setTimeout(r, 0));
    }
    ort = toplam / Math.max(docs.length, 1);
    const n = docs.length;
    for (const [t, v] of df) idf.set(t, Math.log(1 + (n - v + 0.5) / (v + 0.5)));
  }

  function madde(kod, no) {
    const i = sira.get(`${kod}|${no}`);
    return i === undefined ? null : maddeler[i];
  }

  function kanunMaddeleri(kod) { return maddeler.filter((m) => m.kod === kod); }

  function komsu(m, yon) {
    const i = sira.get(`${m.kod}|${m.no}`) + yon;
    const x = maddeler[i];
    return x && x.kod === m.kod ? x : null;
  }

  // agirlik: {kod: çarpan} — sorunun konusuna göre öne alınan kanunlar
  function ara(soru, { k = 5, agirlik = {}, yalniz = null } = {}) {
    const q = new Map();
    for (const t of Dil.sorguKelimeleri(soru)) q.set(t, (q.get(t) || 0) + 1);
    const puanlar = [];
    for (let i = 0; i < docs.length; i++) {
      const m = maddeler[i];
      if (yalniz && m.kod !== yalniz) continue;
      const d = docs[i], L = uz[i];
      let p = 0;
      for (const [t, w] of q) {
        const c = d.get(t);
        if (c) p += w * idf.get(t) * c * 2.2 / (c + 1.2 * (0.25 + 0.75 * L / ort));
      }
      if (p > 0) puanlar.push([p * (agirlik[m.kod] || 1), i]);
    }
    puanlar.sort((a, b) => b[0] - a[0]);
    let sirali = puanlar.slice(0, k);
    if (sirali.length) sirali = sirali.filter(([p]) => p >= sirali[0][0] * 0.5);
    return sirali.map(([, i]) => maddeler[i]);
  }

  return { yukle, ara, madde, komsu, kanunMaddeleri, get hazir() { return hazir; },
    get kanunlar() { return kanunlar; }, get sayi() { return maddeler.length; } };
})();

window.Arama = Arama;
