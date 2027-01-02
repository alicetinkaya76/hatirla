// Nûru’l-uyûn · working drafts never go to the server until the reader confirms a preview.
const hendek={
 question:'Ahzâb 33/9’da Hendek adı geçiyor mu? Tefsir hangi bilgiyi ekliyor?',
 ref:'Diyanet · Kur’an Yolu, Ahzâb 33/9–11, meal ve tefsir',
 url:'https://kuran.diyanet.gov.tr/tefsir/Ahz%C3%A2b-suresi/3542/9-11-ayet-tefsiri'
};
const marks=['Kaynakla uyumlu','Kanıt yetersiz','Kaynakla çelişiyor','Yoruma dayalı'];
const tidy=v=>typeof v==='string'?v.normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim():'';
function safe(raw){
 const value=tidy(raw);
 if(!/^https:\/\/[^/\\]/i.test(value)||value.length>600||/[\s\\]/.test(value))return '';
 try{
  const u=new URL(value);
  if(!u.username&&!u.password&&!u.port&&u.protocol==='https:'&&/^[a-z0-9.-]+\.[a-z]{2,}$/.test(u.hostname)&&!/(^|\.)(local|internal|localhost|test|invalid)$/.test(u.hostname))return value;
 }catch{}
 return ''
}
// A reading aid, never a verdict. Preserve every sentence beyond the sixth in
// the final editor and let the writer shorten it or move it to a new card.
export function splitClaims(raw){
 const parts=[];
 for(const source of raw.split(/\r?\n/)){
  const line=source.trim().replace(/^(?:[-*•]|\d{1,2}\)|\d{1,2}\.(?=\s+\p{Lu}))\s+/u,'');
  let start=0;
  for(const delimiter of line.matchAll(/[.!?؟…]+[’”"'»)\]]*(?=\s|$)/gu)){
   const end=delimiter.index+delimiter[0].length;
   const chunk=line.slice(start,end).trim();
   const rest=line.slice(end).trimStart();
   if(rest&&delimiter[0].startsWith('.')&&(/(?:^|[\s(])(?:Hz|Dr|Prof|Doç|Sn|bk|bkz|krş|s|ss|b|c|vb|vd|a\.s|s\.a\.v|r\.a|m\.ö|m\.s|no)\.\)?$/iu.test(chunk)||/(?:^|[\s(])(?:\p{Lu}|[IVX]{1,5})\.$/u.test(chunk)||/\d\.$/u.test(chunk)&&/^(?:\d|\p{Ll})/u.test(rest)))continue;
   if(chunk)parts.push(chunk);
   start=end;
  }
  if(line.slice(start).trim())parts.push(line.slice(start).trim());
 }
 return parts.length>6?[...parts.slice(0,5),parts.slice(5).join(' ')]:parts;
}

export function mountForm(root,ctx){
 const {kind,icon,esc,card,review}=ctx;
 const creating=kind==='create',checking=kind==='review';
 const seed=ctx.seed||{}, old=ctx.draft||{};
 const edit=checking?card.claims:[];
 const string=v=>typeof v==='string'?v:'';
 const d={
  question:string(old.question??seed.question),
  text:string(old.text??seed.text),
  claims:Array.isArray(old.claims)?old.claims.slice(0,6).map(string):[],
  step:creating?(old.step===1&&old.claims?.length?1:0):checking&&Number.isInteger(old.step)?Math.max(0,Math.min(old.step,edit.length-1)):0,
  ref:string(old.ref??seed.ref),url:string(old.url??seed.url),
  visibility:creating?(old.visibility==='public'?'public':'pair'):card.visibility,
  items:edit.map((_,i)=>{
   const o=old.items?.[i];
   return {mark:marks[o?.mark]!==undefined?Number(o.mark):null,reason:string(o?.reason),suggestion:string(o?.suggestion)}
  }),
  accept:typeof old.accept==='boolean'?old.accept:null,
 };
 const publicView=()=>d.visibility==='public';
 let preview=false,busy=false,payload,saved=null;
 const a=(sel)=>root.querySelector(sel);
 const all=sel=>Array.from(root.querySelectorAll(sel));
 const get=k=>a('[name="'+k+'"]');
 const item=()=>d.items[d.step];
 const block=(title,text,cls='')=>'<div class="sf-box '+cls+'"><strong>'+title+'</strong><div dir="auto">'+esc(text)+'</div></div>';
 const btn=(op,text,cl='tool',ic='')=>'<button type="button" class="'+cl+'" data-sf="'+op+'">'+(ic?icon(ic):'')+text+'</button>';
 const r=(name,value,label,on,highlight='')=>'<label class="sf-radio '+highlight+'"><input type="radio" name="'+name+'" value="'+value+'"'+(on?' checked':'')+'><span>'+label+'</span></label>';
 function field(name,title,value,limit,placeholder,rows=0,index=''){
  const attr='name="'+name+'" dir="auto" maxlength="'+limit+'" placeholder="'+esc(placeholder)+'"'+(index!==''?' data-at="'+index+'"':'');
  return '<label class="sf-field"><span>'+title+'</span>'+(rows?'<textarea rows="'+rows+'" '+attr+'>'+esc(value)+'</textarea>':'<input '+attr+' '+(name==='url'?'inputmode="url" autocapitalize="off" spellcheck="false"':'')+' value="'+esc(value)+'">')+'</label>'
 }
 function sourceLink(obj){
  const url=safe(obj?.url),ref=tidy(obj?.ref);
  if(!url&&!ref)return '';
  return '<div class="sf-cite">'+(ref?'<span dir="auto">'+esc(ref)+'</span>':'')+(url?'<a target="_blank" rel="noopener noreferrer nofollow" href="'+esc(url)+'">'+icon('link')+'<span>Kaynağı aç · '+esc(new URL(url).hostname)+'</span></a>':'')+'</div>'
 }
 const sourceEditor=()=>'<div class="sf-stack sf-reference"><div class="sf-line"><h3>'+(creating?'Kontrol edilecek kaynak':'Dayanağın')+'</h3>'+
  (creating?btn('hendek','Hendek kaynağı','link-n','book'):checking?btn('source','Aynı kaynağı kullan','link-n','book'):'')+
  '</div>'+field('ref','Eser ve sayfa, âyet veya madde'+(!creating&&!checking&&d.accept!==false?' <small>· İsteğe bağlı</small>':''),d.ref,180,'Örn. Kur’an Yolu, Ahzâb 33/9',2)+
  field('url','Bağlantı <small>· İsteğe bağlı</small>',d.url,600,'https://')+'<div id="sfUrl">'+sourceLink({url:d.url})+'</div></div>';
 const advise=()=>publicView()?(ctx.mode==='review'?'Yönetici onayladığında sayfayı açan herkes okuyabilir.':'Yayımlandığında sayfayı açan herkes okuyabilir.'):creating?'Özel bağlantıyı veya kodu yalnızca birlikte çalışacağın kişiye ilet. Daveti ilk 24 saatte açması gerekir.':'Yalnızca eşleşen iki tarayıcıdan okunur.';
 const vis=()=>'<span class="sf-vis">'+icon(publicView()?'user':'lock')+(publicView()?'Halkaya açık':'Eşli çalışma')+'</span>';
 function save(){
  try{saved=ctx.saveDraft(JSON.parse(JSON.stringify(d)))!==false}catch{saved=false}
  const tag=a('.sf-store');if(tag)tag.textContent=storage()
 }
 function storage(){
  return saved===false?'Taslak kaydedilemedi. Kapatmadan önce yazdıklarını kopyala.':saved||ctx.draft?'Taslağın bu tarayıcıda.':'Taslak yalnızca bu tarayıcıda tutulur.'
 }
 function createRaw(){
  return '<div class="sf-stack"><div class="sf-line"><small>Sorunu yaz veya hazır soruyla başla.</small>'+btn('example','Hendek sorusu','link-n','book')+'</div>'+
   field('question','Yapay zekâya ne sordun?',d.question,220,'Kaynakta hangi bilgi geçiyor?',2)+
   '<div id="sfPrompt"'+(!tidy(d.question)?' hidden':'')+'>'+btn('copy','Soruyu kopyala','tool fill','copy')+'<small id="sfCopied" role="status"></small></div>'+
   field('text','Yapay zekânın yanıtı',d.text,12000,'Claude veya kullandığın başka bir araçtan yanıtı buraya yapıştır.',5)+
   '<small>Kişisel bilgileri çıkar. Sonraki adımda en fazla altı iddiayı düzenleyebilirsin.</small>'+
   btn('split','İddialara ayır','cta fill','layers')+'</div>'
 }
 function createClaims(){
  return '<div class="sf-line"><b>'+d.claims.length+' / 6 iddia</b>'+btn('raw','İlk metne dön','link-n')+'</div>'+
   '<div class="sf-question">'+esc(d.question)+'</div><p class="sf-info">Her kutuda tek bir iddia olsun. Soru veya başlıkları çıkarabilirsin.</p>'+
   d.claims.map((t,i)=>'<div class="sf-claim">'+field('claim',(i+1)+'. iddia',t,550,'Denetlenebilir bir cümle yaz.',Math.max(2,Math.min(6,Math.ceil(t.length/36))),i)+
    '<div class="sf-line"><small data-count="'+i+'" class="'+(t.length>550?'sf-warn':'')+'">'+t.length+' / 550</small>'+
    (d.claims.length>1?'<button type="button" class="sf-remove" data-sf="remove" data-index="'+i+'" aria-label="'+(i+1)+'. iddiayı kaldır">Kaldır</button>':'')+'</div></div>').join('')+
   (d.claims.length<6?btn('add','İddia ekle','tool fill','plus'):'<small>Altı kutu dolu. Artan cümleleri son kutuda bulabilirsin.</small>')+
   sourceEditor()+'<fieldset><legend>Kim değerlendirsin?</legend><div class="sf-tabs">'+r('visibility','pair',icon('lock')+'Eşli çalışma',!publicView())+r('visibility','public',icon('user')+'Halkaya aç',publicView())+'</div></fieldset>'+
   '<p id="sfWho" class="sf-info">'+advise()+'</p>'+btn('preview','Paylaşımı önizle','cta fill')
 }
 function evaluation(){
  const i=d.step,it=item();
  return '<p class="sf-question">'+esc(card.question)+'</p>'+
   '<div class="sf-progress" aria-hidden="true">'+edit.map((_,j)=>'<i class="'+(i===j?'here':j<i?'done':'')+'"></i>').join('')+'</div>'+
   block((i+1)+'. iddia',edit[i])+sourceLink(card)+
   '<fieldset><legend>Bu iddiayı nasıl değerlendiriyorsun?</legend><div class="sf-tabs sf-marks">'+marks.map((m,k)=>r('mark',k,m,it.mark===k,'sf-mark'+k)).join('')+'</div></fieldset>'+
   field('reason','Gerekçen',it.reason,240,'Hangi ifade kararını destekliyor?',2)+
   field('suggestion','Düzeltme önerin <small>· İsteğe bağlı</small>',it.suggestion,180,'Bu cümleyi nasıl yazardın?',2)+
   (i===edit.length-1?sourceEditor():'')+
   '<div class="sf-actions">'+(i>0?btn('prev','Önceki iddia'):'')+(i<edit.length-1?btn('next','Sıradaki iddia','cta'):btn('preview','Önizle','cta'))+'</div>'
 }
 function paired(items){
  return '<div class="sf-stack">'+card.claims.map((c,i)=>{
   const it=items[i];
   return '<article class="sf-paired">'+block((i+1)+'. iddia',c)+
    '<div class="sf-feedback"><b class="sf-verdict">'+esc(marks[it.mark])+'</b><p dir="auto">'+esc(it.reason)+'</p>'+
    (it.suggestion?'<p><strong>Öneri</strong> · '+esc(it.suggestion)+'</p>':'')+'</div></article>'
  }).join('')+'</div>'
 }
 function reply(){
  return '<div class="sf-question">'+esc(card.question)+'</div>'+sourceLink(card)+
   '<div class="sf-stack"><h3>Okurun değerlendirmesi</h3>'+paired(review.items)+sourceLink(review)+'</div>'+
   '<fieldset><legend>Değerlendirmeye katılıyor musun?</legend><div class="sf-tabs">'+r('accept','yes','Katılıyorum',d.accept===true)+r('accept','no','İtirazım var',d.accept===false)+'</div></fieldset>'+
   field('text','Son cümlen ve gerekçen',d.text,700,'Bu değerlendirmeden sonra hangi sonuca vardın?',4)+
   '<div id="sfReplyRef">'+sourceEditor()+'</div>'+btn('preview','Sonucu önizle','cta fill')
 }
 function previewBody(){
  return '<div class="sf-question">'+esc(creating?payload.question:card.question)+'</div>'+
   (creating?payload.claims.map((c,i)=>block((i+1)+'. iddia',c)).join(''):checking?paired(payload.items):block(payload.accept?'Katılıyorum':'Gerekçeli itirazım',payload.text))+
   sourceLink(payload)+
   (publicView()?'<label class="sf-consent"><input type="checkbox" name="consent"><span><b>'+advise()+'</b> Herkese açık paylaşımı onaylıyorum.</span></label>':'<div class="sf-private">'+icon('lock')+'<p>'+advise()+'</p></div>')+
   '<div class="sf-actions">'+btn('edit','Düzenle')+btn('send',publicView()&&ctx.mode==='review'?'Onaya gönder':creating?'Değerlendirmeye aç':checking?'Değerlendirmeyi gönder':'Sonucu gönder','cta','check')+'</div>'
 }

 function alertUser(message,el){
  const box=a('#sfAlert');
  if(!box)return false;
  box.textContent=message;
  box.hidden=false;
  const anchor=el?.closest('.sf-field,fieldset,.sf-consent')||null;
  if(anchor){
   anchor.before(box);
   el.setAttribute('aria-invalid','true');
   el.setAttribute('aria-describedby','sfAlert')
  }
  (el||box).focus({preventScroll:true});
  box.scrollIntoView({block:'center'});
  return false
 }
 function clearNotice(){
  const box=a('#sfAlert');
  box.hidden=true;
  all('[aria-invalid]').forEach(el=>{
   el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby')
  });
  a('.sf-stack.sf-body').after(box)
 }
 function valid(el,lo,hi,what){
  const text=tidy(el.value);
  return (!text&&!lo)||(text.length>=lo&&text.length<=hi)||
    alertUser(what+' için '+lo+' ile '+hi+' karakter arasında bir metin yaz.',el)
 }
 function validItem(){
  if(item().mark==null)return alertUser('Önce iddiayı değerlendiren bir seçenek seç.',get('mark'));
  return valid(get('reason'),3,240,'Gerekçen')&&valid(get('suggestion'),0,180,'Düzeltme önerin')
 }
 function prepare(){
  if(creating){
   if(!d.claims.length)return alertUser('En az bir iddia ekle.');
   if(!all('[name=claim]').every((el,i)=>valid(el,3,550,(i+1)+'. iddia')))return;
  }else if(checking){
   if(!validItem())return;
   const first=d.items.findIndex(it=>!Number.isInteger(it.mark)||tidy(it.reason).length<3||tidy(it.reason).length>240||tidy(it.suggestion).length>180);
   if(first>=0){
    d.step=first;advance();validItem();return
   }
  }else{
   if(d.accept==null)return alertUser('Katılıp katılmadığını belirt.',get('accept'));
   if(!valid(get('text'),3,700,'Son cümlen'))return
  }
  const ref=tidy(d.ref),url=tidy(d.url);
  if(!valid(get('ref'),creating||checking||!d.accept||ref?2:0,180,'Kaynak'))return;
  if(url&&!safe(url))return alertUser('https:// ile başlayan geçerli bir kaynak bağlantısı ekle veya bu alanı boş bırak.',get('url'));
  payload={ref,url};
  if(creating)Object.assign(payload,{question:tidy(d.question),claims:d.claims.map(tidy),visibility:d.visibility});
  else if(checking)payload.items=d.items.map(it=>({mark:it.mark,reason:tidy(it.reason),suggestion:tidy(it.suggestion)}));
  else Object.assign(payload,{accept:d.accept,text:tidy(d.text)});
  preview=true;advance()
 }
 async function send(form){
  if(busy||!preview)return;
  if(publicView()&&!get('consent').checked)return alertUser('Paylaşmadan önce görünürlük bilgisini onayla.',get('consent'));
  busy=true;
  form.setAttribute('aria-busy','true');
  const controls=all('button,input');
  controls.forEach(b=>b.disabled=true);
  const action=a('[data-sf=send]'),label=action.innerHTML;
  action.textContent='Gönderiliyor…';
  try{
   const result=await ctx.submit(payload);
   if(result===false&&root.contains(form))alertUser('Paylaşım tamamlanmadı. Yazdıklarını kontrol edip yeniden dene.')
  }catch(err){
   if(root.contains(form))alertUser(err.message||'Gönderilemedi. Bağlantını kontrol edip yeniden dene.')
  }finally{
   busy=false;
   form.removeAttribute('aria-busy');
   action.innerHTML=label;
   controls.forEach(b=>b.disabled=false)
  }
 }
 function changed(e){
  const el=e.target,name=el.name;
  if(!name||busy)return;
  clearNotice();
  if(preview)return;
  if(name==='claim'){
   const i=Number(el.dataset.at);
   d.claims[i]=el.value;
   const n=a('[data-count="'+i+'"]');
   n.textContent=el.value.length+' / 550';
   n.classList.toggle('sf-warn',el.value.length>550)
  }else if(name==='accept'){
   d.accept=el.value==='yes';
   a('#sfReplyRef').innerHTML=sourceEditor()
  }else if(name==='visibility'){
   d.visibility=el.value;
   a('#sfWho').textContent=advise();
   a('.sf-vis').outerHTML=vis()
  }else if(name==='mark')item().mark=Number(el.value);
  else if(name==='reason'||name==='suggestion')item()[name]=el.value;
  else if(['question','text','url','ref'].includes(name)){
   d[name]=el.value;
   if(name==='question'){
    a('#sfPrompt').hidden=!tidy(d.question);
    a('#sfCopied').textContent=''
   }
   if(creating&&name==='text')d.claims=[];
   if(name==='url')a('#sfUrl').innerHTML=sourceLink({url:d.url})
  }
  save()
 }
 function fillSource(src){
  get('ref').value=d.ref=string(src.ref);
  get('url').value=d.url=string(src.url);
  a('#sfUrl').innerHTML=sourceLink({url:d.url});
  save()
 }
 async function copyQuestion(){
  if(!valid(get('question'),3,220,'Sorun'))return;
  const status=a('#sfCopied');
  try{
   await navigator.clipboard.writeText(tidy(d.question));
   status.textContent='Kopyalandı. Soruyu Claude’a, cevabı aşağıdaki kutuya yapıştır.'
  }catch{
   get('question').focus();
   get('question').select();
   status.textContent='Seçili soruyu basılı tutarak kopyala.'
  }
 }
 function click(e){
  const el=e.target.closest('[data-sf]');
  if(!el||busy)return;
  clearNotice();
  switch(el.dataset.sf){
   case 'cancel':return ctx.cancel();
   case 'copy':return copyQuestion();
   case 'example':
    if((tidy(d.question)||tidy(d.ref)||tidy(d.url))&&!confirm('Hazır soru ve Hendek kaynağı mevcut soru ve kaynak alanlarının yerini alsın mı?'))return;
    get('question').value=d.question=hendek.question;
    d.ref=hendek.ref;d.url=hendek.url;
    a('#sfPrompt').hidden=false;
    a('#sfCopied').textContent='Hendek kaynağı sonraki adıma eklendi.';
    save();a('[data-sf=copy]').focus();return;
   case 'split':
    if(!valid(get('question'),3,220,'Sorun')||!valid(get('text'),3,12000,'Yanıt'))return;
    if(!d.claims.length)d.claims=splitClaims(d.text);
    if(!d.claims.length)return alertUser('Yanıtta en az bir cümle olmalı.',get('text'));
    d.step=1;return advance();
   case 'raw':d.step=0;return advance();
   case 'add':
    if(d.claims.length<6){
     d.claims.push('');advance('[data-at="'+(d.claims.length-1)+'"]')
    }
    return;
   case 'remove':
    if(d.claims.length>1){
     const i=Number(el.dataset.index);
     const removed=d.claims.splice(i,1)[0];
     save();render();
     const msg=a('.sf-undo');
     msg.hidden=false;
     msg.innerHTML='<span>İddia kaldırıldı.</span>'+btn('undo','Geri al','link-n');
     msg.querySelector('button').onclick=()=>{
      d.claims.splice(i,0,removed);
      advance('[data-at="'+i+'"]')
     };
     all('.sf-claim')[Math.min(i,d.claims.length-1)].after(msg);
     msg.scrollIntoView({block:'nearest'})
    }
    return;
   case 'hendek':case 'source':{
    const src=creating?hendek:card;
    if((tidy(d.ref)||tidy(d.url))&&(tidy(d.ref)!==tidy(src.ref)||tidy(d.url)!==tidy(src.url))&&!confirm('Yazdığın kaynağı seçtiğin kaynakla değiştirelim mi?'))return;
    return fillSource(src)
   }
   case 'prev':d.step--;return advance();
   case 'next':
    if(validItem()){d.step++;advance()}
    return;
   case 'preview':return prepare();
   case 'edit':preview=false;return advance();
   case 'send':return send(e.currentTarget)
  }
 }
 function advance(focus='.sf-heading'){
  save();render();
  const target=a(focus);
  target.focus({preventScroll:true});
  target.scrollIntoView({block:focus==='.sf-heading'?'start':'center'})
 }
 function render(){
  const title=preview?'Son bir kontrol':creating?(d.step?'İddiaları gözden geçir':'Yeni bir yanıt sına'):checking?'İddia '+(d.step+1)+' / '+edit.length:'Son söz sende';
  const body=preview?previewBody():creating?(d.step?createClaims():createRaw()):checking?evaluation():reply();
  root.innerHTML='<form id="sinaForm" class="sf-form" novalidate autocomplete="off" aria-labelledby="sfTitle">'+
   '<header class="sf-heading" tabindex="-1"><div class="sf-line">'+vis()+btn('cancel','Vazgeç','link-n')+'</div><h2 id="sfTitle">'+title+'</h2></header>'+
   '<div class="sf-stack sf-body">'+body+'</div><p role="alert" tabindex="-1" id="sfAlert" hidden></p>'+
   '<div hidden class="sf-undo sf-line"></div>'+
   '<footer class="sf-store">'+storage()+'</footer></form>';
  const form=a('#sinaForm');
  form.onsubmit=e=>e.preventDefault();
  form.oninput=changed;
  form.onclick=click;
  if(creating&&!preview&&!d.step&&d.claims.length){
   const p=document.createElement('p');
   p.className='sf-info';
   p.textContent='Yanıt metnini değiştirirsen iddialar yeniden ayrılır ve kutulardaki düzenlemelerin silinir.';
   get('text').closest('label').after(p)
  }
 }
 render()
}
