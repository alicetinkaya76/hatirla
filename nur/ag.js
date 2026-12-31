// Katılımcı düğümlerinde yalnızca halen yayında olan kartlara bağlan.
const chapters = {
  Hendek:['s. 41 · Gazveler','Âyetin izinde','ayet'],
  Bedir:['s. 41 · Gazveler','Mekânın hafızası','mekan'],
  Uhud:['s. 41 · Gazveler','Tarihin tanıkları','tarih'],
  Hicret:['s. 40 · Yolculuk','Kelimenin izinde','kok'],
  İbrâhim:['s. 82 · Aile','Rivayetin peşinde','rivayet'],
  Medine:['s. 40 · Hicret','Hükmün kaynağı','hukum'],
  Diğer:['Seçkiyi aç','Hatayı bul','hata']
};
const escape=value=>String(value??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const published=r=>!r.status||r.status==='published';
const topicFor=t=>['Hicret','İbrâhim'].includes(t)?'Medine':t;

export function mountGraph(el,api){
 const {icon}=api;
 let topic=Object.hasOwn(chapters,api.topic)?api.topic:'Hendek';
 let records=api.rows.filter(published);
 const samples=api.samples.map(r=>({...r,sample:true}));
 let zoom=1,page=0,model,drag=null;
 const btn=(action,label,help)=>'<button type="button" data-ag="'+action+'" aria-label="'+help+'" title="'+help+'">'+label+'</button>';
 const $=s=>el.querySelector('.ag-'+s);
 el.innerHTML='<div class="ag-root ag-wrap"><div class="ag-toolbar">'+
 '<select class="ag-topic" aria-label="Ağdaki konu">'+Object.keys(chapters).map(t=>'<option'+(t===topic?' selected':'')+'>'+t+'</option>').join('')+'</select>'+
 '<div class="ag-zoom">'+btn('minus','−','Uzaklaştır')+btn('fit',icon('focus')+'<span>Sığdır</span>','Ağı ekrana sığdır')+btn('plus',icon('plus'),'Yakınlaştır')+'</div></div>'+
 '<div class="ag-pane" tabindex="0" role="group" aria-label="Bağlantı ağı. Ağda kaydırarak dolaşabilir, kartlara dokunarak ayrıntılarını açabilirsin."><div class="ag-box"><div class="ag-graph"></div></div></div>'+
 '<div class="ag-footer"><div class="ag-status" aria-live="polite"></div><div class="ag-pages">'+btn('prev','‹','Önceki bağlantılar')+'<span></span>'+btn('next','›','Sonraki bağlantılar')+'</div></div>'+
 '<div class="ag-hint"></div></div>';
 const pane=$('pane');
 let measured=pane.clientWidth;
 function build(){
  const base=topicFor(topic), set=records.filter(r=>r.topic===base);
  const index=new Map(samples.concat(records).map(r=>[r.id,r]));
  // Show each relationship once, even when the reply belongs to a neighbouring topic.
  const linked=records.filter(r=>r.related&&r.related!==r.id&&index.has(r.related)&&(r.topic===base||index.get(r.related).topic===base));
  const paired=new Set(linked.flatMap(r=>[r.id,r.related]));
  const rows=[...linked.map(r=>[index.get(r.related),r]),...set.filter(r=>!paired.has(r.id)).map(r=>[r])];
  const count=Math.max(1,Math.ceil(rows.length/4));
  page=Math.min(count-1,Math.max(0,page));
  const [text,task,id]=chapters[topic];
  const steps=[
   {kind:'Oku',name:text,icon:'book',fn:()=>api.go('oku',topic==='Diğer'?'Hicret':topic)},
   {kind:'Görev',name:task,icon:'target',fn:()=>api.go('gorev',id)}
  ];
  const source=(r,context='')=>({
   kind:(r.sample?'Örnek':r.topic!==base?r.topic:context||'Katkı')+' · '+r.kind,
   name:r.question,icon:r.sample?'layers':r.verified?'shield':'user',
   color:r.sample?'example':'post',verified:r.verified,
   fn:()=>api.detail(r.id)
  });
  const extra=samples.filter(r=>r.topic===base).map(r=>source(r));
  if(!extra.length){
   if(base==='Medine'){
    extra.push({kind:'Fıkıh',name:'Dört mezhep',icon:'shield',fn:()=>api.go('oku','Fıkıh')},
     {kind:'Hadis',name:'İki rivayet',icon:'layers',fn:()=>api.go('oku','Hadis')});
   }else{
    extra.push({kind:'Tüm konular',name:'Kitaplığı aç',icon:'library',fn:()=>api.go('kitaplik')},
     {kind:'Araştır',name:'İki rivayeti ayır',icon:'search',fn:()=>api.go('gorev','rivayet')});
   }
  }
  const branches=rows.slice(page*4,page*4+4).map(pair=>pair.map((r,i)=>source(r,i?'Yanıt':'')));
  const left=branches.length?steps.concat(extra):steps;
  const right=branches.length?branches:extra.map(node=>[node]);
  model={left,right,actions:[],root:base};
  $('pages').hidden=count===1;
  $('pages').querySelector('span').textContent=(page+1)+' / '+count;
  el.querySelector('[data-ag=prev]').disabled=page===0;
  el.querySelector('[data-ag=next]').disabled=page>=count-1;
  $('status').innerHTML='<b>'+base+'</b> · '+set.length+' katkı'+(linked.length?' · '+linked.length+' bağ':'');
  $('hint').textContent=(rows.length?'':'Bu konuda henüz katılımcı kaynağı yok. ')+(base!==topic?'Bu başlık Medine katkılarını gösterir. ':'')+
   (linked.length?'Altın ok bir kaynağa eklenen katkıyı gösterir. ':'')+'Bir karta dokun. Ağı kaydırmak için boş alandan sürükle.';
  paint();
 }
 function paint(){
  const {left,right,root}=model;
  model.actions=[];
  const width=pane.clientWidth||320,vertical=width<655;
  const family=right.some(r=>r.length>1);
  const W=vertical?Math.max(260,width):Math.max(family?850:695,width);
  const H=vertical?(left.length>2?325:218)+right.length*100:Math.max(320,Math.max(left.length,right.length)*102);
  const hx=vertical?W/2:W*(family ? .39 : .5),hy=vertical?(left.length>2?266:158):H/2;
  const heroW=vertical?148:150,heroH=vertical?73:116;
  let cards='',lines='';
  const pos=(x,y,w,h)=>'left:'+(x-w/2)+'px;top:'+(y-h/2)+'px;width:'+w+'px;height:'+h+'px';
  function leaf(row,x,y,w,h,cls=''){
   const i=model.actions.push(row.fn)-1;
   cards+='<button type="button" class="ag-node '+cls+' ag-'+(row.color||'base')+'" data-node="'+i+
   '" style="'+pos(x,y,w,h)+'" title="'+escape((row.verified?'Doğrulandı · ':'')+row.name)+'">'+
   '<span>'+icon(row.icon)+'<small>'+escape(row.kind)+'</small></span><b dir="auto">'+escape(row.name)+'</b></button>'
  }
  function edge(x,y,tx,ty,vert=false,relation=false){
   const cx=(x+tx)/2,cy=(y+ty)/2;
   const d=vert?'C'+x+' '+cy+' '+tx+' '+cy:'C'+cx+' '+y+' '+cx+' '+ty;
   lines+='<path d="M'+x+' '+y+' '+d+' '+tx+' '+ty+'" stroke="'+(relation?'#ffd27d':'#89bdb9')+'" stroke-width="'+(relation?2.5:1.6)+'"/>';
   if(relation)lines+='<path d="M'+(tx-8)+' '+(ty-5)+'l6 5-6 5" stroke="#ffd27d" stroke-width="2"/>'
  }
  const center={kind:'Kütüphane',icon:'library',name:topic,fn:()=>api.find(root)};
  if(vertical){
   const half=(W-47)/2;
   // Split the upper and lower branches to keep touch targets full-size on a phone.
   for(let i=0;i<left.length;i++){
    const x=(i%2?W-11-half/2:11+half/2),y=51+99*Math.floor(i/2);
    leaf(left[i],x,y,half,85);
    edge(hx,hy-heroH/2+7,hx+(i%2?1:-1)*13,y,true)
   }
   for(let i=0;i<right.length;i++){
    const pair=right[i],y=hy+103+i*100;
    const a=pair.length>1?11+half/2:W/2+6;
    const w=pair.length>1?half:W-54;
    const v=y-43;
    lines+='<path d="M'+hx+' '+(hy+22)+' Q'+hx+' '+(hy+54)+' 14 '+(hy+54)+' H5 V'+(v+20)+' H'+(a-w/2)+'" stroke="#89bdb9" stroke-width="1.7"/>';
    leaf(pair[0],a,y,w,84);
    if(pair.length>1){
     const b=W-11-half/2;
     edge(a+half/2,y,b-half/2,y,false,true);leaf(pair[1],b,y,half,84)
    }
   }
  }else{
   const lw=Math.min(224,hx-124),lx=22+lw/2;
   const x0=hx+117,avail=W-x0-20;
   const cy=(i,n)=>H/2+(i-(n-1)/2)*Math.min(160,(H-102)/Math.max(1,n-1));
   left.forEach((row,i)=>{
    const y=cy(i,left.length);edge(hx-50,hy,lx+lw/2,y);leaf(row,lx,y,lw,86);
   });
   right.forEach((pair,i)=>{
    const y=cy(i,right.length),w=pair.length>1?(avail-33)/2:Math.min(308,avail);
    edge(hx+50,hy,x0,y);leaf(pair[0],x0+w/2,y,w,86);
    if(pair.length>1){
     const tx=x0+w+33;
     edge(x0+w,y,tx,y,false,true);leaf(pair[1],tx+w/2,y,w,86)
    }
   })
  }
  leaf(center,hx,hy,heroW,heroH,'ag-hub');
  model.w=W;model.h=H;
  $('graph').innerHTML='<svg aria-hidden="true" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" class="ag-wire"><g fill="none" stroke="#e2c48142"><circle cx="'+hx+'" cy="'+hy+'" r="91"/><circle cx="'+hx+'" cy="'+hy+'" r="106" stroke-dasharray="2 5" stroke-width="4"/></g><g fill="none">'+lines+'</g></svg>'+cards;
  $('graph').style.width=W+'px';$('graph').style.height=H+'px';
  scale(vertical?1:Math.min(1,width/W,pane.clientHeight/H),true);
 }
 function scale(next,center=false){
  const w=pane.clientWidth,h=pane.clientHeight,box=$('box');
  const ratio=Math.min(w/model.w,h/model.h,1);
  const x=(pane.scrollLeft+w/2)/Math.max(w,model.w*zoom),y=(pane.scrollTop+h/2)/Math.max(h,model.h*zoom);
  zoom=Math.min(2.1,Math.max(ratio,next));
  box.style.width=(model.w*zoom)+'px';box.style.height=(model.h*zoom)+'px';
  $('graph').style.transform='scale('+zoom+')';
  pane.scrollLeft=center?(model.w*zoom-w)/2:x*model.w*zoom-w/2;
  pane.scrollTop=center?0:y*model.h*zoom-h/2;
  el.querySelector('[data-ag=minus]').disabled=zoom<=ratio+0.005;
  el.querySelector('[data-ag=plus]').disabled=zoom>=2.095;
 }
 $('topic').onchange=e=>{topic=e.target.value;page=0;build()};
 $('root').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-node')){model.actions[Number(b.dataset.node)]?.();return}
  switch(b.dataset.ag){
   case 'plus':scale(zoom*1.25);break;
   case 'minus':scale(zoom/1.25);break;
   case 'fit':scale(0,true);break;
   case 'next':page++;build();break;
   case 'prev':page--;build();break
  }
 };
 pane.onpointerdown=e=>{
  if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('button'))return;
  pane.setPointerCapture(e.pointerId);
  drag={x:e.clientX+pane.scrollLeft,y:e.clientY+pane.scrollTop};
 };
 pane.onpointermove=e=>{if(drag){pane.scrollLeft=drag.x-e.clientX;pane.scrollTop=drag.y-e.clientY}};
 pane.onlostpointercapture=pane.onpointerup=pane.onpointercancel=()=>{drag=null};
 build();
 // The observer belongs to this graph alone. A modal replacement disconnects it.
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>{
  if(!pane.isConnected||!pane.clientWidth){observer.disconnect();return}
  if(measured!==pane.clientWidth){measured=pane.clientWidth;paint()}
 }):null;
 observer?.observe(pane);
 return {update(rows){if(pane.isConnected){records=rows.filter(published);build()}}}
}
