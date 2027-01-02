// Educational summaries and fictional error samples. All questions are solved against the evidence shown.
const refs={
 kok:['Nûru’l-uyûn · s. 82','İbn Seyyidinnâs’ın eserinde İbrâhim’in doğumu anlatılırken وَوُلِدَ ifadesi geçer. İlk وَ, Türkçedeki “ve” bağlacıdır.','../bir-satir/'],
 meryem:['Meryem 19/15 · Kelime tahlili','Âyette doğumdan söz eden وُلِدَ fiilinin kökü و ل د harfleridir.','https://corpus.quran.com/wordmorphology.jsp?location=(19:15:4)'],
 ayet:['Ahzâb 33/9 · Âyet','Âyette رِيحًا kelimesiyle bir rüzgârdan ve insanların göremediği bir ordudan söz edilir. Olayın adı ve tarihi verilmez.','https://kuran.diyanet.gov.tr/tefsir/Ahz%C3%A2b-suresi/3542/9-11-ayet-tefsiri'],
 tefsir:['Kur’an Yolu · Ahzâb 33/9–11 tefsiri','Tefsir, bu bölümde anlatılan olayı Hendek adıyla da bilinen Ahzâb Savaşı ile ilişkilendirir.','https://kuran.diyanet.gov.tr/tefsir/Ahz%C3%A2b-suresi/3542/9-11-ayet-tefsiri'],
 hadis:['Buhârî · 1303','Enes b. Mâlik, İbrâhim son nefeslerini verirken Hz. Peygamber’in gözlerinin dolduğunu anlatır. Hz. Peygamber bu duyguyu merhametle açıklar.','https://sunnah.com/bukhari:1303'],
 kabir:['Buhârî · 1285','Enes b. Mâlik, Hz. Peygamber’i kızlarından birinin defni sırasında kabir başında gözyaşı dökerken gördüğünü aktarır.','https://sunnah.com/bukhari:1285'],
 uhud:['TDV İslâm Ansiklopedisi · Uhud Gazvesi','Uhud Gazvesi hicretin üçüncü yılında, 625’te yaşanmıştır.','https://islamansiklopedisi.org.tr/uhud-gazvesi'],
 hendek:['TDV İslâm Ansiklopedisi · Hendek Gazvesi','Hendek Gazvesi hicretin beşinci yılında, 627’de gerçekleşti. Adını Medine’yi savunmak için kazılan hendeklerden aldı.','https://islamansiklopedisi.org.tr/hendek-gazvesi'],
 bedir:['TDV İslâm Ansiklopedisi · Bedir Gazvesi','Bedir Gazvesi 624’te, hicretin ikinci yılında gerçekleşti.','https://islamansiklopedisi.org.tr/bedir-gazvesi'],
 yol:['Mustafa Fayda · Bedir Gazvesi','Bedir, Medine’nin güneybatısındaydı. Mekke ile Medine arasındaki yol burada Suriye’ye uzanan kervan yoluyla buluşuyordu. Konaklayan kervanlara verilen hizmetler kasaba halkına gelir sağlıyordu.','https://islamansiklopedisi.org.tr/bedir-gazvesi'],
 aglama:['TDV İslâm Ansiklopedisi · Ağlama','Madde, üzüntü ve gözyaşı ile isyanı andıran feryadı (nevha) ayrı ele alır. İlkini sakıncasız görürken ikincisinin yasaklandığını açıklar.','https://islamansiklopedisi.org.tr/aglama']
};
const ask=(q,options,correct,hint,why,other={})=>({q,options,correct,hint,why,...other});
const meaning=['Âyetin içeriği','Tefsirin açıklaması','Bu iki özette yok'];
const weight=['Kaynakta açıkça var','Bir yorum','Kanıt yetersiz','Kaynağa aykırı'];
const labelAI='Alıştırma için yazılmış yapay zekâ yanıtı. İçinde kasıtlı hatalar var.';
export const quests=[
 {
  id:'kok',topic:'Medine',title:'Kayıp kelimenin izinde',icon:'book',sub:'İki metinde aynı fiili bul.',field:'Arapça',min:2,sources:['kok','meryem'],
  prompt:'Nûru’l-uyûn’daki وَوُلِدَ ile Meryem 19/15’teki وُلِدَ biçimlerini karşılaştırmak istiyorum. Bana bağlaç ve kök ayrımı hakkında tek bir ipucu ver. Yanıtımı bekle.',
  steps:[
   ask('“Doğdu” anlamındaki kelimeye dokun.',['وَسَلَامٌ','عَلَيْهِ','يَوْمَ','وُلِدَ'],3,'Kitaptaki وَوُلِدَ sözünün başından yalnızca ilk وَ bağlacını kaldır.','وُلِدَ iki metinde de “doğdu” anlamındadır. Aynı sözcüğü bulduk. Anlatılan kişilerin aynı olduğu sonucuna varamayız.',{mode:'arabic',caption:'Meryem 19/15 · İlk dört kelime'}),
   ask('وَوُلِدَ ifadesinde hangi üç harf köke aittir?',['وَ وُ لِ','و ل د','ل د د'],1,'İlk vav bir bağlaç. İkinci vav fiilin ilk harfidir.','Kök و ل د. Başındaki bağlacı ayırdığında geriye وُلِدَ kalır. Harekeler kökün harf sayısını değiştirmez.',{mode:'root'})
  ]
 },
 {
  id:'ayet',topic:'Hendek',title:'Âyetin izinde',icon:'layers',sub:'Rüzgârın izini iki kaynakta sür.',field:'Tefsir',min:3,sources:['ayet','tefsir'],
  prompt:'Ahzâb 33/9’u ve Kur’an Yolu’nun Ahzâb 9–11 tefsirini karşılaştıracağım. Mealdeki ifadeyle tefsirdeki tarihsel bilgiyi ayırmama yardım eden iki kontrol sorusu sor. Alıntı uydurma.',
  steps:[
   ask('Bu bilgi hangi katmanda yer alıyor?',meaning,0,'Âyetteki رِيحًا kelimesinin anlamına bak.','Rüzgâr âyetin içeriğinde bulunur. Türkçe ifade anlamı kısaca aktarır.',{claim:'Bir rüzgâr gönderildi.'}),
   ask('Bu bağlantıyı nereden öğreniyoruz?',meaning,1,'Olayın adına hangi kaynakta rastlıyorsun?','Kur’an Yolu bu âyetleri Hendek Gazvesi ile ilişkilendirir. Dokuzuncu âyetin lafzında “Hendek” adı geçmez.',{claim:'Bu olay Hendek Gazvesi ile ilgilidir.'}),
   ask('Bu ayrıntının dayanağı nerede?',meaning,2,'Yalnız bu iki özeti kullan. Bir bilginin kaynakta olmaması, yanlış olduğunu gösterir mi?','Özetlerde süre bilgisi yok. İddia için ek bir dayanak istemelisin.',{claim:'Rüzgârın kaç saat estiği biliniyor.'})
  ]
 },
 {
  id:'rivayet',topic:'Medine',title:'Rivayetin peşinde',icon:'search',sub:'İki benzer anlatıyı birbirinden ayır.',field:'Hadis',min:2,sources:['hadis','kabir'],
  prompt:'Buhârî 1303 ile 1285’i râvi, olayın geçtiği an ve hakkında konuşulan kişi açısından karşılaştırmak istiyorum. Metinleri benden iste. Sadece gönderdiğim metinlere dayanarak iki rivayeti ayırmama yardım et.',
  steps:[
   ask('Kabir başındaki sahne hangi rivayette?', ['Buhârî 1303','Buhârî 1285','Her ikisinde de'],1,'“Son nefesler” ve “defin” ifadelerinin farklı zamanlara işaret ettiğini düşün.','1285’te Hz. Peygamber’in kızlarından birinin defni anlatılır. İbrâhim’in son anları ise 1303’te yer alır.'),
   ask('İki rivayeti aynı olay sanmamıza hangi ayrıntılar yol açabilir?', ['Her iki olayın da kabir başında geçmesi','İkisinde de İbrâhim’den söz edilmesi','Râvinin aynı kişi olması ve gözyaşı anlatımı'],2,'Enes b. Mâlik hangi anlatıda yer alıyor?','İkisini de Enes b. Mâlik aktarır. Gözyaşı iki anlatıda da geçer. Kişi ve zaman ayrıntıları ise farklıdır.')
  ]
 },
 {
  id:'tarih',topic:'Bedir',title:'Tarihin tanıkları',icon:'history',sub:'Üç gazveyi zaman çizgisine yerleştir.',field:'Siyer',min:2,sources:['uhud','hendek','bedir'],
  prompt:'Bedir, Uhud ve Hendek gazvelerini TDV İslâm Ansiklopedisi maddelerinin girişlerinden inceleyeceğim. Tarihleri vermeden hicrî ve miladî yılları kontrol edebileceğim kısa bir çalışma planı hazırla.',
  steps:[
   ask('Gazvelere en eskiden en yeniye doğru dokun.',['Uhud','Hendek','Bedir'],[2,0,1],'İlk sıraya hicretin ikinci yılında gerçekleşeni koy.','Bedir 624, Uhud 625, Hendek 627. Sıralama ile aradaki zamanın uzunluğu ayrı bilgilerdir.',{mode:'timeline'}),
   ask('Hangi ikilinin miladî yılları arasında iki yıl fark var?', ['Bedir ile Hendek','Uhud ile Hendek','Bedir ile Uhud'],1,'Başlıklardaki yıl sayılarını karşılaştır.','627 ile 625 arasındaki fark iki. Bu hesap olaylar arasında tam 24 ay geçtiğini göstermez.',{claim:'624 Bedir  ·  625 Uhud  ·  627 Hendek'})
  ]
 },
 {
  id:'mekan',topic:'Bedir',title:'Mekânın hafızası',icon:'compass',sub:'Pusulayla Bedir’i bul, yolları oku.',field:'Coğrafya',min:2,sources:['yol'],
  prompt:'Bir kasabanın kervan yollarının kesişiminde olması yerel geçimi nasıl etkilemiş olabilir? Bir hipotez ve onu bir tarih kaynağında sınayacak bir soru öner. Varsayımını olgu gibi sunma.',
  steps:[
   ask('Medine’den Bedir’e hangi yönde ilerlersin?',['Kuzeybatı','Kuzeydoğu','Güneybatı','Güneydoğu'],2,'Kuzey üstte. Güneye in, batıya yönel.','Bedir, Medine’nin güneybatısında yer alır. Pusula yalnızca yön gösterir.',{mode:'compass'}),
   ask('Yolların kesişmesiyle geçim arasındaki bağı hangi bulgu destekliyor?', ['Konaklayan kervanlara ücretle hizmet verilmesi','Gazvenin miladî 624 yılında gerçekleşmesi','Kasabanın Medine’nin güneybatısında yer alması'],0,'Soruda hem yolculuk hem gelirle ilgili bir kanıt aranıyor.','Bedir’e uğrayan kervanların aldığı hizmet, yerel halkın gelir kaynaklarından biriydi.')
  ]
 },
 {
  id:'hukum',topic:'Medine',title:'Hükmün kaynağı',icon:'shield',sub:'Bir olaydan ne kadar sonuç çıkarılır?',field:'Fıkıh',min:2,sources:['hadis','aglama'],
  prompt:'Buhârî 1303 ve TDV’nin Ağlama maddesinden kısa pasajlar paylaşacağım. Fetva vermeden hangi cümlenin olay aktarımı, hangisinin kavramsal açıklama olduğunu bulmam için iki soru sor.',
  steps:[
   ask('Gözyaşı ile nevha arasındaki ayrımı hangi kaynak açıkça kuruyor?', ['Buhârî 1303 özeti','TDV’nin Ağlama maddesi'],1,'Özetlerden birinde bir olay, diğerinde iki davranış türü var.','TDV maddesi bu kavramları karşılaştırır. Rivayet özeti ise İbrâhim’in son anlarında yaşananları aktarır.'),
   ask('Kaynakların sınırını hangi not koruyor?', ['Bir rivayetten bütün yas biçimlerine tek hüküm çıkarırım.','Her mezhebin aynı ifadeyi kullandığı kesinleşti.','Gözyaşı ve feryat ayrı ele alınır. Mezhep ayrıntıları için ek kaynak gerekir.'],2,'İki kısa metin, bütün mezheplerin görüşlerini karşılaştırıyor mu?','Sadece okuduğumuz metinlerdeki ayrımı kaydedebiliriz. Farklı görüşleri karşılaştırmak için ilgili fıkıh eserlerine başvurulur.')
  ]
 },
 {
  id:'hata',topic:'Hendek',title:'Yapay zekânın hatasını bul',icon:'spark',sub:'Dört iddiayı incele, kanıtınla düzelt.',field:'Kaynak denetimi',min:4,sources:['ayet','tefsir','hendek'],
  prompt:'Bir yapay zekâ cevabını denetlemek istiyorum. Önce benden metni ve üç kaynak özetini iste. Cevabı iddialara böl. Her iddia için bana metinde açıkça var mı, yorum mu, kanıt yetersiz mi, kaynakla çelişiyor mu diye sor. Dayanağımla cevap vermeden değerlendirmeyi söyleme.',
  steps:[
   ask('İlk cümleyi nasıl değerlendirirsin?',weight,0,'Dokuzuncu âyetteki rüzgâr ifadesini ara.','Bu ayrıntı Ahzâb 33/9’da açıkça yer alır.',{claim:'Âyette rüzgârdan söz edilir.'}),
   ask('İkinci cümleye hangi etiketi verirsin?',weight,1,'“Bana göre” sözü ve ders çıkarma biçimi neye işaret ediyor?','Bu, okurun çıkardığı kişisel bir ders. Kaynağın ifadesi olarak aktarılamaz.',{claim:'Bana göre bu olay birlikte hareket etmenin değerini hatırlatıyor.'}),
   ask('Bu sayıyı doğrulayabilir misin?',weight,2,'Elindeki özetlerde tam süre veriliyor mu? Süreye aykırı açık bilgi var mı?','Üç özet de tam süre hakkında sessiz. Sayı alıştırma için uyduruldu. Ek kanıt olmadan kullanma.',{claim:'Rüzgâr tam 13 saat esti.'}),
   ask('Son cümledeki yılı değerlendir.',weight,3,'TDV maddesindeki yılı cümleyle karşılaştır.','Burada doğrudan tarih çelişkisi var. Son adımda düzeltmeni hangi belgeye dayandıracağını seç.',{claim:'Hendek Gazvesi 624 yılında gerçekleşti.'}),
   ask('Düzeltmeni hangi gerekçeyle savunursun?', ['Âyetin dokuzuncu sırada olması yılı gösteriyor.','TDV’nin Hendek Gazvesi maddesi olayı 627’ye tarihlendiriyor.','Tefsir Hendek’ten söz ediyor, o hâlde tam süreyi de biliyoruz.'],1,'Tarih belirten kaynağı bul.','Ahzâb 33/9 rüzgârdan söz eder. Kur’an Yolu olayı Hendek ile ilişkilendirir. TDV olayı 627’ye tarihlendirir. Verilen özetlerden rüzgârın süresini çıkaramayız.')
  ]
 }
];

export function mountQuests(el,api){
 el.innerHTML='<section class="gx" aria-label="Araştırma görevleri"></section>';
 const box=el.firstElementChild,icon=api.icon,done=new Set(api.done),num=n=>String(n).padStart(2,'0');
 let quest,step,clear=false,trail=[],mistake=false,proof=false,attempted=0;
 const btn=(action,inside,cls='')=>'<button type="button" data-gx="'+action+'" class="gx-'+cls+'">'+inside+'</button>';
 const nextQuest=start=>quests.slice(start).concat(quests.slice(0,start)).find(q=>!done.has(q.id));
 const focus=(scroll=true)=>{
  const head=box.querySelector('h2');head.tabIndex=-1;head.focus({preventScroll:true});
  if(scroll)box.scrollIntoView({block:'start'});
 };
 function home(scroll=true){
  const count=quests.filter(q=>done.has(q.id)).length,next=nextQuest(0);
  box.innerHTML='<div class="gx-head"><div><span class="gx-eyebrow">İlim dedektifleri</span><h2>Görevlerim</h2><p>Bir görev seç, kanıtları incele ve kararını ver.</p></div><div class="gx-count">'+icon('award')+'<b>'+count+' / 7</b> tamamlandı</div></div>'+
   '<div class="gx-journey">'+quests.map((q,n)=>{
    const ok=done.has(q.id),first=q===next;
    return btn('open-'+n,'<span class="gx-stamp">'+icon(ok?'check':q.icon)+'</span><span class="gx-label"><small>'+num(n+1)+' · '+q.field+'</small><strong>'+q.title+'</strong><span>'+q.sub+'</span></span><span class="gx-go">'+(ok?'Tekrar et':q.min+' dk')+icon('chevron')+'</span>','card'+(first?' gx-next':'')+(ok?' gx-done':'')+(q.id==='hata'?' gx-final':''))
   }).join('')+'</div><div class="gx-after"><a class="gx-note-link" href="#gorev/karar">'+icon('book')+' Kanıt notum · İpucusuz tur '+icon('arrow')+'</a>'+btn('profile',icon('award')+' Puan ve rozetlerim','ghost')+'</div>';
  if(scroll)focus()
 }
 function open(n,scroll=true){
  quest=quests[n];step=0;trail=[];clear=mistake=proof=false;attempted=0;
  show();if(scroll)focus()
 }
 function evidence(){
  return '<details class="gx-proof" '+(proof?'open':'')+'><summary>'+icon('book')+' Kanıtları incele <small>'+quest.sources.length+' kaynak</small>'+icon('chevron')+'</summary>'+
   quest.sources.map(k=>{const [name,summary,href]=refs[k];return '<div><a href="'+href+'" target="_blank" rel="noopener noreferrer">'+name+icon('link')+'</a><p>'+summary+'</p></div>'}).join('')+'<small>Metinler eğitim amacıyla özetlenmiştir. Başlığa dokunarak kaynağa git.</small></details>'
 }
 function show(){
  const s=quest.steps[step],max=quest.steps.length,seq=s.mode==='timeline';
  const option=(t,i)=>{
   const rank=trail.indexOf(i);
   let glyph=s.mode==='compass'?'<i>'+['↖','↗','↙','↘'][i]+'</i>':(s.mode==='arabic'||s.mode==='root')?'':'<i>'+(rank>=0?rank+1:seq?'·':'ABCD'[i])+'</i>';
   return '<button type="button" data-gx="pick-'+i+'" class="gx-opt'+(rank>=0?' gx-selected':'')+'" '+(clear?'disabled':'')+'>'+glyph+'<span>'+t+'</span>'+(clear&&rank>=0?icon('check'):'')+'</button>'
  };
  box.innerHTML='<div class="gx-controls">'+btn('home','← Tüm görevler','ghost')+'<span>'+quest.field+' · '+(step+1)+' / '+max+'</span></div>'+
   '<div class="gx-steps" aria-hidden="true">'+quest.steps.map((_,i)=>'<i class="'+(i<step||i===step&&clear?'gx-complete':i===step?'gx-current':'')+'"></i>').join('')+'</div>'+
   '<div class="gx-board"><aside><div class="gx-heading"><span class="gx-stamp">'+icon(quest.icon)+'</span><h2>'+quest.title+'</h2></div>'+evidence()+'</aside>'+
   '<div class="gx-paper">'+(quest.id==='hata'&&s.claim?'<p class="gx-alert">'+labelAI+'</p>':'')+
   (s.claim?'<blockquote>'+s.claim+'</blockquote>':'')+'<h3 tabindex="-1">'+s.q+'</h3>'+
   (s.caption?'<p class="gx-caption">'+s.caption+'</p>':'')+
   (s.mode==='compass'?'<div class="gx-north">↑ Kuzey &nbsp; · &nbsp; Başlangıç noktası <b>Medine</b></div>':'')+
   '<div class="gx-options gx-'+(s.mode||'plain')+'" '+(s.mode==='arabic'||s.mode==='root'?'lang="ar" dir="rtl"':'')+'>'+s.options.map(option).join('')+'</div>'+
   (seq?'<div class="gx-track">'+[0,1,2].map(i=>'<span>'+(s.options[trail[i]]||i+1+'. olay')+'</span>').join(' → ')+'</div>':'')+
   '<div role="status" aria-live="polite" class="gx-feedback"></div>'+
   '<div class="gx-tools">'+btn('hint',icon('search')+' İpucu','ghost')+btn('ai',icon('spark')+' Yapay zekâ ile dene','ghost')+'</div></div></div>';
  box.querySelector('details').ontoggle=e=>{proof=e.target.open};
  if(clear)feedback(true);
 }
 function reveal(){
  const f=box.querySelector('.gx-feedback');
  f.innerHTML='<p>'+quest.steps[step].hint+'</p>';
  f.scrollIntoView({block:'nearest'});
 }
 function feedback(correct){
  const s=quest.steps[step],f=box.querySelector('.gx-feedback');
  f.classList.toggle('gx-success',correct);
  const seq=s.mode==='timeline';
  f.innerHTML=correct?'<b>'+icon('check')+' Kanıtla eşleşti</b><p>'+s.why+'</p>'+btn('next',(step+1<quest.steps.length?'Sonraki adım':'Görevi tamamla')+icon('arrow'),'primary'):'<b>'+(seq?'Sırayı yeniden kur.':'Kanıtı tekrar kontrol et.')+'</b><p>'+s.hint+'</p>'+btn('proof',icon('book')+' Kanıtları aç','ghost');
  if(correct){box.querySelector('.gx-tools').hidden=true;f.querySelector('button').focus({preventScroll:true})}
  f.scrollIntoView({block:'nearest'})
 }
 function choose(i){
  if(clear)return;
  const s=quest.steps[step],seq=s.mode==='timeline';
  if(seq){
   if(trail.includes(i)){trail.splice(trail.indexOf(i),1);show();return}
   trail.push(i);
   if(trail.length<s.options.length){show();return}
  }
  const ok=seq?trail.every((v,j)=>v===s.correct[j]):s.correct===i;
  if(!ok){
   if(!mistake)attempted++;
   mistake=true;
   if(seq){trail=[];show()}
   else{
    box.querySelectorAll('.gx-opt').forEach((b,j)=>b.classList.toggle('gx-miss',j===i))
   }
   feedback(false);return
  }
  if(!seq)trail=[i];
  clear=true;show()
 }
 function finish(){
  const points=api.complete(quest.id);done.add(quest.id);
  const next=nextQuest(quests.indexOf(quest)+1);
  box.innerHTML='<div class="gx-end"><span class="gx-stamp">'+icon('award')+'</span><span class="gx-eyebrow">'+(next?'Görev tamamlandı':'Yedi görevi tamamladın')+'</span><h2>'+quest.title+'</h2>'+
   '<p>'+(points>0?'<b>+'+points+' puan</b> · ':'Tekrar turu · ')+quest.steps.length+' adımın tamamını çözdün.</p>'+
   '<p class="gx-result">'+(attempted?attempted+' adımda cevabını değiştirdin.':'Her adımda ilk denemende doğru cevabı buldun.')+'</p>'+
   (quest.id==='hata'?'<div class="gx-invite"><span class="gx-eyebrow">İpucusuz tur · 3 dakika</span><h3>Bu kez kanıtı sen göster.</h3><p>Bedir üzerine üç yargıyı incele. Birini dayanağıyla yazıp telefonunda sakla.</p><a class="gx-primary" href="#gorev/karar">Kanıt notumu aç '+icon('arrow')+'</a></div>':'')+
   (next?btn('open-'+quests.indexOf(next),'Sıradaki görev'+icon('arrow'),quest.id==='hata'?'ghost':'primary'):btn('profile',icon('award')+' Rozetlerimi gör',quest.id==='hata'?'ghost':'primary'))+
   '<div class="gx-tools">'+btn('home','Tüm görevler','ghost')+btn('library',icon('book')+' Kaynakları keşfet','ghost')+'</div></div>';
  focus()
 }
 box.onclick=e=>{
  const b=e.target.closest('[data-gx]');if(!b||b.disabled)return;
  const [act,n]=b.dataset.gx.split('-');
  if(act==='open')open(+n);
  if(act==='home')home();
  if(act==='hint')reveal();
  if(act==='ai')api.prompt(quest.prompt);
  if(act==='pick')choose(+n);
  if(act==='profile')api.go('profil');
  if(act==='library')api.find(quest.topic);
  if(act==='proof'){
   proof=true;const d=box.querySelector('details');d.open=true;d.querySelector('summary').focus({preventScroll:true});d.scrollIntoView({block:'start'})
  }
  if(act==='next'&&clear){
   if(step===quest.steps.length-1){clear=false;finish();return}
   step++;trail=[];clear=mistake=proof=false;show();
   box.querySelector('h3').focus({preventScroll:true});box.scrollIntoView({block:'start'})
  }
 };
 if(api.target==='karar'){mountDecision(box,api);return}
 const index=quests.findIndex(q=>q.id===api.target);
 if(index>=0)open(index,false);else home(false)
}


// An independent transfer task. The existing seven-quest counter and live
// attendance never receive these answers, evidence choices or personal notes.
const decisionKey='hatirla.nur.karar.bedir.v1';
const labels=['Destekliyor','Çelişiyor','Yetmiyor'];
const claims=[
 ['Bedir, Medine’nin kuzeydoğusundaydı.',1,'İlk satırda güneybatı yazıyor. İki yön birbiriyle çelişiyor.'],
 ['Bedir halkının tek geliri kervanlara verilen hizmetlerdi.',2,'Üçüncü satır bir gelir kaynağı gösteriyor. “Tek” diyebilmek için diğer gelirleri de araştırmak gerekir.'],
 ['Mekke ile Medine arasındaki yol Bedir’de Suriye yönündeki kervan yoluyla birleşiyordu.',0,'İkinci satır iki yolun Bedir’de buluştuğunu söylüyor.']
];
const passage=refs.yol[1].match(/[^.]+\./g).map(s=>s.trim());
const linesByClaim=[0,2,1];
const blank=()=>({stage:1,answers:[-1,-1,-1],claim:0,line:-1,sentence:'',reason:''});
const validIndex=v=>Number.isInteger(v)&&v>=0&&v<3;
function loadDecision(){
 try{
  const data=JSON.parse(localStorage.getItem(decisionKey));
  if(data&&[1,2,3].includes(data.stage)&&Array.isArray(data.answers)&&data.answers.length===3&&
    data.answers.every(a=>validIndex(a)||(data.stage===1&&a===-1))&&validIndex(data.claim)&&
    (validIndex(data.line)||(data.stage<3&&data.line===-1))&&
    [data.sentence,data.reason].every(v=>typeof v==='string'&&v.length<=500))return data;
 }catch{}
 return blank()
}
function mountDecision(box,api){
 let d=loadDecision();
 const el=name=>box.querySelector('.gx-'+name);
 const link='<a class="gx-original" href="'+refs.yol[2]+'" target="_blank" rel="noopener noreferrer">TDV · Bedir Gazvesi '+api.icon('link')+'</a>';
 function save(){
  const state=el('state');
  try{
   localStorage.setItem(decisionKey,JSON.stringify(d));
   const txt=d.stage===3?'Notun bu tarayıcıda kayıtlı.':'Taslağın bu tarayıcıda saklanıyor.';
   if(state.textContent!==txt)state.textContent=txt;
  }catch{
   state.textContent='Bu tarayıcı notu saklayamadı. Ayrılmadan önce notunu kopyala.';
  }
 }
 function note(){
  return ['Nûru’l-uyûn fî telhîsi sîreti’l-emîni’l-me’mûn · Kanıt notum','İlk yargı — '+claims[d.claim][0],'İlk kararım — '+labels[d.answers[d.claim]],
   'Dayanağım — '+(d.line+1)+'. satır · '+passage[d.line],'Cümlem — '+d.sentence,'Gerekçem — '+d.reason,
   'Kaynak — '+refs.yol[0]+' · Atölye özeti',refs.yol[2]].join('\n\n')
 }
 function render(focus=true){
  box.innerHTML='<div class="gx-controls"><a href="#gorev">← Tüm görevler</a><span>İpucusuz tur · '+d.stage+' / 3</span></div>'+
   '<div class="gx-steps" aria-hidden="true">'+[1,2,3].map(n=>'<i class="'+(d.stage>=n?'gx-complete':'')+'"></i>').join('')+'</div>'+
   '<div class="gx-board gx-decision"><aside><div class="gx-heading"><span class="gx-stamp">'+api.icon('book')+'</span><h2 tabindex="-1">Kanıt notum</h2></div>'+
   '<section class="gx-passage"><span class="gx-eyebrow">Bedir · Atölye özeti</span>'+
   passage.map((line,i)=>'<p><b>'+(i+1)+'</b>'+line+'</p>').join('')+link+'</section>'+
   '<small class="gx-local">Satır numaraları bu özete ait. Cevapların paylaşılmaz ve oyun puanını etkilemez. Kişisel bilgi yazma.</small></aside>'+
   '<div class="gx-paper"><div class="gx-work"></div><p class="gx-state" role="status"></p></div></div>';
  if(d.stage===1)decide();else if(d.stage===2)write();else compare();
  save();
  if(focus){
   el('work').querySelector('h3').focus({preventScroll:true});
   el('paper').scrollIntoView({block:'start'});
  }
 }
 function decide(){
  el('work').innerHTML='<h3 tabindex="-1">Özet bu yargıları destekliyor mu?</h3><p>Yalnızca üç satıra bakarak karar ver. Yargılar alıştırma için yazıldı.</p>'+
   claims.map(([line],i)=>'<fieldset><legend>'+(i+1)+'. '+line+'</legend><div class="gx-judges">'+
    labels.map((s,n)=>'<button type="button" data-claim="'+i+'" value="'+n+'" aria-pressed="'+(d.answers[i]===n)+'">'+s+'</button>').join('')+
    '</div></fieldset>').join('')+'<button type="button" class="gx-primary gx-freeze"></button>';
  const update=()=>{
   const count=d.answers.filter(validIndex).length;
   el('freeze').disabled=count!==3;
   el('freeze').textContent=count===3?'Kararlarımı kaydet ve yazıya geç':'Kararların · '+count+' / 3';
  };
  update();
  el('work').onclick=e=>{
   const b=e.target.closest('[data-claim]');if(!b)return;
   d.answers[+b.dataset.claim]=+b.value;
   for(const other of b.parentElement.querySelectorAll('button'))other.setAttribute('aria-pressed',String(other===b));
   save();update();
  };
  el('freeze').onclick=()=>{d.stage=2;render()};
 }
 function write(){
  el('work').innerHTML='<h3 tabindex="-1">Bir cümleyi savun ya da düzelt</h3><p>Yargılardan birini seç. Görüşünü hangi satıra dayandırdığını kendi sözlerinle yaz.</p>'+
   '<form><label>Üzerinde çalışacağım yargı<select name="claim">'+
   ['Bedir’in konumu','Halkın gelirleri','Kervan yolları'].map((s,i)=>'<option value="'+i+'">'+(i+1)+' · '+s+'</option>').join('')+'</select></label>'+
   '<blockquote class="gx-claim"></blockquote><p class="gx-first"></p>'+
   '<fieldset><legend>Dayanağım</legend><div class="gx-lines">'+passage.map((text,n)=>
    '<label><input name="line" type="radio" value="'+n+'" required '+(d.line===n?'checked':'')+'><span>'+ (n+1)+'. '+text+'</span></label>').join('')+
   '</div></fieldset><label>Cümlem<textarea name="sentence" dir="auto" rows="2" maxlength="500" required placeholder="Kaynağa dayanarak söyleyebileceğim…"></textarea></label>'+
   '<label>Gerekçem<textarea name="reason" dir="auto" rows="2" maxlength="500" required placeholder="Bu ifadeyi korudum veya değiştirdim, çünkü…"></textarea></label>'+
   '<button type="submit" class="gx-primary">Notumu kaydet ve karşılaştır</button></form>';
  const form=box.querySelector('form'),fields=form.elements;
  const showClaim=()=>{
   el('claim').textContent=claims[d.claim][0];
   el('first').textContent='İlk kararım · '+labels[d.answers[d.claim]];
  };
  fields.claim.value=String(d.claim);fields.sentence.value=d.sentence;fields.reason.value=d.reason;showClaim();
  form.oninput=()=>{
   d.claim=+fields.claim.value;showClaim();
   d.line=fields.line.value===''?-1:+fields.line.value;
   for(const name of ['sentence','reason']){
    d[name]=fields[name].value;
    fields[name].setCustomValidity(d[name].trim()?'':'Kendi cümleni yaz.');
   }
   save();
  };
  form.onsubmit=e=>{
   e.preventDefault();form.oninput();
   if(!form.reportValidity()||!validIndex(d.line))return;
   d.stage=3;render();
  };
 }
 function compare(){
  const count=claims.filter(([,key],i)=>d.answers[i]===key).length;
  const support=linesByClaim[d.claim];
  el('work').innerHTML='<h3 tabindex="-1">İlk kararlarını karşılaştır</h3><p>Örnekle örtüşen kararların <b>'+count+' / 3</b>. Cümleni ve gerekçeni bir arkadaşınla birlikte değerlendir.</p>'+
   claims.map(([line,key,why],i)=>'<div class="gx-checkline"><small class="'+(d.answers[i]===key?'gx-match':'gx-review')+'">'+(i+1)+' · Kararın “'+labels[d.answers[i]]+'”'+
    (d.answers[i]===key?' · Uyumlu':' → “'+labels[key]+'”')+'</small><strong>'+line+'</strong><p>'+why+'</p></div>').join('')+
   '<div class="gx-mynote"><small class="gx-eyebrow">Benim notum</small><h3 dir="auto"></h3><p dir="auto"></p><small></small></div>'+
   (d.line===support?'<p class="gx-review-note">Seçtiğin satır örnektekiyle aynı. Bu satır cümlendeki her ayrıntıyı destekliyor mu?</p>':
    '<p class="gx-review-note">Sen '+(d.line+1)+'. satırı seçtin. Örnek değerlendirme '+(support+1)+'. satıra dayanıyor. İki satırı yeniden oku. Hangisi kararını daha iyi açıklıyor?</p>')+
   '<button type="button" class="gx-primary gx-copy">Kanıt notumu kopyala</button><div class="gx-clipboard" role="status"></div>'+
   '<div class="gx-tools"><button type="button" class="gx-ghost gx-edit">Notu düzenle</button><button type="button" class="gx-ghost gx-discard">Sil ve yeniden dene</button></div>';
  el('mynote').querySelector('h3').textContent=d.sentence;
  el('mynote').querySelector('p').textContent=d.reason;
  el('mynote').lastElementChild.textContent='Dayanağım · '+(d.line+1)+'. satır · '+passage[d.line];
  el('edit').onclick=()=>{d.stage=2;render()};
  el('discard').onclick=()=>{
   if(!window.confirm('Bu turdaki notun ve kararların silinsin mi? İstersen önce kopyalayabilirsin.'))return;
   d=blank();render(false);box.scrollIntoView({block:'start'});box.querySelector('h2').focus({preventScroll:true})
  };
  el('copy').onclick=async()=>{
   const dest=el('clipboard'),text=note();
   try{await navigator.clipboard.writeText(text);dest.textContent='Notun ve kaynak bağlantın kopyalandı.'}
   catch{
    dest.innerHTML='<label>Metni seçip kopyala<textarea readonly rows="5"></textarea></label>';
    const field=dest.querySelector('textarea');field.value=text;field.focus();field.select()
   }
  };
 }
 render(false)
}
