// Nûru’l-uyûn, Dârü’l-Minhâc, 2. baskı, 1427/2006. Atölye nüshası, PDF 25 ve 46.
const tdv='https://islamansiklopedisi.org.tr/';
const diyanet='https://kuran.diyanet.gov.tr/tefsir/';
const ksu='https://quran.ksu.edu.sa/tafseer/tabary/';
const book='İbn Seyyidinnâs · Nûru’l-uyûn';
const passages=[
 {name:'Hicret',title:'Mekke’den Medine’ye',page:40,focus:0,
  tr:'Mekke’den Medine’ye hicret etti.',
  words:[
   ['هَاجَرَ','hicret etti','ه ج ر','Mâzi fiil · III. kalıp','Özne fiilde gizli “o” zamiridir.','هِجْرَة','hicret','مُهَاجِر','hicret eden'],
   ['مِنْ','-den','','Harf-i cer','Ayrılma yerini gösterir. Sonraki ismi mecrur yapar.'],
   ['مَكَّةَ','Mekke','م ك ك','Yer adı','مِنْ ile mecrur. Gayr-i munsarif olduğu için sonu fethalıdır.'],
   ['إِلَى','-e, doğru','','Harf-i cer','Hareketin nereye yöneldiğini bildirir.'],
   ['الْمَدِينَةِ','Medine','م د ن','Yer adı','إِلَى ile mecrur. Sondaki kesreye dikkat et.','مَدِينَة','şehir','مُدُن','şehirler']
  ]},
 {name:'Gazveler',title:'Üç gazvenin izi',page:41,focus:4,
  tr:'Bunların yedisinde savaştı. Bedir, Uhud ve Hendek…',
  words:[
   ['قَاتَلَ','savaştı','ق ت ل','Mâzi fiil · III. kalıp','Özne fiilde gizli “o” zamiridir.','قِتَال','savaşma','مُقَاتِل','savaşan'],
   ['مِنْهَا','bunlardan','','Harf-i cer ve zamir','هَا zamiri, önceki satırda sözü geçen gazvelere döner.'],
   ['فِي','içinde','','Harf-i cer','Sonraki sayıyı mecrur yapar.'],
   ['سَبْعٍ','yedi','س ب ع','Sayı adı','فِي ile mecrur. Burada sayılan şey gazvelerdir.','سَابِع','yedinci','سَبْعُون','yetmiş'],
   ['بَدْرٍ','Bedir','ب د ر','Yer adı','Yedi gazvenin adları sıralanıyor. İlk isim سَبْعٍ kelimesini açan bedeldir.'],
   ['وَأُحُدٍ','ve Uhud','أ ح د','Bağlaç ve yer adı','وَ ile Bedir’e bağlanan isim de mecrurdur.'],
   ['وَالْخَنْدَقِ','ve Hendek','خ ن د ق','Bağlaç ve isim','Sıralamaya katılan mecrur isim. Burada gazveyi adlandırır.','خَنْدَق','hendek','خَنَادِق','hendekler']
  ]},
 {name:'İbrâhim',title:'Medine’de bir doğum',page:82,focus:6,
  tr:'Hz. Peygamber’in (salât ve selâm ona olsun) Medine’de Mâriye’den İbrâhim adında bir oğlu doğdu ve vefat etti…',
  words:[
   ['وَوُلِدَ','ve doğdu','و ل د','Bağlaç ve mâzi fiil','Fiil edilgen yapıda. Doğan kişinin adı ileride geliyor.','وَلَد','çocuk','وِلَادَة','doğum'],
   ['لَهُ','onun','','Harf-i cer ve zamir','لِ harfi ve هُ zamiri birlikte Hz. Peygamber’e işaret eder.'],
   ['عَلَيْهِ','ona','','Harf-i cer ve zamir','Dua cümlesinin öne alınmış haberidir.'],
   ['الصَّلَاةُ','salât','ص ل و','İsim','Dua cümlesinin sona bırakılmış mübtedasıdır, merfûdur.'],
   ['وَالسَّلَامُ','ve selâm','س ل م','Bağlaç ve isim','الصَّلَاةُ kelimesine bağlanır ve merfûdur.','سَلَام','esenlik','سَلِيم','sağlam'],
   ['بِالْمَدِينَةِ','Medine’de','م د ن','Harf-i cer ve yer adı','بِـ doğumun yerini belirtir. İsim mecrurdur.','مَدِينَة','şehir','مُدُن','şehirler'],
   ['إِبْرَاهِيمُ','İbrâhim','','Özel isim','وُلِدَ fiilinin nâib-i fâilidir. Bu yüzden sonu ötrelidir.'],
   ['مِنْ','-den','','Harf-i cer','Bu bağlamda annenin adını cümleye bağlar.'],
   ['مَارِيَةَ','Mâriye','','Özel isim','مِنْ ile mecrur. Gayr-i munsarif bir ad olduğu için sonunda fetha var.'],
   ['وَمَاتَ','ve vefat etti','م و ت','Bağlaç ve mâzi fiil','Gizli özne İbrâhim’e döner. Burada vefat yaşı verilmedi.','مَوْت','ölüm','مَيِّت','ölü']
  ]}
];

const events=[
 ['Hicret','622','hicret','Tevbe 9/40','Tevbe-suresi/1275/40-ayet-tefsiri',
 'Bir mağarada iki kişiden ve Hz. Peygamber’in yol arkadaşına söylediği teselli sözünden bahsedilir.',
 'Tefsir, yol arkadaşının Hz. Ebû Bekir olduğunu açıklar. Adının âyet metninde geçip geçmediğini kontrol et.',
 'Mekke’den çıkışın ardından önce güneybatıdaki Sevr mağarasına gidildi. Yolculuk daha sonra Medine istikametinde sürdü.'],
 ['Bedir','624','bedir-gazvesi','Âl-i İmrân 3/123','Âl-i%20İmrân-suresi/416/123-ayet-tefsiri',
 'بِبَدْرٍ ifadesinde Bedir adı açıkça geçer. Âyet, müminlere Allah’ın yardımını hatırlatır.',
 'Tefsir, güç farkını asker sayısı ve savaş araçları üzerinden açıklar. Bunlar âyetin bağlamını anlamaya yardımcı olur.',
 'Medine’nin güneybatısındaki Bedir, Mekke ile Medine arasındaki yolun Suriye kervan yoluyla buluştuğu bir kasabaydı.'],
 ['Uhud','625','uhud-gazvesi','Âl-i İmrân 3/152','Âl-i%20İmrân-suresi/445/152-ayet-tefsiri',
 'Âyette anlaşmazlığa düşme ve verilen emre uymama anlatılır. Okçuların bulundukları tepenin adı burada geçmez.',
 'Tefsir, tartışmayı bazı okçuların görev yerlerinden ayrılma isteğiyle ilişkilendirir.',
 'Uhud, Medine’nin kuzeyindeki dağın adıdır. Okçuların bulunduğu Ayneyn ise onun karşısındaki tepedir.'],
 ['Hendek','627','hendek-gazvesi','Ahzâb 33/9','Ahzâb-suresi/3542/9-11-ayet-tefsiri',
 'Âyette rüzgâr ve müminlerin görmediği ordular anılır. Hendek kelimesini âyetin içinde bulabilir misin?',
 'Kur’an Yolu bu sahneyi Hendek diye de bilinen Ahzâb Gazvesi’yle ilişkilendirir. Taberî de Hendek gününü anan rivayetler aktarır.',
 'Medine savunması için kazılan hendek gazveye adını verir. Ahzâb adı ise kuşatma için bir araya gelen topluluklara işaret eder.']
];
const loc=[
 ['Mekke','Mecca, Saudi Arabia','Hicret yolculuğunun başladığı şehir.'],
 ['Sevr','Jabal Thawr, Mecca','Hz. Peygamber ve Hz. Ebû Bekir, Mekke’den ayrıldıktan sonra bu dağdaki mağarada kaldılar.'],
 ['Medine','Medina, Saudi Arabia','Hicretin varış noktası. Medine Vesikası’nda şehrin önceki adı Yesrib’i bulabilirsin.'],
 ['Bedir','Badr, Al Madinah, Saudi Arabia',events[1][7]],
 ['Uhud','Mount Uhud, Medina',events[2][7]],
 ['Hendek','Al Khandaq, Medina, Saudi Arabia',events[3][7]]
];

const schools=[
 ['Hanefî','Ağıt ve benzeri davranışlar eşlik etmediğinde sesli ağlama câiz görülür. Niyâha için kullanılan tahrîmen mekruh ifadesi yasak bildirir.'],
 ['Mâlikî','Ağıtsız ağlama ile sırf ağlamak için toplanma ayrı ele alınır. İkincisi mekruh görülür.'],
 ['Şâfiî','Nevevî, ölümden sonra ağıtsız ağlamayı bırakmayı daha uygun bulan çoğunluğun görüşü ile mekruh sayan görüşü ayırır.'],
 ['Hanbelî','Ağıt ve benzeri davranışların eşlik etmediği sesli ağlama câiz görülür.']
];
// Keep the author’s wording and related Qur’anic uses visibly separate.
const parallels={
 '0-0':['الْمُهَاجِرِينَ','Tevbe 9/100','9&verse=100','Müellif eylemi anlatır. Âyette aynı kökten, hicret edenleri belirten çoğul bir isim var.'],
 '1-0':['وَقَاتِلُوا','Bakara 2/190','2&verse=190','Pasajda geçmiş zaman, âyette çoğul emir görülür. Burada yalnızca fiilin çekimini karşılaştırıyoruz.'],
 '1-4':['بِبَدْرٍ','Âl-i İmrân 3/123','3&verse=123','Âyette aynı yer adı, başına بِـ harfi eklenerek kullanılır.'],
 '2-0':['وُلِدَ','Meryem 19/15','19&verse=15','Aynı fiil, farklı kişi. Âyet Hz. Yahyâ’dan söz eder. Satırdaki ilk vav ise bağlaçtır.'],
 '2-4':['وَسَلَامٌ','Meryem 19/15','19&verse=15','Âyette kelime belirsizdir. Pasajdaki kelimenin başında ise belirlilik takısı var.'],
 '2-9':['يَمُوتُ','Meryem 19/15','19&verse=15','Aynı kökten gelen iki fiili karşılaştır. Müellif mâzi, âyet muzâri kalıbını kullanıyor.']
};
const ref=(href,title)=>'<a class="ok-ref" target="_blank" rel="noopener noreferrer" href="'+href+'">'+title+' ↗</a>';
const ar=t=>'<bdi dir="rtl" lang="ar">'+t+'</bdi>';
const note=(label,t)=>'<div class="ok-note"><b>'+label+'</b><p>'+t+'</p></div>';
const chip=(key,i,t,on)=>'<button type="button" data-ok="'+key+'" data-i="'+i+'" aria-pressed="'+on+'">'+t+'</button>';

export function mountReader(el,api) {
 const slug=String(api.topic||'').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
 const pick=['bedir','uhud','hendek'].findIndex(t=>slug.includes(t));
 let pg=pick>=0?1:/ibrahim|hadis|fikih|mariye/.test(slug)?2:0;
 let wi=pg===1?4+pick:pg===0&&slug==='medine'?4:passages[pg].focus;
 let gloss=true,view=pg===2&&slug==='fikih'?1:0,school=0,place=0;
 const panel=sel=>el.querySelector('.ok-'+sel);
 const eventIndex=()=>pg===1?Math.max(1,wi-3):0;
 const topic=()=>pg===1?events[eventIndex()][0]:'Medine';
 const act=(a,label,ic)=>'<button type="button" data-ok="'+a+'">'+api.icon(ic)+label+'</button>';
 const visit=()=>api.visit('oku-'+passages[pg].page+'-'+wi);
 const render=()=>{
  const p=passages[pg];
  el.innerHTML='<section class="ok-reader">'+
  '<div class="ok-top"><h1>Satır arası <em>okuma</em></h1><div class="ok-menu">'+passages.map((q,i)=>chip('pg',i,q.name,pg===i)).join('')+'</div></div>'+
  '<div class="ok-cols"><div><article class="ok-paper"><div class="ok-meta"><span>'+book+'</span><b>s. '+p.page+'</b></div><h2>'+p.title+'</h2>'+
  '<div class="ok-act"><span>Bir kelimeye dokun.</span><button data-ok="gloss" aria-pressed="'+gloss+'" type="button">Anlamlar <span></span></button></div>'+
  '<div class="ok-text" dir="rtl"></div><p class="ok-tr">'+p.tr+'</p><div class="ok-focus" aria-live="polite"></div>'+
  '<details class="ok-source"><summary>Metnin kaynağı</summary><p>'+book+'. Dârü’l-Minhâc, 2. baskı, 1427/2006, s. '+p.page+'. Etkileşimli Siyer PDF’si, s. '+(pg===2?46:25)+'. Bu seçkide kısa alıntılar yer alır. Çeviri ve dil notları atölye için hazırlandı.</p></details>'+
  '</article></div><aside class="ok-more"></aside></div></section>';
  panel("reader").onclick=handle;
  refresh();
 };
 function refresh(){
  const p=passages[pg],w=p.words[wi];
  panel('text').innerHTML=p.words.map(([a,t],i)=>'<button type="button" data-ok="word" data-i="'+i+'" aria-pressed="'+(wi===i)+'" aria-label="'+a+(gloss?' · '+t:'')+'">'+ar(a)+(gloss?'<small dir="ltr">'+t+'</small>':'')+'</button>').join(' ')+(pg?' <span>…</span>':'');
  panel('tr').hidden=!gloss;
  panel('focus').innerHTML='<div class="ok-head">'+ar(w[0])+'<b>'+w[1]+'</b></div><div class="ok-morph">'+(w[2]?'<span>Kök '+ar(w[2])+'</span>':'')+'<strong>'+w[3]+'</strong></div><p>'+w[4]+'</p>'+
  (w[5]?'<div class="ok-family">Aynı kökten<span>'+ar(w[5])+' '+w[6]+'</span><span>'+ar(w[7])+' '+w[8]+'</span></div>':'');
  const parallel=parallels[pg+'-'+wi];
  if(parallel){
   const [term,verse,path,why]=parallel;
   panel('focus').insertAdjacentHTML('beforeend','<details class="ok-cross"><summary>Kur’an’da karşılaştır · '+verse+'</summary><p>'+ar(term)+' · '+why+'</p>'+ref('https://corpus.quran.com/wordbyword.jsp?chapter='+path,'Âyeti kelime kelime aç')+'</details>');
  }
  side();
 }

 function atlas(){
  const [city,query,text]=loc[place];

  return '<div class="ok-atlas" aria-label="Yerler arasındaki göreli konumlar">'+
  '<svg viewBox="0 0 320 205" preserveAspectRatio="none" aria-hidden="true"><path fill="#1b6472" d="M0 0h66L51 27l16 16-2 17 8 30 44 61 31 54H0Z"/><path fill="none" stroke="#64979e" d="M62 0L47 27l16 16-2 17 8 31 44 61 31 53M51 0L34 26l17 18-2 19 8 32 44 62 26 50"/><g stroke="#98ac9e" opacity=".48" fill="none"><path d="M260 0q-54 34-21 54t55 77M288 0q-62 32-30 52t50 69M311 0q-61 27-38 49t49 60M102 0l-3 21 9 6 6-27M89 0l3 27 19 14 18-45"/></g><path stroke="#f2cc87" d="M252 139L182 174Q114 147 133 113T182 70" fill="none" stroke-dasharray="5 4" stroke-width="2"/></svg>'+
  '<span>Kızıldeniz</span>'+loc.map((_,i)=>chip('place',i,loc[i][0],place===i)).join('')+'</div>'+
  '<small class="ok-caption">Şematik görünüm · Ölçekli değildir. Kesikli çizgi yolculuğun sırasını gösterir.</small>'+
  note(city,text)+ref('https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(query),'Günümüzdeki yeri')+
  ref(tdv+(place<3?'hicret':events[place-2][2]),'TDV · '+(place<3?'Hicret':city+' Gazvesi'));
 }
 function context(){
  if(pg===2){
   if(view===0)return note('İbrâhim kimdir?','Hz. Peygamber ile Mâriye’nin oğludur. Müellif, vefat yaşı hakkında satırın devamında farklı nakillere yer verir. Bu çeşitliliği tek bir sayıya indirgemeden oku.')+
    ref(tdv+'ibrahim--b-muhammed','TDV · İbrâhim')+
    note('İki ayrı olay','Buhârî 1303, Hz. Peygamber’in oğlu İbrâhim son nefeslerini verirken gözyaşı döktüğünü anlatır. Buhârî 1285’teki kabir başı sahnesi ise kızlarından birinin cenazesine aittir.')+
    ref('https://sunnah.com/bukhari:1303','Buhârî · 1303')+ref('https://sunnah.com/bukhari:1285','Buhârî · 1285');
   if(view===1)return note('Gözyaşı ile ağıt nasıl ayrılır?','Kuveyt Fıkıh Ansiklopedisi sessiz gözyaşı ile feryat ederek ağıt yakmayı ayrı ele alır. Sesli ama ağıtsız ağlama konusunda mezheplerin açıklamalarını karşılaştır.')+
    '<div class="ok-menu ok-schools">'+schools.map(([s],i)=>chip('school',i,s,i===school)).join('')+'</div>'+
    '<p>'+schools[school][1]+'</p>'+ref('https://scribetools.com/en/library/fiqh/الموسوعة-الفقهية-الكويتية/mfk08-47a1914b/text/0009','Kuveyt Fıkıh Ansiklopedisi · VIII, s. 172–173, §14')+
    ref('https://www.islamweb.net/ar/library/content/14/3174/البكاء-على-الميت','Nevevî · el-Mecmûʿ, V, s. 280–281')+
    '<small class="ok-caption">Bunlar kaynak okumaya yönelik kısa özetlerdir.</small>';
   return atlas()
  }
  if(view===1)return atlas();
  if(view===2){
   if(pg===0)return note('Yesrib’i kim savunacak?','Medine Vesikası’nın 44. maddesinde belgeye dahil olanların Yesrib’e saldıranlara karşı birbirlerine yardım edeceği yazılıdır. Şehir adını metinde bulup bugünkü adıyla eşleştir.')+
    ref(tdv+'medine-vesikasi','TDV · Medine Vesikası, md. 44')+
    note('Metin mi, değerlendirme mi?','Muhammed Hamîdullah’ın bu belgeyi tarihte tespit edilen ilk yazılı anayasa sayması, onun araştırmacı olarak yaptığı değerlendirmedir. Metnin kendi ifadesini ayrıca kontrol et.');
   return note('Yedi mi, sekiz mi?','Müellif bu satırda yedi der. Sayfanın ilk dipnotu nüsha farklarına ve Buhârî’de aktarılan sekiz sayısına dikkat çeker. Ana metni ve dipnotu ayrı ayrı not et.')+
    '<p class="ok-caption">Nûru’l-uyûn · s. 41, dipnot 1</p>'+
    note('Olayların sırası','Bir tarihe dokun. İlgili gazve ve âyet bağlantısı açılacak.')+
    '<div class="ok-years">'+events.map(([name,y],i)=>chip('year',i,'<small>'+y+'</small>'+name,false)).join('')+'</div>';
  }
  const e=events[eventIndex()];
  return '<div class="ok-event"><b>'+e[0]+'</b><span>'+e[1]+'</span></div>'+
   note(e[3]+' · Âyetin özeti',e[5])+note('Tefsirin eklediği bilgi',e[6])+
   ref(diyanet+e[4],'Kur’an Yolu · '+e[3])+(eventIndex()===3?ref(ksu+'sura33-aya9.html','Taberî · Ahzâb 33/9'):'')+
   ref(tdv+e[2],'TDV · '+e[0]+(pg?' Gazvesi':''));
 }
 function side(){
  const names=pg===2?['Rivayet','Fıkıh','Harita']:['Âyet ve tefsir','Harita',pg?'Tarih':'Vesika'];
  panel('more').innerHTML='<div class="ok-side"><h2>Metnin izinde</h2><div class="ok-tabs">'+names.map((s,i)=>chip('view',i,s,i===view)).join('')+'</div>'+
  (pg===1&&view===0?'<div class="ok-menu ok-pick">'+events.slice(1).map(([s],i)=>chip('event',i,s,i===eventIndex()-1)).join('')+'</div>':'')+
  '<div class="ok-context">'+context()+'</div></div>'+
  '<div class="ok-acts">'+act('ask','Yapay zekâyla incele','spark')+act('find','Öğrenci keşifleri','layers')+'</div>';
 }
 const focus=(key,i)=>el.querySelector('[data-ok="'+key+'"][data-i="'+i+'"]')?.focus({preventScroll:true});
 function choose(i){
  wi=i;
  if(pg===0){view=i===2||i===4?1:0;place=i===2?0:2}
  if(pg===1){
   if(i>=4){view=0;place=i-1}else if(i===3)view=2;
  }
  if(pg===2){view=i===5?2:i===9?1:0;place=2}
  refresh();visit()
 }
 function chapter(n,i){
  pg=n;wi=i??passages[n].focus;view=0;school=0;place=pg===2?2:pg===1?3:0;render();
 }
 function handle(e){
  const b=e.target.closest('[data-ok]');if(!b||!el.contains(b))return;
  const k=b.dataset.ok,i=Number(b.dataset.i);
  switch(k){
   case 'pg':chapter(i);break;
   case 'gloss':gloss=!gloss;b.setAttribute('aria-pressed',String(gloss));refresh();return;
   case 'word':choose(i);break;
   case 'view':view=i;side();api.visit('oku-tab-'+pg+'-'+view);break;
   case 'event':choose(i+4);break;
   case 'school':school=i;side();break;
   case 'place':place=i;side();api.visit('oku-yer-'+i);break;
   case 'year':
    chapter(i?1:0,i?i+3:0);panel('reader').scrollIntoView({block:'start'});return;
   case 'find':api.find(topic());return;
   case 'ask':{
    const p=passages[pg],word=p.words[wi][0];
    const exercise=pg===2?'Buhârî 1303 ile 1285’teki iki bağlamı ayır.':events[eventIndex()][3]+' ile '+events[eventIndex()][0]+' arasındaki bağlantıyı araştır. Âyette adı geçenleri tefsirin verdiği ayrıntılardan ayır.';
    api.prompt('Bir siyer okuma arkadaşı gibi davran. '+book+' (Dârü’l-Minhâc, 2006), s. '+p.page+' seçkisi\n'+p.words.map(w=>w[0]).join(' ')+'…\nBu satırdaki “'+word+'” kelimesini bağlamında açıkla. '+exercise+' Her iddianın dayanağını ayrı göster. Kaynağı açamıyorsan belirt, atıf uydurma. Sonunda kontrol etmem gereken bir soru sor.');return;
   }
  }
  focus(k,i)
 };
 if(pg===0&&wi===4){view=1;place=2}
 if(pg===1)place=wi-1;
 if(pg===2)place=2;
 render()
}
