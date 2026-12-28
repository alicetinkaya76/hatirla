/* Cihazda çalışan örnek tabanlı kaynak seçici.
   Sözcük ve üçlü harf dizilerinin TF-IDF vektörleriyle kosinüs benzerliği.
   Her kaynağa en yakın üç örnek oy verir. Puan benzerliktir, doğruluk olasılığı değildir. */
(() => {
  'use strict';
  const kitap = {
    // Konu dışı ya da birden çok belgeyi gerektiren örnekler.
    '': [
      'Medine Vesikası kaç maddeden oluşuyor?', 'Medine Vesikası ne zaman yazıldı?',
      'Türkiye’nin ilk anayasası hangisi?', 'Anayasa ne zaman yürürlüğe girdi?',
      'İbrahim’in mezarı başında mı ağladı?', 'İbrahim gömülürken ağladı mı?',
      'İbrahim öldüğünde kaç aylıktı?', 'İbrahim kaç yaşında öldü?', 'Medine nerede?',
      'İbrahim hakkında ne biliyoruz?', 'Bugün hava nasıl?', 'Medine Vesikası nedir?'
    ],
    ana: [
      'İbrâhim’in annesi kimdi?', 'Hz. İbrahim nerede doğdu?', 'Mâriye kimdir?', 'Peygamberimizin oğlunun adı neydi?',
      'İbrâhim nerede dünyaya geldi?', 'İbrâhim nereliydi?', 'İbrahim kimin oğludur?',
      'Mâriye’nin oğlu kimdi?', 'Peygamberimizin Medine’de doğan oğlu kim?',
      'İbrahim’in doğumu ve vefatı hangi eserde anlatılıyor?', 'Ana metin İbrahim hakkında ne söylüyor?',
      'İbrahim vefat etti mi?', 'Doğum yeri neresi?', 'Nûru’l-uyûn 82. sayfada ne yazıyor?'
    ],
    ibrahim: [
      'Peygamberimiz ne zaman gözyaşı döktü?', 'İbrahim son nefesini verirken ne oldu?',
      'Oğlu İbrahim ölürken Hz. Peygamber neden ağladı?', 'İbrahim için ne zaman ağladı?', 'Peygamberimiz ne zaman ağladı?',
      'Hz. Muhammed oğlunun vefatında ne dedi?', 'Hz. Peygamber’in gözleri hangi anda yaşardı?',
      'Gözyaşını merhamet olarak kim açıkladı?', 'Abdurrahman b. Avf ne sordu?',
      'Gözyaşı hangi anda anlatılıyor?', 'Buhârî 1303 ne anlatıyor?', 'İbrahim’in vefatıyla ilgili hadis hangisi?', 'Ağlamak merhamet mi?'
    ],
    kabir: [
      'Kabir başında kimin için ağladı?', 'Kimin mezarının başında gözyaşı döktü?', 'Mezarı başında ağladığı kişi kimdi?',
      'Peygamberimiz kimin defninde ağladı?', 'Kızının kabrinde ağladığı rivayet hangisi?',
      'Kabir başında defnedilen kişi kimdi?', 'Peygamberimizin kızının cenazesinde ne oldu?',
      'Kabir başında ağlayan kim?', 'Kabirde ağladı mı?', 'Kızının kabri başında neden ağladı?', 'Buhârî 1285 ne anlatıyor?'
    ],
    fikih: [
      'Ağlamakla ağıt yakmak aynı mı?', 'Gözyaşı ve ağıt arasındaki fark nedir?',
      'Niyâha nedir?', 'Sesli ağlamak caiz mi?', 'Sessizce gözyaşı dökmek günah mı?',
      'Ağıt yakmanın hükmü nedir?', 'Feryat etmek yasak mı?', 'Cenazede ağlanır mı?',
      'Dört mezhep ne diyor?', 'Mezheplere göre ağlamak nasıl değerlendirilir?',
      'Hanefîlere göre ağıt yakmak', 'Hanefi mezhebinin görüşü nedir?', 'Şâfiî mezhebinde ağlama', 'Mâlikîlerde sesli ağlama',
      'Hanbelîlere göre ağlamak', 'Fıkıh kaynaklarına göre hüzün duymak', 'Ölüye ağlamak haram mı?', 'Ölü için ağlamak günah mıdır?', 'Ağlamanın hükmü nedir?', 'Hüzün hissetmek günah mı?'
    ],
    ziyaret: [
      'Annesinin kabrini ziyaret edince ne oldu?', 'Peygamberimiz kimin mezarını ziyaret etti?',
      'Annesinin mezarında ağladı mı?', 'Annesinin kabri başında kim ağladı?', 'Kabir ziyaretinde ağlamak hangi hadiste geçiyor?',
      'Mezar ziyaretiyle ilgili rivayet', 'Kabir ziyaretinde gözyaşı dökmek', 'Müslim 976b ne anlatıyor?'
    ],
    din: [
      'Din özgürlüğü hangi maddede?', 'İnanç hürriyeti ne anlama geliyor?',
      'Medine Vesikası 25a maddesi ne diyor?', 'Benî Avf Yahudileri kimlerle bir topluluk oluşturdu?',
      'Yahudiler ve Müslümanlar kendi dinlerini korudu mu?', 'Herkes kendi dininde kalabilir mi?',
      'Ortak topluluk ve dinî aidiyet', 'Farklı inançlarla birlikte yaşama nasıl düzenlenmiş?',
      'Yahudilerin dinî hakları neler?', 'Yahudilerin dini kime ait?', 'Benî Avf kimlerdir?', 'Benî Avf dinini koruyacak mı?', 'Müminlerle kimler bir ümmet sayıldı?'
    ],
    savunma: [
      'Medine’yi kim savunacak?', 'Yesrib’e saldırı olursa ne yapılacak?',
      'Ortak savunma hangi maddede geçiyor?', 'Medine Vesikası 44. madde ne diyor?',
      'Saldırı karşısında kim kime yardım eder?', 'Şehri kimler koruyacak?', 'Şehrin savunmasından kim sorumlu?',
      'Tarafların ortak sorumluluğu nedir?', 'Birbirlerine ne zaman yardım edecekler?',
      'Medine saldırıya uğrarsa ne olur?', 'Yesrib savunmasında yardımlaşma'
    ],
    ilk: [
      'İlk yazılı anayasa mı?', 'Medine Vesikası ilk anayasa mı?',
      'İlk yazılı anayasa görüşü kime ait?', 'İlk ifadesini kim kullandı?',
      'Muhammed Hamîdullah bu belgeyi nasıl değerlendiriyor?', 'İlk nitelemesi kimin yorumu?',
      'Dünyanın ilk anayasası nedir?', 'TDV’ye göre ilk yazılı anayasa kimin değerlendirmesi?'
    ]
  };
  const sade = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i').replace(/[’'‘ʼ`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const genel = new Set((
    'bir bu su ne nasil niye nedir neden acaba var hangi kim kimdi kimdir kimin kime kimler kimlerle nerede neresi zaman ' +
    'hakkinda gibi icin bana de da mi ile ve neyi oluyor neydi neymis diyor anlatiyor yazar yaziyor ilgili anlatiliyor ' +
    'oldu yapti kisi hangisi dedi hz peygamber peygamberimiz peygamberimizin peygamberin muhammed ' +
    'kaynak kaynakta gecer geciyor hadis hadiste rivayet madde maddede maddesi gore dort dunyanin etti eder adi demek'
  ).split(' '));
  const ozel = new Map();
  const ilk = new Map(Object.entries(kitap).flatMap(([id, liste]) => liste.map(s => [sade(s), {id, s}])));
  const duz = soru => typeof soru === 'string' ? soru.trim().slice(0, 360) : '';
  function vektor(k) {
    const sonuc = new Map();
    for (const w of k.split(' ')) {
      if (w.length < 2 || genel.has(w)) continue;
      sonuc.set('='+w, 1.15);
      const t = '^'+w+'$';
      for (let i = 0; i + 2 < t.length; i++) sonuc.set(t.slice(i, i + 3), .75);
    }
    return sonuc;
  }
  let veri, idf;
  function egit() {
    const derlem = new Map([...ilk, ...ozel]);
    idf = new Map();
    veri = Array.from(derlem, ([k, e]) => {
      const v = vektor(k);
      for (const a of v.keys()) idf.set(a, (idf.get(a) || 0) + 1);
      return {...e, v};
    });
    for (const [a, n] of idf) idf.set(a, (1 + Math.log((veri.length+1)/(n+1))) ** 2);
  }
  function benzerlik(q, v) {
    let pay=0, x=0, y=0;
    for (const [a, b] of q) {
      const w = idf.get(a) || 12;
      x += b*b*w;
      pay += b*(v.get(a)||0)*w;
    }
    for (const [a, b] of v) y += b*b*idf.get(a);
    return Math.min(1, pay/Math.sqrt(x*y || 1));
  }
  function ara(soru) {
    const k = sade(duz(soru));
    const tam = ozel.get(k) || ilk.get(k);
    if (tam) return {id:tam.id, ornek:tam.s, puan:1};
    const q = vektor(k);
    if (q.size < 3) return {id:'', ornek:'', puan:0};
    // Hiç görmediği sözcüklerle dolu bir soruya sırf fiili benziyor diye kaynak seçmesin.
    const terimler = k.split(' ').filter(t => t.length > 1 && !genel.has(t));
    const bilinen = terimler.filter(t => idf.has('='+t) || (t.length >= 4 && idf.has('^'+t.slice(0,2)) && idf.has(t.slice(0,3))));
    if (bilinen.length <= terimler.length * .5) return {id:'', ornek:'', puan:0};
    const yakin = veri.map(e => ({id:e.id, ornek:e.s, puan:benzerlik(q, e.v)})).sort((a,b) => b.puan-a.puan);
    const sinif = Object.keys(kitap).map(id => {
      const grup = yakin.filter(e => e.id === id);
      return {en:grup[0], oy:grup.slice(0,3).reduce((n,e,i) => n + e.puan**2 * [1,.28,.14][i],0)};
    }).filter(x => x.en).sort((a,b) => b.oy-a.oy);
    const bir = sinif[0], iki = sinif[1];
    if (bir.en.puan < .29 || (iki && bir.oy < iki.oy * 1.13)) {
      return {id:'', ornek:yakin[0].puan > .15 ? yakin[0].ornek : '', puan:yakin[0].puan};
    }
    return bir.en;
  }
  function ogret(soru, id) {
    const s = duz(soru), k = sade(s);
    if (!id || typeof id !== 'string' || !Object.hasOwn(kitap,id) || k.length < 3) return false;
    ozel.set(k, {id, s});
    egit();
    return true;
  }
  function sifirla() { ozel.clear(); egit(); }
  egit();
  globalThis.bul = {ara, ogret, sifirla, adet:() => ozel.size};
})();
