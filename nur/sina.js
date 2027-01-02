import {mountForm} from './sina-form.js?v=1';

const verdicts=['Kaynakla uyumlu','Kanıt yetersiz','Kaynakla çelişiyor','Yoruma dayalı'];
const date=n=>new Date(n).toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const hendek={
 question:'Ahzâb 33/9’da Hendek adı geçiyor mu? Tefsir hangi bilgiyi ekliyor?',
 ref:'Diyanet · Kur’an Yolu, Ahzâb 33/9–11, meal ve tefsir',
 url:'https://kuran.diyanet.gov.tr/tefsir/Ahz%C3%A2b-suresi/3542/9-11-ayet-tefsiri'
};
const cleanCode=s=>s.replace(/[ -]/g,'').toUpperCase();
const formatCode=s=>s.match(/.{1,4}/g)?.join(' ')||'';
const base=location.origin+location.pathname+'#birlikte';
const reminder='Yeniden açmak için aynı cihazı ve tarayıcıyı kullan. Gizli sekme kapanırsa veya site verilerini silersen erişimin kaybolabilir.';
let stop=()=>{};
export function mountSina(root,ctx){
 stop();
 const {api,target,read,write,esc,icon,go,toast,copy}=ctx;
 let active=true,busy=false,timer,version=0,filter='all',card,mode='open',before,rows=[],previous='',writing=false;
 const connected=()=>active&&root.isConnected;
 const find=s=>root.querySelector(s);
 const view=html=>{root.innerHTML='<div class="sn">'+html+'</div>'};
 const back=(text='Birlikte Sına',path='birlikte')=>'<a class="sn-back" href="#'+path+'">'+icon('arrow')+text+'</a>';
 const refresh='<button type="button" data-sn="refresh" class="sn-link">'+icon('history')+'Yenile</button>';
 const status='<div class="sn-status" role="status" aria-live="polite"></div>';
 function message(value){
  const el=find('.sn-status');
  if(el)el.textContent=value
 }
 const tag=(text,cls='')=>'<span class="sn-tag '+cls+'">'+text+'</span>';
 const wait=s=>s==='pending'?tag('Onay bekliyor','sn-warm'):s==='hidden'?tag('Gizlendi','sn-warm'):'';
 const pair=c=>c.visibility==='pair';
 const who=c=>tag(pair(c)?icon('lock')+'Eşli çalışma':icon('user')+'Halkaya açık')+wait(c.status);
 const remove=(x,label)=>x.mine?'<button class="sn-delete" type="button" data-sn="remove" data-id="'+esc(x.id)+'">'+label+' sil</button>':'';
 function ref(x){
  if(!x.ref&&!x.url)return '';
  let link='';
  try{
   const u=new URL(x.url);
   if(u.protocol==='https:')link='<a target="_blank" rel="noopener noreferrer nofollow ugc" href="'+esc(u.href)+'">'+icon('link')+'Kaynağı aç · '+esc(u.hostname)+' ↗</a>'
  }catch{}
  return '<div class="sn-ref"><span dir="auto">'+esc(x.ref)+'</span>'+link+'</div>'
 }
 function next(c){
  if(c.status!=='published')return c.status==='pending'?'Yönetici onayını bekliyor':'Herkese kapalı';
  if(pair(c)&&!c.paired)return 'Arkadaşını davet et';
  if(c.mine){
   if(c.reviews.some(r=>r.status==='published'&&!r.reply))return 'Değerlendirme geldi · Sıra sende';
   return c.reviews.length?'Son sözünü gör':'Değerlendirme bekleniyor'
  }
  const own=c.reviews.find(r=>r.mine);
  return own?own.reply?'Son söz geldi':own.status==='published'?'Değerlendirdin':own.status==='pending'?'Onay bekliyor':'Gizlendi':'Değerlendir'
 }
 function tile(c){
  return '<a href="#birlikte/'+esc(c.id)+'" class="sn-tile"><div class="sn-line"><span class="sn-tags">'+who(c)+(c.mine?tag('Senin','sn-neutral'):'')+'</span><small>'+date(c.created)+'</small></div>'+
   '<h3 dir="auto">'+esc(c.question)+'</h3><small>'+c.claims.length+' iddia · '+c.reviews.length+' değerlendirme</small>'+
   '<b>'+next(c)+icon('chevron')+'</b></a>'
 }
 function home(){
  const resume=read('sina.draft.create');
  view('<div class="sn-line">'+back('Keşfet','harita')+'</div>'+
   '<section class="sn-intro"><div class="sn-label">Nûru’l-uyûn · Kaynak atölyesi</div><h1>Birlikte <em>Sına</em></h1>'+
   '<p>Yapay zekânın yanıtını bir arkadaşınla ya da halkayla incele. Hangi iddiayı kaynak destekliyor?</p>'+
   '<div class="sn-actions"><a class="sn-btn" href="#birlikte/yeni">'+icon(resume?'bookmark':'plus')+(resume?'Taslağı sürdür':'Yeni çalışma')+'</a>'+
   '<a class="sn-btn sn-ghost" href="#birlikte/katil">'+icon('lock')+'Kodla katıl</a></div></section>'+
   '<a class="sn-link" href="#lab">'+icon('layers')+'İki yanıtı kör değerlendirmeyle karşılaştır</a>'+
   '<details class="sn-how"><summary>İki telefonda nasıl deneriz?</summary>'+
   '<ol><li><b>İlk okur</b> “Yeni çalışma”da Hendek sorusunu seçer. Soruyu Claude’a sorup cevabı buraya yapıştırır. İddiaları ve kaynağı kontrol eder.</li>'+
   '<li><b>Eşli çalışma</b> seçerse davet bağlantısını yalnızca arkadaşına iletir. <b>Halkaya aç</b> ile yayımlananları sayfayı açan herkes görür.</li>'+
   '<li><b>İkinci okur</b> kaynağı açar, her iddiaya gerekçe yazar. İlk okur “Çalışmalarım”dan dönüp son sözünü ekler.</li></ol><p>'+reminder+'</p></details>'+
   '<div class="sn-line sn-title"><h2>Çalışmalar</h2>'+refresh+'</div>'+
   '<div class="sn-tabs" role="group" aria-label="Çalışmaları süz">'+[['all','Tümü'],['mine','Çalışmalarım'],['waiting','Sıra bende']].map(([value,label])=>'<button data-sn="filter" data-key="'+value+'" aria-pressed="'+(filter===value)+'">'+label+'</button>').join('')+'</div>'+
   status+'<div id="snList"><p class="sn-empty">Çalışmalar yükleniyor…</p></div>');
  load()
 }
 function listing(){
  const empty=filter==='mine'?'Bu tarayıcıda henüz bir çalışmaya katılmadın.':filter==='waiting'?'Şu anda değerlendirmeni bekleyen bir çalışma yok.':'Henüz çalışma yok. İlk denemeyi Hendek sorusuyla yapabilirsin.';
  find('#snList').innerHTML=rows.length?'<div class="sn-tiles">'+rows.map(tile).join('')+'</div>'+
   (before?'<button class="sn-btn sn-more" data-sn="more">Daha fazla göster</button>':''):
   '<div class="sn-empty"><p>'+empty+'</p><a href="#birlikte/yeni">'+(filter==='all'?'Yeni çalışma başlat':'Çalışma başlat')+' '+icon('arrow')+'</a></div>'
 }
 function invitation(c){
  const code=read('sina.code.'+c.id,''),valid=code&&c.expires>Date.now();
  return '<section class="sn-invite"><div class="sn-label">'+icon('lock')+' Özel davet</div><h2>İkinci okuru davet et</h2>'+
   (valid?'<p>Bağlantıyı yalnızca birlikte çalışacağın kişiye gönder. İlk katılan daveti kullanır.</p>'+
    '<button class="sn-btn" data-sn="copy">'+icon('copy')+'Davet bağlantısını kopyala</button>'+
    '<small>Ya da “Kodla katıl” için bu kodu ver</small><button type="button" id="snCode" data-sn="code" aria-label="Davet kodunu kopyala">'+formatCode(code)+icon('copy')+'</button>'+
    '<small>Tek kullanım · '+date(c.expires)+' tarihine kadar</small>':
    '<p>Davetin süresi doldu veya bu cihazda kod bulunamadı.</p>')+
    '<button class="sn-link" data-sn="invite">'+(valid?'Kodu değiştir':'Yeni kod al')+'</button></section>'
 }
 function evaluation(r,j,c){
  const answer=r.reply;
  return '<article class="sn-panel sn-notes"><div class="sn-line"><h3>'+(r.mine?'Değerlendirmen':'Değerlendirme'+(pair(c)?'':' '+(j+1)))+'</h3>'+wait(r.status)+'<small>'+date(r.created)+'</small></div>'+
   r.items.map((item,i)=>'<div class="sn-note"><b class="sn-num">'+(i+1)+'. iddia</b><p class="sn-quote" dir="auto">'+esc(c.claims[i])+'</p>'+
   tag(verdicts[item.mark],'sn-mark'+item.mark)+'<p dir="auto">'+esc(item.reason)+'</p>'+
   (item.suggestion?'<p><b>Öneri</b> · '+esc(item.suggestion)+'</p>':'')+'</div>').join('')+ref(r)+
   (answer?'<div class="sn-outcome"><div class="sn-line"><b>Son söz · '+(answer.accept?'Katılıyorum':'İtirazım var')+'</b>'+wait(answer.status)+'</div><p dir="auto">'+esc(answer.text)+'</p>'+ref(answer)+remove(answer,'Son sözü')+'</div>':
    (c.mine&&c.status==='published'&&r.status==='published'?'<button class="sn-btn" data-sn="reply" data-id="'+esc(r.id)+'">Son sözünü yaz '+icon('arrow')+'</button>':''))+
    remove(r,'Değerlendirmeyi')+'</article>'
 }
 function detail(c){
  if(pair(c)&&c.paired&&c.mine&&read('sina.code.'+c.id))write('sina.code.'+c.id,null);
  const review=!c.mine&&c.status==='published'&&!c.reviews.some(r=>r.mine);
  const note=c.status==='pending'?'Yönetici onayladığında görünür olacak.':c.status==='hidden'?'Yönetici bu çalışmayı gizledi.':pair(c)?c.paired?'Davet kullanıldı. Bu çalışmayı yalnızca ikiniz görebilirsiniz.':'Henüz kimse katılmadı.':'Sayfayı açan herkes okuyabilir.';
  find('#snBody').innerHTML='<div class="sn-tags">'+who(c)+(c.mine?tag('Senin','sn-neutral'):'')+'</div><h1 class="sn-question" dir="auto">'+esc(c.question)+'</h1>'+
   '<p class="sn-caption">'+note+'</p>'+
   (pair(c)&&!c.paired&&c.mine?invitation(c):'')+
   '<section class="sn-panel"><div class="sn-label">Yapay zekâ yanıtı · '+c.claims.length+' iddia</div>'+
   '<ol class="sn-claims">'+c.claims.map(x=>'<li><span dir="auto">'+esc(x)+'</span></li>').join('')+'</ol>'+ref(c)+
   (review?'<button id="snReview" class="sn-btn" data-sn="review">Değerlendir '+icon('arrow')+'</button>':'')+
   (!pair(c)&&c.status==='published'?'<button class="sn-link" data-sn="public">'+icon('link')+'Çalışma bağlantısını kopyala</button>':'')+'</section>'+
   (c.reviews.length?c.reviews.map((r,i)=>evaluation(r,i,c)).join(''):!review&&c.status==='published'&&(!pair(c)||c.paired)?'<p class="sn-empty">Değerlendirme geldiğinde burada görünecek.</p>':'')+
   '<p class="sn-caption">'+reminder+'</p>'+remove(c,'Çalışmayı')
 }
 function join(){
  let code=cleanCode(location.hash.split('/')[2]||'');
  if(location.hash.split('/').length>2)history.replaceState(null,'','#birlikte/katil');
  if(!/^[A-Z2-9]{12}$/.test(code))code='';
  view(back()+'<form class="sn-panel sn-join" id="snJoin"><div class="sn-label">'+icon('lock')+' Eşli çalışma</div>'+
   '<h1>'+ (code?'Davetin hazır':'Kodla katıl')+'</h1><p>Daveti ilk kullanan kişi çalışmaya katılır. Erişimini korumak için bağlantıyı her zaman kullandığın tarayıcıda aç.</p>'+
   '<label>Davet kodu<input name="code" value="'+formatCode(code)+'" maxlength="26" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX XXXX XXXX"></label>'+
   '<button type="submit" class="sn-btn">Çalışmaya katıl '+icon('arrow')+'</button>'+status+'<small>Daha önce katıldıysan kodu tekrar girmen gerekmez. <a href="#birlikte/benim">Çalışmalarım</a> · <a href="#lab/deneyler">İstem deneylerim</a></small></form>');
  find('#snJoin').onsubmit=async e=>{
   e.preventDefault();
   if(busy)return;
   const input=find('[name=code]'),v=cleanCode(input.value);
   if(!/^[A-Z2-9]{12}$/.test(v)){message('Davet kodu 12 harf veya rakamdan oluşur.');input.focus();return}
   busy=true;const button=find('[type=submit]');button.disabled=true;message('Davet kontrol ediliyor…');
   try{const res=await api('join',{code:v});if(connected())go(res.lab?'lab':'birlikte',res.id)}
   catch(err){if(connected())message(err.message)}
   finally{busy=false;button.disabled=false}
  }
 }
 const atelier=target==='atolye';
 function form(kind,review){
  writing=true;version++;
  const create=kind==='create',id=review?.id||card?.id;
  const key='sina.draft.'+kind+(id?'.'+id:atelier?'.atolye':'');
  const seed=atelier?{...hendek,text:read('atolye.defter.v1',{}).sentence||''}:{};
  const cancel=()=>create?go(atelier?'atolye':'birlikte',atelier?'model':''):go('birlikte',card.id);
  view('<div class="sn-formbar">'+(create&&atelier?back('Öğrenci atölyesi','atolye/model'):back())+
   (create&&read(key)?'<button class="sn-delete" data-sn="clear">Taslağı sil</button>':'')+'</div><div id="snFormHost"></div>');
  window.scrollTo(0,0);
  const draft=read(key);
  mountForm(find('#snFormHost'),{kind,card,review,seed,mode,esc,icon,cancel,draft,saveDraft:data=>write(key,data),
   async submit(payload){
    const response=await api(kind,{...payload,...(id?{id}:{}),expectedMode:mode});
    write(key,null);
    if(response.code)write('sina.code.'+response.id,response.code);
    if(!connected())return true;
    const nextId=create?response.id:card.id;
    if(create){
     history.replaceState(null,'','#birlikte/'+nextId)
    }
    go('birlikte',nextId);
    toast(response.status==='pending'?'Yönetici onayına gönderildi.':create?'Çalışma hazır.':kind==='review'?'Değerlendirmen gönderildi.':'Son sözün kaydedildi.');
    return true
   }
  });
  const clear=find('[data-sn=clear]');
  if(clear)clear.onclick=()=>{if(confirm('Bu tarayıcıdaki taslak silinsin mi?')){write(key,null);form('create')}}
 }
 async function load(more=false,quiet=false){
  if(!connected()||writing||busy||quiet&&rows.length>20)return;
  const current=++version,isCard=!!target&&target!=='benim';
  if(!quiet)message('Güncelleniyor…');
  try{
   const data=await (isCard?api('get',{id:target}):api('list',{filter,...(more?{before}:{})}));
   if(!connected()||current!==version)return;
   mode=data.mode;message('');
   const fingerprint=JSON.stringify(data);
   if(!more&&quiet&&previous===fingerprint&&!(card?.expires&&card.expires<Date.now()&&find('#snCode')))return;
   previous=fingerprint;
   if(isCard){card=data.card;detail(card)}
   else{rows=more?rows.concat(data.rows):data.rows;before=data.more;listing()}
  }catch(err){
   if(!connected()||current!==version)return;
   if(isCard&&(!card||err.message.startsWith('Bu çalışma görünmüyor'))){find('#snBody').innerHTML='';card=null;previous=''}
   if(!isCard&&!rows.length)find('#snList').innerHTML='';
   message(err.message+' Yenile ile tekrar dene.')
  }
 }
 const onreturn=()=>{if(!document.hidden)load(false,true)};
 function watch(){
  document.addEventListener('visibilitychange',onreturn);
  timer=setInterval(()=>{if(!connected())dispose();else onreturn()},18000)
 }
 function dispose(){
  active=false;clearInterval(timer);document.removeEventListener('visibilitychange',onreturn);window.removeEventListener('hashchange',dispose)
 }
 stop=dispose;
 window.addEventListener('hashchange',dispose);
 root.addEventListener('click',async e=>{
  const btn=e.target.closest('[data-sn]');
  if(!btn||busy||writing||!connected())return;
  const {sn,id,key}=btn.dataset;
  if(sn==='filter'){
   filter=key;rows=[];previous='';
   root.querySelectorAll('[data-sn=filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===key)));
   find('#snList').innerHTML='';return load()
  }
  if(sn==='refresh'||sn==='more')return load(sn==='more');
  if(!card)return;
  if(sn==='review')return form('review');
  if(sn==='reply')return form('reply',card.reviews.find(r=>r.id===id));
  if(sn==='public')return copy(base+'/'+card.id);
  if(sn==='code'||sn==='copy'){
   const code=read('sina.code.'+card.id,'');
   if(!code||card.paired||card.expires<=Date.now())return load();
   return copy(sn==='copy'?base+'/katil/'+code:code)
  }
  if(sn==='invite'&&!confirm('Önceki davet geçersiz olacak. Yeni kod alınsın mı?'))return;
  if(sn==='remove'&&!confirm('Bu kayıt ve ona bağlı yanıtlar kalıcı olarak silinsin mi?'))return;
  busy=true;btn.disabled=true;version++;
  try{
   if(sn==='invite'){
    const result=await api('invite',{id:card.id});
    write('sina.code.'+card.id,result.code)
   }else if(sn==='remove'){
    await api('remove',{id});
    if(id===card.id){write('sina.code.'+id,null);if(connected())go('birlikte');return}
   }
   busy=false;await load()
  }catch(err){if(connected()){message(err.message);toast(err.message)}}
  finally{busy=false;btn.disabled=false}
 });
 if(target==='katil')return join();
 if(target==='yeni'||atelier){
  view(back()+'<p class="sn-empty">Paylaşım ayarı alınıyor…</p>');
  api('policy').then(data=>{mode=data.mode}).catch(()=>{mode='review'}).finally(()=>{if(connected())form('create')});
  return
 }
 if(!target||target==='benim'){
  if(target==='benim')filter='mine';
  home()
 }else{
  view('<div class="sn-line">'+back()+refresh+'</div>'+status+'<div id="snBody"></div>');
  load()
 }
 watch()
}
