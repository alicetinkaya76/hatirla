// Local-only studio. Only explicitly copied text leaves this page.
const exercise={
 source:'Âyet özeti — Ahzâb 33/9’da bir rüzgâr ve insanların göremediği kuvvetler anılır.\nTefsir özeti — Kur’an Yolu, Ahzâb 33/9–11’de anlatılan olayı Hendek adıyla da bilinen Ahzâb Savaşı ile ilişkilendirir.',
 ref:'Diyanet · Kur’an Yolu, Ahzâb 33/9–11, meal ve tefsir',
 url:'https://kuran.diyanet.gov.tr/tefsir/Ahz%C3%A2b-suresi/3542/9-11-ayet-tefsiri',
 question:'Hendek adı hangi özette geçiyor?',text:''
};
const sample=[
 'Âyet özetinde hangisi anılır? | Rüzgâr | Yağmur | A | Âyet özetinde rüzgârdan söz edilir.',
 'Hendek adı hangi özette geçiyor? | Âyet özetinde | Tefsir özetinde | B | Orada yazıyor.'
].join('\n');
const formats=[
 {name:'Mini oyun',icon:'target',hint:'İki seçenekli sorular',task:'Kaynağı dikkatle okumayı gerektiren iki soru yaz. Her doğru seçimin gerekçesinde ilgili satıra işaret et.',
 rule:'Her soruyu tek satıra yaz. En fazla üç soru ver. Beş alanı | ile ayır. Sıra şöyle olsun.\nSoru | İlk seçenek | İkinci seçenek | A veya B | Gerekçe\nTablo başlığı, numara ve ek metin kullanma.'},
 {name:'Üç slayt',icon:'layers',hint:'Sorudan sonuca',task:'İlk slaytta merak uyandıran bir soru sor. İkincide kaynakta geçen bilgiyi, sonuncuda bu bilginin sınırını göster.',
 rule:'Yalnızca üç satır yaz. Her satır bir slayt olsun. Kısa başlık ve bir cümleyi | işaretiyle ayır.\nBaşlık | Bir cümle'},
 {name:'Sesli anlatım',icon:'book',hint:'Bir dakikalık metin',task:'Bir soruyla başlayıp dinleyeni kaynağa dönmeye çağıran, tek anlatıcılı bir ses kaydı metni yaz.',
 rule:'Yaklaşık 100 kelimelik, sesli okumaya uygun düz metin yaz. Anlatıcı hiçbir tarihî kişiyi canlandırmasın.'},
 {name:'Kendi fikrim',icon:'spark',hint:'Biçimi sen belirle',task:'',rule:'Ürünü düz metin olarak ver.'}
];
const note='Bilgiyi yalnızca verilen kaynakla sınırla. Rivayet, yorum ve kurguyu ayır. Hz. Peygamber’i ve sahabeyi tasvir etme, onlar adına söz uydurma. Alıntı veya kaynak uydurma. Dayanağı olmayan ayrıntıları çıkar. Kod veya HTML kullanma.';
const keys=['lab.studio.draft.v1','lab.studio.product.v1'];
const str=v=>typeof v==='string'?v.trim():'';
function external(v){
 try{const u=new URL(v);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href}catch{}
 return ''
}
function asSeed(s){
 if(!str(s?.source))return {...exercise};
 return {source:str(s.source),ref:str(s.ref),url:external(s.url),question:str(s.question),text:str(s.text)}
}
function start(seed){
 return {stage:0,kind:0,seed,audience:'Lise öğrencileri',task:formats[0].task,reply:'',reason:'',final:'',checked:false,sample:false}
}
// Parse a small plain-text format. Neither answers nor model code are executed.
function readProduct(kind,answer){
 const raw=answer.trim();
 if(kind>1)return {raw};
 const rows=raw.split(/\r?\n/).map(s=>s.trim()).filter(Boolean).map(s=>s.replace(/^\||\|$/g,'').split('|').map(v=>v.trim()));
 if(kind===1){
  if(rows.length!==3||rows.some(r=>r.length!==2||r.some(x=>!x)))return {error:'Üç ayrı satır kullan. Her satırda başlık ve cümle arasına | koy.'};
 }else{
  if(rows.length>3)return {error:'En fazla üç soru kullan. Başlıkları ve fazla satırları sil.'};
  for(const [i,row] of rows.entries()){
   if(row.length!==5||row.some(x=>!x)||!/^[ab]$/i.test(row[3])||row[1]===row[2])return {error:(i+1)+'. satırı kontrol et. Soru | İlk seçenek | Farklı seçenek | A veya B | Gerekçe'};
   row[3]=row[3].toUpperCase()
  }
 }
 return {raw,rows}
}
// A shared product is a snapshot in the URL fragment, never a studio draft.
// The allowlist below intentionally excludes the source, task, notes and audience.
const maxPayload=1800,maxFinal=8000;
const pack=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function productLink(d){
 const p=readProduct(d.kind,d.final);
 if(!p.raw||p.error||p.raw.length>maxFinal)return '';
 const rows=p.rows.map(row=>row.join('|')).join('\n');
 let data=new TextEncoder().encode(JSON.stringify([d.kind,d.sample===true,rows]));
 let mode='p';
 // Small products also work in older mobile browsers without CompressionStream.
 if(data.length>760&&typeof CompressionStream==='function'&&typeof DecompressionStream==='function'){
  try{
   const stream=new Blob([data]).stream().pipeThrough(new CompressionStream('deflate'));
   const zip=new Uint8Array(await new Response(stream).arrayBuffer());
   if(zip.length<data.length){data=zip;mode='z'}
  }catch{/* Fall back to plain UTF-8 when possible. */}
 }
 if(data.length>maxPayload)return '';
 const payload='1'+mode+pack(data)+'.1';
 return payload.length<=maxPayload?location.origin+location.pathname+'#lab/urun/'+payload:''
}
async function unpack(payload){
 if(typeof payload!=='string'||payload.length>maxPayload||!/^1[pz][a-zA-Z0-9_-]+\.1$/.test(payload))return;
 const bytes=Uint8Array.from(atob(payload.slice(2,-2).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 let data=bytes;
 if(payload[1]==='z'){
  if(typeof DecompressionStream!=='function')return {unsupported:true};
  const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
  const reader=stream.getReader(),buf=new Uint8Array(32768);
  let size=0;
  while(true){
   const {value,done}=await reader.read();
   if(done)break;
   if(size+value.length>buf.length){await reader.cancel();return}
   buf.set(value,size);size+=value.length
  }
  data=buf.subarray(0,size)
 }
 const item=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data));
 if(!Array.isArray(item)||item.length!==3)return;
 const [kind,sample,answer]=item;
 if((kind!==0&&kind!==1)||typeof sample!=='boolean'||typeof answer!=='string'||answer.length>maxFinal)return;
 const p=readProduct(kind,answer);
 if(!p.raw||p.error||!p.rows?.length)return;
 return {kind,sample,p}
}
export async function mountShared(root,ctx,payload){
 const info=await unpack(payload).catch(()=>null);
 if(!info||info.unsupported){
  const msg=info?.unsupported?'Bu bağlantıyı güncel bir tarayıcıda açmayı dene.':'Bağlantı eksik veya geçersiz. Gönderen kişiden bağlantıyı yeniden kopyalamasını iste.';
  root.innerHTML='<section class="ur-studio"><h3>Ürün açılamadı</h3><p role="alert">'+msg+'</p><a class="tool fill" href="#lab">Laboratuvara dön</a></section>';
  return
 }
 const {kind,sample,p}=info;
 root.innerHTML='<section class="ur-studio" aria-label="'+formats[kind].name+'">'+(sample?'<div class="ur-step">Hazır örnekten uyarlandı</div>':'')+
  '<div class="ur-preview"></div>'+
  '<small>'+(kind===0?'Cevaplarını yalnızca sen görürsün.':'Bu sunumu açtığında kendi çalışman değişmez.')+'</small>'+
  '<a class="tool fill" href="#lab/uret">Üretim atölyesine git '+ctx.icon('arrow')+'</a></section>';
 mountPreview(root.querySelector('.ur-preview'),kind,p,ctx)
}
function mountPreview(box,kind,p,{esc,icon}){
 let index=0,attempts=[];
 const button=(op,title,pic,css)=>'<button type="button" data-ur="'+op+'" class="'+css+'">'+(pic?icon(pic):'')+title+'</button>';
 function draw(){
  if(p.error||!p.raw){
   box.innerHTML='<p class="ur-hint">'+esc(p.error||'Önizleme için metin ekle.')+'</p>';return
  }
  const row=p.rows?.[index],size=p.rows?.length;
  if(!row){box.innerHTML='<div class="ur-sheet"><small>'+esc(formats[kind].name)+'</small><p class="ur-plain" dir="auto">'+esc(p.raw)+'</p></div>';return}
  const picked=attempts[index],end=index===size-1;
  const score=attempts.filter((x,i)=>x===p.rows[i][3]).length;
  const step='<div class="ur-top"><small>'+formats[kind].name+' · '+(index+1)+' / '+size+'</small>'+
   (kind===0?'<small>Doğru · '+score+'</small>':'')+'</div>';
  const advance=end?button('restart',kind===0?'Yeniden oyna':'Başa dön','history','ur-next'):button('next','Sıradaki','arrow','ur-next');
  const quiz=()=>['A','B'].map((letter,i)=>'<button class="ur-choice" data-ur="guess" data-letter="'+letter+'" type="button"'+
   (picked?' disabled':'')+'><b>'+letter+'</b><span dir="auto">'+esc(row[i+1])+'</span></button>').join('')+
   (picked?'<div class="ur-feedback" role="status"><b>'+(row[3]===picked?'Doğru.':'Cevap anahtarına göre '+row[3]+'.')+'</b> '+esc(row[4])+
   (end?'<br><strong>Tur bitti · '+size+' soruda '+score+' doğru</strong>':'')+'</div>'+advance:'');
  box.innerHTML='<div class="ur-sheet" tabindex="-1">'+step+'<h4 dir="auto">'+esc(row[0])+'</h4>'+
   (kind===0?quiz():'<p dir="auto">'+esc(row[1])+'</p><div class="ur-top">'+(index?button('prev','Önceki','','ur-next'):'<span></span>')+advance+'</div>')+
   '</div>'+(kind===0?'<small>Oyun, hazırlayanın cevap anahtarını kullanır. Doğruluğunu kaynaktan kontrol et.</small>':'')
 }
 box.onclick=e=>{
  const control=e.target.closest('[data-ur]');
  if(!control||!box.contains(control))return;
  const op=control.dataset.ur;
  if(op==='guess')attempts[index]=control.dataset.letter;
  else if(op==='next')index++;
  else if(op==='prev')index--;
  else if(op==='restart'){index=0;attempts=[]}
  else return;
  draw();box.querySelector('.ur-sheet')?.focus({preventScroll:true})
 };
 draw()
}
export function mountStudio(root,{read,write,esc,icon,copy,toast,seed}){
 const current=asSeed(seed),restore=(value)=>{
  if(!value||!Number.isInteger(value.kind)||!formats[value.kind]||!Number.isInteger(value.stage)||value.stage<0||value.stage>3)return null;
  const data=start(asSeed(value.seed));
  for(const k of ['audience','task','reply','reason','final'])if(typeof value[k]==='string')data[k]=value[k];
  return {...data,kind:value.kind,stage:value.stage,sample:value.sample===true,checked:value.checked===true}
 };
 let last=restore(read(keys[1])),d=restore(read(keys[0]))||last||start(current);
 if(d.stage===3)d={...d};
 let stored=true;
 const get=s=>root.querySelector(s);
 const f=()=>formats[d.kind];
 const button=(op,title,pic='',css='tool')=>'<button type="button" data-ur="'+op+'" class="'+css+'">'+(pic?icon(pic):'')+title+'</button>';
 const field=(id,title,rows,max,hint='')=>'<label class="ur-field"><span>'+title+'</span><textarea name="'+id+'" dir="auto" maxlength="'+max+'" rows="'+rows+'" placeholder="'+esc(hint)+'">'+esc(d[id])+'</textarea></label>';
 const source=()=>'<div class="ur-source"><strong>'+esc(d.seed.ref||'Kaynak parçası')+'</strong><p dir="auto">'+esc(d.seed.source)+'</p>'+
  (d.seed.url?'<a href="'+esc(d.seed.url)+'" target="_blank" rel="noopener noreferrer">'+icon('link')+'Kaynağı aç ↗</a>':'')+
  (d.seed.text?'<p><b>Senin cümlen</b> · '+esc(d.seed.text)+'</p>':'')+'</div>';
 const prompt=(revise=false)=>[
  'Hedef kitle · '+d.audience.trim(),d.task.trim(),note,f().rule,
  'Kaynak · '+d.seed.ref,d.seed.source,
  d.seed.question?'İncelenen soru · '+d.seed.question:'',
  d.seed.text?'Öğrencinin cümlesi · '+d.seed.text+' (kaynağa göre denetle)':'',
  revise?'İlk taslağı aşağıdaki geri bildirimime göre düzelt. Yalnızca düzeltilmiş ürünü ver.\nTaslak\n'+d.reply.trim()+'\nGeri bildirimim\n'+d.reason.trim():''
 ].filter(Boolean).join('\n\n');
 function persist(){
  stored=write(keys[0],d)!==false;
  const state=get('.ur-store');if(state)state.textContent=storage()
 }
 function storage(){
  if(!stored)return 'Bu tarayıcıda kayıt başarısız. Kapatmadan önce metnini kopyala.';
  return d.stage===3?'Ürünün bu tarayıcıda saklandı.':'Taslağın bu tarayıcıda kalır. Kişisel bilgi ekleme.'
 }
 function error(message,name){
  const node=get('.ur-alert');node.textContent=message;node.hidden=false;
  const target=get('[name="'+name+'"]')||node;target.focus();target.scrollIntoView({block:'center'})
 }
 function choose(){
  return '<div class="ur-options" role="group" aria-label="Ürün türü">'+formats.map((p,i)=>
   '<button type="button" data-ur="kind" data-index="'+i+'" aria-pressed="'+(i===d.kind)+'">'+icon(p.icon)+'<b>'+p.name+'</b><small>'+p.hint+'</small></button>').join('')+'</div>'+
   '<details><summary>Hangi kaynağı kullanacağım?</summary>'+source()+'</details>'+
   field('audience','Kimin için?',1,100,'Örn. sınıf arkadaşlarım')+
   field('task','Yapay zekâya talimatın',3,800,'Örn. Müze gezisi için 60 kelimelik bir bilgi kartı hazırla.')+
   button('prepare','İstemi hazırla','arrow','cta fill')+button('sample','Hendek örneğini dene','target','tool fill')+
   '<small>Hazır örnekte bir mini oyun oynar, zayıf bir açıklamayı düzeltirsin. Yapay zekâ hesabı gerekmez.</small>'
 }
 function ask(){
  return '<p>İstemi kopyala, Claude veya kullandığın başka bir modele gönder. Cevabı buraya yapıştır.</p>'+
   '<details><summary>İstemi ve kaynağı incele</summary><p class="ur-plain" dir="auto">'+esc(prompt())+'</p></details>'+
   button('copy','İstemi kopyala','copy','cta fill')+
   '<small>Sadece paylaşma iznin olan kısa metinleri kopyala. Nûru’l-uyûn kendiliğinden bir modele veri göndermez.</small>'+
   field('reply','Modelin cevabı',6,8000,'Cevabı buraya yapıştır…')+
   button('check','Kaynakla denetle','shield','cta fill')
 }
 function inspect(){
  return source()+
   (d.sample?'<p class="ur-hint">Hazır alıştırma · Önce iki soruyu oyna. İkinci cevaptaki “Orada yazıyor” açıklaması hangi bilgiyi eksik bırakıyor?</p>':'')+
   '<details><summary>İlk taslağı oku</summary><p class="ur-plain" dir="auto">'+esc(d.reply)+'</p></details>'+
   '<div class="ur-preview"></div>'+
   field('reason','Neyi değiştirirsin, neden?',3,700,'Hangi ifadeyi hangi kaynak satırına dayanarak düzeltirsin?')+
   button('revise','Düzeltme istemini kopyala','copy','tool fill')+
   '<small>İstemi modelde tekrar dene veya kendin düzelt. Son hâli aşağıya yaz.</small>'+
   field('final','Son ürünün',6,8000)+
   '<details><summary>Beklenen biçim</summary><p class="ur-plain">'+esc(f().rule)+'</p></details>'+
   button('preview','Son hâlini dene','focus','tool fill')+
   '<label class="ur-consent"><input type="checkbox" name="checked"'+(d.checked?' checked':'')+'><span>Kaynakla karşılaştırdım. Rivayet ile kurguyu ayırdım. Hz. Peygamber’i ve sahabeyi tasvir etmedim.</span></label>'+
   button('finish','Ürünü kaydet','check','cta fill')
 }
 function output(){
  return '<p class="ur-hint">'+icon('check')+' '+(d.sample?'Hazır örneği düzenledin. ':'')+esc(f().name)+' · '+esc(d.audience)+'</p><div class="ur-preview"></div>'+
   '<details><summary>Kaynak ve kararım</summary>'+source()+'<p class="ur-plain" dir="auto">'+esc(d.reason)+'</p></details>'+
   (d.kind<2?'<div class="ur-share"><small>Bağlantıyı alan herkes '+(d.kind===0?'oyunu oynayabilir.':'slaytları görebilir.')+' Son üründe kişisel bilgi bırakma. Taslak ve karar notun sende kalır.</small>'+
    button('share','Paylaşım bağlantısını kopyala','link','cta fill')+'</div>':'')+
   '<div class="ur-actions">'+button('result','Metni kopyala','copy')+button('download','İndir (.txt)','download')+'</div>'+
   '<a class="cta fill" href="#lab">Atölyeye dön '+icon('arrow')+'</a>'+button('new','Yeni ürün oluştur','plus','link-n')
 }
 function preview(){mountPreview(get('.ur-preview'),d.kind,readProduct(d.kind,d.final),{esc,icon})}
 function prepareSharing(){
  const host=get('.ur-share');
  if(!host)return;
  const share=host.querySelector('button');
  share.disabled=true;
  // Prepare ahead of the tap so clipboard access retains its user gesture on iOS.
  productLink(d).catch(()=>'').then(link=>{
   if(!host.isConnected)return;
   if(!link){
    host.textContent='Bu bağlantı için metin fazla uzun. Düzenle ile kısaltabilir veya metni aşağıdan indirebilirsin.';return
   }
   share.disabled=false;share.onclick=()=>copy(link)
  })
 }
 function render(jump=true){
  const titles=['Ne üreteceksin?','Modelle dene','Denetle ve düzelt','Ürünün hazır'];
  const changed=JSON.stringify(current)!==JSON.stringify(d.seed);
  root.innerHTML='<section class="ur-studio"><div class="ur-top"><span class="ur-step">'+(d.stage+1)+' / 4 · '+(d.stage?f().name:'Ürün seçimi')+'</span>'+
   (d.stage?button('back',d.stage===3?'Düzenle':'Geri','','link-n'):'')+'</div>'+
   '<div class="ur-meter" aria-hidden="true">'+titles.map((_,i)=>'<i class="'+(i<=d.stage?'ur-filled':'')+'"></i>').join('')+'</div>'+
   '<h3 tabindex="-1">'+titles[d.stage]+'</h3>'+
   (changed&&d.stage!==3&&!d.sample?'<div class="ur-hint">Önceki kaynağınla devam ediyorsun. '+button('new','Yeni kaynağa geç','','link-n')+'</div>':'')+
   [choose,ask,inspect,output][d.stage]()+
   '<p class="ur-alert" role="alert" tabindex="-1" hidden></p><small class="ur-store">'+storage()+'</small>'+
   (d.stage<3&&last?button('last','Kayıtlı ürünü gör','bookmark','link-n'):'')+
   '</section>';
  if(get('.ur-preview'))preview();
  if(d.stage===3)prepareSharing();
  if(jump){get('.ur-studio h3').focus({preventScroll:true});get('.ur-studio').scrollIntoView({block:'start'})}
 }
 function move(stage){
  d.stage=stage;persist();render()
 }
 function resetAllowed(){return !d.reply&&!d.final||confirm('Bu tarayıcıdaki açık taslak değişecek. Devam edilsin mi?')}
 function clearResponse(){Object.assign(d,{reply:'',reason:'',final:'',checked:false,sample:false})}
 function product(){
  return ['Nûru’l-uyûn fî telhîsi sîreti’l-emîni’l-me’mûn · '+f().name+' · '+d.audience.trim(),d.sample?'Hazır alıştırmadan uyarlama':'Yapay zekâ destekli öğrenci çalışması',d.final.trim(),
   'Kaynak\n'+[d.seed.ref,d.seed.url,d.seed.source].filter(Boolean).join('\n'),'Kararım\n'+d.reason.trim()].join('\n\n')
 }
 function input(e){
  const el=e.target,k=el.name;
  if(!['audience','task','reply','reason','final','checked'].includes(k))return;
  if(k==='reply'&&d.reply!==el.value){
   d.final='';d.checked=false;d.reason='';d.sample=false
  }
  d[k]=k==='checked'?el.checked:el.value;
  if(k==='final'){
   d.checked=false;get('[name="checked"]').checked=false;
   get('.ur-preview').innerHTML='<small>Metin değişti. “Son hâlini dene” ile önizlemeyi yenile.</small>'
  }
  get('.ur-alert').hidden=true;persist()
 }
 function click(e){
  const b=e.target.closest('button[data-ur]');if(!b||!root.contains(b))return;
  const op=b.dataset.ur;
  get('.ur-alert').hidden=true;
  if(op==='kind'){
   const k=Number(b.dataset.index);
   if(k===d.kind||!resetAllowed())return;
   clearResponse();d.kind=k;d.task=f().task;persist();render(false);
   get('[data-ur=kind][aria-pressed=true]').focus({preventScroll:true})
  }else if(op==='prepare'){
   if(d.audience.trim().length<2)return error('Kimin için hazırladığını yaz.','audience');
   if(d.task.trim().length<8)return error('Ne üretmek istediğini biraz daha açık yaz.','task');
   move(1)
  }else if(op==='sample'){
   if(!resetAllowed())return;
   d={...start(exercise),sample:true,reply:sample,final:sample};move(2)
  }else if(op==='back'){
   move(d.sample&&d.stage===2?0:d.stage-1)
  }else if(op==='copy')copy(prompt());
  else if(op==='check'){
   if(d.reply.trim().length<5)return error('Önce aldığın yanıtı yapıştır.','reply');
   if(!d.final)d.final=d.reply;move(2)
  }else if(op==='revise'||op==='finish'){
   if(d.reason.trim().length<8)return error('En az bir değişikliğin gerekçesini kaynakla açıkla.','reason');
   if(op==='revise')return copy(prompt(true));
   if(d.final.trim().length<5)return error('Son ürününü ekle.','final');
   const {error:problem}=readProduct(d.kind,d.final);
   if(problem)return error(problem,'final');
   if(d.sample&&d.final.includes('Orada yazıyor.'))return error('“Orada yazıyor” yerine hangi özetin ne söylediğini yaz.','final');
   if(!d.checked)return error('Kaynağı ve son ürünü kontrol ettikten sonra kutuyu işaretle.','checked');
   if(last&&last.final!==d.final&&!confirm('Son ürünün bu tarayıcıda öncekinin yerini alacak. Kaydedilsin mi?'))return;
   const ready={...d,stage:3};
   if(write(keys[1],ready)===false){
    stored=false;get('.ur-store').textContent=storage();return error('Ürün kaydedilemedi. Kapatmadan önce metni kopyala.','final')
   }
   last=ready;write('lab.studio.done',true);move(3)
  }else if(op==='preview'){
   preview();get('.ur-preview').scrollIntoView({block:'center'})
  }else if(op==='result')copy(product());
  else if(op==='download'){
   const url=URL.createObjectURL(new Blob(['\ufeff',product()],{type:'text/plain;charset=utf-8'}));
   const a=document.createElement('a');a.href=url;a.download='Nurul-uyun-urun.txt';root.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
  }else if(op==='new'){
   if(d.stage!==3&&!resetAllowed())return;
   d=start(current);move(0)
  }else if(op==='last'&&last){
   if(!resetAllowed())return;
   d={...last};move(3)
  }
 }
 root.addEventListener('input',input);root.addEventListener('click',click);render(false)
}
