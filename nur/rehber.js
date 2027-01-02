'use strict';
const $=id=>document.getElementById(id), rows=Array.from(document.querySelectorAll('#plan li'));
document.querySelectorAll('#plan a,#pilot a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
let running=false,base=0,start=0,total=0,range=[],current=-1;
const pad=n=>String(n).padStart(2,'0');
function plan(){
 let minute=0;
 range=rows.map(r=>{
  const begins=minute;
  minute+=Number(r.dataset.d.split(',')[Number($('duration').value)]);
  r.querySelector('time').textContent=pad(begins)+'–'+pad(minute);
  return minute*60
 });
 total=minute*60;
 $('elapsed').max=total;$('flowTitle').textContent=minute+' dakikalık akış';
 current=-1;tick()
}
function tick(){
 const secs=Math.min(total,Math.floor((base+(running?Math.max(0,Date.now()-start):0))/1000));
 $('elapsed').value=secs;
 $('time').textContent=pad(Math.floor(secs/60))+':'+pad(secs%60);
 const n=range.findIndex(end=>end>secs);
 if(secs>=total){
  running=false;base=total*1000;
  $('run').disabled=true;$('run').textContent='Bitti'
 }
 const active=(running||base>0)&&n>=0?n:-1;
 if(current!==active||active===-1){
  current=active;
  rows.forEach((r,i)=>{if(i===active)r.setAttribute('aria-current','step');else r.removeAttribute('aria-current')});
  const label=active>=0?(active+1)+'. adım · '+rows[active].querySelector('h3').textContent:secs===total?'Süre tamamlandı.':'Bağlantılar yeni sekmede açılır. Süreyi ilk adımda başlatın.';
  if($('step').textContent!==label)$('step').textContent=label
 }
}
$('duration').onchange=plan;
$('run').onclick=()=>{
 if(running){base+=Math.max(0,Date.now()-start);running=false}
 else{running=true;start=Date.now()}
 $('duration').disabled=true;$('reset').disabled=false;
 $('run').textContent=running?'Duraklat':'Sürdür';tick()
};
$('reset').onclick=()=>{
 if(!confirm('Ders sayacı sıfırlansın mı?'))return;
 base=0;running=false;$('duration').disabled=false;$('reset').disabled=true;$('run').disabled=false;$('run').textContent='Başlat';tick()
};
$('print').onclick=()=>window.print();
plan();setInterval(()=>{if(running)tick()},500);document.addEventListener('visibilitychange',tick);

async function copyText(value,notice,area,success){
 area.hidden=true;
 notice.textContent='';
 try{
  await navigator.clipboard.writeText(value);
  notice.textContent=success
 }catch{
  area.value=value;area.hidden=false;area.focus();area.select();
  notice.textContent='Metni seçip kopyalayın.'
 }
}
const shareLink=$('share').href;
$('copyLink').onclick=()=>copyText(shareLink,$('notice'),$('fallback'),'Öğrenci bağlantısı kopyalandı.');
$('copy').onclick=()=>copyText('Nûru’l-uyûn fî telhîsi sîreti’l-emîni’l-me’mûn\nYapay zekâ atölyesi · Genç Ensar Konya\n\nTelefonunuzdan atölyeyi açın. Bir yapay zekâ yanıtını birlikte kaynaklardan kontrol edeceğiz. Atölye için hesap gerekmiyor. Dışarıdaki üretken modeli kullanmak isteğe bağlı.\n\n'+shareLink,$('notice'),$('fallback'),'Davet metni kopyalandı.');

const pilot=$('pilotForm'),fields=[...pilot.querySelectorAll('select,input')];
for(const field of fields){
 if(field.tagName!=='SELECT')continue;
 const max=field.name==='cift'?3:6;
 field.add(new Option('–',''));
 for(let i=0;i<=max;i++)field.add(new Option(i+' / '+max,String(i)))
}
const filled=field=>field.value!=='';
function observation(){
 const values=Object.fromEntries(fields.filter(filled).map(f=>[f.name,Number(f.value)]));
 const {destek,celiski,eksik,uc,cift}=values;
 const counts=[destek,celiski,eksik].filter(Number.isInteger);
 let error='',guide=[];
 if(fields.some(f=>!f.validity.valid))error='Süreleri ve sayıları 0 ile 999 arasında tam sayı olarak yazın.';
 else if(uc!==undefined&&(uc>Math.min(...counts)||uc<counts.reduce((sum,n)=>sum+n-6,6)))
  error='Son üç ölçütü birlikte karşılayanların sayısını kontrol edin.';
 if(uc!==undefined)guide.push(uc>=4?'Üç ölçüt için önerilen 4/6 eşiğine ulaşıldı.':'Bir sonraki turda kanıt bulmayı yeniden örnekleyin. Önerilen eşik 4/6.');
 if(cift!==undefined)guide.push(cift>=2?'Ortak okuma için önerilen 2/3 eşiğine ulaşıldı.':'İki notu yan yana açıp itirazı sesli tekrarlayın. Önerilen eşik 2/3.');
 const lines=fields.filter(filled).map(f=>f.labels[0].firstChild.textContent+' · '+(f.tagName==='SELECT'?f.selectedOptions[0].text:f.value));
 $('pilotInfo').textContent=error||guide.join(' ')||'Boş bıraktığınız satırlar özete eklenmez.';
 $('pilotInfo').classList.toggle('invalid',!!error);
 $('pilotCopy').disabled=!!error||!lines.length;
 $('pilotReset').disabled=!error&&!lines.length;
 $('pilotNotice').textContent='';
 $('pilotFallback').hidden=true;$('pilotFallback').value='';
 return ['Nûru’l-uyûn fî telhîsi sîreti’l-emîni’l-me’mûn · 6 kişilik prova',...lines,...guide].join('\n')
}
pilot.onsubmit=e=>e.preventDefault();
pilot.oninput=observation;
$('pilotCopy').onclick=()=>{
 const text=observation();
 if(!$('pilotCopy').disabled)copyText(text,$('pilotNotice'),$('pilotFallback'),'Gözlem özeti kopyalandı.')
};
$('pilotReset').onclick=()=>{
 if(!confirm('Prova sayıları temizlensin mi?'))return;
 pilot.reset();observation()
};
observation();
function openPilot(){
 if(location.hash==='#pilot'){
  $('pilot').open=true;
  $('pilot').scrollIntoView({block:'start'})
 }
}
window.addEventListener('hashchange',openPilot);
openPilot();
