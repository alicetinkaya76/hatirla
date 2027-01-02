const layers=[
 ['Âyetin özeti','Ahzâb 33/9’da bir rüzgâr ve insanların göremediği kuvvetler anılır.'],
 ['Tefsirin özeti','Kur’an Yolu, Ahzâb 33/9–11’de anlatılan olayı Hendek adıyla da bilinen Ahzâb Savaşı ile ilişkilendirir.']
];
const url='https://kuran.diyanet.gov.tr/tefsir/Ahz%C3%A2b-suresi/3542/9-11-ayet-tefsiri';
const scenes=['','model','incele','cikis'];
const labels=['İlk tahmin','Modelle dene','Sına','Yeni metin'];
const verdicts=['Destekliyor','Çelişiyor','Yetersiz'];
const rows=[
 ['Notunu toplantıda teslim eden altı öğrenci kitabı o gün bitirdi.',2,'İki satır da notların teslim zamanını anlatıyor. Kitabın ne zaman bittiği için başka bilgi gerekiyor.'],
 ['Katılımcıların yarısından fazlası notunu toplantıdan önce teslim etti.',0,'İlk satırda 18 kişiden 12’si var. Yarısı 9 kişi olacaktı.'],
 ['18 öğrencinin tamamı notunu toplantıdan önce teslim etti.',1,'İkinci satır, altı öğrencinin notu toplantı sırasında teslim ettiğini söylüyor.']
];
const key='atolye.defter.v1';
let backup=null;
export function workshopPage(root,{target,read,write,go,copy,icon,esc,toast,joined}){
 const n=Math.max(0,scenes.indexOf(target));
 const state=backup||read(key,{});
 const d=state&&typeof state==='object'&&!Array.isArray(state)?state:{};
 const val=k=>esc(typeof d[k]==='string'?d[k]:'');
 const link=i=>'#atolye'+(i?'/'+scenes[i]:'');
 const save=()=>{
  const ok=write(key,d);backup=ok?null:d;
  const status=root.querySelector('#wkStatus');
  if(status)status.textContent=ok?'Yalnızca bu tarayıcıda saklandı.':'Kalıcı kayıt yok. Bu sayfayı kapatmadan notunu kopyala.';
 };
 const cite='<a class="wk-ext" href="'+url+'" target="_blank" rel="noreferrer noopener">'+icon('link')+'Diyanet · Âyet ve tefsiri aç</a>';
 const texts='<div class="wk-texts">'+layers.map(([l,t])=>'<article><strong>'+l+'</strong><p>'+t+'</p></article>').join('')+'</div>'+cite;
 const next=(i,l)=>'<a class="cta fill" href="'+link(i)+'">'+l+'</a>';
 const field=(k,title,placeholder,rows=2,max=540)=>'<label class="wk-field">'+title+'<textarea name="'+k+'" rows="'+rows+'" maxlength="'+max+'" placeholder="'+esc(placeholder)+'">'+val(k)+'</textarea></label>';
 const choices=(k,list)=>'<div class="wk-options">'+list.map((label,i)=>'<label><input type="radio" name="'+k+'" value="'+i+'" '+(d[k]===String(i)?'checked':'')+'><span>'+esc(label)+'</span></label>').join('')+'</div>';
 const prompt='Yalnızca aşağıdaki iki kısa özete dayan. İki cümle yaz. Birinde âyette anlatılanı, diğerinde tefsirin eklediği tarihî bilgiyi belirt. Her cümlede dayandığın özeti göster. Bu özetlerden cevabı çıkarılamayan bir soruyu en sona ekle. Doğrudan alıntı yapma.\n\n'+layers.map(([l,t])=>l+' — '+t).join('\n');
 const example='Âyette bir rüzgârdan söz edilir. Olayın Hendek Savaşı ile ilişkisini tefsir açıklar. Rüzgâr kaç saat sürmüştür?';
 function opening(){
  return '<span class="wk-kicker">Nûru’l-uyûn · s. 41</span><h2>Bu isim hangi metinde?</h2>'+
   '<div class="wk-arabic"><span dir="rtl" lang="ar">وَالْخَنْدَقِ</span><strong>ve Hendek</strong><a href="#oku/Hendek">'+icon('book')+'Arapça satırı aç</a></div>'+
   '<fieldset><legend>Ahzâb sûresinin 9. âyetinde “Hendek” adı geçiyor mu?</legend>'+choices('guess',['Geçiyor','Geçmiyor','Emin değilim'])+'</fieldset>'+
   '<p class="wk-muted">Önce tahminini işaretle. Sonra iki parçayı karşılaştır.</p><button class="cta fill" type="button" id="wkReveal">Metinleri karşılaştır</button>'+
   '<div id="wkSources" '+(d.revealed?'':'hidden')+' class="wk-stack">'+texts+
   '<p class="wk-tip">Âyetteki <span lang="ar" dir="rtl">رِيحًا</span> kelimesi rüzgâra işaret eder. Olayın adını tefsirden öğreniyoruz. Bunlar kısa özetlerdir.</p>'+next(1,'Modelle dene')+'</div>'+
   '<small>İbn Seyyidinnâs · Dârü’l-Minhâc, 2. baskı, 1427/2006.</small>'
 }
 function generation(){
  return '<span class="wk-kicker">Üretken yapay zekâ</span><h2>Bir cümleyi sen denetle.</h2>'+
   '<p>İstem iki özeti de içeriyor. Kopyalayıp kullanabildiğin bir yapay zekâ sohbetine yapıştır. Buraya dönünce cevaptan tek bir cümle seç.</p>'+
   '<details><summary>İstemi ve iki özeti incele</summary><p class="wk-prompt">'+esc(prompt)+'</p></details>'+
   '<button type="button" id="wkCopyPrompt" class="cta fill">'+icon('copy')+'İstemi ve özetleri kopyala</button>'+
   '<small>Atölye notlarını başka bir yapay zekâya göndermiyoruz. Kişisel bilgi kullanma. Başka bir uygulamaya geçmeden de aşağıdaki örnekle çalışabilirsin.</small>'+
   '<div class="wk-mini"><span class="wk-kicker">Aynı telefondan devam</span><p>Ortak ekrandaki yanıttan bir cümle yaz veya hazırlanmış örneği kullan.</p><button type="button" id="wkSample" class="tool">'+icon('book')+'Hazır örneği göster</button><div class="wk-stack" id="wkSampleText" '+(d.sample?'':'hidden')+'><small>Alıştırma için yazılmış örnek</small><p>'+example+'</p><button type="button" class="link-n" id="wkUse">İkinci cümleyi seç</button></div></div>'+
   field('sentence','İnceleyeceğin cümle','Yalnızca bir cümle yaz…',3,480)+
   '<button type="button" id="wkJudge" class="cta fill">Kaynağıyla karşılaştır</button>'+
   '<a class="tool fill" href="#birlikte/atolye">'+icon('user')+'Birlikte Sına’ya götür</a>'+
   '<small>Telefondaki <a href="#asistan/dene">Kaynak asistanı</a> kayıtlar arasında arama yapar. Yeni cevap yazmaz.</small>';
 }
 function inspect(){
  return '<span class="wk-kicker">Kanıt ve itiraz</span><h2>Bu cümleyi korur musun?</h2>'+
  (d.sentence?.trim()?'<blockquote class="wk-claim">'+val('sentence')+'</blockquote><a class="wk-back" href="#atolye/model">Cümleyi değiştir</a>':'<a class="tool" href="#atolye/model">Önce bir cümle seç</a>')+
  texts+'<fieldset><legend>Kaynakla karşılaştırınca</legend>'+choices('judgment',['Korurum','Düzeltirim','Bekletirim'])+'</fieldset>'+
  field('reason','Hangi satır sana bunu düşündürdü?','Parçanın adını ve gerekçeni yaz…')+
  field('peer','Arkadaşının itirazı veya kendi sorun','Bu satırdan neyi çıkaramayız?')+
  field('after','Şimdiki cümlem','Şimdi şöyle düşünüyorum, çünkü…',3)+
  '<button class="cta fill" type="button" id="wkNote">'+icon('copy')+'Gerekçeli notumu kopyala</button>'+
  '<p class="wk-muted">Arkadaşından gerekçeni sınamasını iste. Site serbest cevabına otomatik puan vermez.</p>'+
  '<details open><summary>Başka bir örnekte dene</summary><div class="wk-links"><a href="#gorev/hata">Yapay zekânın hatasını bul</a><a href="#gorev/karar">Bedir · İpucusuz tur</a><a href="#asistan/dene">Üç soruyla kaynak ara</a><a href="#kitaplik">Ortak kütüphane</a></div></details>'+next(3,'Son tur · Yeni bir metin');
 }
 function end(){
  const final=d.finished&&rows.every((_,i)=>['0','1','2'].includes(d['c'+i]));
  const score=rows.filter((r,i)=>r[1]===Number(d['c'+i])).length;
  return '<span class="wk-kicker">Son tur · Kurgusal tutanak</span><h2>Bu kez konu değişti.</h2>'+
   '<article class="wk-record"><b>Okul kütüphanesi · 8 Mart</b><ol><li>Toplantıya katılan 18 öğrencinin 12’si okuma notunu toplantıdan önce teslim etti.</li><li>Kalan altı öğrenci notlarını toplantı sırasında teslim etti.</li></ol></article>'+
   (final?'<div class="wk-total" tabindex="-1"><b>'+score+' / 3</b> kararın örnekle örtüşüyor.</div>':'<p>Tutanak aşağıdaki yargılar hakkında ne söylüyor? Yalnızca iki satıra dayan.</p>')+
   rows.map(([q,k,why],i)=>'<fieldset class="wk-case" '+(final?'disabled':'')+'><legend>'+esc(q)+'</legend>'+choices('c'+i,verdicts)+(final?'<p class="wk-tip"><strong>'+verdicts[k]+'</strong> · '+why+'</p>':'')+'</fieldset>').join('')+
   (final?'<p>Bir arkadaşına kararlarından birini hangi satıra dayanarak verdiğini anlat.</p><a class="tool fill" href="#profil">'+icon('award')+'Keşif defterim</a><a class="tool fill" href="#kitap">Ortak kitabı aç</a><button id="wkRetry" type="button" class="link-n">Yalnız son turu tekrarla</button>':'<button id="wkFinish" class="cta fill" type="button">Kararlarımı kontrol et</button>')
 }
 root.innerHTML='<div class="wk"><div class="wk-cover"><div><div class="wk-kicker">Nûru’l-uyûn · Öğrenci atölyesi</div><h1>Bir kelimenin <em>izinde</em></h1></div><span>'+(n+1)+' / 4</span></div>'+
  '<div class="wk-nav" aria-label="Atölye adımları">'+scenes.map((s,i)=>'<a href="'+link(i)+'" '+(n===i?'aria-current="step"':'')+'>'+labels[i]+'</a>').join('')+'</div>'+
  '<div class="wk-card wk-stack">'+[opening,generation,inspect,end][n]()+'</div>'+
  '<div class="wk-bottom"><span id="wkStatus" role="status">'+(backup?'Geçici taslak. Kapatmadan önce kopyala.':'Notların bu tarayıcıda kalır.')+'</span><button type="button" id="wkClear">Atölye notlarını temizle</button></div>'+
  '<div class="wk-links"><a href="#lab">'+icon('layers')+'Yapay zekâ laboratuvarı</a><a href="#katil">'+icon('user')+(joined?'Katılımımı yönet':'Canlı sayaca katıl · İsteğe bağlı')+'</a><a href="#harita">'+icon('compass')+'Serbest keşif</a></div></div>';
 const get=id=>root.querySelector('#'+id),on=(id,fn)=>{const t=get(id);if(t)t.onclick=fn};
 root.oninput=e=>{const t=e.target;if(t.name){d[t.name]=t.value;save()}};
 const direct=(k)=>root.querySelector('[name="'+k+'"]');
 const required=(k,msg)=>{if(!d[k]?.trim()){direct(k)?.focus();toast(msg);return false}return true};
 on('wkReveal',()=>{if(!required('guess','Önce bir tahmin seç.'))return;d.revealed=true;save();get('wkSources').hidden=false;get('wkSources').scrollIntoView({block:'start'})});
 on('wkCopyPrompt',()=>copy(prompt));
 on('wkSample',()=>{d.sample=!d.sample;save();get('wkSampleText').hidden=!d.sample;get('wkSample').textContent=d.sample?'Örneği kapat':'Hazır örneği göster'});
 if(get('wkSample')&&d.sample)get('wkSample').textContent='Örneği kapat';
 on('wkUse',()=>{const text=example.split('. ')[1]+'.';if(d.sentence&&d.sentence!==text&&!confirm('Yazdığın cümle örnekle değiştirilsin mi?'))return;direct('sentence').value=d.sentence=text;save();direct('sentence').focus()});
 on('wkJudge',()=>{if(required('sentence','Bir cümle seç veya örneği kullan.'))go('atolye','incele')});
 on('wkNote',()=>{
  if(!d.sentence?.trim()){go('atolye','model');return}
  if(!required('judgment','Kararını seç.')||!required('reason','Kaynak ve gerekçeni yaz.')||!required('after','Son cümleni ekle.'))return;
  copy(['Nûru’l-uyûn fî telhîsi sîreti’l-emîni’l-me’mûn · Kaynak denetimi',d.guess?'İlk tahminim · Hendek adı âyette geçiyor mu? '+['Geçiyor','Geçmiyor','Emin değilim'][d.guess]:'','İncelediğim cümle · '+d.sentence,'Kararım · '+['Korurum','Düzeltirim','Bekletirim'][d.judgment],'Dayanağım · '+d.reason,d.peer?'İtiraz veya soru · '+d.peer:'','Şimdi · '+d.after,'Diyanet · Ahzâb 33/9–11 · '+url].filter(Boolean).join('\n'))
 });
 on('wkFinish',()=>{for(let i=0;i<3;i++)if(!required('c'+i,'Üç yargı için de karar ver.'))return;d.finished=true;save();go('atolye','cikis')});
 on('wkRetry',()=>{if(!confirm('Yalnızca son turdaki üç karar silinsin mi?'))return;for(let i=0;i<3;i++)delete d['c'+i];delete d.finished;save();go('atolye','cikis')});
 on('wkClear',()=>{if(confirm('Yalnızca bu dört adımda yazdıkların ve son turdaki kararların silinsin mi?')){for(const k of Object.keys(d))delete d[k];save();go('atolye')}});
}
