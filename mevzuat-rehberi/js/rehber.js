// Soruyu cevaba çeviren kurallar: doğrudan madde → konu kartı → konuya göre kanun + başvuru yeri → arama.
// Kartlardaki her madde numarası ve nottaki her süre, kanun metniyle karşılaştırılarak yazıldı.
"use strict";

// Konuya göre öne alınacak kanunlar ve başvuru yeri
const YONLENDIRME = [
  [["boşan", "velay", "nafak", "evlen", "nişan", "soyad", "nikah", "nikâh"], ["tmk"],
    "Aile mahkemesi; baroların adli yardım bürosu."],
  [["eşim", "kocam", "karım", "şiddet"], ["aile", "tmk", "tck"],
    "Acil durumda 112. Şiddete karşı ALO 183 ve KADES uygulaması; koruyucu tedbir için aile mahkemesi veya kolluk."],
  [["miras", "vasiy", "mirasç", "veras", "tapu", "rahmetli", "vefat"], ["tmk"],
    "Sulh hukuk mahkemesi veya noter (mirasçılık belgesi); tapu işleri için Tapu Müdürlüğü."],
  [["kira", "kirac", "kiraya", "tahliy", "ev sahib"], ["tbk"],
    "Kira uyuşmazlıklarında dava öncesi arabuluculuk zorunludur: adliyedeki arabuluculuk bürosu."],
  [["tüket", "ayıpl", "iade", "garant", "cayma", "sipariş", "kargo", "internetten", "online", "mesafeli", "defolu"],
    ["tkhk"], "Tüketici Hakem Heyeti; e-Devlet Tüketici Bilgi Sistemi (TÜBİS); ALO 175."],
  [["kredi kart", "banka kart", "kart aidat"], ["kart", "tkhk"],
    "Önce bankaya yazılı başvuru; uyuşmazlıkta Tüketici Hakem Heyeti veya Türkiye Bankalar Birliği Müşteri Şikâyetleri Hakem Heyeti."],
  [["senet", "çek ", "çeki", "icra", "haciz", "hacz", "ödeme emri"], ["iik"],
    "İcra dairesi ve icra mahkemesi. İtiraz süreleri kısadır; vakit kaybetmeden bir avukata veya baroların adli yardım bürosuna başvur."],
  [["vergi", "beyan", "kdv", "stopa", "fatur", "gelir vergisi"], ["vuk", "gvk", "kdv"],
    "Gelir İdaresi Başkanlığı: VİMER 189, gib.gov.tr."],
  [["işçi", "işver", "kıdem", "ihbar", "maaş", "mesai", "işten", "işe iade", "yıllık izin", "patron"],
    ["isk", "ismah", "tbk"], "İşçilik alacakları ve işe iadede dava öncesi arabuluculuk zorunludur; ALO 170."],
  [["yurt dışı", "yurtdışı", "yurt dışında"], ["yurtdisi", "sgk", "pasaport"], "Sosyal Güvenlik Kurumu; yurt dışında ise konsolosluk."],
  [["sgk", "prim", "emekl", "sigortal", "borçlanma"], ["sgk", "yurtdisi"], "Sosyal Güvenlik Kurumu; ALO 170."],
  [["memur"], ["dmk"], "Kurumun personel birimi; idari işlemlere karşı idare mahkemesi."],
  [["şirke", "limit", "anoni", "sicil", "ortaklık", "ticari"], ["ttk"], "Ticaret Sicil Müdürlüğü / ticaret odası."],
  [["marka", "patent", "tasarım tescil", "faydalı model"], ["smk"], "Türk Patent ve Marka Kurumu."],
  [["telif", "eserim", "şarkım", "kitabım", "kopyala", "intihal"], ["fsek"],
    "Meslek birlikleri; fikrî ve sınai haklar hukuk ve ceza mahkemeleri."],
  [["ehliy", "trafik", "plaka", "kaza", "alkoll", "hız", "radar", "sürücü"], ["trafik", "kabahat"],
    "Trafik cezasına itiraz: sulh ceza hâkimliği. Kaza tazminatı: sigorta şirketi veya Sigorta Tahkim Komisyonu."],
  [["komşu", "gürül", "apart", "aidat", "yönetici", "site yönet", "kat malik"], ["kmk", "kabahat"],
    "Apartman yönetimi ve kat malikleri kurulu; sürerse sulh hukuk mahkemesi."],
  [["suç", "polis", "savcı", "dolandır", "hırsız", "çalınd", "hakaret", "tehdit", "darp", "dövdü", "yarala", "küfür"],
    ["tck", "cmk"], "Suç duyurusu: karakol veya Cumhuriyet Başsavcılığı. Acil durumda 112."],
  [["kişisel veri", "verilerim", "kvkk", "fotoğrafım"], ["kvkk"],
    "Önce veri sorumlusuna yazılı başvuru; 30 gün içinde cevap gelmezse Kişisel Verileri Koruma Kurulu."],
  [["bilgi edinme", "bilgi almak"], ["bilgi"], "İlgili kurum; CİMER."],
  [["imar", "ruhsatsız", "kaçak yapı", "iskan", "iskân", "yapı ruhsat"], ["imar"], "Belediye imar müdürlüğü."],
  [["belediye", "zabıta", "büyükşehir"], ["belediye", "buyuksehir", "kabahat"], "Belediye; Beyaz Masa 153."],
  [["kamulaştır", "istimlak"], ["kamulastirma"], "İlgili idare; asliye hukuk mahkemesi (bedel tespiti)."],
  [["ihale"], ["kik", "dik"], "İhaleyi yapan idare; Kamu İhale Kurumu."],
  [["pasaport", "vize"], ["pasaport"], "Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü."],
  [["dava", "mahkeme", "avukat", "arabulucu", "tanık", "delil"], ["hmk", "arabuluculuk", "avukatlik"],
    "Baroların adli yardım bürosu; adliyedeki arabuluculuk bürosu."],
  [["idare mahkeme", "iptal dava", "idari işlem"], ["iyuk"], "İdare mahkemesi (genel dava açma süresi 60 gün)."],
  [["anayasa", "temel hak", "ifade özgür", "bireysel başvuru"], ["anayasa"], "Anayasa Mahkemesi (bireysel başvuru)."],
  [["erişim engel", "içerik kaldır", "sosyal medya"], ["internet", "kvkk"], "Sulh ceza hâkimliği; içerik ve yer sağlayıcı."],
  [["iş kazası", "iş güvenliği", "isg"], ["isg", "sgk"], "Çalışma ve Sosyal Güvenlik Bakanlığı; ALO 170."],
  [["aile hekim"], ["ailehekim"], "Aile sağlığı merkezi; İl Sağlık Müdürlüğü."],
  [["maç", "stadyum", "taraftar"], ["spor"], "Kolluk; Cumhuriyet Başsavcılığı."],
];
const GENEL_YONLENDIRME = "Somut durum için baroların adli yardım bürosu veya bir avukat.";

// Sık sorulan durumlar → doğrudan maddeler. Koşullar: her gruptan en az bir ifade soruda geçmeli.
const KARTLAR = [
  // kira (TBK)
  { k: [["kira", "ev", "daire", "kiracı"], ["bitmeden", "erken", "dolmadan", "önce"], ["çık", "bırak", "taşın", "boşalt"]],
    m: [["tbk", 325], ["tbk", 347]] },
  { k: [["ev sahibi", "kiraya veren", "mal sahibi"], ["gir", "gez", "göster", "anahtar"]], m: [["tbk", 319]] },
  { k: [["kira"], ["art", "zam", "yüksel", "tüfe", "enflasyon"]], m: [["tbk", 344], ["tbk", 345]],
    not: "Kira artışı, bir önceki kira yılının TÜFE on iki aylık ortalama değişimini geçemez; beş yılı dolduran sözleşmelerde kira hâkim tarafından emsallere göre yeniden belirlenebilir." },
  { k: [["kombi", "tesisat", "petek", "rutubet", "sızdır", "akıt", "çatı"]], m: [["tbk", 305], ["tbk", 306], ["tbk", 365]] },
  { k: [["ev", "daire", "kira"], ["bozul", "arıza", "çalışmı"]], m: [["tbk", 305], ["tbk", 306], ["tbk", 365]] },
  { k: [["kira", "kiracı"], ["ödemi", "ödenmi", "vermiyor", "yatırmı", "yatmı"]], m: [["tbk", 315], ["tbk", 352]],
    not: "Kira alacağı için icra dairesi üzerinden ödeme emriyle tahliye takibi de başlatılabilir (İcra ve İflas Kanunu)." },
  { k: [["ev sahibi", "evin sahibi", "kiraya veren", "mal sahibi"], ["vefat", "öldü", "ölmüş", "rahmetli", "ölürse"]],
    m: [["tbk", 310]], not: "Ev sahibinin ölümüyle kira sözleşmesi kendiliğinden sona ermez; mirasçıları sözleşmenin tarafı olur." },
  // iş
  { k: [["maaş", "ücret"], ["haciz", "hacz", "kesinti", "icra"]], m: [["iik", 83]] },
  { k: [["maaş", "ücret"], ["geç", "ödenmi", "ödemi", "yatmadı", "yatmıyor", "alamadım", "vermiyor"]],
    m: [["isk", 34], ["isk", 32], ["tbk", 406]] },
  { k: [["işten", "işveren", "patron"], ["çıkar", "kovul", "kovdu", "atıl", "fesh", "feshet"]],
    m: [["isk", 17], ["isk", 18], ["isk", 20], ["isk", 21], ["ismah", 3]],
    not: "İşe iade ve işçilik alacakları için dava açmadan önce arabulucuya başvurmak zorunludur (İş Mahkemeleri Kanunu md. 3). Kıdem tazminatı, 1475 sayılı eski İş Kanunu'nun hâlâ yürürlükte olan 14. maddesine göre hesaplanır." },
  { k: [["istifa", "ayrılmak", "işi bırak"]], m: [["isk", 24], ["isk", 17]] },
  { k: [["fazla mesai", "fazla çalışma", "mesai ücret"]], m: [["isk", 41], ["isk", 63]] },
  { k: [["yıllık izin", "senelik izin", "izin hakkı"]], m: [["isk", 53], ["tbk", 422]] },
  { k: [["hafta sonu", "haftasonu", "hafta tatili"]], m: [["isk", 46], ["tbk", 421]] },
  // aile ve miras
  { k: [["boşan"], ["sebep", "neden", "nasıl", "dava", "hangi", "şart"]],
    m: [["tmk", 161], ["tmk", 162], ["tmk", 163], ["tmk", 164], ["tmk", 165], ["tmk", 166]] },
  { k: [["nafaka"]], m: [["tmk", 175], ["tmk", 176], ["tmk", 182]],
    not: "Yoksulluk nafakası eş için (md. 175), iştirak nafakası çocuğun giderleri için (md. 182) bağlanır." },
  { k: [["velayet", "çocuğu kim", "çocuklar kim", "çocuk kimde"]], m: [["tmk", 182], ["tmk", 183], ["tmk", 336]] },
  { k: [["miras", "mirasç", "vefat", "öldü", "rahmetli"], ["pay", "kime kal", "kim alır", "kalır", "kaç", "bölün", "kimin"]],
    m: [["tmk", 495], ["tmk", 496], ["tmk", 499], ["tmk", 505], ["tmk", 506]] },
  { k: [["eşim", "kocam", "karım"], ["dövüyor", "dövdü", "şiddet", "tehdit", "vuruyor"]],
    m: [["aile", 1], ["aile", 3], ["aile", 4], ["aile", 5]] },
  // tüketici
  { k: [["cayma", "iade", "geri gönder", "vazgeç"], ["internet", "online", "sipariş", "kargo", "mesafeli"]],
    m: [["tkhk", 48]], not: "Mesafeli satışta tüketici, gerekçe göstermeden ve cezai şart ödemeden 14 gün içinde cayabilir (TKHK md. 48)." },
  { k: [["bozuk", "arızalı", "ayıplı", "defolu", "çalışmıyor", "bozuldu"], ["ürün", "telefon", "aldığım", "mal", "cihaz", "satın", "araba", "beyaz eşya"]],
    m: [["tkhk", 8], ["tkhk", 11], ["tkhk", 10]] },
  { k: [["garanti"]], m: [["tkhk", 56], ["tkhk", 58]] },
  // kat mülkiyeti
  { k: [["aidat", "ortak gider"]], m: [["kmk", 20], ["kmk", 22]] },
  { k: [["gürültü", "rahatsız"], ["komşu", "apartman", "üst kat", "alt kat"]], m: [["kmk", 18], ["kabahat", 36]] },
  // ceza
  { k: [["çalındı", "çaldı", "hırsız", "çalınd"]], m: [["tck", 141], ["tck", 142]] },
  { k: [["dolandır", "dolandı"]], m: [["tck", 157], ["tck", 158]] },
  { k: [["hakaret", "küfür", "sövdü", "küfretti"]], m: [["tck", 125]] },
  { k: [["tehdit"]], yok: ["sözleşme", "imza"], m: [["tck", 106]] },
  { k: [["dövdü", "darp", "yaraladı", "saldırdı"]], m: [["tck", 86]] },
  // trafik ve kabahat
  { k: [["alkol", "içkili"], ["araç", "araba", "sür", "ehliyet"]], m: [["trafik", 48]] },
  { k: [["ehliyet", "sürücü belge"], ["el kon", "alındı", "geri al", "iptal", "puan"]], m: [["trafik", 118], ["trafik", 119], ["trafik", 48]] },
  { k: [["ceza"], ["itiraz"]], yok: ["mahkûmiyet", "hapis"], m: [["kabahat", 27]],
    not: "İdari para cezasına karşı kararın tebliğinden itibaren 15 gün içinde başvurulabilir (Kabahatler Kanunu md. 27)." },
  // icra
  { k: [["ödeme emri", "icra"], ["itiraz", "süre", "kaç gün"]], m: [["iik", 62], ["iik", 168]],
    not: "Genel haciz yoluyla takipte ödeme emrine itiraz süresi tebliğden itibaren 7 gündür (İİK md. 62); kambiyo senetlerine dayalı takipte bazı itirazlar için süre 5 gündür (İİK md. 168)." },
  { k: [["haczedil", "haciz", "hacz"], ["eşya", "ev", "araç", "buzdolabı", "çamaşır"]], m: [["iik", 82]] },
  // borç
  { k: [["borç", "borc", "ödünç", "para"], ["verdi", "verdiğ", "verdig"]], m: [["tbk", 386], ["tbk", 392], ["hmk", 200]],
    not: "Senet olmasa da alacak geçerlidir; ancak belirli tutarın üzerindeki alacaklar mahkemede senetle ispatlanır (HMK md. 200). Banka dekontu ve yazışmalar delil olarak kullanılabilir." },
  { k: [["usta", "tamirci", "müteahhit", "yüklenici", "tadilat", "boyacı", "tesisatçı"]], m: [["tbk", 473], ["tbk", 475], ["tbk", 470]] },
  { k: [["kefil", "kefal"], ["ödemez", "ödemiyor", "ödemedi", "ne olur", "sorumlu", "başvur", "takip"]],
    m: [["tbk", 585], ["tbk", 586], ["tbk", 581]],
    not: "Adi kefilde alacaklı önce borçluya başvurmak zorundadır; müteselsil kefilde ise doğrudan kefile gidebilir." },
  { k: [["ceza koşulu", "cezai şart"], ["fahiş", "indir", "yüksek", "aşırı", "fazla"]], m: [["tbk", 182]] },
  // kişisel veri, bilgi edinme
  { k: [["kişisel veri", "verilerim", "kvkk"]], m: [["kvkk", 11], ["kvkk", 13], ["kvkk", 14]] },
  { k: [["bilgi edinme"]], m: [["bilgi", 4], ["bilgi", 6], ["bilgi", 11], ["bilgi", 13]] },
];

// Kanun adları → kod ("tck 141", "anayasa 10", "iş kanunu 17. madde")
const KANUN_ADLARI = [
  ["türk ceza", "tck"], ["ceza kanunu", "tck"], ["ceza muhakemesi", "cmk"], ["medeni", "tmk"], ["borçlar", "tbk"],
  ["iş kanunu", "isk"], ["işk", "isk"], ["ticaret kanunu", "ttk"], ["tüketici", "tkhk"], ["icra", "iik"],
  ["trafik", "trafik"], ["ktk", "trafik"], ["kat mülkiyeti", "kmk"], ["anayasa", "anayasa"], ["kvkk", "kvkk"],
  ["hukuk muhakemeleri", "hmk"], ["kabahat", "kabahat"], ["imar", "imar"], ["vergi usul", "vuk"], ["gelir vergisi", "gvk"],
  ["katma değer", "kdv"], ["memur", "dmk"], ["sosyal sigorta", "sgk"], ["5510", "sgk"], ["avukatlık", "avukatlik"],
  ["fikir ve sanat", "fsek"], ["sınai mülkiyet", "smk"], ["belediye", "belediye"], ["pasaport", "pasaport"],
  ["harç", "harc"], ["kamulaştırma", "kamulastirma"], ["arabuluculuk", "arabuluculuk"], ["idari yargılama", "iyuk"],
];

function kanunBul(s, kanunlar) {
  for (const k of kanunlar) {
    const kisa = Dil.trLower(k.kisa);
    if (Dil.gecer(Dil.trLower(k.kod) + " ", s + " ") || (kisa.length > 1 && Dil.gecer(kisa + " ", s + " ")) || Dil.gecer(k.no + " sayılı", s)) return k.kod;
  }
  for (const [ad, kod] of KANUN_ADLARI) if (Dil.gecer(ad, s)) return kod;
  return null;
}

// "tck 141", "md 344", "madde 3/a", "anayasa 10. madde" → [kod, no]
function dogrudan(soru, kanunlar, varsayilan) {
  const s = Dil.trLower(soru).trim();
  if (s.split(/\s+/).length > 6) return null;
  const kod = kanunBul(s, kanunlar) || (/(^|\s)(md\.?|madde)/.test(s) ? varsayilan : null);
  if (!kod) return null;
  const kanunNo = (kanunlar.find((k) => k.kod === kod) || {}).no;
  const desen = /(?:^|\s)(geçici|ek|mükerrer)?\s*(?:md\.?|madde)?\s*(\d{1,4}(?:\/[a-zçğıöşü])?)(?=[\s.']|$)/g;
  let secilen = null;
  for (const m of s.matchAll(desen)) {
    if (m[2] === kanunNo && !m[1]) continue; // "6284 sayılı" kanun numarasıdır, madde değil
    secilen = m;
  }
  if (!secilen) return null;
  const tur = secilen[1] ? secilen[1][0].toUpperCase() + secilen[1].slice(1) + " " : "";
  return [kod, tur + secilen[2]];
}

function karta(soru) {
  const s = Dil.trLower(soru);
  for (const kart of KARTLAR) {
    if (kart.yok && kart.yok.some((y) => Dil.gecer(y, s))) continue;
    if (kart.k.every((grup) => grup.some((ifade) => Dil.gecer(ifade, s)))) return kart;
  }
  return null;
}

function yonlendir(soru) {
  const s = Dil.trLower(soru);
  const agirlik = {};
  let makam = null;
  for (const [ifadeler, kodlar, yer] of YONLENDIRME) {
    if (ifadeler.some((i) => Dil.gecer(i, s))) {
      kodlar.forEach((k, j) => { agirlik[k] = Math.max(agirlik[k] || 1, j === 0 ? 3 : 2); });
      makam = makam || yer;
    }
  }
  return { agirlik, makam: makam || GENEL_YONLENDIRME };
}

// Cevap: {tur: "madde"|"kart"|"arama", maddeler, not, makam}
function cevapla(soru, varsayilan) {
  const d = dogrudan(soru, Arama.kanunlar, varsayilan);
  if (d) {
    const m = Arama.madde(d[0], d[1]);
    if (m) return { tur: "madde", maddeler: [m], makam: null };
  }
  const { agirlik, makam } = yonlendir(soru);
  const kart = karta(soru);
  if (kart) {
    const maddeler = kart.m.map(([kod, no]) => Arama.madde(kod, no)).filter(Boolean);
    if (maddeler.length) return { tur: "kart", maddeler, not: kart.not, makam };
  }
  return { tur: "arama", maddeler: Arama.ara(soru, { k: 5, agirlik }), makam };
}

window.Rehber = { cevapla, kanunBul, KARTLAR };
