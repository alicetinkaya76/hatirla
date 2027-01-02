import {illustration,credits} from './dergi.js?v=1';
import {workshopPage} from './atolye.js?v=uyun1';
import {mountSina} from './sina.js?v=uyun1';
import {linkedSummary,cardSummary} from './linkler.js';
import {examples} from './kaynak.js';
import {mountQuests,quests} from './gorev.js?v=uyun1';
import {mountGraph} from './ag.js';
import {mountReader} from './oku.js';
import {mountBook} from './kitap.js?v=uyun1';
import {mountAssistant} from './asistan.js?v=4';
const art={
 book:'M12 6Q7 3 2 4v15q6-1 10 2 4-3 10-2V4q-5-1-10 2v15',
 library:'M3 4h4v16H3zM7 5h4v15H7zM13 5l4-1 4 15-4 1zM3 8h8M3 16h8',
 pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
 close:'M5 5l14 14M19 5L5 19',chevron:'M9 6l6 6-6 6',arrow:'M3 12h18m-7-7 7 7-7 7',
 check:'M4 12l5 5L20 6',plus:'M4 12h16M12 4v16',link:'M9 15l6-6M7 10l-2 2a5 5 0 0 0 7 7l2-2M17 14l2-2a5 5 0 0 0-7-7l-2 2',
 spark:'M10 4c1 7 2 8 8 9-6 1-7 2-8 9-1-7-2-8-8-9 6-1 7-2 8-9M19 2v6m-3-3h6',
 award:'M19 9A7 7 0 1 1 5 9a7 7 0 1 1 14 0M8 15l-2 7 6-3 6 3-2-7M10 9l1 1 3-3',
 target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l6-6 1-4 1 2 2 1-4 1',
 shield:'M12 2l8 3v7q0 6-8 10-8-4-8-10V5zM8 12l3 3 5-6',
 lock:'M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4M12 15v2',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 history:'M3 11a9 9 0 1 1 1 6M3 6v5h5M12 7v5l3 2',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-2.5 5.5L8 16l2.5-5.5z',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 8 0 0 1 16 0M19 5v5m-2-2h4',
 bookmark:'M5 3h14v18l-7-5-7 5z',download:'M3 15v6h18v-6M12 3v13M6 10l6 6 6-6',
 focus:'M3 9V3h6M15 3h6v6m0 6v6h-6M9 21H3v-6',copy:'M9 8h12v13H9zM5 16H3V3h12v2'
};
function icon(n){return `<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${art[n]||art.compass}"/></svg>`}
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=$('main'),sheet=$('sheet'),body=$('sheetBody'),storage='hatirla.nur.',shared='hatirla.ortak.v1.';
const read=(k,def=null)=>{try{return JSON.parse(localStorage.getItem(storage+k))??def}catch{return def}};
function write(k,v){try{localStorage.setItem(storage+k,JSON.stringify(v));return true}catch{return false}}
function readStr(k){try{return localStorage.getItem(k)}catch{return null}}
function secret(k){let s=readStr(k);if(!/^[a-f0-9]{64}$/.test(s)){
 s=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');
 try{localStorage.setItem(k,s)}catch{throw Error('Bu özellik için tarayıcıda site verilerine izin ver.')}
}return s}
const btn=(at,txt,ic='',cl='tool',val='')=>`<button type="button" data-action="${at}" data-val="${esc(val)}" class="${cl}">${ic?icon(ic):''}${txt}</button>`;
const arrow=icon('arrow'),nav=[['harita','Keşfet','compass'],['oku','Oku','book'],['lab','Laboratuvar','layers'],['gorev','Görevlerim','target'],['kitaplik','Kütüphanem','library']];
$('nav').innerHTML=nav.map(([id,label,ic])=>`<a href="#${id}" id="n-${id}" aria-label="${label}">${icon(ic)}<span>${label}</span><b>${({gorev:'Görevler',kitaplik:'Kitaplık',lab:'Atölye'})[id]||label}</b></a>`).join('');
const targetHost=['127.0.0.1','localhost'].includes(location.hostname)?'http://127.0.0.1:8797':'https://nurul-uyun-ortak-kutuphane.aurora-flute-3467.chatgpt.site';
async function call(endpoint,payload){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),13000);
 try{
  let r,data;
  try{r=await fetch(targetHost+'/api/'+endpoint,{method:'POST',credentials:'omit',cache:'no-store',headers:{'Content-Type':'text/plain;charset=UTF-8'},signal:c.signal,body:JSON.stringify(payload)});data=await r.json()}
  catch{throw Error('Bağlantı kurulamadı. Yeniden dene.')}
  if(!r.ok)throw Error(data.error||'İşlem tamamlanamadı. Tekrar dene.');return data
 }finally{clearTimeout(t)}
}
let rows=[],mode='',online=false,fetchId=0;
function hidden(){try{return new Set(JSON.parse(readStr(shared+'hidden')||'[]'))}catch{return new Set()}}
const ids=['kok','ayet','rivayet','tarih','mekan','hukum','hata'];
const done=new Set(ids.filter(id=>read('done-'+id))),visits=new Set(read('visited',[])),pairs=read('pairs',[]);
let page='',param='',chosen='Hendek',graph=null,toastId,feed=null,errorFeed=false;
let counts=()=>{const own=rows.filter(r=>r.mine),verified=own.filter(r=>r.verified),connections=verified.filter(r=>r.related&&rows.some(p=>p.id===r.related&&!p.mine));
 const index=new Set(allRows().map(r=>r.id));
 const valid=pairs.filter(p=>[p.a,p.b].every(id=>index.has(id)));
 const score=own.length*15+verified.length*30+connections.length*20+valid.length*25+[...done].reduce((sum,id)=>sum+(id==='hata'?40:10),0);
 return {score,own,verified,connections,valid}
};
const allRows=()=>{const ignore=hidden();return [...rows.filter(r=>!ignore.has(r.id)),...examples]};
function badge(){const {score}=counts();document.querySelector('.score').innerHTML=icon('award')+score+' <span>puan</span>'}
function toast(t){const b=$('toastNur');(sheet.open?sheet:document.body).append(b);b.hidden=false;b.textContent=t;clearTimeout(toastId);toastId=setTimeout(()=>b.hidden=true,3300)}
function modal(title,html){graph=null;sheet.classList.remove('wideSheet');$('toastNur').hidden=true;$('sheetTitle').textContent=title;body.innerHTML=html;if(!sheet.open)sheet.showModal();sheet.scrollTop=0;$('sheetTitle').focus({preventScroll:true})}
function dismiss(){if(sheet.open)sheet.close()}
$('shut').innerHTML=icon('close');$('shut').onclick=dismiss;sheet.onclose=()=>document.body.append($('toastNur'));
function go(where,extra=''){dismiss();let hash='#'+where+(extra?'/'+encodeURIComponent(extra):'');if(hash===location.hash)render();else location.hash=hash}
const find=t=>go('kitaplik',t);
async function sync(){
 const id=++fetchId;let before,policy;const next=[];
 try{
  do{const data=await call('library',{action:'list',before,token:readStr(shared+'device')||''});next.push(...data.rows.filter(r=>r.status==='published'));before=data.more;policy=data.mode}while(before);
  if(id===fetchId){const changed=!online||JSON.stringify(rows)!==JSON.stringify(next);online=true;mode=policy;rows=next;
   if(changed)updateDynamic()}
  return next.filter(r=>!hidden().has(r.id))
 }catch(e){if(id===fetchId){online=false;updateDynamic()}throw e}
}
function visit(k){if(visits.has(k))return;visits.add(k);write('visited',[...visits]);badge()}
const dateId=()=>Math.floor((Date.now()+10800000)/86400000);
let workshop=read('joined')===dateId(),liveSeq=0;
async function pulse(send=workshop){
 const req=++liveSeq;
 const b={action:'stats'};
 if(send&&workshop&&read('joined')===dateId()){
  let mask=0;ids.forEach((id,i)=>{if(read('done-'+id)===dateId())mask|=1<<i});
  Object.assign(b,{action:'pulse',key:secret(storage+'browser'),mask,latest:read('latest')})
 }
 try{const result=await call('nur',b);if(req===liveSeq){feed=result;errorFeed=false;renderLiveData()}}
 catch{if(req===liveSeq){errorFeed=true;renderLiveData()}}
}
function complete(id){
 if(!ids.includes(id))return 0;
 const fresh=!done.has(id);done.add(id);
 write('done-'+id,dateId());write('latest',id);badge();
 if(workshop)pulse(true).catch(()=>{});
 return fresh?(id==='hata'?40:10):0
}
function bindings(){return {topic:param,target:param,go,find,icon,toast,getRows:sync,rows:rows.filter(r=>!hidden().has(r.id)),samples:examples,visit,complete,done:[...done],prompt:ask,shareDraft:d=>add('',d),linkedSummary}}
function ask(t){
 modal('Yapay zekâ ile dene',`<p>İstemi kopyala ve kullandığın yapay zekâya yapıştır. Hazır bir cevap beklemeden önce kendi tahminini yaz.</p>
 <textarea id="promptText" rows="7" aria-label="Yapay zekâya gönderilecek istem">${esc(t)}</textarea>
 ${btn('copyPrompt','İstemi kopyala','copy','cta fill')}
 <p class="smallnote">Hesap veya uygulama gerekmeyen alıştırma için kaynak asistanını da kullanabilirsin. Yanıtı asıl metinle karşılaştır. Kişisel bilgilerini paylaşma.</p>
 ${btn('assistant','Telefonda kaynak bul','spark','tool fill')}`)
}
async function copy(str){try{await navigator.clipboard.writeText(str);toast('Kopyalandı.')}catch{modal('Metni seçip kopyala','<textarea id="copyfield" rows="6" readonly>'+esc(str)+'</textarea>');$('copyfield').select()}}

const atlas={
 Hendek:{ar:'الخَنْدَق',line:'Gazveler · s. 41',quest:'ayet',work:'Âyette Hendek adı geçiyor mu?',date:'627',code:2},
 Bedir:{ar:'بَدْر',line:'Gazveler · s. 41',quest:'mekan',work:'İki kervan yolu nerede kesişir?',date:'624',code:0},
 Uhud:{ar:'أُحُد',line:'Gazveler · s. 41',quest:'tarih',work:'Uhud hangi iki gazve arasındaydı?',date:'625',code:1},
 Hicret:{ar:'الهِجْرَة',line:'Hicret · s. 40',quest:'kok',work:'Yeni bir kelime kökü bul.',date:'622',code:-1},
 'İbrâhim':{ar:'إِبْرَاهِيم',line:'Aile · s. 82',quest:'rivayet',work:'İki rivayet aynı anı mı anlatıyor?',date:'Medine',code:-2}
};
const baseTopic=t=>['İbrâhim','Hicret','Medine','Mekke'].includes(t)?'Medine':t;
function network(){
 const t=atlas[chosen],topic=baseTopic(chosen),people=allRows().filter(x=>x.topic===topic&&!x.sample),comparison=t.code>=0;
 const branches=[
 ['book','Arapça metin',t.line,'read',chosen],
 comparison?['layers','Âyet ve tefsir',examples[t.code].place.split(' · ').at(-1),'detail',examples[t.code].id]:
  t.code===-2?['layers','Hadis','İki rivayet','read','Hadis']:['layers','Kök sözlüğü','ه ج ر','read','Hicret'],
 ['pin','Mekân','Haritada gör','place',chosen],
 comparison?['history','Siyer','TDV · '+t.date,'detail',examples[t.code+3].id]:
  t.code===-2?['shield','Fıkıh','Dört mezhep','read','Fıkıh']:['history','Hicret yolu','Mekke → Medine','read','Hicret'],
 ['target','Görev',quests.find(q=>q.id===t.quest)?.field,'quest',t.quest],
 ['user','Katkılar',online?people.length+' paylaşım':'Kaynaklara git','contributors',topic]
 ];
 return `<div class="sky">
 <svg class="paths" preserveAspectRatio="none" viewBox="0 0 700 310" aria-hidden="true">
 <g stroke="#becfc3" fill="none" stroke-width="1.5" stroke-dasharray="5 4"><path d="M122 60C224 60 230 155 350 155S490 60 578 60M122 250C225 250 222 155 350 155S482 250 578 250M350 155H115M350 155H585"/></g>
 <g stroke="#bbaa793d" fill="none"><circle cx="350" cy="155" r="141"/><circle cx="350" cy="155" r="129"/><circle cx="350" cy="155" r="118" stroke-dasharray="2 7" stroke-width="6"/></g>
 </svg>
 <button class="hub" data-action="read" data-val="${chosen}" aria-label="${chosen} için metne git"><small lang="ar" dir="rtl">${t.ar}</small><strong>${chosen}</strong><span>${t.date}</span></button>
 ${branches.map(([ic,title,cap,act,val],i)=>`<button class="branch b${i}" data-action="${act}" data-val="${esc(val)}"><span>${icon(ic)}</span><div><b>${title}</b><small>${cap}</small></div></button>`).join('')}
 </div>${people.length?`<div class="satellites">${people.map((r,i)=>`<button data-action="detail" data-val="${esc(r.id)}">${icon(r.verified?'shield':'link')}${esc(r.question)}</button>`).join('')}</div>`:''}`
}
function topicButtons(){return Object.keys(atlas).map(topic=>`<button data-action="topic" data-val="${topic}" aria-pressed="${chosen===topic}">${topic}</button>`).join('')}
function home(){
 return `<div class="wide issue-front vista">
 <article class="lead-story">
 ${illustration('mekke',true)}
 <div class="byline">Uygulamalı yapay zekâ atölyesi</div>
 <h1>Yapay zekâ bir metni<br class="mobile-break"> <em>nasıl okur?</em></h1>
 <p>Bir soruya verilen iki cevabı karşılaştır. Hangisinin kaynağa sadık kaldığını metnin içinden göster.</p>
 <div class="story-links"><a class="cta lb-home" href="#lab">Yapay zekâ laboratuvarı ${arrow}</a><a class="plain" href="#oku">Metni oku</a></div>
 </article>
 <aside class="left-column">
 <div class="editor-note"><h2>Okuduğumuz eser</h2>
 <p>İbn Seyyidinnâs’ın <i>Nûru’l-uyûn</i> adlı eserinden üç kısa bölüm okuyacağız. Bir kelime seçip köküne bakabilir, bir olayın izini başka kaynaklarda sürebilirsin.</p>
 <a class="ed-link" href="#hakkinda">Eser ve kaynaklar ↗</a></div>
 <a href="#oku/Hicret" class="margin-quote"><span class="folio-label">Metinden · s. 40</span>
 <span dir="rtl" lang="ar">هَاجَرَ مِنْ مَكَّةَ إِلَى الْمَدِينَةِ</span>
 <i>“Mekke’den Medine’ye hicret etti.”</i>
 <span class="ed-link">Kelimeleri incele →</span></a>
 </aside>
 <aside class="right-column">
 <h2 class="rule-heading">Çalışma masası</h2>
 <a href="#atolye" class="side-story">${illustration('medine')}<div><small>Öğrenci atölyesi</small><h3>Hendek adı nerede geçiyor?</h3><p>Âyet ile tefsir arasındaki farkı bir örnekle incele.</p></div></a>
 <a href="#birlikte" class="side-story"><div><small>İki kişiyle</small><h3>Birlikte Sına</h3><p>Arkadaşınla aynı cevabı incele. Hangi cümle için ek kanıt gerekiyor?</p></div></a>
 </aside>
 </div>
 <div class="wide homerow">
 <section><div class="stackline headingN"><h2 class="section-title">Bilgi haritası</h2>${btn('graph','Bağlantı ağı','layers','link-n')}</div>
 <div class="tabs" id="topicsN">${topicButtons()}</div>
 <div id="tree">${network()}</div>
 <div class="mapTip">${icon('compass')} Bir konu seç, ardından incelemek istediğin dala dokun.</div></section>
 <aside class="actionsN">
 <div class="stackline headingN"><h2 class="section-title">Keşif yolun</h2><a class="link-n" href="#profil">${icon('award')} Rozetlerim</a></div>
 <div class="questN"><div class="stackline"><span class="eyebrow">İlim dedektifleri</span><strong>${done.size} / 7</strong></div>
 <div class="meters">${ids.map(id=>`<i class="${done.has(id)?'ok':''}"></i>`).join('')}</div>
 <h3>${done.has('hata')?'Sıradaki görevi seç':'Yapay zekânın hatasını bul'}</h3>
 <p>${done.has('hata')?'Kanıtları incele, görevleri tamamla ve rozetlerini topla.':'Bir yanıtta dört iddia var. Hangisi kaynakla çelişiyor? Kanıtları inceleyip kararı sen ver.'}</p>
 <a href="${done.has('hata')?'#gorev':'#gorev/hata'}" class="cta fill">${done.has('hata')?'Tüm görevleri gör':'Göreve başla'} ${arrow}</a>
 </div>
 <a href="#kitap" class="miniBook"><span class="coverN"><img src="../bir-satir/muhur.svg" width="34" height="34" alt=""></span><div><h3>Ortak kitap</h3><span>Birlikte yazdıklarımızı oku, PDF’ini indir.</span></div>${icon('chevron')}</a>
 </aside></div>`
}
function openGraph(){
 modal('Bağlantı ağı','<div id="agContainer"></div>');
 sheet.classList.add('wideSheet');
 graph=mountGraph($('agContainer'),{...bindings(),topic:chosen,detail})
}
function choose(t){
 if(!Object.hasOwn(atlas,t))return;
 chosen=t;write('chosen',t);visit('map-'+t);
 if($('topicsN'))$('topicsN').innerHTML=topicButtons();
 if($('tree'))$('tree').innerHTML=network();
}
function locationInfo(t){
 const point={'Hendek':['Medine','Medine’nin savunulmasıyla hendek arasındaki bağlantıyı incele.'],'Bedir':['Bedir','Medine’nin güneybatısındaki kervan yollarının kesişimine bak.'],'Uhud':['Uhud Dağı','Uhud Dağı ile karşısındaki Ayneyn tepesini ayırt et.'],'Hicret':['Mekke','Hicretin başlangıç ve varış yerlerini metinde bul.'],'İbrâhim':['Medine','Doğum yerini bildiren Arapça ifadenin üzerine dokun.']}[t];
 if(!point)return;
 modal('Mekânı keşfet',`<h3>${point[0]}</h3><p>${point[1]}</p>
 <div class="routeN">${['Mekke','Bedir','Medine','Uhud Dağı'].map(x=>`<span class="${point[0]===x?'current':''}">${icon('pin')}${x}</span>`).join('')}</div>
 <p class="smallnote">Güneyden kuzeye şematik sıralama. Ölçekli bir yol haritası değildir.</p>
 ${btn('read','Metinde incele','book','cta fill',t)}
 <a class="link-n fill" rel="noreferrer noopener" target="_blank" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(({Bedir:'Badr',Hendek:'Medina',Uhud:'Mount Uhud',Hicret:'Mecca','İbrâhim':'Medina'})[t]+', Saudi Arabia')}">Güncel haritada aç ${icon('link')}</a>`)
}
function updateDynamic(){
 badge();if($('tree'))$('tree').innerHTML=network();
 if(graph&&sheet.open)graph.update(bindings().rows);
 if(page==='kitaplik')listSources();
 if(page==='profil'&&$('zone'))profile();
 if(page==='canli')renderLiveData()
}

const topics=['Bedir','Uhud','Hendek','Medine','Diğer'],kinds=['Tefsir','Ansiklopedi','Siyer','Hadis','Fıkıh','Tarih','Dil','Diğer'];
let filter='',scope='all',max=12;
const label=r=>r.sample?'Atölye örneği':r.verified?'Yönetici onaylı':r.mine?'Paylaşımın':'Katılımcı paylaşımı';
const getCard=id=>allRows().find(r=>r.id===id);
const saved=()=>{try{return new Set(JSON.parse(readStr(shared+'saved')||'[]'))}catch{return new Set()}};
const normalize=t=>String(t).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replaceAll('ı','i');
function library(){
 filter=topics.includes(baseTopic(param))?baseTopic(param):'';scope='all';max=12;
 $('zone').innerHTML=`<div class="stackline introN"><div><h1>Kütüphanem</h1><p class="subtle">Bir soru paylaş veya iki kaynağı karşılaştır.</p></div><div class="toolbar">${btn('assistant','Kaynağa sor','spark')}${btn('add','Kaynak paylaş','plus','cta')}</div></div>
 <div class="panelN stripN"><div class="toolbar">${btn('pair','İki kaynağı bağla','link','link-n')}<a class="link-n" href="#kitap">${icon('book')} Ortak kitap</a><a class="link-n" href="../kutuphane/">${icon('library')} Ortak kütüphane ${icon('chevron')}</a></div>
 <a href="../kutuphane/#ekle" class="link-n">Eski kayıtlarımdan seç ${icon('arrow')}</a></div>
 <div class="stackline controlN"><div class="tabs" id="scope"></div>
 <input id="q" type="search" class="searchN" placeholder="Soru, konu, eser ara" aria-label="Kaynak ara" maxlength="180"></div>
 <div id="filterN" class="tabs"></div><div id="listN"></div>`;
 $('q').oninput=()=>{max=12;listSources()};listSources()
}
function listSources(){
 if(!$('q'))return;
 const vals=normalize($('q').value.trim()).split(/\s+/),keep=saved();
 const tests={all:()=>true,saved:r=>keep.has(r.id),mine:r=>r.mine,verified:r=>r.verified};
 const data=allRows().filter(r=>tests[scope](r)&&(!filter||r.topic===filter)&&vals.every(w=>normalize([r.topic,r.kind,r.name,r.place,r.question,r.summary].join(' ')).includes(w)));
 const tabs=(names,group,test)=>Object.entries(names).map(([k,v])=>`<button data-action="${group}" data-val="${k}" aria-pressed="${k===test}">${v}</button>`).join('');
 $('scope').innerHTML=tabs({all:'Tümü',saved:'Kaydettiklerim',mine:'Paylaştıklarım',verified:'Doğrulananlar'},'scope',scope);
 $('filterN').innerHTML=tabs(Object.fromEntries(['',...topics].map(t=>[t,t||'Tüm konular'])),'filter',filter);
 $('listN').innerHTML=`<div class="stackline resultN"><b>${data.length} kaynak</b><div class="toolbar">${online?'':'<span class="smallnote">Güncel liste alınamadı.</span>'}${btn('sync','Yenile','history','link-n')}</div></div>`+
 (scope==='mine'?'<p class="smallnote">Burada yalnızca yayındaki kaynakların var. <a class="link-n" href="../kutuphane/#benim">Bekleyenleri gör ve paylaşımlarını yönet →</a></p>':'')+
 (data.length?`<div class="sourceGrid">${data.slice(0,max).map(r=>`<article class="sourceN"><div class="stackline"><span class="pill">${esc(r.topic)} · ${esc(r.kind)}</span><button class="saveN" data-action="save" aria-label="${keep.has(r.id)?'Kaydı çıkar':'Kaydet'}" aria-pressed="${keep.has(r.id)}" data-val="${esc(r.id)}">${icon('bookmark')}</button></div>
 <h3>${btn('detail',esc(r.question),'','sourceTitle',r.id)}</h3>${cardSummary(r.summary)}
 <small>${esc(r.name)} · ${esc(r.place)}<br><b>${label(r)}</b></small></article>`).join('')}</div>${data.length>max?btn('more','Daha fazla göster','plus','tool fill'):''}`:
 `<div class="panelN emptyN"><h3>Bu listede henüz kaynak yok.</h3>${btn('all','Tüm kaynakları gör','layers','link-n')}</div>`);
}
function saveCard(id){
 const keep=saved();if(keep.has(id))keep.delete(id);else keep.add(id);
 try{localStorage.setItem(shared+'saved',JSON.stringify([...keep]))}catch{return toast('Bu tarayıcıda kaydedilemiyor.')}
 if(sheet.open)detail(id);listSources();toast(keep.has(id)?'Kütüphaneme eklendi.':'Kayıtlardan çıkarıldı.')
}
function linkTo(r){
 try{const u=new URL(r.url);if(u.protocol==='https:'&&!u.username&&!u.password)return `<a href="${esc(u.href)}" rel="noopener noreferrer" target="_blank" class="link-n">${icon('link')} ${esc(u.hostname.replace(/^www\./,''))} ↗</a>`}catch{}
 return ''
}
const citation=r=>`<div class="citeN"><b>${esc(r.name)}</b><br>${esc(r.place)}<br>${linkTo(r)}</div>`;
function detail(id){
 const r=getCard(id);if(!r){toast('Bu kayıt şu anda görünmüyor.');return}
 const others=allRows().filter(x=>x.id===r.related||x.related===r.id);
 visit('kaynak-'+id);
 modal(label(r),`<span class="pill">${esc(r.topic)} · ${esc(r.kind)}</span><h3 dir="auto">${esc(r.question)}</h3><p dir="auto">${linkedSummary(r.summary)}</p>${citation(r)}
 <p class="smallnote">${r.sample?'Okuma için hazırlanmış bir özettir.':'Bilgiyi asıl eseri açarak kontrol et.'}</p>
 ${others.map(x=>btn('detail','Bağlı katkı · '+esc(x.question),'link','link-n',x.id)).join('')}
 <div class="toolbar">${btn('save',saved().has(id)?'Kaydedildi':'Kaydet','bookmark','tool',id)}
 ${btn('pair','Karşılaştır','layers','tool',id)}
 ${!r.mine&&!r.sample?btn('respond','Katkı sun','plus','cta',id):''}</div>
 <a class="link-n fill" href="../kutuphane/#kaynak-${esc(id)}">${r.mine?'Paylaşımımı yönet':r.sample?'Ortak kütüphanede aç':'Paylaş veya sorun bildir'} ${arrow}</a>`)
}
function pair(id){
 const set=allRows(),a=getCard(id)||set.find(r=>r.topic===filter)||set[0],b=set.find(r=>r.id!==a.id&&r.topic===a.topic)||set.find(r=>r.id!==a.id);
 const choices=selected=>set.map(r=>`<option value="${esc(r.id)}"${r===selected?' selected':''}>${esc(r.topic+' · '+r.question)}</option>`).join('');
 modal('İki kaynağı bağla',`<div class="pairN"><p class="smallnote">Farklı alanlarda yazılmış iki kaynağı seç. Birinin açıkladığı, diğerinin değinmediği bir ayrıntıyı bul.</p>
 <label>Birinci kaynak<select id="firstN">${choices(a)}</select></label><div id="aa"></div>
 <label>İkinci kaynak<select id="secondN">${choices(b)}</select></label><div id="bb"></div>
 <label>Aralarındaki bağ<textarea id="insight" rows="3" maxlength="480" placeholder="İlk kaynaktan … öğrendim. İkincisi ise …"></textarea></label>
 <p class="smallnote" id="pairInfo"></p>${btn('tie','Defterime kaydet','link','cta fill')}</div>`);
 const compare=()=>{
 const x=getCard($('firstN').value),y=getCard($('secondN').value);if(!x||!y){toast('Kaynak listesi değişti. Yeniden seç.');return}
 for(const [block,r] of [['aa',x],['bb',y]])$(block).innerHTML=`<div class="excerpt"><p>${linkedSummary(r.summary)}</p>${linkTo(r)}</div>`;
 const existing=pairs.find(p=>[p.a,p.b].includes(x.id)&&[p.a,p.b].includes(y.id));
 $('insight').value=x===y?'':existing?.note||'';
 $('tieN').disabled=x===y;
 $('pairInfo').textContent=x===y?'İki farklı kaynak seç.':existing?'Defterindeki notu güncelleyebilirsin.':'En az 15 karakter yaz. Her yeni kaynak çifti 25 puan. Notun yalnız bu tarayıcıda kalır.'
 };
 sheet.querySelector('[data-action=tie]').id='tieN';$('firstN').onchange=$('secondN').onchange=compare;compare()
}
function tie(){
 const a=$('firstN').value,b=$('secondN').value,note=$('insight').value.trim();
 if(a===b||!getCard(a)||!getCard(b)||note.length<15){$('pairInfo').textContent='İki ayrı kaynak seçip bağlantıyı en az 15 karakterle yaz.';return}
 const old=pairs.find(p=>[p.a,p.b].includes(a)&&[p.a,p.b].includes(b));
 if(old)Object.assign(old,{a,b,note});else pairs.unshift({a,b,note});
 const kept=write('pairs',pairs);
 badge();go('profil');toast(kept?(old?'Not güncellendi.':'Yeni bağlantı • +25 puan'):'Bu oturum için saklandı.')
}
function add(parent='',state=null){
 const ref=getCard(parent);
 const types=(arr,value)=>arr.map(t=>`<option ${t===value?'selected':''}>${t}</option>`).join('');
 const val=state||{topic:ref?.topic||filter||'Diğer',kind:'Siyer'};
 modal(ref?'Kaynağa katkı sun':'Kaynak paylaş',`${ref?`<p class="smallnote">${esc(ref.question)}<br>Bu soruyu başka bir kaynakla genişlet.</p>`:''}
 <form class="formN" id="formN">
 <label>Araştırma sorusu<input name="question" required maxlength="220" minlength="4" placeholder="Hangi sorunun izini sürdün?"></label>
 <label>Kısa özet<textarea name="summary" aria-describedby="summaryHelpN" maxlength="500" minlength="8" rows="3" required placeholder="Bulgunu kendi cümlelerinle yaz."></textarea></label>
 <p class="smallnote" id="summaryHelpN">Özete birden fazla https:// bağlantısı yapıştırabilirsin. Adreslerin arasına boşluk koy.</p>
 <details class="addRefN"><summary>Özete kitap bağlantısı ekle</summary>
 <label>Kitap adı ve sayfa<input id="bookLabelN" maxlength="100" placeholder="Örn. el-Muhtasar, 1/128"></label>
 <label>Sayfanın adresi<input id="bookHrefN" inputmode="url" autocapitalize="off" maxlength="460" placeholder="https://shamela.ws/book/…"></label>
 <button type="button" class="tool" id="addRefN">Özete yerleştir</button><p role="status" class="smallnote" id="refStatusN"></p></details>
 <div><label>Konu<select name="topic">${types(topics,val.topic)}</select></label><label>Alan<select name="kind">${types(kinds,val.kind)}</select></label></div>
 <label>Eser veya kurum<input name="name" required maxlength="120" placeholder="Örn. TDV İslâm Ansiklopedisi"></label>
 <label>Sayfa, âyet veya madde<input name="place" required maxlength="100" placeholder="Örn. Uhud Gazvesi"></label>
 <label>Bağlantı · isteğe bağlı<input type="url" name="url" maxlength="700" placeholder="https://"></label>
 <p class="smallnote">Kişisel bilgi ekleme. Önizlemeyi onaylamadan paylaşılmaz.</p><button class="cta fill" type="submit">Önizle ${arrow}</button></form>`);
 const form=$('formN');if(state)for(const [k,v] of Object.entries(state)){const f=form.elements.namedItem(k);if(f)f.value=v}
 $('addRefN').onclick=()=>{
  const label=$('bookLabelN').value.trim(),href=$('bookHrefN').value.trim(),summary=form.elements.summary,msg=$('refStatusN');
  let url;try{url=new URL(href)}catch{}
  if(!label||/[\[\]]/.test(label)||!url||url.protocol!=='https:'||url.username||url.password||!/^https:\/\//i.test(href)){
   msg.textContent='Kitap adını ve https:// ile başlayan bir adresi gir.';return
  }
  const citation='['+label+']('+url.href.replaceAll('(','%28').replaceAll(')','%29').replaceAll("'",'%27')+')';
  const result=[summary.value.trim(),citation].filter(Boolean).join(' ');
  if(result.length>summary.maxLength){msg.textContent='Özet bağlantıyla birlikte 500 karakteri geçiyor. Metni kısalt veya ayrı bir kaynak ekle.';return}
  summary.value=result;$('bookLabelN').value=$('bookHrefN').value='';msg.textContent='Eklendi. Başka bir eser ekleyebilir veya Önizle ile deneyebilirsin.';
 };
 let auto=!ref&&!filter&&!state;
 form.elements.topic.onchange=()=>auto=false;
 form.elements.question.oninput=e=>{if(auto)form.elements.topic.value=topics.find(t=>normalize(e.target.value).includes(normalize(t)))||'Diğer'};
 form.onsubmit=e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(form));
  if(data.url&&!linkTo(data)){toast('Geçerli bir https adresi kullan.');return}
  const policy=mode;
  modal('Paylaşım önizlemesi',`<span class="pill">${esc(data.topic+' · '+data.kind)}</span><h3>${esc(data.question)}</h3><p>${linkedSummary(data.summary)}</p>${citation(data)}
  <p class="smallnote">${policy==='review'?'Yönetici onayladıktan sonra':'Paylaştığında'} bağlantıyı açan herkes bu kaydı görebilir. Düzenlemek veya silmek için aynı tarayıcıyı ve site verilerini koru.</p>
  <div class="toolbar"><button class="tool" id="revise">Düzenle</button><button class="cta" id="sendN">${policy==='review'?'Onaya gönder':'Kütüphanede paylaş'}</button></div><div role="alert" id="serverError"></div>`);
  $('revise').onclick=()=>add(parent,data);
  $('sendN').onclick=async()=>{
   const button=$('sendN'),err=$('serverError'),back=$('revise');button.disabled=back.disabled=true;
   try{
    const res=await call('library',{action:'publish',...data,related:ref&&!ref.sample?ref.id:null,token:secret(shared+'device'),consent:true,expectedMode:policy});
    if(!button.isConnected||!sheet.open){sync().catch(()=>{});return}
    modal(res.status==='published'?'Kaynağın yayımlandı':'Onaya gönderildi',`<p>${res.status==='published'?'Katkın artık herkes tarafından okunabilir.':'Kaydını sen ve yönetici görebilirsiniz. Onaylandığında kütüphanede yer alacak.'}</p>
    <a class="cta fill" href="../kutuphane/#benim">Paylaşımımı yönet</a>${btn('all','Kütüphaneye dön','arrow','link-n fill')}`);
    await sync().catch(()=>{})
   }catch(e){err.textContent=e.message;back.disabled=button.disabled=false}
  }
 }
}

function profile(){
 const c=counts(),earned=[
 ['compass','İlk Keşif','İlk görevini tamamla.',done.size>0],
 ['library','Kaynak Araştırmacısı','Bir kaynak paylaş ve yayımlansın.',c.own.length>0],
 ['book','Kök Avcısı','Kayıp kelime görevini çöz.',done.has('kok')],
 ['history','Tarih Kâşifi','Tarih ve mekân görevlerini tamamla.',done.has('tarih')&&done.has('mekan')],
 ['shield','Bilgi Doğrulayıcısı','Hata oyunundaki 5 adımı tamamla.',done.has('hata')],
 ['layers','Disiplinler Arası Araştırmacı','İki farklı alandan kaynağı bağla.',c.valid.some(p=>getCard(p.a).kind!==getCard(p.b).kind)]
 ];
 $('zone').innerHTML=`<div class="stackline introN"><div><h1>Keşif defterim</h1><p class="subtle">Kişisel ilerlemen bu tarayıcıda saklanır.</p></div><a class="cta" href="#gorev">Görevlerim ${arrow}</a></div>
 <div class="statsN">${[[c.score,'Toplam puan'],[done.size+' / 7','Görev'],[earned.filter(r=>r[3]).length+' / 6','Rozet'],[c.verified.length,'Doğrulanan kaynağım']].map(x=>`<div><strong>${x[0]}</strong>${x[1]}</div>`).join('')}</div>
 <div class="rewardgrid">${earned.map(([ic,title,det,yes])=>`<div class="panelN reward ${yes?'got':''}"><span class="stampN">${icon(ic)}</span><div><h3>${title}</h3><p class="smallnote">${yes?'Kazanıldı ✓':det}</p></div></div>`).join('')}</div>
 <details class="panelN points"><summary>Puanlar nasıl hesaplanır?</summary>
 <p>İlk altı görevin her biri 10, yapay zekâdaki hatayı bulmak 40 puan. Tekrarlar ek puan getirmez.</p>
 <p>Yayımlanan her kaynağın 15, yönetici tarafından doğrulananlar ayrıca 30 puan. Başkasının kartına verdiğin katkı doğrulandığında 20 puan daha kazanırsın. Farklı iki kaynağı notla bağlamak 25 puan.</p><p>Paylaşım ve bağlantı puanları, hâlen erişebildiğin yayındaki kaynaklardan hesaplanır. Tarayıcı verilerini silersen ilerlemen ve kayıt yönetim anahtarın kaybolabilir.</p></details>
 <div class="wk-links"><a href="#atolye/incele">Atölye notum</a><a href="#gorev/karar">Kanıt notum</a><a href="#atolye/cikis">Son tur</a></div>
 <div class="stackline subN"><h2 class="section-title">Kurduğum bağlar</h2>${btn('pair','Kaynakları bağla','link')}</div>
 ${pairs.length?pairs.map((p,i)=>`<article class="panelN memo"><p dir="auto">${esc(p.note)}</p><div class="toolbar">${[p.a,p.b].map(id=>getCard(id)?btn('detail',esc(getCard(id).question),'link','link-n',id):'<small>Kaynak artık erişilebilir değil.</small>').join('')}</div>${btn('forget','Notu sil','','link-n',i)}</article>`).join(''):'<p class="subtle">İki kaynağı karşılaştırıp yazdığın ilk not burada görünecek.</p>'}
 <div class="stackline subN"><h2 class="section-title">Derse katılım</h2><a class="link-n" href="#katil">${workshop?'Katılımı yönet':'Canlı derse katıl'} ${arrow}</a></div>`
}
function workshopButtons(){
 return `<div class="panelN joinN"><span class="eyebrow">Genç Ensar Konya · Nûru’l-uyûn</span>
 <h1>${workshop?'Derse katıldın':'Canlı derse katıl'}</h1>
 <p>Bugünkü katılımın ve tamamladığın görevler toplu sayaçlara eklenir. Ekranda adın, kişisel notların veya cevapların yer almaz.</p>
 <p class="smallnote">Her tarayıcı için günlük rastgele bir kimlik kullanılır. Ayrılınca aktif sayısından düşersin. Günün toplamına katkın korunur.</p>
 ${workshop?'<a class="cta fill" href="#atolye">Atölyeye dön '+arrow+'</a>'+btn('leave','Canlı dersten ayrıl','','link-n fill'):btn('join','Katıl ve başla','check','cta fill')+'<a class="link-n fill" href="#atolye">Sayaçsız devam et</a>'}
 <div role="alert" id="joinError"></div></div>`
}
async function attend(join){
 const b=document.querySelector('.joinN button');if(b)b.disabled=true;
 try{
  if(join){
   secret(storage+'browser');if(!write('joined',dateId()))throw Error('Bu tarayıcıda site verilerine izin ver.');
   workshop=true;await pulse(true);
   if(errorFeed){workshop=false;write('joined',null);throw Error('Katılım doğrulanamadı. Tekrar dene.')}
   go('atolye');toast('Katıldın. İlk tahminini yaz.')
  }else{
   await call('nur',{action:'leave',key:secret(storage+'browser')});workshop=false;write('joined',null);
   go('harita');toast('Canlı dersten ayrıldın.')
  }
 }catch(e){if($('joinError'))$('joinError').textContent=e.message}
 finally{if(b)b.disabled=false}
}
function live(){
 $('zone').innerHTML=`<div class="stackline introN"><div><span class="eyebrow">Seminer ekranı</span><h1>Canlı keşifler</h1></div><div class="toolbar"><a href="#katil" class="cta">${workshop?'Katılımım':'Derse katıl'}</a>${btn('full','Tam ekran','focus')}<a class="link-n" href="./rehber.html">Rehber ${arrow}</a></div></div>
 <div class="liveGrid">
 <div id="liveSummary"><p>Veriler alınıyor…</p></div>
 <aside class="panelN qrN"><img src="atolye-qr.png" alt="Canlı derse katılım QR kodu"><h3>Telefonunla katıl</h3>
 <p class="smallnote">Kodu okut veya bağlantıyı aç. Canlı sayaç isteğe bağlı.</p>
 ${btn('copyJoin','Katılım linkini kopyala','link','link-n fill')}</aside></div>
 <p class="smallnote" id="asof"></p><div class="homerow"><div><div class="stackline headingN"><h2 class="section-title">Bilgi haritası</h2>${btn('graph','Bağlantı ağı','layers','link-n')}</div>
 <div class="tabs" id="topicsN">${topicButtons()}</div><div id="tree">${network()}</div></div>
 <section><h2 class="headingN section-title">Son katkılar</h2><div id="news"></div></section></div>
 <div class="stackline subN"><a class="link-n" href="#kitap">${icon('book')} Ortak kitabı aç</a>${btn('sync','Şimdi yenile','history','link-n')}</div>`;
 renderLiveData();pulse().catch(()=>{})
}
function renderLiveData(){
 if(page!=='canli'||!$('liveSummary'))return;
 const verified=rows.filter(r=>r.verified).length,acts=feed?.counts??[],total=acts.reduce((a,b)=>a+b,0);
 const stats=[[feed?.participants??'–','Bugün katılan'],[feed?total:'–','Bugünkü görevler'],[online?rows.length:'–','Yayındaki kaynaklar'],[online?verified:'–','Doğrulananlar']];
 $('liveSummary').innerHTML=`<div class="statsN">${stats.map(([num,name])=>`<div><strong>${num}</strong>${name}</div>`).join('')}</div>
 <div class="panelN goalN"><div class="stackline"><h3>Ortak hedefimiz</h3><b>${online?verified:'–'} / 100</b></div><progress value="${verified}" max="100" aria-label="Yönetici tarafından doğrulanmış kaynaklar"></progress>
 <p class="smallnote">Hedef, ortak kitap için 100 doğrulanmış öğrenci kaynağı. Hazır örnekler sayılmaz.</p></div>`;
 $('asof').textContent=!online||errorFeed?'Canlı bağlantı kesintili. Veriler güncel olmayabilir.':feed?`${feed.active} aktif tarayıcı · Katılım tarayıcı bazında sayılır. Görevler bugüne, kaynaklar tüm kütüphaneye aittir. Türkiye saatiyle ${new Date(feed.now).toLocaleTimeString('tr-TR',{timeZone:'Europe/Istanbul'})} · 15 saniyede bir yenilenir.`:'Katılım bilgisi alınıyor…';
 const posts=rows.map(r=>({at:r.updated||r.created,ic:r.verified?'shield':'book',text:esc(r.topic)+' · '+esc(r.kind)+(r.verified?' doğrulandı.':' kaynağı paylaşıldı.')})),events=(feed?.events||[]).map(r=>({at:r.at,ic:'award',text:'Bir katılımcı “'+quests.find(t=>t.id===r.id)?.title+'” görevini bitirdi.'}));
 $('news').innerHTML=[...posts,...events].sort((a,b)=>b.at-a.at).slice(0,5).map(e=>`<div class="eventN"><span class="stampN">${icon(e.ic)}</span><div>${e.text}<small>${new Date(e.at).toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Istanbul'})}</small></div></div>`).join('')||'<p class="subtle">İlk kaynak veya tamamlanan görev burada görünecek.</p>'
}
function about(){return `<article class="panelN aboutN"><h1>Bu atölye hakkında</h1>
 <h3>Okunan eser</h3><p><strong>Nûru’l-uyûn fî telhîsi sîreti’l-emîni’l-me’mûn</strong></p><p class="eser-ar" lang="ar" dir="rtl">نور العيون في تلخيص سيرة الأمين المأمون</p><p>İbn Seyyidinnâs’ın bu eserinden üç kısa seçki kullanıldı. <a class="link-n" href="https://alminhaj.com/rAApmvp" rel="noopener noreferrer" target="_blank">Yayınevi kataloğu ↗</a></p><p> Sayfa numaraları, paylaşılan Etkileşimli Siyer PDF’sinde görülen Dârü’l-Minhâc, 2. baskı, 1427/2006 nüshasındaki 40, 41 ve 82. sayfalara aittir.</p>
 <h3>Kanıtı izle</h3><p>Türkçe karşılıklar ve dil açıklamaları atölye notlarıdır. Âyet, hadis, tefsir ve siyer için ilgili kaynağı açıp metni karşılaştır. Fıkıh notları karşılaştırmalı okuma içindir. Hata oyunundaki yapay zekâ cevapları eğitim için kurgulanmıştır.</p>
 ${credits()}
 <h3>Veriler ve katkılar</h3><p>Görev ilerlemen, defterin ve öğrettiğin sorular tarayıcında kalır. Katılmayı seçersen günlük görev sayacı anonim olarak çalışır. Onaylayıp gönderdiğin kaynak ortak veritabanına gider. Eşli deneyde soru, metin, yanıtlar ve kararlar sunucuya kaydedilir. İkiniz de karar verince gerekçeler birbirinize açılır. Adını ve iletişim bilgilerini ekleme. Kendi kaydını aynı tarayıcıdan yönetebilirsin. Gizli sekme kapanınca veya site verisi silinince bu imkân kaybolabilir.</p>
 <a class="link-n" href="./rehber.html">Seminer rehberi ${arrow}</a></article>`}
function assistant(){modal('Kaynak asistanı','<div id="localAI"></div>');mountAssistant($('localAI'),{...bindings(),currentRows:()=>bindings().rows,trialStart:page==='asistan'&&param==='dene',manualStart:page==='asistan'&&param==='ekle'})}
let returnTo='';
function render(){
 dismiss();sheet.classList.remove('wideSheet');
 const [route,value]=location.hash.slice(1).split('/');
 page=route||'harita';try{param=decodeURIComponent(value||'')}catch{param=''}
 if(!['harita','oku','gorev','kitaplik','kitap','profil','canli','katil','hakkinda','asistan','atolye','birlikte','lab'].includes(page))page='harita';
 if(page==='harita'&&Object.hasOwn(atlas,param))chosen=param;
 if(page==='atolye')returnTo=['model','incele','cikis'].includes(param)?param:'basla';
 if(['canli','harita','profil'].includes(page))returnTo='';
 document.body.dataset.view=page;
 const selected=({kitap:'kitaplik',profil:'gorev',asistan:'harita',birlikte:'lab',atolye:'lab'})[page]||page;
 for(const [id] of nav){if(id===selected)$('n-'+id).setAttribute('aria-current','page');else $('n-'+id).removeAttribute('aria-current')}
 app.innerHTML='<section class="wide area" id="zone"></section>';
 window.scrollTo(0,0);badge();
 const el=$('zone');
 switch(page){
  case 'lab':{
   el.innerHTML='<p class="loading">Laboratuvar açılıyor…</p>';
   const target=param;
   import('./lab.js?v=dergi1').then(({mountLab})=>{
    if(el.isConnected)return mountLab(el,{target,read,write,go,copy,icon,esc,toast,
     api:(op,body={})=>call('library',{...body,action:'sina-'+op,token:secret(shared+'device')})})
   }).catch(()=>{if(el.isConnected)el.innerHTML='<p class="loading">Bu bölüm yüklenemedi. Bağlantını kontrol edip sayfayı yenile.</p><a class="tool" href="#harita">Keşfet’e dön</a>'});
   break
  }
  case 'birlikte':mountSina(el,{target:param,read,write,go,copy,icon,esc,toast,
   api:(op,body={})=>call('library',{...body,action:'sina-'+op,token:secret(shared+'device')})});break;
  case 'atolye':workshopPage(el,{target:param,read,write,go,copy,icon,esc,toast,joined:workshop});break;
  case 'oku':mountReader(el,bindings());break;
  case 'gorev':mountQuests(el,bindings());break;
  case 'kitaplik':library();break;
  case 'profil':profile();break;
  case 'kitap':{
    el.innerHTML='<p class="loading">Kaynaklar derleniyor…</p>';
    sync().then(()=>{if(el.isConnected)mountBook(el,bindings())}).catch(()=>{if(el.isConnected)mountBook(el,{...bindings(),rows:[]})});break
  }
  case 'canli':live();break;
  case 'katil':el.innerHTML=workshopButtons();break;
  case 'hakkinda':el.innerHTML=about();break;
  default:app.innerHTML=home();if(page==='asistan')assistant()
 }
 if(returnTo&&['oku','gorev','kitaplik'].includes(page))el.insertAdjacentHTML('beforebegin','<div class="wide wk-resume"><a href="#atolye'+(returnTo==='basla'?'':'/'+returnTo)+'">'+icon('book')+'Atölyeye dön</a><a href="#atolye/'+(page==='oku'?'model':'cikis')+'">'+(page==='oku'?'Modelle dene':'Son tur')+'</a></div>')
}
const ops={
 share:()=>copy(page==='lab'&&param==='urun'?location.href:'https://alicetinkaya76.github.io/hatirla/nur/'+(page==='lab'?'#lab':'')),topic:choose,read:t=>go('oku',t),place:locationInfo,quest:t=>go('gorev',t),graph:openGraph,detail,
 contributors:t=>find(t),assistant,copyPrompt:()=>copy($('promptText').value),
 pair,tie,forget:i=>{if(confirm('Bu kişisel notu silmek istiyor musun?')){pairs.splice(+i,1);write('pairs',pairs);badge();profile()}},
 save:saveCard,add:()=>add(),respond:id=>add(id),
 scope:k=>{scope=k;max=12;listSources()},filter:k=>{filter=k;max=12;listSources()},
 all:()=>go('kitaplik'),more:()=>{max+=12;listSources()},
 sync:async()=>{try{await sync();if(page==='canli')await pulse();toast('Liste yenilendi.')}catch(e){toast(e.message)}},
 join:()=>attend(true),leave:()=>attend(false),copyJoin:()=>copy('https://alicetinkaya76.github.io/hatirla/nur/#atolye'),
 full:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('Tam ekran için tarayıcının menüsünü kullanabilirsin.')}}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(b&&Object.hasOwn(ops,b.dataset.action))ops[b.dataset.action](b.dataset.val);
 const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash&&a.hash!=='#main'){e.preventDefault();render()}
});
sheet.addEventListener('close',()=>{if(sheet.open)return;graph=null;sheet.classList.remove('wideSheet');if(page==='asistan'&&['#asistan','#asistan/ekle','#asistan/dene'].includes(location.hash)){history.replaceState(null,'','#harita');page='harita';if(returnTo)go('atolye',returnTo==='basla'?'':returnTo)}});
window.addEventListener('hashchange',render);
function beat(){
 if(document.hidden)return;
 if(workshop&&read('joined')!==dateId())workshop=false;
 if(workshop||page==='canli')pulse().catch(()=>{});
 sync().catch(()=>{})
}
if(Object.hasOwn(atlas,read('chosen','')))chosen=read('chosen');
render();if(page!=='kitap')sync().catch(()=>{});if(workshop&&page!=='canli')pulse().catch(()=>{});
setInterval(()=>{if(document.hidden)return;if(page==='canli'){pulse(false);sync().catch(()=>{})}},15000);
setInterval(()=>{if(page!=='canli')beat();else if(workshop&&!document.hidden)pulse(true).catch(()=>{})},45000);
document.addEventListener('visibilitychange',beat);
window.addEventListener('pageshow',ev=>{if(ev.persisted)beat()});
