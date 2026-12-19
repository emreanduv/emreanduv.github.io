// Gökalp: gök haritasından haberler (G109; çekirdek bildirim-ortak.js)
BildirimOrtak.kur({
  urun: 'gokalp',
  dil: () => { try { return (JSON.parse(localStorage.getItem('gokalp_v1') || '{}').lang) === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } },
  mesajlar: {
    tr: [
      ['Temir Kazık parladı', 'Kuzey yıldızı bu gece her zamankinden parlak. Gök haritasında yeni bir yol açıldı.'],
      ['Ay Dede’den haber', 'Ay’ın yüzünde yerçekimi hafif, sıçrayışlar uzun. Kılıcını kuşan.'],
      ['Ülker doğdu', 'Yedi yıldız ufukta göründü. Göğün öbür ucuna geçmenin vakti.'],
      ['Gök kapısı aralandı', 'Dünyalar arasındaki geçit bir süre açık kalacak. Gökalp hazır.'],
      ['Kuyruklu yıldız geçiyor', 'Ardında parlayan bir iz bıraktı. İzi süren yeni bir dünyaya varır.'],
      ['Yedi Kardeş yolda', 'Büyükayı’nın yıldızları yer değiştirdi. Haritada yeni bir dünya belirdi.'],
      ['Gece sakin', 'Rüzgâr dindi, yıldızlar yakın. Bir sıçrayış daha.']
    ],
    en: [
      ['The Pole Star shines', 'The North Star is brighter than ever tonight. A new path has opened on the sky map.'],
      ['News from the Moon', 'Gravity is light on the Moon and the jumps are long. Take up your sword.'],
      ['The Pleiades have risen', 'Seven stars appeared on the horizon. Time to cross to the far side of the sky.'],
      ['The sky gate opened', 'The passage between worlds will stay open for a while. Gökalp is ready.'],
      ['A comet is passing', 'It left a glowing trail. Follow it to reach a new world.'],
      ['The Seven Brothers move', 'The stars of the Great Bear have shifted. A new world appeared on the map.'],
      ['A calm night', 'The wind has dropped and the stars are close. One more leap.']
    ]
  },
  ayarSatiri: '#setHelp',
  silDugmesi: '#setErase',
  kayitAnahtari: /^gokalp_v1$/,
  renk: { zemin: '#12142a', yazi: '#eef0ff', vurgu: '#8fb4ff' }
});
if (window.Vitrin) /* Vitrin (P06): Diğer oyunlarımız */ Vitrin.kur({ urun: 'gokalp', dil: () => { try { return (JSON.parse(localStorage.getItem('gokalp_v1') || '{}').lang) === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, menuDugmesi: '#bSet', ayarSatiri: '#setHelp', renk: { zemin: '#12142a', yazi: '#eef0ff', vurgu: '#8fb4ff' } });
if (window.TamSurum) /* Tam Sürüm (G70) */ TamSurum.kur({ urun: 'com.anduv.gokalp.tamsurum', anahtar: 'gokalp-tam', dil: () => { try { return (JSON.parse(localStorage.getItem('gokalp_v1') || '{}').lang) === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, menuDugmesi: '#bMap', ayarSatiri: '#setHelp', goc: () => { try { const s = JSON.parse(localStorage.getItem('gokalp_v1') || '{}'); return !!(s.cleared && Object.keys(s.cleared).some(k => k !== 'tk' && s.cleared[k])) || !!(s.cleared && s.cleared.tk); } catch (e) { return false; } }, renk: { zemin: '#12142a', yazi: '#eef0ff', vurgu: '#8fb4ff' } });
