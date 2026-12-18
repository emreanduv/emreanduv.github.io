// Mevzuat Rehberi — web arayüzü. Veri internetsiz çalışır (sw.js önbelleğe alır).
"use strict";

const METIN = {
  tr: {
    marka: "Mevzuat Rehberi", sor: "Sor", kanunlar: "Kanunlar", kayit: "Kaydettiklerim", hakkinda: "Hakkında",
    sorBaslik: "Sorunu gündelik dille yaz", sorAlt: (k, m) => `${k} kanun · ${m.toLocaleString("tr-TR")} madde · internetsiz`,
    yerTutucu: "Örnek: Ev sahibi 10 yıl dolunca beni çıkarabilir mi?", ara: "Ara",
    ornekler: ["Kira artışı ne kadar olabilir?", "İşten çıkarıldım, haklarım ne?", "İnternetten aldığım ürünü iade",
      "Boşanma sebepleri", "Miras kime kalır?", "Komşum gürültü yapıyor", "Trafik cezasına itiraz", "TCK 141"],
    yukleniyor: "Kanunlar yükleniyor…", hazirlaniyor: "Dizin hazırlanıyor…",
    dogrudan: "Aradığın madde", kart: "İlgili maddeler", sonuc: "En yakın maddeler", bulunamadi:
      "Bu soruya uyan bir madde bulamadım. Daha farklı kelimelerle dener misin? Örnek: \"kira artışı\", \"kıdem\", \"miras\".",
    basvur: "Nereye başvurulur", uyari: "Bilgilendirme amaçlıdır, hukuki danışmanlık değildir. Kanun metinleri mevzuat.gov.tr'den alınmıştır.",
    devam: "Devamını oku", kisalt: "Kısalt", degisiklik: (n) => `Değişiklik notları (${n})`, kanundaAc: "Kanunda aç",
    kaydet: "☆ Kaydet", kaydedildi: "★ Kaydedildi", paylas: "Paylaş", kopyalandi: "Panoya kopyalandı",
    madde: "Madde", onceki: "‹ Önceki", sonraki: "Sonraki ›", geri: "Geri",
    kanundaAra: "Bu kanunda ara (kelime ya da madde no)", fihrist: "Fihrist", maddeSayi: (n) => `${n} madde`,
    kayitBos: "Henüz bir madde kaydetmedin. Bir maddede \"☆ Kaydet\"e dokununca burada durur.",
    hakkindaBaslik: "Hakkında", kaynaklar: "Kaynaklar", lisans: "Lisanslar ve kaynaklar",
    lisansMetin: "Kanun metinleri mevzuat.gov.tr'den alınır; 5846 sayılı Fikir ve Sanat Eserleri Kanunu md. 31 gereği kanun metinleri herkesin serbestçe kullanımına açıktır. Yazı tipi: PT Sans (ParaType, SIL Open Font License). Kod: açık kaynak (MIT).",
    nasil: "Nasıl çalışır", nasilMetin: "Sorunu yazınca önce sık sorulan durumlara bakılır, sonra sorunun konusuna göre ilgili kanunlar öne alınarak bütün maddelerde aranır. Kanun adı ve madde numarası yazarsan (TCK 141, Anayasa 10, md 344) madde doğrudan açılır. Her şey cihazında çalışır; sorduğun hiçbir şey bir yere gönderilmez.",
    uyariUzun: "Bu uygulama bilgilendirme amaçlıdır, hukuki danışmanlık değildir ve resmî bir kurumun uygulaması değildir. Somut durumun için bir avukata ya da baroların adli yardım bürosuna başvur. Kanunlar sık değişir; her maddenin altında metnin alındığı tarih yazar.",
    bizeYaz: "Bize yaz", verileriSil: "Verilerimi sil", silOnay: "Kaydettiklerin ve ayarların silinsin mi? Tekrar dokun.",
    silindi: "Veriler silindi", dilDegis: "Dil · Language", alinma: "alındı", guncel: "güncel",
  },
  en: {
    marka: "Law Guide", sor: "Ask", kanunlar: "Laws", kayit: "Saved", hakkinda: "About",
    sorBaslik: "Ask in everyday words", sorAlt: (k, m) => `${k} Turkish laws · ${m.toLocaleString("en-US")} articles · offline`,
    yerTutucu: "Example: Can my landlord evict me after 10 years?", ara: "Search",
    ornekler: ["How much can rent increase?", "I was fired, what are my rights?", "Return an online purchase",
      "Grounds for divorce", "Who inherits?", "Noisy neighbour", "Appeal a traffic fine", "TCK 141"],
    yukleniyor: "Loading laws…", hazirlaniyor: "Building index…",
    dogrudan: "The article you asked for", kart: "Relevant articles", sonuc: "Closest articles",
    bulunamadi: "No matching article found. Turkish keywords work best, e.g. \"kira artışı\", \"kıdem\", \"miras\".",
    basvur: "Where to apply", uyari: "For information only, not legal advice. Law texts are taken from mevzuat.gov.tr (in Turkish).",
    devam: "Read more", kisalt: "Show less", degisiklik: (n) => `Amendment notes (${n})`, kanundaAc: "Open in law",
    kaydet: "☆ Save", kaydedildi: "★ Saved", paylas: "Share", kopyalandi: "Copied to clipboard",
    madde: "Article", onceki: "‹ Previous", sonraki: "Next ›", geri: "Back",
    kanundaAra: "Search this law (word or article no.)", fihrist: "Contents", maddeSayi: (n) => `${n} articles`,
    kayitBos: "No saved articles yet. Tap \"☆ Save\" on any article to keep it here.",
    hakkindaBaslik: "About", kaynaklar: "Sources", lisans: "Licences and sources",
    lisansMetin: "Law texts come from mevzuat.gov.tr; under Article 31 of Law No. 5846, legislation is free for everyone to use. Font: PT Sans (ParaType, SIL Open Font License). Code: open source (MIT).",
    nasil: "How it works", nasilMetin: "Your question is first matched against common situations, then searched across every article with the relevant laws ranked first. Type a law and article number (TCK 141, Anayasa 10, md 344) to open it directly. Everything runs on your device; nothing you ask is sent anywhere.",
    uyariUzun: "This app is for information only, is not legal advice and is not an official government app. For your specific case, consult a lawyer or a bar association legal aid office. Laws change often; each article shows the date its text was taken.",
    bizeYaz: "Contact us", verileriSil: "Delete my data", silOnay: "Delete your saved articles and settings? Tap again.",
    silindi: "Data deleted", dilDegis: "Dil · Language", alinma: "retrieved", guncel: "current",
  },
};

const D = { dil: "tr", dizin: null, sekme: "sor", sonSoru: "", sonCevap: null, kanunAra: {}, yuklendi: 0 };
const t = (k, ...a) => { const v = METIN[D.dil][k]; return typeof v === "function" ? v(...a) : v; };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const $ = (s) => document.querySelector(s);

const saklama = {
  oku(k, v) { try { const x = localStorage.getItem("mr.mevzuat." + k); return x === null ? v : JSON.parse(x); } catch (e) { return v; } },
  yaz(k, v) { try { localStorage.setItem("mr.mevzuat." + k, JSON.stringify(v)); } catch (e) { /* gizli sekme */ } },
  sil() { try { Object.keys(localStorage).filter((k) => k.startsWith("mr.mevzuat.")).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* yok */ } },
};

const SIMGE = {
  sor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  kanunlar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M5 20h14M6 7h12M6 7l-3 6a3 3 0 0 0 6 0zM18 7l-3 6a3 3 0 0 0 6 0z"/></svg>',
  kayit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  hakkinda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  geri: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
};

// ---------- yardımcılar ----------
function kanun(kod) { return D.dizin.kanunlar.find((k) => k.kod === kod); }
function maddeAdi(m) {
  const no = String(m.no);
  return /^[A-ZÇĞİÖŞÜ]/.test(no) ? `${no}. ${D.dil === "tr" ? "madde" : "article"}` : `${t("madde")} ${no}`;
}
function kayitlar() { return saklama.oku("kayit", []); }
function kayitli(m) { return kayitlar().includes(`${m.kod}|${m.no}`); }
function toast(s) {
  const e = document.createElement("div"); e.className = "toast"; e.textContent = s; document.body.appendChild(e);
  setTimeout(() => e.remove(), 1800);
}
function ust(baslik, geri) {
  return `<header class="topbar"><div class="topbar-in">${geri
    ? `<button class="back" data-geri>${SIMGE.geri}${esc(t("geri"))}</button>`
    : `<span class="brand">${esc(t("marka"))}</span>`}<span class="badge">Mr. Anduv!</span></div></header>`;
}
function bant(eyebrow, h1, alt) {
  return `<section class="band">${eyebrow ? `<div class="eyebrow">${esc(eyebrow)}</div>` : ""}<h1>${esc(h1)}</h1>${alt ? `<div class="sub">${esc(alt)}</div>` : ""}</section>`;
}
const IMZA = '<div class="imza">Bir <b>Mr. Anduv!</b> yapımıdır. · 1923</div>';

function maddeKarti(m, { tam = false, kanunLink = true } = {}) {
  const k = kanun(m.kod);
  const uzun = m.metin.length > 520 && !tam;
  return `<article class="panel madde" data-kod="${esc(m.kod)}" data-no="${esc(m.no)}">
    <div class="panel-h"><span>${esc(k.kisa)} · ${esc(maddeAdi(m))}</span><span class="sag">${esc(k.no)}</span></div>
    <div class="panel-b">
      ${m.yol ? `<div class="yol">${esc(m.yol)}</div>` : ""}
      <div class="metin${uzun ? " kisa" : ""}">${esc(m.metin.replace(/ \((\d+)\) /g, "\n($1) "))}</div>
      ${uzun ? `<button class="btn ikincil kucuk" data-uzat style="margin-top:6px">${esc(t("devam"))}</button>` : ""}
      ${m.dipnot.length ? `<details class="dipnot"><summary>${esc(t("degisiklik", m.dipnot.length))}</summary>${m.dipnot.map((d) => `<div>• ${esc(d)}</div>`).join("")}</details>` : ""}
      <div class="eylem">
        ${kanunLink ? `<button class="btn ikincil kucuk" data-ac="${esc(m.kod)}|${esc(m.no)}">${esc(t("kanundaAc"))}</button>` : ""}
        <button class="btn ikincil kucuk" data-kaydet>${esc(kayitli(m) ? t("kaydedildi") : t("kaydet"))}</button>
        <button class="btn ikincil kucuk" data-paylas>${esc(t("paylas"))}</button>
      </div>
      <div class="kaynak">${esc(k.ad)} (${esc(k.no)}) · mevzuat.gov.tr · ${esc(k.alinma)} ${esc(t("alinma"))}</div>
    </div></article>`;
}

// ---------- ekranlar ----------
function ekranSor() {
  const yuklu = Arama.hazir;
  const yuzde = Math.round(D.yuklendi * 100);
  let sonuc = "";
  const c = D.sonCevap;
  if (c) {
    if (!c.maddeler.length) sonuc = `<div class="panel"><div class="panel-b not">${esc(t("bulunamadi"))}</div></div>`;
    else {
      const baslik = c.tur === "madde" ? t("dogrudan") : c.tur === "kart" ? t("kart") : t("sonuc");
      sonuc = `<div class="panel-h" style="border-radius:3px">${esc(baslik)}<span class="sag">${c.maddeler.length}</span></div>`
        + (c.not ? `<div class="panel"><div class="panel-b not">${esc(c.not)}</div></div>` : "")
        + c.maddeler.map((m) => maddeKarti(m)).join("");
    }
    if (c.makam) sonuc += `<div class="panel makam"><div class="panel-h">${esc(t("basvur"))}</div><div class="panel-b not">${esc(c.makam)}</div></div>`;
    sonuc += `<div class="uyari">${esc(t("uyari"))}</div>`;
  }
  return ust() + bant(null, t("sorBaslik"), t("sorAlt", D.dizin.kanunlar.length, D.dizin.toplam))
    + `<main class="content"><div class="panel"><div class="panel-b">
      <form class="soru" id="soruForm"><textarea id="soru" rows="2" placeholder="${esc(t("yerTutucu"))}" enterkeyhint="search">${esc(D.sonSoru)}</textarea>
      <button class="btn" ${yuklu ? "" : "disabled"}>${esc(t("ara"))}</button></form>
      ${yuklu ? "" : `<div class="yukleme"><span style="width:${yuzde}%"></span></div><div class="not" style="margin-top:6px">${esc(yuzde < 100 ? t("yukleniyor") : t("hazirlaniyor"))}</div>`}
      <div class="cipler">${t("ornekler").map((o) => `<button class="cip" data-ornek="${esc(o)}">${esc(o)}</button>`).join("")}</div>
    </div></div>${sonuc}${IMZA}</main>`;
}

function ekranKanunlar() {
  const gruplar = Object.entries(D.dizin.konular).map(([konu, ad]) => {
    const liste = D.dizin.kanunlar.filter((k) => k.konu === konu);
    return `<section class="panel"><div class="panel-h">${esc(ad)}<span class="sag">${liste.length}</span></div>
      ${liste.map((k) => `<button class="satir" data-kanun="${esc(k.kod)}"><span><div class="ad">${esc(k.ad)}</div>
        <div class="alt">${esc(k.kisa)} · No ${esc(k.no)} · ${esc(t("maddeSayi", k.sayi))}</div></span><span class="ok">›</span></button>`).join("")}</section>`;
  }).join("");
  return ust() + bant(null, t("kanunlar"), t("sorAlt", D.dizin.kanunlar.length, D.dizin.toplam))
    + `<main class="content">${gruplar}${IMZA}</main>`;
}

function ekranKanun(kod) {
  const k = kanun(kod);
  if (!Arama.hazir) return ust(null, true) + bant(k.kisa, k.ad) + `<main class="content"><div class="panel"><div class="panel-b not">${esc(t("yukleniyor"))}</div></div></main>`;
  const q = D.kanunAra[kod] || "";
  let govde;
  if (q.trim()) {
    const d = /^\s*(geçici|ek|mükerrer)?\s*(\d{1,4}(?:\/[a-zçğıöşü])?)\s*$/i.exec(q);
    const tek = d && Arama.madde(kod, (d[1] ? d[1][0].toUpperCase() + d[1].slice(1).toLowerCase() + " " : "") + d[2]);
    const sonuc = tek ? [tek] : Arama.ara(q, { k: 12, yalniz: kod });
    govde = sonuc.length ? sonuc.map((m) => maddeKarti(m)).join("") : `<div class="panel"><div class="panel-b not">${esc(t("bulunamadi"))}</div></div>`;
  } else {
    const gruplar = [];
    for (const m of Arama.kanunMaddeleri(kod)) {
      const ad = m.ust || k.ad;
      if (!gruplar.length || gruplar[gruplar.length - 1][0] !== ad) gruplar.push([ad, []]);
      gruplar[gruplar.length - 1][1].push(m);
    }
    const satir = (m, ad) => `<button class="satir" data-ac="${esc(m.kod)}|${esc(m.no)}"><span><div class="ad">${esc(ad)}</div>
          <div class="alt">${esc(maddeAdi(m))}</div></span><span class="ok">›</span></button>`;
    const bas = `<section class="panel"><div class="panel-h">${esc(t("fihrist"))}<span class="sag">${esc(t("maddeSayi", k.sayi))}</span></div>`;
    // Her maddenin kendi başlığı varsa (TCK gibi) gruplar anlamsızdır: düz liste
    // Grup adı bozuk görünüyorsa (sayı, iki nokta, çok uzun) da düz liste: yanlış başlık göstermeyelim
    const temiz = gruplar.every(([ad]) => ad.length < 60 && !/[\d:]/.test(ad));
    if (gruplar.length > k.sayi * 0.4 || gruplar.length < 2 || !temiz) {
      govde = bas + Arama.kanunMaddeleri(kod).map((m) =>
        satir(m, (m.yol || "").split(" › ").pop() || m.metin.slice(0, 70) + "…")).join("") + "</section>";
    } else govde = bas + `
      ${gruplar.map(([ad, liste]) => `<details class="grup"${gruplar.length < 3 ? " open" : ""}><summary class="satir"><span><div class="ad">${esc(ad)}</div>
        <div class="alt">${esc(maddeAdi(liste[0]))}${liste.length > 1 ? " – " + esc(String(liste[liste.length - 1].no)) : ""}</div></span></summary>
        ${liste.map((m) => `<button class="satir" data-ac="${esc(m.kod)}|${esc(m.no)}"><span><div class="ad">${esc(maddeAdi(m))}</div>
          <div class="alt">${esc((m.yol || "").split(" › ").pop() || m.metin.slice(0, 70) + "…")}</div></span><span class="ok">›</span></button>`).join("")}
      </details>`).join("")}</section>`;
  }
  return ust(null, true) + bant(`${k.kisa} · No ${k.no}`, k.ad, `${t("maddeSayi", k.sayi)} · mevzuat.gov.tr · ${k.alinma}`)
    + `<main class="content"><input class="ara-in" id="kanunAra" data-kod="${esc(kod)}" value="${esc(q)}" placeholder="${esc(t("kanundaAra"))}" enterkeyhint="search">${govde}${IMZA}</main>`;
}

function ekranMadde(kod, no) {
  const m = Arama.hazir && Arama.madde(kod, no);
  if (!m) return ust(null, true) + `<main class="content"><div class="panel"><div class="panel-b not">${esc(t("yukleniyor"))}</div></div></main>`;
  const k = kanun(kod), once = Arama.komsu(m, -1), sonra = Arama.komsu(m, 1);
  return ust(null, true) + bant(`${k.kisa} · ${maddeAdi(m)}`, k.ad)
    + `<main class="content">${maddeKarti(m, { tam: true, kanunLink: false })}
      <div class="gezinti"><button class="btn ikincil" ${once ? `data-git="${esc(kod)}|${esc(once.no)}"` : "disabled"}>${esc(t("onceki"))}</button>
      <button class="btn ikincil" ${sonra ? `data-git="${esc(kod)}|${esc(sonra.no)}"` : "disabled"}>${esc(t("sonraki"))}</button></div>
      <button class="btn ikincil" data-kanun="${esc(kod)}">${esc(t("fihrist"))}: ${esc(k.ad)}</button>${IMZA}</main>`;
}

function ekranKayit() {
  const liste = kayitlar().map((x) => { const [kod, no] = x.split("|"); return Arama.hazir && Arama.madde(kod, no); }).filter(Boolean);
  return ust() + bant(null, t("kayit"))
    + `<main class="content">${liste.length ? liste.map((m) => maddeKarti(m)).join("") : `<div class="panel"><div class="panel-b not">${esc(t("kayitBos"))}</div></div>`}${IMZA}</main>`;
}

function ekranHakkinda() {
  const kaynak = D.dizin.kanunlar.map((k) => `<div class="satir" style="cursor:default"><span><div class="ad">${esc(k.ad)}</div>
    <div class="alt">No ${esc(k.no)} · ${esc(t("maddeSayi", k.sayi))} · ${esc(k.alinma)} · <a href="${esc(k.kaynak)}" target="_blank" rel="noopener">PDF ↗</a></div></span></div>`).join("");
  return ust() + bant(null, t("hakkindaBaslik"), "Bir Mr. Anduv! yapımıdır. · 1923")
    + `<main class="content">
      <section class="panel"><div class="panel-h">${esc(t("nasil"))}</div><div class="panel-b not">${esc(t("nasilMetin"))}</div></section>
      <section class="panel"><div class="panel-b not">${esc(t("uyariUzun"))}</div></section>
      <section class="panel"><div class="panel-b" style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn ikincil kucuk" data-dil-sor>${esc(t("dilDegis"))}</button>
        <a class="btn ikincil kucuk" href="mailto:emreanduvart@gmail.com?subject=Mevzuat%20Rehberi">${esc(t("bizeYaz"))}</a>
        <button class="btn ikincil kucuk" data-sil>${esc(t("verileriSil"))}</button></div></section>
      <section class="panel"><div class="panel-h">${esc(t("lisans"))}</div><div class="panel-b not">${esc(t("lisansMetin"))}</div></section>
      <section class="panel"><div class="panel-h">${esc(t("kaynaklar"))}<span class="sag">${D.dizin.kanunlar.length}</span></div>${kaynak}</section>
      ${IMZA}</main>`;
}

// ---------- yönlendirme ----------
function rota() {
  const [ad, a, b] = decodeURIComponent(location.hash.slice(1) || D.sekme).split("/");
  return { ad, a, b };
}
function ciz() {
  const r = rota();
  const sekme = ["kanun", "madde"].includes(r.ad) ? "kanunlar" : (["sor", "kanunlar", "kayit", "hakkinda"].includes(r.ad) ? r.ad : "sor");
  D.sekme = sekme; saklama.yaz("sekme", sekme);
  const html = r.ad === "kanun" ? ekranKanun(r.a) : r.ad === "madde" ? ekranMadde(r.a, r.b)
    : sekme === "kanunlar" ? ekranKanunlar() : sekme === "kayit" ? ekranKayit() : sekme === "hakkinda" ? ekranHakkinda() : ekranSor();
  $("#app").innerHTML = html;
  $("#nav").innerHTML = ["sor", "kanunlar", "kayit", "hakkinda"].map((s) =>
    `<a href="#${s}" class="${s === sekme ? "on" : ""}" aria-label="${esc(t(s))}">${SIMGE[s]}<span>${esc(t(s))}</span></a>`).join("");
  document.documentElement.lang = D.dil;
  document.title = t("marka");
}
function git(h) { if (location.hash === "#" + h) ciz(); else location.hash = h; }

// ---------- olaylar ----------
async function sorgula(soru) {
  D.sonSoru = soru.trim();
  if (!D.sonSoru || !Arama.hazir) return;
  D.sonCevap = Rehber.cevapla(D.sonSoru, "tbk");
  saklama.yaz("sonSoru", D.sonSoru);
  git("sor");
  window.scrollTo({ top: 0 });
}

function paylas(m) {
  const k = kanun(m.kod);
  const metin = `${k.ad} (${k.no}) · ${maddeAdi(m)}${m.yol ? " — " + m.yol : ""}\n\n${m.metin}\n\nKaynak: mevzuat.gov.tr (${k.alinma}) · Mevzuat Rehberi`;
  if (navigator.share) navigator.share({ title: `${k.kisa} ${maddeAdi(m)}`, text: metin }).catch(() => {});
  else navigator.clipboard && navigator.clipboard.writeText(metin).then(() => toast(t("kopyalandi")));
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("button, [data-ornek]");
  if (!el) return;
  const kart = el.closest(".madde");
  const m = kart && Arama.madde(kart.dataset.kod, kart.dataset.no);
  if (el.dataset.ornek) { $("#soru").value = el.dataset.ornek; sorgula(el.dataset.ornek); }
  else if (el.hasAttribute("data-geri")) { history.length > 1 ? history.back() : git("sor"); }
  else if (el.dataset.ac || el.dataset.git) { const [kod, no] = (el.dataset.ac || el.dataset.git).split("|"); git(`madde/${kod}/${no}`); window.scrollTo({ top: 0 }); }
  else if (el.dataset.kanun) { git(`kanun/${el.dataset.kanun}`); window.scrollTo({ top: 0 }); }
  else if (el.hasAttribute("data-uzat")) { const mt = kart.querySelector(".metin"); const kisa = mt.classList.toggle("kisa"); el.textContent = kisa ? t("devam") : t("kisalt"); }
  else if (el.hasAttribute("data-kaydet") && m) {
    const id = `${m.kod}|${m.no}`, liste = kayitlar();
    const yeni = liste.includes(id) ? liste.filter((x) => x !== id) : [id, ...liste];
    saklama.yaz("kayit", yeni); el.textContent = yeni.includes(id) ? t("kaydedildi") : t("kaydet");
  }
  else if (el.hasAttribute("data-paylas") && m) paylas(m);
  else if (el.hasAttribute("data-dil-sor")) dilSor();
  else if (el.hasAttribute("data-sil")) {
    if (el.dataset.onay) { saklama.sil(); D.sonCevap = null; D.sonSoru = ""; toast(t("silindi")); ciz(); }
    else { el.dataset.onay = "1"; el.textContent = t("silOnay"); }
  }
});
document.addEventListener("submit", (e) => { if (e.target.id === "soruForm") { e.preventDefault(); sorgula($("#soru").value); } });
document.addEventListener("keydown", (e) => {
  if (e.target.id === "soru" && e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sorgula(e.target.value); }
  if (e.target.id === "kanunAra" && e.key === "Enter") { e.preventDefault(); e.target.blur(); }
});
let araZaman;
document.addEventListener("input", (e) => {
  if (e.target.id !== "kanunAra") return;
  clearTimeout(araZaman);
  const kod = e.target.dataset.kod, v = e.target.value;
  araZaman = setTimeout(() => { D.kanunAra[kod] = v; ciz(); const i = $("#kanunAra"); i.focus(); i.setSelectionRange(v.length, v.length); }, 350);
});
window.addEventListener("hashchange", ciz);

// ---------- dil sorusu (her açılışta, atlanmaz) ----------
function dilSor() {
  return new Promise((bitir) => {
    const kutu = $("#dil");
    const onerilen = saklama.oku("dil", (navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en");
    kutu.innerHTML = `<div class="baslik">DİL · LANGUAGE</div>
      <button data-d="tr" class="${onerilen === "tr" ? "secili" : ""}">Türkçe</button>
      <button data-d="en" class="${onerilen === "en" ? "secili" : ""}">English</button>
      <div class="mza">Bir Mr. Anduv! yapımıdır.</div>`;
    kutu.hidden = false;
    kutu.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      D.dil = b.dataset.d; saklama.yaz("dil", D.dil); kutu.hidden = true; ciz(); bitir();
    }));
    try { if (!window.frameElement && window === window.top) kutu.querySelector(".secili").focus(); } catch (e) { /* çerçeve içinde odak verilmez */ }
  });
}

// ---------- açılış ----------
async function basla() {
  D.dil = saklama.oku("dil", "tr");
  D.sekme = saklama.oku("sekme", "sor");
  D.sonSoru = saklama.oku("sonSoru", "");
  D.dizin = await (await fetch("veri/dizin.json")).json();
  if (!location.hash) history.replaceState(null, "", "#" + D.sekme);
  ciz();
  const dilBitti = dilSor();
  await Arama.yukle(D.dizin, (o) => { D.yuklendi = o; if (rota().ad === "sor" && !$("#dil:not([hidden])")) ciz(); });
  await dilBitti;
  if (D.sonSoru && rota().ad === "sor") D.sonCevap = Rehber.cevapla(D.sonSoru, "tbk");
  ciz();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
}

// Ekran uyanık kalsın (okurken kararmasın)
let kilit = null;
async function uyanik() { try { if ("wakeLock" in navigator && document.visibilityState === "visible"
    && (!document.featurePolicy || document.featurePolicy.allowsFeature("screen-wake-lock"))) kilit = await navigator.wakeLock.request("screen"); } catch (e) { kilit = null; } }
document.addEventListener("visibilitychange", uyanik);
uyanik();

basla();
