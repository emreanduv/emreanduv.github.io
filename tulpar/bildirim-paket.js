// Karagöz ile Hacivat: Gök Yolu (Tulpar): gökyüzünden haberler (G109; çekirdek bildirim-ortak.js)
BildirimOrtak.kur({
  urun: 'tulpar',
  dil: () => { try { return (JSON.parse(localStorage.getItem('tulpar_v1') || '{}').lang) === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } },
  mesajlar: {
    tr: [
      ['Perde kuruldu', 'Hacivat mumu yaktı, Karagöz yerinde duramıyor. Gök yolunda yeni bir oyun başlıyor.'],
      ['Tulpar kanat çırptı', 'Kapadokya’nın peribacaları üstünde rüzgâr uygun. Uçuşa hazır.'],
      ['Hacivat’tan haber', '“Efendim, Pamukkale’nin travertenleri bu sabah ayrı bir parlıyor.” Karagöz çoktan yola çıktı.'],
      ['Karagöz yine bir iş açtı', 'Albastı’nın yolunu kesmiş. Tulpar olmadan bu işten çıkamaz.'],
      ['Van Gölü’nde sis', 'Gölün üstünde bir gölge dolaşıyor. Gök yolu seni bekliyor.'],
      ['Gökte yıldız kaydı', 'Hacivat dilek tutmaya kalktı, Karagöz yıldızın peşine düştü.'],
      ['Ağrı’nın eteklerinde', 'Karlı zirveye rüzgâr dönüyor. Tulpar yükselmek için sabırsız.']
    ],
    en: [
      ['The curtain is up', 'Hacivat lit the candle and Karagöz cannot sit still. A new show begins on the sky road.'],
      ['Tulpar spread its wings', 'The wind is right over the fairy chimneys of Cappadocia. Ready to fly.'],
      ['Word from Hacivat', '“The terraces of Pamukkale shine bright this morning.” Karagöz has already set off.'],
      ['Karagöz is in trouble again', 'He has crossed paths with Albastı. Only Tulpar can get him out of this.'],
      ['Mist over Lake Van', 'A shadow is moving over the lake. The sky road is waiting.'],
      ['A shooting star', 'Hacivat wanted to make a wish; Karagöz went chasing the star.'],
      ['At the foot of Ağrı', 'The wind is turning toward the snowy peak. Tulpar is eager to climb.']
    ]
  },
  ayarSatiri: '#setHelp',
  silDugmesi: '#setErase',
  kayitAnahtari: /^tulpar_v1$/,
  renk: { zemin: '#1d1830', yazi: '#f8f4ea', vurgu: '#f0c048' }
});
if (window.Vitrin) /* Vitrin (P06): Diğer oyunlarımız */ Vitrin.kur({ urun: 'tulpar', dil: () => { try { return (JSON.parse(localStorage.getItem('tulpar_v1') || '{}').lang) === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, menuDugmesi: '#bSet', ayarSatiri: '#setHelp', renk: { zemin: '#1d1830', yazi: '#f8f4ea', vurgu: '#f0c048' } });
