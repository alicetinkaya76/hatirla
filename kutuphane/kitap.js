import {linkedSummary} from '../nur/linkler.js';
const examples=[
  {
    "name": "Diyanet · Kur’an Yolu",
    "place": "Âl-i İmrân 3/123",
    "url": "https://kuran.diyanet.gov.tr/tefsir/%C3%82l-i%20%C4%B0mr%C3%A2n-suresi/416/123-ayet-tefsiri",
    "summary": "Âyetteki بِبَدْرٍ kelimesi “Bedir’de” anlamına gelir. Âyet Allah’ın yardımını hatırlatır, tefsir ise müminlerin hem asker sayısı hem de silâh bakımından daha zayıf olduğunu açıklar.",
    "question": "Bedir adı âyette hangi kelimede geçiyor?",
    "topic": "Bedir",
    "kind": "Tefsir"
  },
  {
    "name": "Diyanet · Kur’an Yolu",
    "place": "Âl-i İmrân 3/152",
    "url": "https://kuran.diyanet.gov.tr/tefsir/%C3%82l-i%20%C4%B0mr%C3%A2n-suresi/445/152-ayet-tefsiri",
    "summary": "Âyette, verilen emir konusunda yaşanan anlaşmazlık ve emre aykırı davranış anlatılır. Tefsir, Uhud’da bazı okçuların geçidi korumaya devam etmek istediğini, bazılarının ise savaşın kazanıldığını düşündüğünü aktarır.",
    "question": "Uhud’da okçular hangi konuda anlaşamadı?",
    "topic": "Uhud",
    "kind": "Tefsir"
  },
  {
    "name": "Diyanet · Kur’an Yolu",
    "place": "Ahzâb 33/9–11",
    "url": "https://kuran.diyanet.gov.tr/tefsir/Ahz%C3%A2b-suresi/3542/9-11-ayet-tefsiri",
    "summary": "Dokuzuncu âyet bir rüzgârdan ve müminlerin görmediği kuvvetlerden söz eder. Tefsir bu âyetlerde anlatılan olayın, Hendek adıyla da bilinen Ahzâb Savaşı olduğunu açıklar.",
    "question": "Rüzgârın anlatıldığı âyetin Hendek’le bağlantısını nereden öğreniyoruz?",
    "topic": "Hendek",
    "kind": "Tefsir"
  },
  {
    "name": "Mustafa Fayda · TDV İslâm Ansiklopedisi",
    "place": "Bedir Gazvesi",
    "url": "https://islamansiklopedisi.org.tr/bedir-gazvesi",
    "summary": "Bedir’de Mekke ile Medine arasındaki yol, Suriye yönündeki kervan yoluyla buluşuyordu. Kasaba halkının geçim kaynaklarından biri, konaklayan kervanlara sunduğu hizmetlerdi.",
    "question": "Bedir’in konumu kasaba halkının geçimini nasıl etkiliyordu?",
    "topic": "Bedir",
    "kind": "Ansiklopedi"
  },
  {
    "name": "Muhammed Hamîdullah ve Casim Avcı · TDV İslâm Ansiklopedisi",
    "place": "Uhud Gazvesi",
    "url": "https://islamansiklopedisi.org.tr/uhud-gazvesi",
    "summary": "Gazve adını Uhud dağından alır. Elli okçunun konuşlandığı Ayneyn ise bu dağın karşısındaki tepedir ve sonradan Okçular Tepesi adıyla da anılmıştır.",
    "question": "Uhud dağı ile Ayneyn tepesi aynı yer mi?",
    "topic": "Uhud",
    "kind": "Ansiklopedi"
  },
  {
    "name": "Muhammed Hamîdullah · TDV İslâm Ansiklopedisi",
    "place": "Hendek Gazvesi",
    "url": "https://islamansiklopedisi.org.tr/hendek-gazvesi",
    "summary": "Hendek adı, Medine’yi korumak için kazılan hendeklerden gelir. Ahzâb adı ise şehri kuşatmak için birleşen farklı topluluklara işaret eder.",
    "question": "Aynı savaş neden hem Hendek hem Ahzâb diye anılıyor?",
    "topic": "Hendek",
    "kind": "Ansiklopedi"
  }
].map((r,i)=>({...r,id:'ornek-'+(i+1),sample:true}));

const api=(location.hostname==='127.0.0.1'||location.hostname==='localhost'?'http://127.0.0.1:8797':'https://nurul-uyun-ortak-kutuphane.aurora-flute-3467.chatgpt.site')+'/api/library';
const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
const drawings={
 library:'M3 4h4v16H3zM7 5h4v15H7zM13 5l4-1 4 15-4 1zM3 8h8M3 16h8',
 bookmark:'M5 3h14v18l-7-5-7 5z',
 send:'M4 17V5q0-2 2-2h10l4 4v12q0 2-2 2H6q-2 0-2-2v-2M15 3v5h5M8 12h8m-8 4h5',
 plus:'M12 4v16M4 12h16',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
 x:'M5 5l14 14M19 5L5 19',cards:'M11 5h10v16H11zM8 18l-3 1L1 4l10-2 .4 1M16 11v4m-2-2h4',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.8q-1 .5-1 2.2m0 3v.2',
 refresh:'M21 9a9 9 0 0 0-16-3L3 9m0-6v6h6M3 15a9 9 0 0 0 16 3l2-3m0 6v-6h-6',
 book:'M12 6Q7 3 2 4v15q6-1 10 2 4-3 10-2V4q-5-1-10 2v15',
 down:'M6 9l6 6 6-6',check:'M3 12l6 6L21 6',link:'M9 15l6-6M7 10l-2 2a5 5 0 0 0 7 7l2-2M17 14l2-2a5 5 0 0 0-7-7l-2 2',
 team:'M9 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8M2 21a7 7 0 0 1 14 0M16 5q6 3 0 7M18 15q4 1 4 6',
};
function icon(n){return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+drawings[n]+'"/></svg>'}
all('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i));
const topics=['Bedir','Uhud','Hendek','Medine','Diğer'],kinds=['Tefsir','Ansiklopedi','Siyer','Hadis','Fıkıh','Tarih','Dil','Diğer'];
const localKey='hatirla.hendek.kaynaklar.v1',key='hatirla.ortak.v1',dialog=$('panel');
function get(k){try{return localStorage.getItem(k)}catch{return null}}
function put(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}
function readLocal(){
 try{
  const x=JSON.parse(get(localKey));
  if(x?.format!=='hendek-kaynaklari'||x.version!==1||!Array.isArray(x.records))return [];
  return x.records.filter(r=>r&&['name','place','url','summary','question'].every(k=>typeof r[k]==='string'))
 }catch{return []}
}
function flat(t){return String(t||'').normalize('NFD').toLowerCase().replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/ı/g,'i').replace(/[^a-z0-9\u0621-\u064a]+/g,' ').trim()}
function esc(t){return String(t??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]))}
function cleanUrl(s){
 try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&/^[a-z0-9.-]+\.[a-z]{2,}$/.test(u.hostname)&&!/(^|\.)(local|internal|localhost|test|invalid)$/.test(u.hostname)?u:null}catch{return null}
}
function device(create){
 let token=get(key+'.device');
 if(token&&/^[a-f0-9]{64}$/.test(token))return token;
 if(!create)return '';
 token=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
 if(!put(key+'.device',token))throw Error('Paylaşımı daha sonra yönetebilmek için bu tarayıcıda site verilerini saklamaya izin ver.');
 return token
}
let mode=null,cards=examples,view='all',topic='',limit=12,loaded=false,fetching=0,busy=false,lastKey='',toastHandle;
const setFromStorage=name=>{try{return new Set(JSON.parse(get(key+name)||'[]').filter(s=>typeof s==='string'))}catch{return new Set()}};
let saved=setFromStorage('.saved'),blocked=setFromStorage('.hidden');
function toast(m){
 const t=$('toast');(dialog.open?dialog:document.body).append(t);t.textContent=m;t.hidden=false;
 clearTimeout(toastHandle);toastHandle=setTimeout(()=>t.hidden=true,3600)
}
async function request(action,params={}){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),15000);
 try{
  const token=device(action!=='list');
  let response;
  try{
   response=await fetch(api,{method:'POST',credentials:'omit',cache:'no-store',headers:{'Content-Type':'text/plain;charset=UTF-8'},signal:ctrl.signal,body:JSON.stringify({...params,action,token})});
  }catch{throw Error('Ortak kütüphaneye bağlanılamadı. İnternet bağlantını kontrol edip tekrar dene.')}
  let data;
  try{data=await response.json()}catch{throw Error('Yanıt alınamadı. Lütfen tekrar dene.')}
  if(!response.ok)throw Error(data.error||'İşlem tamamlanamadı. Tekrar dene.');
  return data;
 }finally{clearTimeout(timer)}
}
async function refresh(manual=false){
 const id=++fetching;
 if(manual)$('refresh').classList.add('turn');
 try{
  const rows=[];let before,nextMode;
  do{
   const r=await request('list',{before,includeOwn:true});
   if(id!==fetching)return;
   nextMode=r.mode||'open';
   rows.push(...r.rows);before=r.more
  }while(before);
  cards=[...rows,...examples];loaded=true;mode=nextMode;
  if(dialog.open)updateSubmissionNotice();
  $('network').hidden=true;
  render();
  if(manual)toast('Kütüphane güncellendi.');
  if(location.hash.startsWith('#kaynak-')&&!dialog.open&&lastKey!==location.hash)openLink();
 }catch(e){
  if(id!==fetching)return;
  $('network').textContent=(loaded?'Güncelleme yapılamadı. Son listeyi görüyorsun.':'Şimdilik yalnızca atölye örnekleri görünüyor.')+' Yenile düğmesiyle tekrar dene.';
  $('network').hidden=false;
 }finally{if(id===fetching)$('refresh').classList.remove('turn')}
}
const wordsToSkip=new Set(['ve','mi','mu','ne','icin','bir','ile','hangi','kim','nasil','de','da','bu','neden','kac','nedir','nerede','miydi','neden','kimdir']);
function published(r){
 return r.sample||r.status==='published'||r.status===undefined
}
function visible(r){
 if(blocked.has(r.id))return false;
 if(view==='mine')return Boolean(r.mine);
 return published(r)&&(view==='all'||saved.has(r.id))
}
function filtered(){
 const raw=flat($('query').value);
 let words=raw.split(' ').filter(w=>w.length>1&&!wordsToSkip.has(w));if(!words.length&&raw)words=[raw];
 const rows=cards.filter(r=>visible(r)&&(!topic||r.topic===topic));
 if(!words.length)return rows;
 return rows.map(r=>{
  const head=flat(r.question+' '+r.topic+' '+r.place),rest=flat(r.summary+' '+r.name+' '+r.kind);
  let n=0,score=0;
  for(const w of words){
   const short=w.length>5?w.slice(0,5):w;
   const hit=head.includes(w)?7:rest.includes(w)?4:head.includes(short)?3:rest.includes(short)?1:0;
   if(hit){n++;score+=hit}
  }
  return {r,n,score}
 }).filter(x=>x.n>=Math.ceil(words.length*.6)).sort((a,b)=>b.score-a.score).map(x=>x.r)
}
function statusBadge(r){
 if(r.status==='pending')return '<span class="status pending">Onay bekliyor</span>';
 if(r.status==='hidden')return '<span class="status hidden">Gizlendi</span>';
 if(r.verified===1||r.verified===true)return '<span class="status verified">'+icon('check')+'Yönetici onaylı</span>';
 return ''
}
function badges(r){
 return '<div class="tag"><span data-tone="'+esc(r.topic)+'">'+esc(r.topic)+'</span><small>'+esc(r.kind)+'</small>'+statusBadge(r)+'</div>'
}
function card(r){
 const name=r.name;
 const mark=saved.has(r.id);
 const marker=published(r)?'<button class="mark" aria-label="'+(mark?'Kaydedilenlerden çıkar':'Kaydet')+'" aria-pressed="'+mark+'">'+icon('bookmark')+'</button>':'';
 return '<article class="card" data-id="'+esc(r.id)+'"><div class="cardtop">'+badges(r)+marker+'</div>'+
 '<h3><button>'+esc(r.question)+'</button></h3><p dir="auto">'+esc(r.summary)+'</p>'+
 '<div class="author">'+icon(r.sample?'book':'team')+'<div><strong>'+esc(name)+' · '+esc(r.place)+'</strong><small>'+(r.sample?'Atölye örneği':(r.mine?'Senin paylaşımın':'Katılımcı paylaşımı')+' · '+new Date(r.created).toLocaleDateString('tr-TR',{day:'numeric',month:'short'}))+'</small></div></div></article>'
}
let previousMarkup='';
function render(){
 const privateCount=cards.filter(r=>r.mine&&!published(r)).length;
 $('unpublished').hidden=!privateCount;
 $('unpublished').textContent=String(privateCount);
 $('unpublished').setAttribute('aria-label',privateCount+' bekleyen veya gizli paylaşım');
 const base=cards.filter(visible),cols=['',...topics.filter(t=>t===topic||base.some(r=>r.topic===t))];
 const group=cols.map(t=>'<button data-topic="'+t+'" aria-pressed="'+(t===topic)+'">'+(t||'Tümü')+'</button>').join('');
 if($('topics').dataset.code!==group){$('topics').innerHTML=group;$('topics').dataset.code=group}
 all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
 const arr=filtered(),query=$('query').value.trim();
 $('game').disabled=!arr.some(published);
 const pending=readLocal().filter(x=>!cards.some(y=>y.mine&&x.question===y.question&&x.name===y.name&&x.place===y.place));
 $('personal').hidden=!pending.length||view!=='all'||!!topic||!!query;
 $('personal').querySelector('span').textContent='Bu tarayıcıda '+pending.length+' kişisel kaynağın var.';
 $('heading').textContent=query?'Sonuçlar':view==='all'?topic||'Tüm kaynaklar':view==='mine'?'Paylaştıklarım':'Kaydettiklerim';
 $('count').textContent='('+arr.length+')';$('clear').hidden=!query;$('more').hidden=arr.length<=limit;
 const empty=topic||query?['Eşleşme bulunamadı','Daha kısa bir kelime dene veya filtreleri temizle.','Filtreleri temizle']:view==='saved'?['Henüz kaynak kaydetmedin','Kaynağın köşesindeki yer imiyle daha sonra okumak istediklerini buraya ekle.','Kaynakları keşfet']:['İlk kaynağını paylaş','Burada bu tarayıcıdan paylaştığın kaynaklar görünür.','Kaynak paylaş'];
 const markup=arr.length?arr.slice(0,limit).map(card).join(''):'<div class="empty"><h3>'+empty[0]+'</h3><p>'+empty[1]+'</p><button id="reset" class="primary">'+empty[2]+'</button></div>';
 if(previousMarkup!==markup){$('liste').innerHTML=markup;previousMarkup=markup}
}
function reset(next='all'){view=next;topic='';$('query').value='';limit=12;render()}
function saveCard(r){
 if(!published(r))return;
 const set=new Set(saved);if(set.has(r.id))set.delete(r.id);else set.add(r.id);
 if(!put(key+'.saved',JSON.stringify([...set]))){toast('Bu tarayıcıda kaydedilemedi.');return}
 saved=set;render();if(dialog.open)detail(r);toast(saved.has(r.id)?'Kaydettiklerine eklendi.':'Kaydettiklerinden çıkarıldı.')
}
function modal(title,html){
 $('toast').hidden=true;$('dialogTitle').textContent=title;$('panelBody').innerHTML=html+'<div id="error" role="alert"></div>';
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('dialogTitle').focus({preventScroll:true});
}
function closePanel(){if(!busy)dialog.close()}
dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
dialog.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closePanel()});
dialog.addEventListener('close',()=>{document.body.append($('toast'))});
function button(id,label,kind='outlined'){return '<button type="button" id="'+id+'" class="'+kind+'">'+label+'</button>'}
function citation(r){
 const u=cleanUrl(r.url);
 return '<div class="citation"><strong>'+esc(r.name)+'</strong><div>'+esc(r.place)+'</div>'+(u?'<a rel="noopener noreferrer" target="_blank" href="'+esc(u.href)+'">'+icon('link')+' Kaynağı aç · '+esc(u.hostname.replace('www.',''))+'</a>':'')+'</div>'
}
function bodyOf(r){
 return badges(r)+'<h3>'+esc(r.question)+'</h3><p dir="auto">'+linkedSummary(r.summary)+'</p>'+citation(r)
}
function detail(r){
 const own=r.mine;
 const info=r.status==='pending'?'Kaydın yönetici onayını bekliyor. Onaylanınca herkes görebilecek.':
  r.status==='hidden'?'Bu kayıt ortak listeden kaldırıldı. Yalnızca sen ve yönetici görebilirsiniz.':
  r.sample?'Okuma alıştırması için hazırlanan bir özettir.':'Katılımcı özeti. Bilgileri kullanmadan önce eserle karşılaştır.';
 modal(r.sample?'Atölye örneği':own?'Paylaşımım':'Katılımcı paylaşımı',bodyOf(r)+
 '<p class="minor">'+info+'</p>'+
 (published(r)?'<div class="buttons">'+button('saveCard',icon(saved.has(r.id)?'check':'bookmark')+(saved.has(r.id)?'Kaydedildi':'Kaydet'),'primary')+button('copy',icon('link')+'Bağlantıyı kopyala')+'</div>':'')+
 (own?'<div class="row">'+button('edit','Düzenle','small')+button('remove','Paylaşımı kaldır','small danger')+'</div>':r.sample?'':button('flag','Sorun bildir','small danger')));
 if(published(r)){
  $('saveCard').onclick=()=>saveCard(r);
  $('copy').onclick=()=>copyLink(r)
 }
 if(own){
  $('edit').onclick=()=>form({...r},r.id);
  $('remove').onclick=()=>confirmAction(r,true)
 }else if(!r.sample)$('flag').onclick=()=>confirmAction(r,false);
}
async function copyLink(r){
 const href=new URL(location.href);href.search='';href.hash='kaynak-'+r.id;
 try{await navigator.clipboard.writeText(href.href);toast('Kaynak bağlantısı kopyalandı.')}
 catch{const e=document.createElement('input');e.value=href.href;e.readOnly=true;e.setAttribute('aria-label','Kaynak bağlantısı');$('panelBody').append(e);e.select()}
}
async function runMutation(buttonId,fun){
 if(busy)return;busy=true;
 const b=$(buttonId);b.disabled=true;const others=all('#panelBody button').filter(t=>t!==b);others.forEach(t=>t.disabled=true);const label=b.textContent;b.textContent='İşleniyor…';$('error').textContent='';
 try{await fun()}
 catch(e){$('error').textContent=e.message;$('error').scrollIntoView({block:'nearest'})}
 finally{b.disabled=false;others.forEach(t=>t.disabled=false);b.textContent=label;busy=false}
}
function confirmAction(r,own){
 const action=own?'remove':'flag';
 modal(own?'Paylaşımı kaldır':'Sorun bildir','<h3>'+esc(r.question)+'</h3><p>'+(own?'Ortak kütüphanedeki paylaşım kaldırılacak. Kişisel kaynakların korunacak.':'Kayıt senin listenden gizlenir. Üç farklı cihazdan bildirim gelirse ortak listeden de gizlenir.')+'</p><div class="buttons">'+button('back','Vazgeç')+button('confirmRemove',own?'Kaldır':'Bildir ve gizle','primary')+'</div>');
 $('back').onclick=()=>detail(r);
 $('confirmRemove').onclick=()=>runMutation('confirmRemove',async()=>{
  await request(action,{id:r.id});
  if(!own){blocked.add(r.id);put(key+'.hidden',JSON.stringify([...blocked]))}
  cards=cards.filter(c=>c.id!==r.id);dialog.close();render();toast(own?'Paylaşım kaldırıldı.':'Kaynak gizlendi.');refresh();
 })
}


function classify(r){
 const text=flat([r.name,r.place,r.question,r.summary].join(' '));
 const subject=[r.question,r.place,r.summary].map(t=>topics.slice(0,-1).find(x=>flat(t).includes(flat(x)))).find(Boolean);
 return {...r,topic:subject||'Diğer',
 kind:text.includes('tefsir')||text.includes('kur an yolu')?'Tefsir':text.includes('ansiklopedi')||text.includes('tdv')?'Ansiklopedi':
 text.includes('buhari')||text.includes('hadis')?'Hadis':text.includes('fikih')?'Fıkıh':'Siyer'}
}
function start(){
 const local=readLocal();
 if(!local.length){form();return}
 modal('Kaynak paylaş','<h3>Kayıtlarımdan seç</h3><p>Önizlemek için bir kayda dokun. Dilersen paylaşmadan önce düzenleyebilirsin.</p>'+
 button('new',icon('plus')+' Yeni kaynak yaz','outlined full')+
 local.map((r,i)=>'<button class="choice" data-local="'+i+'">'+esc(r.question)+'<small>'+esc(r.name)+' · '+esc(r.place)+'</small></button>').join('')+
 '<p class="minor">Sadece onayladığın kayıt paylaşılır. Diğerleri bu cihazda kalır.</p>');
 $('new').onclick=()=>form();
 all('[data-local]').forEach(b=>b.onclick=()=>fromPersonal(local[+b.dataset.local]));
}
function fromPersonal(original){
 const r=classify(original);
 const match=cards.find(c=>c.mine&&c.name===r.name&&c.question===r.question&&c.place===r.place);
 if(match){if(!published(match))reset('mine');detail(match);return}
 if(r.url&&!cleanUrl(r.url)){form(r);$('error').textContent='Önce kaynak bağlantısını kontrol et veya boş bırak.';return}
 preview(r)
}
function select(id,label,opts,value){
 return '<label class="select">'+label+'<select id="'+id+'">'+opts.map(t=>'<option'+(value===t?' selected':'')+'>'+t+'</option>').join('')+'</select>'+icon('down')+'</label>'
}
function updateSubmissionNotice(){
 const notice=$('submissionNotice');
 if(!notice||busy)return;
 const editing=notice.dataset.editing,previous=editing&&cards.find(r=>r.id===editing);
 const previewing=Boolean($('publish'));
 const hidden=previous?.status==='hidden',awaiting=previous?.status==='pending'||mode==='review';
 const info=[];
 if(hidden)info.push('Düzenlesen de kaydın gizli kalır.');
 else if(awaiting)info.push(editing?'Kaydın yönetici onayına sunulur. Onaylanana kadar ortak listede görünmez.':'Kaydın önce yöneticiye gider. Onaylanınca herkes görebilir.');
 else if(!mode)info.push('Yönetici onayı gerekebilir.');
 if(previous?.verified)info.push('Düzenlediğinde yönetici onayı rozeti kaldırılır.');
 if(previewing){
  if(!hidden&&!awaiting)info.push('Yayımlandığında bu kaydı bağlantıyı açan herkes görebilir.');
  info.push('Paylaşımını bu tarayıcıdan yönetebilirsin. Site verilerini silme.');
  $('publish').textContent=hidden?'Güncelle':awaiting?'Onaya gönder':editing?'Güncelle':'Kütüphanede paylaş';
 }
 notice.hidden=!info.length;
 notice.textContent=info.join(' ')
}
function submissionNotice(editing){
 return '<p class="notice" id="submissionNotice" role="status" data-editing="'+esc(editing||'')+'"></p>'
}
function form(r={},editing=''){
 const topicValue=r.topic||(topic||'Diğer');
 modal(editing?'Kaynağı düzenle':'Kaynak paylaş',submissionNotice(editing)+
 (!editing&&!readLocal().length?'<details class="where"><summary>Önceki kayıtlarımı nasıl bulurum?</summary><p class="minor">Bu bağlantıyı kaynağı eklediğin telefonda, aynı tarayıcıyla aç. “Kaynak paylaş”a dokunduğunda kayıtların listelenir. Yedeğin varsa <a href="../hendek/#kaynaklar">Kişisel kaynaklarım</a> bölümünden yükleyebilirsin.</p></details>':'')+
 '<form id="editor"><label>Soru<input id="question" required minlength="4" maxlength="220" placeholder="Örn. Uhud’da okçular nerede görev aldı?"></label>'+
 '<label>Kısa özet<textarea id="summary" required rows="3" minlength="8" maxlength="500" placeholder="Bulgunu yaz. Birden fazla https:// bağlantısını aralarında boşluk bırakarak ekleyebilirsin."></textarea></label>'+
 '<div class="row">'+select('topic','Konu',topics,topicValue)+select('kind','Tür',kinds,r.kind||'Siyer')+'</div>'+
 '<label>Eser veya kurum<input id="name" required maxlength="120" placeholder="Örn. TDV İslâm Ansiklopedisi"></label>'+
 '<label>Sayfa, madde veya âyet<input id="place" required maxlength="100" placeholder="Örn. Uhud Gazvesi"></label>'+
 '<label>Kaynak bağlantısı <span>· isteğe bağlı</span><input type="url" maxlength="700" id="url" placeholder="https://"></label>'+
 '<p class="minor">Ad, e-posta veya telefon bilgisi yazma. Paylaşmadan önce bir önizleme göreceksin.</p>'+
 '<div class="buttons">'+button('return','Geri')+'<button type="submit" class="primary" id="preview">Önizle</button></div></form>');
 updateSubmissionNotice();
 const fields=['name','place','summary','question','url'];
 for(const k of fields)$(k).value=r[k]||'';
 $('return').onclick=()=>editing?detail(cards.find(c=>c.id===editing)||r):readLocal().length?start():closePanel();
 let autoTopic=!r.topic&&!topic,autoKind=!r.kind;
 $('topic').onchange=()=>autoTopic=false;$('kind').onchange=()=>autoKind=false;
 const values=()=>Object.fromEntries(fields.map(k=>[k,$(k).value.trim()]));
 $('editor').oninput=evt=>{
  if(!fields.includes(evt.target.id))return;
  const guess=classify(values());
  if(autoTopic)$('topic').value=guess.topic;if(autoKind)$('kind').value=guess.kind;
 };
 $('editor').onsubmit=e=>{
  e.preventDefault();
  const row={...values(),topic:$('topic').value,kind:$('kind').value};
  if(row.url&&!cleanUrl(row.url)){$('error').textContent='Kaynak bağlantısı için geçerli bir https adresi kullan.';$('url').focus();return}
  if(!row.name||!row.place||row.question.length<4||row.summary.length<8){$('error').textContent='Lütfen soru, özet, eser ve sayfa bilgilerini kontrol et.';return}
  preview(row,editing)
 }
}
function preview(r,editing){
 modal('Paylaşım önizlemesi',bodyOf(r)+
 submissionNotice(editing)+
 '<div class="buttons">'+button('change','Düzenle')+button('publish',editing?'Güncelle':'Kütüphanede paylaş','primary')+'</div>');
 updateSubmissionNotice();
 $('change').onclick=()=>form(r,editing);
 $('publish').onclick=()=>runMutation('publish',async()=>{
  const {topic,kind,name,place,question,summary,url}=r;
  const a=await request(editing?'edit':'publish',{topic,kind,name,place,question,summary,url,id:editing,consent:true,expectedMode:mode});
  mode=a.mode||mode;
  const row={...r,mine:1,id:a.id,status:a.status||'published',verified:0,created:cards.find(c=>c.id===a.id)?.created||Date.now()};
  fetching++;cards=[row,...cards.filter(c=>c.id!==a.id)];dialog.close();reset(published(row)?'all':'mine');
  window.scrollTo(0,0);
  toast(row.status==='pending'?'Kaydın yöneticiye gönderildi. Durumunu Paylaştıklarım’da görebilirsin.':
   row.status==='hidden'?'Güncellendi. Kaydın gizli kalacak.':editing?'Paylaşımın güncellendi.':'Paylaşıldı. Artık herkes bu kaydı görebilir.');
  refresh()
 })
}
function openLink(){
 if(location.hash==='#benim'){reset('mine');return}
 if(!location.hash.startsWith('#kaynak-'))return;
 const id=location.hash.slice(8),r=cards.find(x=>x.id===id);
 if(!r&&!loaded)return;
 lastKey=location.hash;
 if(r&&published(r)&&!blocked.has(r.id))detail(r);else toast('Bu kayıt artık kütüphanede görünmüyor.')
}
function quiz(){
 const deck=filtered().filter(published);
 if(!deck.length){toast('Önce çalışmak istediğin kaynakları seç.');return}
 for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 const batch=deck.slice(0,5);let index=0;const again=[];
 function show(){
  if(index>=batch.length){
   modal('Tur tamamlandı','<div class="quiz"><img src="../bir-satir/muhur.svg" width="65" height="65" alt=""><h3>'+batch.length+' soruyu gözden geçirdin.</h3><p>'+(again.length?again.length+' soruyu tekrar etmek için ayırdın.':'Bu turda tüm cevapları hatırladın.')+'</p></div>'+
   (again.length?button('retry','Ayırdıklarımı tekrar et','primary full'):'')+button('end','Kütüphaneye dön','outlined full'));
   $('end').onclick=closePanel;if(again.length)$('retry').onclick=()=>{batch.splice(0,batch.length,...again);again.length=0;index=0;show()};return
  }
  const r=batch[index];modal('Kendini sına · '+(index+1)+' / '+batch.length,badges(r)+'<div class="quiz"><h3>'+esc(r.question)+'</h3></div><p class="minor">Önce kendi cevabını düşün, sonra kaynakla karşılaştır.</p>'+button('show','Cevabı göster','primary full'));
  $('show').onclick=()=>{
   modal('Cevabı karşılaştır',bodyOf(r)+'<div class="buttons">'+button('repeat','Tekrar çalış')+button('good','Hatırladım','primary')+'</div>');
   $('good').onclick=()=>{index++;show()};$('repeat').onclick=()=>{again.push(r);index++;show()}
  }
 }
 show()
}
$('game').onclick=quiz;
$('help').onclick=()=>{
 modal('Nasıl kullanılır?', '<div class="steps"><p><b>Kaynak keşfet</b>Bir konu seç veya sorunu arama kutusuna yaz. Karta dokunup özeti oku ve bağlantı varsa asıl kaynağa git.</p><p><b>Kendi çalışmanı paylaş</b>“Kaynak paylaş”a dokun. Bu tarayıcıda Hendek çalışmasına eklediğin bir kayıt varsa seçebilirsin. Önizlemeyi kontrol edip paylaş. Paylaşmadığın kayıtlar cihazında kalır.</p><p><b>Paylaşımını takip et</b>Serbest paylaşımda kaydın hemen yayımlanır. Onaylı paylaşımda yönetici önce kaydını inceler. Onay bekleyen ve gizlenen kayıtlarını yalnızca “Paylaştıklarım” bölümünde görebilirsin. Yanındaki sayı bu kayıtların toplamıdır.</p><p><b>Arkadaşının çalışmasını gör</b>Paylaşımlar kendiliğinden güncellenir. Hemen görmek için yenile simgesine dokun. Yer imiyle kaydettiğin kartlar bu tarayıcıda görünür.</p><p><b>Sonra tekrar et</b>“Kendini sına” listedeki yayımlanmış kaynakları sorulara dönüştürür. Paylaşımlarını aynı tarayıcıdan düzenleyebilir veya kaldırabilirsin.</p></div>'+button('ok','Anladım','primary full'));
 $('ok').onclick=closePanel;
};
$('topics').onclick=e=>{const b=e.target.closest('[data-topic]');if(!b)return;topic=b.dataset.topic;limit=12;render();const selected=document.querySelector('#topics [aria-pressed=true]');selected.focus({preventScroll:true});selected.scrollIntoView({block:'nearest',inline:'nearest'})};
$('query').oninput=()=>{limit=12;render()};
$('query').onkeydown=e=>{if(e.key==='Enter'){$('query').blur();$('liste').scrollIntoView({block:'start'})}};
$('clear').onclick=()=>{$('query').value='';render();$('query').focus()};
$('personal').onclick=start;$('add').onclick=start;$('refresh').onclick=()=>refresh(true);
$('more').onclick=()=>{limit+=12;render()};
all('[data-view]').forEach(b=>b.onclick=()=>reset(b.dataset.view));
$('liste').onclick=e=>{
 if(e.target.closest('#reset')){if(view==='mine'&&!topic&&!$('query').value.trim())start();else reset();return}
 const card=e.target.closest('.card');if(!card)return;
 const r=cards.find(c=>c.id===card.dataset.id);
 if(e.target.closest('.mark'))saveCard(r);else detail(r)
};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!busy)refresh()});
window.addEventListener('storage',e=>{if(e.key===localKey)render();if(e.key===key+'.saved'){saved=setFromStorage('.saved');render()}});
window.addEventListener('hashchange',openLink);
if(location.hash==='#benim')reset('mine');else render();
refresh();
setInterval(()=>{if(!document.hidden&&!busy&&(!dialog.open||$('submissionNotice')))refresh()},20000);
if(location.hash==='#ekle'){
 history.replaceState(null,'',location.pathname);
 let chosen=null;
 try{chosen=sessionStorage.getItem('hendek.paylas');sessionStorage.removeItem('hendek.paylas')}catch{}
 const found=readLocal().find(r=>r.question===chosen);
 if(found)fromPersonal(found);else start();
}
