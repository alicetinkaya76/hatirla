// The reading copy and PDF are derived from the same snapshot of public content.
const roots=[
 ['ج م ع','جَمْعُ','toplama','فَجَمَعَ','ardından topladı','İlkinde işin adı, ikincisinde yapılmış bir iş var.'],
 ['س ف ر','سَفَرٍ','yolculuk','مُسَافِر','yolcu','Yolculuk ile yola çıkan kişinin adını karşılaştır.'],
 ['ق و ل','فَقَالَ','bunun üzerine dedi','قَوْل','söz','Fiilde görünmeyen vav harfini isimde bulabilir misin?']
];
const rootRef='İbn Seyyidinnâs, Nûru’l-uyûn, Dârü’l-Minhâc, 2. baskı, 1427/2006, s. 52-53.';
const rootNote='Sol sütundaki kelimeler yolculuk anlatısından seçildi. Sağda aynı kökle kurulan örnekler var.';
const online='https://alicetinkaya76.github.io/hatirla/';
const plain=t=>String(t??'').replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim();
const esc=t=>plain(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function link(t){
 try{const u=new URL(t);if(u.protocol==='https:'&&!u.username&&!u.password&&u.hostname.includes('.'))return u.href}catch{}
 return '';
}
function entry(r){
 return {question:plain(r.question),summary:plain(r.summary),name:plain(r.name),place:plain(r.place),topic:plain(r.topic),kind:plain(r.kind),url:link(r.url)};
}
function groups(rows){
 const list=new Map();
 for(const row of rows){
  if(!list.has(row.topic))list.set(row.topic,[]);
  list.get(row.topic).push(row);
 }
 return Array.from(list.entries())
}
function snapshot(api){
 const rows=api.rows;
 const shared=(rows??[]).filter(r=>r.status==='published'&&r.verified===1&&!r.sample).map(entry);
 const samples=[...(api.samples??[])].map(entry);
 const date=new Date().toLocaleDateString('tr-TR',{timeZone:'Europe/Istanbul',day:'numeric',month:'long',year:'numeric'});
 return {shared,examples:groups(samples),total:samples.length,date}
}

export function mountBook(el,api){
 const {shared,examples,total,date}=snapshot(api);
 const {icon}=api;
 const card=(r,index)=>'<section class="bk-entry"><small>'+esc(r.kind)+' · '+String(index+1).padStart(2,'0')+'</small><h3 dir="auto">'+esc(r.question)+'</h3><p dir="auto">'+esc(r.summary)+'</p><div class="bk-cite" dir="auto">'+esc(r.name)+' · '+esc(r.place)+(r.url?'<a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+icon('link')+' Kaynağı aç</a>':'')+'</div></section>';
 const words=roots.map(([root,w1,t1,w2,t2,note])=>'<section class="bk-family"><div><small>Kök</small><b lang="ar" dir="rtl">'+root+'</b></div><div><b lang="ar" dir="rtl">'+w1+'</b>'+t1+'</div><div><b lang="ar" dir="rtl">'+w2+'</b>'+t2+'</div><p>'+note+'</p></section>').join('');
 const sections=[['Kök aileleri','<p>'+rootNote+'</p>'+words+'<p class="bk-ref">'+rootRef+'</p>'],
  ...examples.map(([t,items])=>[t,items.map(card).join('')]),
  ['Katkılar',shared.length?groups(shared).map(([t,items])=>'<h3 class="bk-topic">'+esc(t)+'</h3>'+items.map(card).join('')).join(''):'<p>Yönetici bir katılımcı kaynağını doğruladığında burada yerini alır. İlk araştırmanı sen paylaşabilirsin.</p><button class="bk-jump" type="button">'+icon('book')+' Kütüphaneyi aç</button>']
 ];
 el.innerHTML='<div class="bk-wrap"><section class="bk-intro"><div class="bk-cover" aria-hidden="true"><img src="../bir-satir/muhur.svg" alt=""><b>Nûru’l-uyûn</b><em>Keşif Defteri</em><span>GENÇ ENSAR KONYA</span></div><div class="bk-copy"><small>'+esc(date)+' · Ortak kitap</small><h1>Keşif Defteri</h1><p>'+total+' atölye örneği'+(shared.length?' ve '+shared.length+' doğrulanmış katılımcı kaynağı':'')+'. Kitabı buradan oku veya telefonuna indir.</p><button class="bk-download" type="button">'+icon('download')+' PDF indir</button><p class="bk-status" role="status"></p></div></section>'+
 '<section class="bk-reader"><div class="bk-tabs" role="group" aria-label="Kitap bölümleri">'+sections.map(([t],i)=>'<button type="button" data-bk="'+i+'">'+esc(t)+'</button>').join('')+'</div><article class="bk-page"></article><div class="bk-foot"><button type="button" class="bk-map">'+icon('map')+' Haritayı aç</button><button type="button" class="bk-next"></button></div></section></div>';
 const one=s=>el.querySelector('.bk-'+s);
 const tabs=Array.from(el.querySelectorAll('[data-bk]'));
 function open(i,scroll=false){
  tabs.forEach((b,n)=>b.setAttribute('aria-pressed',n===i?'true':'false'));
  one('page').innerHTML='<small>'+(i===sections.length-1?'Doğrulanmış katılımcı kaynakları':i?'Atölye örnekleri':'Nûru’l-uyûn · Dil çalışması')+'</small><h2>'+esc(sections[i][0])+'</h2>'+sections[i][1];
  const jump=one('jump');
  if(jump)jump.onclick=()=>api.go('kitaplik');
  const next=(i+1)%sections.length;
  one('next').innerHTML=(next?'Sırada '+esc(sections[next][0]):'Başa dön')+icon('arrow');
  one('next').onclick=()=>open(next,true);
  const list=one('tabs');
  if(scroll)list.scrollIntoView({block:'start'});
  const left=tabs[i].getBoundingClientRect().left-list.getBoundingClientRect().left;
  if(left<0||left+tabs[i].offsetWidth>list.clientWidth)list.scrollLeft+=left-15;
 }
 tabs.forEach((b,i)=>b.onclick=()=>open(i));
 one('map').onclick=()=>api.go('harita');
 open(0);
 const save=one('download'),status=one('status');
 save.onclick=async()=>{
  if(save.disabled)return;
  save.disabled=true;status.textContent='Sayfalar hazırlanıyor…';
  try{
   let fresh;
   try{fresh=api.getRows?await api.getRows():api.rows}
   catch{status.textContent='Doğrulanan kayıtlar kontrol edilemedi. Bağlantını kontrol edip yeniden dene.';return}
   const data=snapshot({rows:fresh,samples:api.samples});
   const blob=await makeBook(data,n=>{status.textContent=n+'. sayfa hazırlanıyor…'});
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Nurul-uyun-Kesif-Defteri.pdf';
   document.body.appendChild(a);a.click();a.remove();
   status.textContent='PDF hazır. ';
   const retry=document.createElement('a');retry.href=a.href;retry.target='_blank';retry.rel='noopener';retry.textContent='Dosyayı aç';status.append(retry);
   setTimeout(()=>{URL.revokeObjectURL(a.href);if(retry.isConnected)status.textContent='PDF yeniden indirilebilir.'},180000);
  }catch{status.textContent='PDF oluşturulamadı. Sayfayı yenileyip tekrar dene.'}
  finally{save.disabled=false}
 };
}

// Small PDF writer: each print page uses the browser's Turkish and Arabic
// shaping engine. Each external reference is an independent clickable annotation.
const W=450,H=636,scale=2.6;
function pdf(pages){
 const encoder=new TextEncoder(), parts=[],offsets=[0];
 let pos=0;
 function push(part){
  const p=typeof part==='string'?encoder.encode(part):part;
  parts.push(p);pos+=p.size??p.length;
 }
 function add(id,part){offsets[id]=pos;push(id+' 0 obj\n'+part+'\nendobj\n')}
 push('%PDF-1.4\n%âãÏÓ\n');
 add(1,'<< /Type /Catalog /Pages 2 0 R /PageLayout /SinglePage >>');
 add(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>');
 pages.forEach(({img,links},i)=>{
  const id=3+3*i;
  const annots=links.map(([x,y,w,h,url])=>{
   const action=typeof url==='number'?'/Dest ['+(3+3*url)+' 0 R /Fit]':'/A << /S /URI /URI <'+Array.from(encoder.encode(url),c=>c.toString(16).padStart(2,'0')).join('')+'> >>';
   return '<< /Type /Annot /Subtype /Link /Rect ['+[x,H-y-h,x+w,H-y].join(' ')+'] /Border [0 0 0] '+action+' >>';
  }).join(' ');
  add(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /XObject << /PageArt '+(id+2)+' 0 R >> >> /Contents '+(id+1)+' 0 R /Annots ['+annots+'] >>');
  const paint='q '+W+' 0 0 '+H+' 0 0 cm /PageArt Do Q\n';
  add(id+1,'<< /Length '+paint.length+' >>\nstream\n'+paint+'endstream');
  offsets[id+2]=pos;
  push((id+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+Math.round(W*scale)+' /Height '+Math.round(H*scale)+' /BitsPerComponent 8 /ColorSpace /DeviceRGB /Filter /DCTDecode /Length '+img.size+' >>\nstream\n');
  push(img);push('\nendstream\nendobj\n');
 });
 const xref=pos;
 push('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join(''));
 push('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
 return new Blob(parts,{type:'application/pdf'});
}

async function makeBook({shared,examples,total,date},progress){
 const ink='#112f46',teal='#07685e',amber='#956023',gold='#edc477',muted='#475e70',cream='#fffcf4';
 const sans='dm-sans,Arial,amiri,sans-serif',ser='source-serif-4,Georgia,amiri,serif',ar='amiri,serif';
 const canvas=document.createElement('canvas');
 canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
 const c=canvas.getContext('2d',{alpha:false});c.scale(scale,scale);
 const [seal,books]=await Promise.all(['../bir-satir/muhur.svg','../kutuphane/raf.svg'].map(src=>new Promise(ok=>{
  const img=new Image();img.onload=()=>ok(img);img.onerror=()=>ok(null);img.src=src;
 })));
 await Promise.allSettled([['400 16px dm-sans','Şçğİ Nûru’l-uyûn'],['600 16px dm-sans','İğşç abc'],['600 16px source-serif-4','Şçğİ Nûru’l-uyûn'],['italic 16px source-serif-4','İşçğ abc'],['30px amiri','جَمْعُ']].map(([f,s])=>document.fonts.load(f,s)));
 const pages=[];let links=[];
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function line(x,y,r,b,col='#d0d6ce',size=.75){c.strokeStyle=col;c.lineWidth=size;c.beginPath();c.moveTo(x,y);c.lineTo(r,b);c.stroke()}
 function font(size,family=sans,weight=400){c.font=weight+' '+size+'px '+family}
 function write(t,x,y,size,col=ink,f=sans,weight=400,align='left'){
  font(size,f,weight);c.fillStyle=col;c.textAlign=align;c.fillText(t,x,y);
 }
 function center(t,y,size,col,f,weight){write(t,W/2,y,size,col,f,weight,'center')}
 function wrap(t,width,size,f,weight){
  font(size,f,weight);
  let row='';const out=[];
  for(const word of t.split(' ')){
   const test=row?row+' '+word:word;
   if(c.measureText(test).width<=width){row=test;continue}
   if(row)out.push(row);
   row='';
   for(const ch of word){
    if(c.measureText(row+ch).width>width){out.push(row);row=''}
    row+=ch;
   }
  }
  if(row)out.push(row);
  return out;
 }
 function copy(t,y,size=13,col=ink,x=34,w=382){
  wrap(t,w,size,sans,400).forEach(row=>{write(row,x,y,size,col);y+=size*1.45});
  return y;
 }
 function heading(label,title){
  rect(0,0,W,H,cream);
  if(seal)c.drawImage(seal,32,19,22,22);
  write('Nûru’l-uyûn   /   KEŞİF DEFTERİ',62,34,9.5,teal,sans,700);
  write(label,416,34,10,muted,sans,550,'right');
  line(34,51,416,51);write(title,34,90,27,ink,ser,600);
  line(34,593,416,593);
  write('Genç Ensar Konya   ·   '+date,34,613,9.5,muted);
  write(String(pages.length+1).padStart(2,'0'),416,614,13,ink,ser,650,'right');
  links.push([32,596,200,27,1]);
 }
 async function finish(){
  progress(pages.length+1);
  const img=await new Promise(ok=>canvas.toBlob(ok,'image/jpeg',.9));
  if(!img)throw Error('PDF');
  pages.push({img,links});links=[];
 }
 const gradient=c.createLinearGradient(0,0,W,H);
 gradient.addColorStop(0,'#0b263d');gradient.addColorStop(.65,'#174456');gradient.addColorStop(1,'#0d2a3e');
 rect(0,0,W,H,gradient);
 for(let x=0;x<=W+50;x+=50)for(let y=0;y<=H+50;y+=50){
  c.beginPath();
  for(let i=0;i<=16;i++){const a=i*Math.PI/8,r=i%2?16:25;c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}
  c.strokeStyle='rgba(242,202,134,.09)';c.lineWidth=.55;c.stroke()
 }
 c.strokeStyle=gold;c.lineWidth=.7;c.strokeRect(14,14,422,608);
 if(seal)c.drawImage(seal,198,45,54,54);
 center('İbn Seyyidinnâs',132,16,gold,ser,570);
 center('Nûru’l-uyûn',188,47,cream,ser,600);
 center('fî telhîsi sîreti’l-emîni’l-me’mûn',216,17,cream,ser,530);
 center('Keşif Defteri',271,42,gold,ser,'italic');
 center('Bir Eser, Yüz Keşif',306,14,cream,sans,500);
 if(books)c.drawImage(books,40,327,370,185);
 line(128,531,322,531,gold);
 center('GENÇ ENSAR KONYA',563,12,gold,sans,700);
 center(date,586,11,cream);
 links.push([0,0,W,H,1]);await finish();

 heading('01   /   Okuma rehberi','Keşif haritası');
 copy('İbn Seyyidinnâs’ın gazveler listesinde geçen üç adı izleyelim. Her başlıkta âyet ile tefsiri ayır, ardından bir tarih kaynağına başvur. Konuya dokunarak ilgili sayfaya geçebilirsin.',119,12.5,muted);
 rect(32,185,386,171,'#edf4ee');
 center('Nûru’l-uyûn   ·   s. 41',216,17,teal,ser,650);
 const jump=3+examples.length;
 for(const [i,[topic,items]] of examples.entries()){
  const x=225+(i-1)*123;
  line(225,226,x,256,'#659e91',1);
  rect(x-55,256,110,73,'#fffefa');
  write(topic,x,279,15,ink,ser,650,'center');
  items.forEach((r,k)=>write(r.kind,x,299+k*14,10.5,teal,sans,500,'center'));
  links.push([x-56,256,112,74,3+i])
 }
 const sections=[['Kök aileleri',2],['Atölye örnekleri  ·  '+total+' soru',3]];
 if(shared.length)sections.push(['Doğrulanmış katkılar  ·  '+shared.length+' kaynak',jump]);
 sections.forEach(([t,k],i)=>{
  const y=394+35*i;write(t,34,y,13,ink,sans,600);write('s. '+(k+1),416,y,12,teal,sans,600,'right');line(34,y+12,416,y+12);links.push([34,y-17,382,32,k])
 });
 copy(shared.length?'Katılımcıların özetleri ayrı bölümde. Yönetici doğrulaması, araştırmanı asıl kaynaktan kontrol etmenin yerini tutmaz.':'Bu baskıda atölye örnekleri yer alıyor. Yönetici tarafından doğrulanan katılımcı kaynakları sonraki indirmelere eklenir.',507,12,muted);
 write('Güncel çalışmaları kütüphanede aç',34,568,12,teal,sans,650);links.push([34,549,310,25,online+'kutuphane/']);
 await finish();

 heading('02   /   Dil çalışması','Kök aileleri');copy(rootNote,118,12.5,muted);
 roots.forEach(([root,w1,t1,w2,t2,note],i)=>{
  const y=166+i*116;
  rect(34,y,382,81,'#edf4ee');rect(34,y,75,81,'#12364c');
  write('KÖK',71,y+22,9,gold,sans,700,'center');
  write(root,71,y+54,20,cream,ar,400,'center');
  [w1,w2].forEach((w,j)=>{
   const x=182+151*j;
   write(w,x,y+36,23,ink,ar,400,'center');write(j?t2:t1,x,y+62,11.5,teal,sans,550,'center')
  });
  write(note,34,y+99,11.2,muted)
 });
 copy(rootRef,539,10.6,muted);
 write('Kelimeleri metin içinde incele',34,574,12,teal,sans,650);
 links.push([34,555,250,25,online+'bes-uygulama/']);await finish();

 function block(r,no){
  const lines=[],hasLink=!!r.url;
  let h=0,ratio=1;
  const add=(t,size,col,face,weight,spacing)=>{
   for(const row of wrap(t,372,size*ratio,face,weight)){
    h+=size*ratio*spacing;
    lines.push({row,y:h,size:size*ratio,col,face,weight})
   }
  };
  do{
   lines.length=0;h=0;
   add(String(no).padStart(2,'0')+'    /    '+r.kind,10.7,teal,sans,700,1.2);
   h+=5;add(r.question,16.4,ink,ser,620,1.25);h+=6;
   add(r.summary,12.8,muted,sans,400,1.48);
   h+=8;add(r.name+' · '+r.place,10.9,ink,sans,600,1.38);
   if(hasLink){h+=6;add('Kaynağı aç · '+new URL(r.url).hostname,10.5,teal,sans,650,1.25)}
   ratio-=.045;
  }while(h>451&&ratio>.56);
  return {h:h+12,paint:(y)=>{
   line(34,y,416,y);
   for(const l of lines){
    const rtl=/^[^a-zA-ZğüşöçıĞÜŞÖÇİ\u0600-\u06ff]*[\u0600-\u06ff]/.test(l.row);
    c.direction=rtl?'rtl':'ltr';
    write(l.row,rtl?413:37,y+9+l.y,l.size,l.col,l.face,l.weight,rtl?'right':'left');
    c.direction='ltr'
   }
   if(hasLink)links.push([34,y+h-8,382,25,r.url]);
  }};
 }
 for(const [topic,items] of examples){
  heading('03   /   Atölye örnekleri',topic+' Gazvesi');
  const pair=items.map((r,i)=>block(r,i+1));
  const gap=Math.max(10,(470-pair.reduce((acc,b)=>acc+b.h,0))/2);
  let y=110;
  for(const item of pair){item.paint(y);y+=item.h+gap}
  await finish();
 }
 let idx=0;
 for(const [topic,items] of groups(shared)){
  let y=Infinity;
  for(const item of items){
   const b=block(item,++idx);
   if(y+b.h>578){
    if(Number.isFinite(y))await finish();
    heading('04   /   Doğrulanmış katılımcı kaynakları',topic);
    y=110
   }
   b.paint(y);y+=b.h+24;
  }
  await finish();
 }
 canvas.width=1;canvas.height=1;
 return pdf(pages)
}
