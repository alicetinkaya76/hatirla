const urls={
 ibrahim:'https://sunnah.com/bukhari:1303',kabir:'https://sunnah.com/bukhari:1285',ziyaret:'https://sunnah.com/muslim:976b',
 fikih:'https://content.awqaf.gov.kw/BasicPages/2020/9/9b0f14b7e66f41bbb55b50bebbc6d7b0.pdf#page=172',
 alternatif:'https://scribetools.com/en/library/fiqh/الموسوعة-الفقهية-الكويتية/mfk08-47a1914b/text/0009',
 nevevi:'https://www.islamweb.net/ar/library/content/14/3174/البكاء-على-الميت',
 vesika:'https://www.islamweb.net/ar/library/content/1048/130/ذكر-الموادعة-بين-المسلمين-واليهود',
 ilk:'https://islamansiklopedisi.org.tr/medine-vesikasi'};
const source={
 ana:[0,'Nûru’l-uyûn · s. 82','Hz. Peygamber’in Mâriye’den olan oğlu İbrâhim Medine’de doğdu. Satırda doğumu ve vefatı anılıyor.'],
 ibrahim:[0,'Buhârî · 1303','İbrâhim son nefeslerini verirken Hz. Peygamber’in gözleri yaşarır. Abdurrahman b. Avf’ın sorusu üzerine bunu merhametle açıklar.'],
 kabir:[0,'Buhârî · 1285','Enes b. Mâlik, Hz. Peygamber’in kızlarından birinin defninde onu kabrin başında gözleri yaşarırken gördüğünü aktarır.'],
 fikih:[1,'Kuveyt Fıkıh Ansiklopedisi · VIII, §14','Sessiz gözyaşı ve hüzün câiz görülür. Kişinin elinde olmadan sesli ağlaması da buna dahildir. Feryatla ağıt yakmak (niyâha) ise yasaklanır.'],
 ziyaret:[1,'Müslim · 976b','Hz. Peygamber annesinin kabrini ziyaret ettiğinde ağlar. Bu rivayet kabir ziyaretinde ağlama başlığı altında ele alınır.'],
 din:[2,'Medine Vesikası · 25a','Benî Avf Yahudileri ile müminler ortak bir topluluk oluşturur. Yahudiler ve Müslümanlar kendi dinlerini korur.'],
 savunma:[2,'Medine Vesikası · 44','Vesikada adı geçen taraflar, Yesrib’e (Medine’ye) bir saldırı olduğunda birbirlerine yardım eder.'],
 ilk:[2,'TDV · Medine Vesikası','Muhammed Hamîdullah, Vesika’yı tarihte tespit edilebilen ilk yazılı anayasa olarak değerlendirir. Bu niteleme araştırmacıya aittir.']};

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
    const derlem = ilk;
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
    const tam = ilk.get(k);
    if (tam) return {id:tam.id, ornek:tam.s, puan:1};
    const q = vektor(k);
    if (q.size < 3) return {id:'', ornek:'', puan:0};
    // Hiç görmediği sözcüklerle dolu bir soruya sırf fiili benziyor diye kaynak seçmesin.
    const terimler = k.split(' ').filter(t => t.length > 1 && !genel.has(t));
    const bilinen = terimler.filter(t => idf.has('='+t) || (t.length >= 4 && idf.has('^'+t.slice(0,2)) && idf.has(t.slice(0,3))));
    if (bilinen.length <= terimler.length * .5) return {id:'', ornek:'', puan:0};
    const yakin = veri.map(e => ({id:e.id, ornek:e.s, puan:benzerlik(q, e.v)})).sort((a,b) => b.puan-a.puan);
    const gruplar=new Map();
    for(const e of yakin){
      if(!gruplar.has(e.id))gruplar.set(e.id,[]);
      const grup=gruplar.get(e.id);
      if(grup.length<3)grup.push(e);
    }
    const sinif = Array.from(gruplar.values(), grup=>({
      en:grup[0],oy:grup.reduce((n,e,i) => n + e.puan**2 * [1,.28,.14][i],0)
    })).sort((a,b) => b.oy-a.oy);
    const bir = sinif[0], iki = sinif[1];
    if (bir.en.puan < .29 || (iki && bir.oy < iki.oy * 1.13)) {
      return {id:'', ornek:yakin[0].puan > .15 ? yakin[0].ornek : '', puan:yakin[0].puan};
    }
    return bir.en;
  }
  // Kişisel soru dizinini her okumada ve yedek yüklemede tek seferde kur.
  const hazir = new Map(ilk);
  function yukle(rows) {
    for (const id of Object.keys(kitap)) if (id.startsWith('user')) delete kitap[id];
    ilk.clear();
    for (const [k,v] of hazir) ilk.set(k,v);
    rows.forEach(({question:s},i)=>{
      const id='user'+i;
      kitap[id]=[s];
      ilk.set(sade(s),{id,s});
    });
    egit();
  }
  globalThis.bul = {ara, yukle, sade, hazir:s=>hazir.has(sade(s))};
})();

const $=id=>document.getElementById(id);
const ref='https://kuran.diyanet.gov.tr/tefsir/Ahz%C3%A2b-suresi/3542/9-11-ayet-tefsiri';
const uyun='https://www.islamweb.net/ar/library/content/1048/224/غزوة-الخندق';
const original='https://alicetinkaya76.github.io/hatirla/bes-uygulama/#src';
let step=0;
const labels=['İki kaynağı karşılaştır','Âyet ve tefsir','Kendi kaynağım'];
const tests=[
 {cap:'Temsili sohbet cevabı',sub:'Bu cümlede bir hata var',text:'“Nûru’l-uyûn’da Hendek Gazvesi’nin Şevval ayında gerçekleştiği yazıyor.”',name:'Hangi düzeltme daha doğru?',
 choices:['Şevval yerine yalnızca Zilkade yazalım.','Ana pasajda ay yok. Uyûnü’l-eser iki farklı ay aktarıyor.','Cümleyi olduğu gibi bırakalım.'],
 hints:['Bir ayı diğeriyle değiştirdiğinde kaynak hatası devam ediyor. [1] numaralı satırda ay yazıyor mu?','Doğru. Şevval bilgisi başka bir eserde geçiyor. İkinci rivayeti de korudun.','[1] numaralı metinde sadece gazve adlarını görüyoruz. Ay bilgisi hangi eserden geliyor?'],answer:1,
 fixed:'Nûru’l-uyûn’daki listede Hendek, Uhud’dan sonra anılır [1]. Uyûnü’l-eser’de İbn İshak’ın Şevval, İbn Sa‘d’ın Zilkade ayını verdiği aktarılır [2].',
 refs:'<article><b>[1] Nûru’l-uyûn · s. 41</b><div lang="ar" dir="rtl">بَدْرٍ، وَأُحُدٍ، وَالْخَنْدَقِ</div><p>Bedir, Uhud ve Hendek. Bu kısa listede ay bilgisi yok.</p><a target="_blank" rel="noopener" href="'+original+'">Siyer sayfasında incele ↗</a></article><article><b>[2] Uyûnü’l-eser · II, Gazvetü’l-Hendek</b><p>İbn Seyyidinnâs, İbn İshak’tan Şevval, İbn Sa‘d’dan Zilkade ayını nakleder.</p><a target="_blank" rel="noopener" href="'+uyun+'">Arapça kaydı aç ↗</a></article>',next:'Âyetle tefsiri ayır'},
 {cap:'Ahzâb 33/9 · Kısa alıntı',sub:'Vurgulu kelimeye dokun',text:'<span lang="ar" dir="rtl">فَأَرْسَلْنَا عَلَيْهِمْ <button id="wind" class="lex">رِيحًا</button></span><span id="meaning" hidden><small>رِيحًا · bir rüzgâr</small>Üzerlerine bir rüzgâr gönderdik…</span>',
 name:'“Hendek” adı âyette mi, tefsirde mi?',choices:['Ahzâb sûresinin 9. âyetinde savaşın adı açıkça yazıyor.','Âyette rüzgârdan söz edilmiyor.','Âyette rüzgâr geçiyor. Olayın Hendek’le bağlantısını tefsir açıklıyor.'],answer:2,
 hints:['9. âyetin tamamında الخندق kelimesini ara. Tefsir bölümünü âyet metninden ayrı oku.','Renkli Arapça kelimeye dokun. رِيحًا ne anlama geliyor?','Doğru. Âyetin lafzı ve müfessirin verdiği tarihî bağlamı ayırt ettin.'],
 fixed:'Ahzâb 33/9’da rüzgârdan ve görülmeyen ordulardan söz edilir. Kur’an Yolu tefsiri bu âyetleri Hendek adıyla da bilinen Ahzâb Savaşı bağlamında açıklar.',
 refs:'<article><b>Âyet · Ahzâb 33/9</b><p>Âyette düşman kuvvetlerine karşı gönderilen rüzgâr ve görülmeyen ordular anılır. Bu bir anlam özetidir.</p><a target="_blank" rel="noopener" href="'+ref+'">Âyetin tamamını ve meali aç ↗</a></article><article><b>Tefsir · Kur’an Yolu, Ahzâb 9–11</b><p>Bu bölümde anlatılan olayın Ahzâb, diğer adıyla Hendek Savaşı olduğu açıklanır.</p><a target="_blank" rel="noopener" href="'+ref+'">Diyanet tefsirinde kontrol et ↗</a></article>',
 next:'Tefsir kaydını hazırla'}
];
const done=[false,false,false];
function mark(){document.querySelectorAll('[data-step]').forEach((b,i)=>{b.setAttribute('aria-current',i===step?'step':'false');b.classList.toggle('done',done[i]);b.querySelector('b').textContent=done[i]?'✓':i+1})}
function go(i){
 const hash=['','#ayet','#kaynaklar'][i];
 if(location.hash!==hash)history.replaceState(null,'',location.pathname+location.search+hash);
 step=i;mark();if(i===2){library();return}
 const t=tests[i];
 $('desk').innerHTML='<div class="stage"><div><div class="cover"><div class="mast"><span>'+t.cap+'</span><span>0'+(i+1)+'</span></div><div class="leaf"><div class="margin"></div><div class="flourish"><img src="../bir-satir/tac.svg" alt=""></div><strong>'+t.sub+'</strong><p>'+t.text+'</p></div></div>'+t.refs+'</div><section><div class="kicker">Kanıt Avı · '+labels[i]+'</div><h2>'+t.name+'</h2><p class="lead">İki kaydı oku. Cevabına dokunup gerekçeyi gör.</p>'+t.choices.map((s,j)=>'<button class="answer" data-choice="'+j+'"><span>'+('ABC'[j])+'</span>'+s+'</button>').join('')+'<div id="feedback" role="status"></div><div id="closed" hidden><div class="kicker">Defterine yazabileceğin örnek</div><p class="expl">'+t.fixed+'</p><button id="continue" class="ink wide">'+t.next+' →</button></div></section></div>';
 if(i===1)$('wind').onclick=()=>{$('meaning').hidden=!$('meaning').hidden};
 document.querySelectorAll('[data-choice]').forEach((b,j)=>b.onclick=()=>{
 let yes=j===t.answer;b.classList.add(yes?'yes':'no');$('feedback').className=yes?'':'warn';$('feedback').textContent=t.hints[j];if(yes){done[i]=true;mark();document.querySelectorAll('[data-choice]').forEach(n=>n.disabled=true);$('closed').hidden=false}
 $('feedback').scrollIntoView({block:'nearest'})
 });
 $('continue').onclick=()=>{go(i+1);if(i===1)fillExample();window.scrollTo(0,0)}
}
const question='Hendek Savaşı hangi âyetlerde anlatılıyor?';
function fillExample(){
 $('record').value='Diyanet · Kur’an Yolu';$('where').value='Ahzâb 33/9–11 tefsiri';$('link').value=ref;
 $('summary').value=tests[1].fixed;$('tag').value=question;$('record').focus({preventScroll:true});
}
// Yalnızca bu atölyeye ait kayıtları oku. Diğer derslerin verilerine dokunma.
const storageKey='hatirla.hendek.kaynaklar.v1';
const format='hendek-kaynaklari';
let records=[], snapshot=null, warning='', dirty=false;

function validate(row){
 const limits={name:120,place:100,url:700,summary:500,question:220};
 const clean={};
 for(const [key,max] of Object.entries(limits)){
  const v=row?.[key];
  if(typeof v!=='string'||v.length>max||(key!=='url'&&!v.trim()))return null;
  clean[key]=v.trim();
 }
 if(clean.question.length<4||!/[a-zA-ZğüşöçıİĞÜŞÖÇ]/.test(clean.question))return null;
 if(clean.url){
  try{
   const u=new URL(clean.url);
   if(u.protocol!=='https:'||u.username||u.password)return null;
  }catch{return null}
 }
 return clean;
}
function encode(rows){
 return JSON.stringify({format,version:1,records:rows});
}
function decode(raw){
 const data=JSON.parse(raw);
 if(data?.format!==format||data.version!==1||!Array.isArray(data.records))throw Error('format');
 const rows=data.records.map(validate);
 if(rows.includes(null))throw Error('record');
 return rows;
}
function uniqueRows(existing, incoming){
 const seen=new Set(existing.map(r=>bul.sade(r.question)));
 return incoming.filter(row=>{
  const k=bul.sade(row.question);
  if(!k||seen.has(k)||bul.hazir(row.question))return false;
  seen.add(k);return true
 });
}
function displayRecords(rows){
 records=rows;
 bul.yukle(rows);
 done[2]=rows.length>0;
 mark();
 $('storageNote').textContent=warning||'Kişisel kaynakların bu cihazdaki tarayıcıya kaydedilir.';
 if($('details')){
  $('resultBox').hidden=true;
  list();
 }
}
function syncRecords(){
 if(dirty)return;
 let raw;
 try{
  raw=localStorage.getItem(storageKey);
  if(raw===snapshot&&!warning)return;
  const rows=raw===null?[]:decode(raw);
  if(uniqueRows([],rows).length!==rows.length)throw Error('duplicate');
  snapshot=raw;warning='';
  displayRecords(rows);
 }catch{
  warning='Tarayıcıdaki kayıtlar okunamadı. Yeni kaynaklar geçici olarak bu sekmede kalır. Sayfayı kapatmadan yedek indir.';
  displayRecords(records);
 }
}
function applyRecords(rows,deleting=false){
 const raw=encode(rows);
 if(!warning){
  try{
   // Başka sekmede yeni bir değişiklik varsa eski listeyi onun üzerine yazma.
   if(localStorage.getItem(storageKey)!==snapshot){
    syncRecords();
    return false;
   }
   localStorage.setItem(storageKey,raw);
   snapshot=raw;dirty=false;warning='';
  }catch{
   warning='Tarayıcı kaydedemedi. Depolama kapalı veya dolu olabilir. Yeni kayıtların bu sekmede geçici. Şimdi yedek indir.';
  }
 }
 if(warning&&deleting){
  displayRecords(records);
  return false;
 }
 dirty=Boolean(warning);
 displayRecords(rows);
 return true;
}
window.addEventListener('storage',e=>{
 if(e.key===storageKey||e.key===null)syncRecords()
});
window.addEventListener('pageshow',syncRecords);

function saveBackup(){
 if(!records.length)return;
 const blob=new Blob([encode(records)],{type:'application/json'});
 const link=document.createElement('a');
 link.href=URL.createObjectURL(blob);
 link.download='hendek-kaynaklarim-'+new Date().toISOString().slice(0,10)+'.json';
 document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(link.href),30000);
 $('backupStatus').textContent='Yedek dosyanı sakla. Başka bir cihazda “Yedek yükle” ile açabilirsin.';
}
async function loadBackup(event){
 const input=event.target,file=input.files[0],status=$('backupStatus');
 input.value='';
 if(!file)return;
 let incoming;
 try{
  if(file.size>12*1024*1024)throw Error('size');
  incoming=decode(await file.text());
 }catch{
  status.textContent='Bu dosya geçerli bir Hendek yedeği değil. Mevcut kayıtlar değişmedi.';return;
 }
 if(!input.isConnected)return;
 syncRecords();
 const added=uniqueRows(records,incoming);
 const skipped=incoming.length-added.length;
 if(!added.length){
  status.textContent=incoming.length?'Bu sorular zaten var. Mevcut kayıtlar korundu.':'Bu yedekte kayıt yok.';return;
 }
 if(!applyRecords(records.concat(added))){
  status.textContent='Liste değişti. Kayıtları kontrol edip yeniden dene.';return;
 }
 status.textContent=added.length+' kayıt '+(warning?'bu sekmeye geçici olarak eklendi.':'geri yüklendi.')+(skipped?' Aynı soruyu içeren '+skipped+' kayıt atlandı.':'');
}


function library(){
 $('desk').innerHTML=`<div class="stage">
  <div>
   <div class="kicker">Kişisel kaynaklar</div>
   <h2>Kendi kaynağını ekle</h2>
   <p class="lead">Kısa bir özet ve bir soru yaz. Kaynakların bu tarayıcıda saklanır. Ortak cihazda kişisel bilgi ekleme.</p>
   <div class="entrytools"><button id="fill" class="quiet">Kur’an Yolu örneğini doldur ↙</button>
    <button id="jump" class="quiet">Kaynaklarım ↓</button></div>
   <label>Eser veya kurum<input id="record" maxlength="120"></label>
   <label>Sayfa, madde veya âyet<input id="where" maxlength="100"></label>
   <label>Bağlantı (isteğe bağlı)<input id="link" type="url" placeholder="https://" maxlength="700"></label>
   <label>Kısa özet<textarea id="summary" rows="3" maxlength="500"></textarea></label>
   <label>Örnek soru<input id="tag" maxlength="220"></label>
   <button id="save" class="ink wide">Kaydı ekle ve soruyu dene</button>
   <p id="msg" role="status"></p>
  </div>
  <section>
   <div class="cover">
    <div class="mast"><span>Kaynak bul</span><span id="total"></span></div>
    <p class="light">Modelin önerdiği kaydı açıp kontrol et. Benzer sorular farklı olaylara ait olabilir.</p>
    <input id="question" aria-label="Soru" placeholder="Medine’yi kim savunacak?" maxlength="240">
    <button id="ask" class="ink wide">Kaynak ara</button>
    <div id="resultBox" role="status" hidden></div>
   </div>
   <p class="hand">Model, yazdığın soruyu örnek sorularla karşılaştırır. Bağlantının içeriğini kendiliğinden okumaz.</p>
   <div id="archive" tabindex="-1">
    <div class="spreadline"><h3>Kaynaklarım</h3><span id="count"></span></div>
    <p id="notice" role="status"></p>
    <div class="actions">
     <button id="export" class="line">Yedek indir</button>
     <button id="import" class="line">Yedek yükle</button>
     <input id="importFile" type="file" accept=".json,application/json" hidden aria-label="Kaynak yedeği">
    </div>
    <p id="backupStatus" role="status"></p>
    <details><summary>Kaynaklarım nerede saklanıyor?</summary>
     <p>Kaynaklar bu tarayıcı profiline kaydedilir. Bu profili kullanan diğer kişiler de kayıtlarını görebilir. Kişisel bilgi ekleme.</p>
     <p>Tarayıcı verilerini silmeden veya cihaz değiştirmeden önce JSON yedeğini indir. Gizli sekmedeki kayıtlar sekme kapandığında kaybolabilir. Başka bir tarayıcıda yedeğini yükleyebilirsin. Aynı soru zaten varsa mevcut kayıt korunur.</p>
    </details>
    <div id="details"></div>
   </div>
  </section>
 </div>`;
 $('fill').onclick=fillExample;
 $('jump').onclick=()=>{$('archive').focus({preventScroll:true});$('archive').scrollIntoView({block:'start'})};
 $('ask').onclick=search;
 $('question').onkeydown=e=>{if(e.key==='Enter')search()};
 $('export').onclick=saveBackup;
 $('import').onclick=()=>$('importFile').click();
 $('importFile').onchange=loadBackup;
 $('save').onclick=()=>{
  const [name,place,url,summary,tag]=['record','where','link','summary','tag'].map(n=>$(n).value.trim());
  const tell=m=>{$('msg').textContent=m};
  const row=validate({name,place,url,summary,question:tag});
  if(!row){
   const badUrl=url&&validate({name,place,url:'',summary,question:tag});
   return tell(badUrl?'Bağlantı https:// ile başlamalı. Boş da bırakabilirsin.':
    'Kaynağın adını, yerini, özetini ve kısa bir Türkçe soru yaz.');
  }
  syncRecords();
  if(!uniqueRows(records,[row]).length)return tell('Bu örnek soru zaten kayıtlı. Farklı bir soru yaz.');
  if(!applyRecords([...records,row]))return tell('Liste değişti. Kayıtları kontrol edip yeniden dene.');
  tell(warning||'Kaynak bu tarayıcıya kaydedildi. Şimdi soruyu kendi kelimelerinle dene.');
  $('question').value=tag;search();
  for(const k of ['record','where','link','summary','tag'])$(k).value='';
  $('resultBox').scrollIntoView({block:'center'});
 };
 list();
}
function item(el,k){
 const row=k.startsWith('user')?records[Number(k.slice(4))]:null;
 const v=row?[3,row.name+' · '+row.place,row.summary,row.url]:source[k];
 const h=document.createElement('b');h.textContent=v[1];el.append(h);
 const p=document.createElement('p');p.textContent=v[2];el.append(p);
 const u=v[3]||urls[k]||(['din','savunma'].includes(k)?urls.vesika:'');
 if(u){const a=document.createElement('a');a.href=u;a.textContent='Kaynağı aç ↗';a.target='_blank';a.rel='noopener noreferrer';a.className='ref';el.append(a)}
}
function search(){
 const s=$('question').value.trim(),r=bul.ara(s),el=$('resultBox');
 el.hidden=false;el.replaceChildren();
 if(!r.id){el.textContent='Güçlü bir eşleşme bulamadım. Soruyu daralt veya yeni bir kaynak ekle.';return}
 item(el,r.id);
 const a=document.createElement('small');
 a.textContent=(r.id.startsWith('user')?'Senin eklediğin kayıt · ':'Hazır kayıt · ')+'En yakın soru — '+r.ornek;
 el.append(a)
}
function list(){
 $('total').textContent='8 hazır + '+records.length+' kişisel';
 $('count').textContent=records.length+' kayıt';
 $('jump').textContent='Kaynaklarım ('+records.length+') ↓';
 $('notice').textContent=warning||(records.length?'Kayıtların bu tarayıcıda saklanıyor. Arkadaşlarının görmesini istediğin kayıtta “Kütüphanede paylaş”a dokun.':'İlk kaynağını eklediğinde burada göreceksin.');
 $('notice').classList.toggle('warn',Boolean(warning));
 $('export').disabled=!records.length;
 $('details').replaceChildren();
 records.forEach((record,i)=>{
  const a=document.createElement('article');
  item(a,'user'+i);
  const prompt=document.createElement('p');prompt.className='example';prompt.textContent=record.question;a.append(prompt);
  const buttons=document.createElement('div');buttons.className='entrytools';
  const use=document.createElement('button');use.className='quiet';use.textContent='Soruyu dene ↑';
  use.onclick=()=>{$('question').value=record.question;search();$('resultBox').scrollIntoView({block:'center'})};
  const del=document.createElement('button');del.dataset.remove='';del.textContent='Kaydı sil';
  del.onclick=()=>{
   if(!confirm('“'+record.name+'” kaydını silmek istiyor musun?'))return;
   if(!applyRecords(records.filter(r=>r!==record),true)){
    $('backupStatus').textContent='Silme işlemi gerçekleşmedi. Kayıtları kontrol et.';return;
   }
   $('backupStatus').textContent='Kayıt silindi.';$('msg').textContent='';
  };
  const share=document.createElement('button');share.className='quiet';share.textContent='Kütüphanede paylaş';
  share.onclick=()=>{
   try{sessionStorage.setItem('hendek.paylas',record.question)}catch{}
   location.href='../kutuphane/#ekle'
  };
  buttons.append(use,share,del);a.append(buttons);$('details').prepend(a)
 });
}
function route(){go(location.hash==='#kaynaklar'?2:location.hash==='#ayet'?1:0)}
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{go(Number(b.dataset.step));window.scrollTo(0,0)});
window.addEventListener('hashchange',route);
syncRecords();
route();
