// Türkçe metin işleme: küçük harf, kaba kök, gündelik dil → kanun dili.
// app/mevzuat/dil.py ile aynı mantık; web için genişletilmiş eş anlamlılar.
"use strict";

const ESANLAM = [
  [["çıkar", "atıla", "atarm", "atabi", "boşal"], "tahliye sona erdirme fesih son verme"],
  [["evden", "evi", "ev", "evim", "daire"], "konut kiralanan"],
  [["sahib"], "kiraya veren"],
  [["depoz", "temin"], "güvence"],
  [["zam", "zamm", "artır", "artış"], "kira bedeli belirlenmesi tüketici fiyat endeksi"],
  [["ödeme", "ödemi", "ödeye"], "ödenmemesi temerrüt"],
  [["kefil", "kefal"], "kefalet kefil"],
  [["işten"], "fesih iş sözleşmesi"],
  [["maaş"], "ücret"],
  [["patro"], "işveren"],
  [["ürün", "aldığ", "satın"], "satılan alıcı satıcı mal"],
  [["iade"], "ayıp sözleşmeden dönme cayma"],
  [["gecik"], "temerrüt"],
  [["faiz"], "faiz temerrüt"],
  [["oğlu", "kızı", "annem", "babam", "kendi"], "gereksinim altsoyu üstsoyu"],
  [["dolun", "bitin", "bitti"], "süre sonunda bitimi"],
  [["tamir", "onarı", "masra", "bakım"], "onarım bakım giderler küçük temizlik ayıp"],
  [["tehdi", "zorla", "baskı", "korku"], "korkutma tehdit"],
  [["kandı", "hile", "aldat", "yanlt", "yanıl", "yanıltı"], "aldatma yanılma irade bozukluğu"],
  [["ödünç", "borç"], "ödünç tüketim ödüncü geri verme"],
  [["avuka", "vekil", "vekal"], "vekalet vekil avukat"],
  [["zarar"], "haksız fiil kusurlu hukuka aykırı zarar gidermekle tazminat"],
  [["dava", "sürem"], "zamanaşımı süre dava"],
  [["ceza"], "ceza"],
  [["bozuk", "bozul", "arıza", "kusur", "defol"], "ayıp ayıplı seçimlik haklar ücretsiz onarım"],
  [["zamanaş"], "zamanaşımı süreler"],
  // aile ve miras
  [["boşan"], "boşanma evlilik birliğinin sarsılması"],
  [["nafak"], "nafaka yoksulluk iştirak"],
  [["velay", "çocuğ"], "velayet çocuk ana baba"],
  [["miras", "veras", "mirasç"], "mirasçı mirasbırakan miras payı saklı pay"],
  [["vasiy"], "vasiyetname ölüme bağlı tasarruf"],
  [["evlen", "nikah", "nikâh"], "evlenme evlilik"],
  [["şidde"], "şiddet koruyucu tedbir"],
  // ceza
  [["hırsı", "çaldı", "çalın", "çalmı"], "hırsızlık"],
  [["dolan"], "dolandırıcılık hileli davranış"],
  [["hakar", "küfür", "küfre", "sövdü", "sövme"], "hakaret onur şeref"],
  [["dövdü", "dayak", "darp", "yaral", "saldı"], "kasten yaralama"],
  [["şikay", "şikây"], "şikâyet suç duyurusu"],
  // iş ve sosyal güvenlik
  [["kıdem"], "kıdem tazminatı"],
  [["ihbar"], "bildirim süreli fesih"],
  [["mesai"], "fazla çalışma"],
  [["izin", "izni"], "yıllık ücretli izin"],
  [["kovul", "kovdu", "atıldı"], "fesih geçerli sebep işe iade"],
  [["emekl"], "yaşlılık aylığı sigortalı"],
  [["sigor"], "sigortalı prim"],
  // tüketici
  [["cayma", "vazge"], "cayma hakkı"],
  [["garan"], "garanti belgesi"],
  [["sipar", "kargo", "inter", "onlin"], "mesafeli sözleşme"],
  // kat mülkiyeti
  [["aidat"], "ortak giderler"],
  [["gürül"], "gürültü rahatsız"],
  [["komşu", "apart"], "kat malikleri ortak yerler"],
  // trafik, imar
  [["alkol", "içkil"], "alkol alkollü"],
  [["ehliy"], "sürücü belgesi"],
  [["kaçak"], "ruhsatsız yapı"],
  // icra
  [["haciz", "hacze", "hacız", "haczi"], "haciz haczolunamaz"],
  [["itira"], "itiraz"],
  // kişisel veri, bilgi edinme
  [["kvkk", "kişis"], "kişisel veri ilgili kişi"],
];

const SAYILAR = { 1: "bir", 2: "iki", 3: "üç", 4: "dört", 5: "beş", 6: "altı", 7: "yedi", 8: "sekiz",
  9: "dokuz", 10: "on", 15: "onbeş", 20: "yirmi", 30: "otuz" };

const DURAK = new Set(["bir", "ile", "için", "veya", "olan", "olar", "olma", "olur", "olabi", "olmal", "ancak", "kadar",
  "gibi", "daha", "nasıl", "neden", "miyim", "mıdır", "midir", "yapab", "yapar", "ister", "gerek", "zaman", "beni", "bana",
  "benim", "ne", "mi", "mı", "mu", "mü", "var", "yok", "nedir", "hangi", "nerey", "olurs", "edebi", "eder", "ederi"]);

function trLower(s) {
  return s.replace(/I/g, "ı").replace(/İ/g, "i").toLowerCase()
    .replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u").replace(/i̇/g, "i");
}

function kok(k) { return k.startsWith("zamanaş") ? "zamanaş" : k.slice(0, 5); }

const KELIME = /[a-zçğıöşüâîû]{2,}/g;

// Metni arama köklerine çevirir; uzun kelimeler ayrıca 4 harflik kısa kökle eklenir.
function kelimeler(metin) {
  const sonuc = [];
  for (const k of trLower(metin).match(KELIME) || []) {
    const kk = kok(k);
    if (DURAK.has(k) || DURAK.has(kk) || !(k.length > 2 || k === "on" || k === "ev")) continue;
    sonuc.push(kk);
    if (k.length > 4 && !kk.startsWith("zamanaş")) sonuc.push("~" + k.slice(0, 4));
  }
  return sonuc;
}

// Soruyu köklere çevirir; rakamları yazıya, gündelik kelimeleri kanun terimlerine genişletir.
function sorguKelimeleri(soru) {
  const s = trLower(soru).replace(/\b\d+\b/g, (m) => SAYILAR[m] || m);
  const kokler = kelimeler(s);
  const ek = [];
  for (const k of kokler) {
    for (const [anahtarlar, karsilik] of ESANLAM) {
      if (anahtarlar.includes(k)) ek.push(...kelimeler(karsilik));
    }
  }
  return kokler.concat(ek);
}

// İfade bir kelimenin başında geçiyor mu? ("ev" → "evden" evet, "televizyon" hayır)
function gecer(ifade, s) {
  const i = s.indexOf(ifade);
  if (i < 0) return false;
  const harf = /[a-zçğıöşü]/;
  let j = i;
  while (j >= 0) {
    if (j === 0 || !harf.test(s[j - 1])) return true;
    j = s.indexOf(ifade, j + 1);
  }
  return false;
}

window.Dil = { trLower, kelimeler, sorguKelimeleri, gecer };
