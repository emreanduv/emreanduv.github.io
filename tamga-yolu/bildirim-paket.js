// Tamga Yolu: yolun üstünden haberler (G109; çekirdek bildirim-ortak.js)
BildirimOrtak.kur({
  urun: 'tamgayolu',
  dil: () => { try { return localStorage.getItem('tamga-yolu-dil') === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } },
  mesajlar: {
    tr: [
      ['Dede Korkut kopuzunu akortladı', 'Ocak başında yeni bir boy anlatılacak. Yoldaşın seni bekliyor.'],
      ['Kızılkaya yolu açıldı', 'Muhafız nöbeti devretti. Sıradaki tamga dağın ardında.'],
      ['Obada şölen hazırlığı', 'Kazanlar kaynıyor, at yarışı için meydan süpürüldü. Kurultay yaklaşıyor.'],
      ['Tepegöz’ün ayak izleri', 'Çobanlar dağın eteğinde kocaman izler gördü. Basat’ın yolu seni bekliyor.'],
      ['Yelbegen dağdan indi', 'Köylüler kapılarını sıkı kapattı. Bir yiğit yol göstermeli.'],
      ['Ilık bir sabah', 'Yayla çiçek açtı, sürüler yola düştü. Tamgalar seni bekliyor.'],
      ['Tarhan seslendi', 'Meydanda yeni bir sınama kuruldu. Yoldaşınla gel.']
    ],
    en: [
      ['Dede Korkut tuned his kopuz', 'A new tale will be told by the hearth. Your companion is waiting.'],
      ['The Red Rock road is open', 'The guard has changed. The next tamga lies beyond the mountain.'],
      ['A feast is being prepared', 'Cauldrons are boiling and the square is swept for the horse race. The council is near.'],
      ['Giant footprints', 'Shepherds saw huge tracks at the foot of the mountain. Basat’s road is waiting.'],
      ['Yelbegen came down the mountain', 'The villagers barred their doors. A hero must show the way.'],
      ['A mild morning', 'The highland is in bloom and the herds are moving. The tamgas await.'],
      ['Tarhan is calling', 'A new trial is set up in the square. Bring your companion.']
    ]
  },
  kayitAnahtari: /^tamga/,
  renk: { zemin: '#1a1612', yazi: '#f1e6cf', vurgu: '#d4a24c' }
});
if (window.Vitrin) /* Vitrin (P06): Diğer oyunlarımız */ Vitrin.kur({ urun: 'tamgayolu', dil: () => { try { return localStorage.getItem('tamga-yolu-dil') === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, renk: { zemin: '#1a1612', yazi: '#f1e6cf', vurgu: '#d4a24c' } });
