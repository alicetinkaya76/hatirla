'use strict';
const $=id=>document.getElementById(id), q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const art={
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 2.8q-1 .5-1 2.2m0 3v.1',
book:'M5 3h15v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M3 19q0-2 2-2h15M9 3v9l3-2 3 2V3',
open:'M12 6C9 4 6 4 2 4v15q6 0 10 2 4-2 10-2V4c-4 0-7 0-10 2v15',
share:'M12 15V2M7 7l5-5 5 5M6 10H4q-1 0-1 1v9q0 1 1 1h16q1 0 1-1v-9q0-1-1-1h-2',
stars:'M10 3Q9 11 2 12q7 1 8 9 1-8 8-9-7-1-8-9ZM19 2v6m-3-3h6m-3 12v5m-2.5-2.5h5',
lines:'M2 5h20M2 10h7m4 0h9M2 15h20M2 20h9m4 0h7',
left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',up:'M12 20V4M5 11l7-7 7 7',down:'M6 9l6 6 6-6',
scroll:'M5 3h13a3 3 0 0 1 3 3v2h-4m-1-2a3 3 0 0 1 3-3 M16 6v12a3 3 0 0 0 6 0v-2H9v2a3 3 0 0 1-6 0V5q0-2 2-2 M7 8h5m-5 4h5M6 21h13',
scale:'M12 3v17m-5 1h10M3 7l9-2 9 2M5 7l-4 8h8L5 7M1 15q4 5 8 0M19 7l-4 8h8l-4-8M15 15q4 5 8 0',
arch:'M2 21h20M4 21V9C4 5 10 4 12 2c2 2 8 3 8 7v12M8 21v-9q0-3 4-5 4 2 4 5v9M2 13h4m12 0h4',
root:'M12 3v7M4 16v-5h16v5M12 10v6M2 17h4v4H2zM10 17h4v4h-4zM18 17h4v4h-4zM10 2h4v4h-4z',
map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15',
cards:'M11 5h10v16H11zM8 18l-3 1L1 4l10-2 .4 1M16 11v4m-2-2h4',
print:'M6 8V3h12v5M6 18H3V8h18v10h-3M6 14h12v8H6zM17 11h1',
x:'M5 5l14 14M19 5 5 19',go:'M3 12h17m-7-7 7 7-7 7',save:'M5 21V3h14v18l-7-5z',ok:'M3 12l6 6L21 6',
ext:'M5 19 19 5M8 5h11v11',flag:'M5 22V3c5-5 10 5 16 0v11c-6 5-11-5-16 0',copy:'M8 8h13v13H8zM4 16H3V3h13v1',
target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l9-9M17 2v5h5',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16 16l6 6'
};
function ico(name){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+art[name]+'"/></svg>'}
all('i[data-icon]').forEach(i=>i.outerHTML=ico(i.dataset.icon));
const URLBASE='https://alicetinkaya76.github.io/hatirla/bir-satir/';
const ids=['hadis','fikih','hukuk'], titles=['Hadis','Fıkıh','Hukuk tarihi'], seals=['Rivayet','Kavram','Belge'];
const book='İbn Seyyidinnâs, Nûru’l-uyûn, Dârü’l-Minhâc, 2. baskı, 1427/2006';
const urls={
 ibrahim:'https://sunnah.com/bukhari:1303',kabir:'https://sunnah.com/bukhari:1285',ziyaret:'https://sunnah.com/muslim:976b',
 fikih:'https://content.awqaf.gov.kw/BasicPages/2020/9/9b0f14b7e66f41bbb55b50bebbc6d7b0.pdf#page=172',
 alternatif:'https://scribetools.com/en/library/fiqh/الموسوعة-الفقهية-الكويتية/mfk08-47a1914b/text/0009',
 nevevi:'https://www.islamweb.net/ar/library/content/14/3174/البكاء-على-الميت',
 vesika:'https://www.islamweb.net/ar/library/content/1048/130/ذكر-الموادعة-بين-المسلمين-واليهود',
 ilk:'https://islamansiklopedisi.org.tr/medine-vesikasi'};
const source={
 ana:[0,'Nûru’l-uyûn · s. 82','Hz. Peygamber’in Mâriye’den olan oğlu İbrâhim Medine’de doğdu. Satırda doğumu ve vefatı anılıyor.'],
 ibrahim:[0,'Buhârî · 1303','İbrâhim son nefeslerini verirken Hz. Peygamber’in gözleri yaşarır. Abdurrahman b. Avf’ın sorusu üzerine bunu merhametle açıklar.'],
 kabir:[0,'Buhârî · 1285','Enes b. Mâlik, Hz. Peygamber’in kızlarından birinin defninde onu kabrin başında gözleri yaşarırken gördüğünü aktarır.'],
 fikih:[1,'Kuveyt Fıkıh Ansiklopedisi · VIII, §14','Sessiz gözyaşı ve hüzün câiz görülür. Kişinin elinde olmadan sesli ağlaması da buna dahildir. Feryatla ağıt yakmak (niyâha) ise yasaklanır.'],
 ziyaret:[1,'Müslim · 976b','Hz. Peygamber annesinin kabrini ziyaret ettiğinde ağlar. Bu rivayet kabir ziyaretinde ağlama başlığı altında ele alınır.'],
 din:[2,'Medine Vesikası · 25a','Benî Avf Yahudileri ile müminler ortak bir topluluk oluşturur. Yahudiler ve Müslümanlar kendi dinlerini korur.'],
 savunma:[2,'Medine Vesikası · 44','Vesikada adı geçen taraflar, Yesrib’e (Medine’ye) bir saldırı olduğunda birbirlerine yardım eder.'],
 ilk:[2,'TDV · Medine Vesikası','Muhammed Hamîdullah, Vesika’yı tarihte tespit edilebilen ilk yazılı anayasa olarak değerlendirir. Bu niteleme araştırmacıya aittir.']};
const sets=[['ana','ibrahim','kabir'],['fikih','ziyaret'],['din','savunma','ilk']];
const schools=[
 ['Hanefî','Ağıt içermeyen sesli ağlamaya izin verilir. Niyâha için kullanılan “tahrîmen mekruh” ifadesi ise bir yasak bildirir.'],
 ['Mâlikî','Ağıtsız sesli ağlamaya izin verilir. Sırf ağlamak amacıyla toplanma ayrıca ele alınır ve mekruh görülür.'],
 ['Şâfiî','Nevevî’nin aktardığına göre çoğunluk, ölümden sonra ağıtsız ağlamayı bırakmayı daha uygun görür. Bazı Şâfiî âlimleri ise bu aşamada ağlamayı mekruh sayar.'],
 ['Hanbelî','Sesin duyulması tek başına niyâha sayılmaz. Feryat ve ağıdın eşlik etmediği ağlamaya izin verilir.']];
function link(k,label){return '<a class="ref" href="'+(urls[k]||urls.vesika)+'" target="_blank" rel="noopener noreferrer">'+(label||source[k][1])+ico('ext')+'</a>'}
function btn(action,label,css=''){return '<button data-do="'+action+'" class="'+css+'">'+label+'</button>'}
function more(title,html){return '<details><summary>'+title+ico('down')+'</summary><div>'+html+'</div></details>'}
function ar(text){return '<div lang="ar" dir="rtl">'+text+'</div>'}
const stamp='<img src="muhur.svg" alt="" width="30" height="30">';
let topic=0, page=0, gloss=false, currentSchool=0;
const chapters=['İbrâhim’in vefatı','Hicret'], pages=[82,40];
const words=[
 [['وَوُلِدَ','ve doğdu'],['لَهُ','onun'],['عَلَيْهِ الصَّلَاةُ وَالسَّلَامُ','salât ve selâm ona olsun'],['بِالْمَدِينَةِ','Medine’de',2],['إِبْرَاهِيمُ','İbrâhim',0],['مِنْ مَارِيَةَ،','Mâriye’den'],['وَمَاتَ','ve vefat etti',1]],
 [['هَاجَرَ','hicret etti'],['مِنْ مَكَّةَ','Mekke’den'],['إِلَى','-e'],['الْمَدِينَةِ','Medine',2]]];
function word(t,d){return '<button class="word c'+d+'" data-word="'+d+'" aria-pressed="'+(topic===d)+'">'+t+'</button>'}
function renderBook(){
 $('folio').textContent='s. '+pages[page];
 $('chapter').innerHTML='<span>0'+(page+1)+' / 02</span> '+chapters[page]+ico('down');
 $('gloss').setAttribute('aria-pressed',gloss);
 $('passage').className=gloss?'gloss':'';
 $('passage').innerHTML=ar(words[page].map(([w,t,k])=>{
  const s=k===undefined?w:word(w,k);return gloss?'<span class="unit">'+s+'<small dir="ltr" lang="tr">'+t+'</small></span>':s;
 }).join(' ')+' …');
 $('translation').innerHTML=page?'Mekke’den '+word('Medine’ye',2)+' hicret etti…':'Hz. Peygamber’in '+word('Medine’de',2)+' Mâriye’den '+word('İbrâhim',0)+' adında bir oğlu oldu. İbrâhim '+word('vefat etti',1)+'…';
 $('hint').innerHTML=page?btn('first',ico('left')+' İbrâhim’in vefatına dön'):['İbrâhim','Vefat etti','Medine'].map((s,i)=>'<button data-word="'+i+'" class="c'+i+'"><b></b>'+s+' '+ico('go')+' '+titles[i]+'</button>').join('');
}
function moveTo(el){el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}
function choose(i,scroll=false){
 topic=i;if(topic!==2)page=0;
 renderBook();renderDetail();update();
 if(scroll&&matchMedia('(max-width: 900px)').matches)moveTo($('research'));
}
function chapter(n){page=n;choose(page?2:0);moveTo($('metin'))}
function evidence(title,k,text){return '<article><div class="refrow"><b>'+title+'</b>'+link(k)+'</div>'+ar(text)+'<p>'+source[k][2]+'</p></article>'}
function renderDetail(){
 all('[data-topic]').forEach((b,i)=>b.setAttribute('aria-pressed',i===topic));
 if(topic===0)$('detail').innerHTML='<h2>Gözyaşı hangi anda?</h2><p class="lead">Bu satırda İbrâhim’in doğumu ve vefatı geçiyor. Gözyaşı ayrıntısını iki ayrı rivayette ara.</p>'+
 evidence('İbrâhim’in son anları','ibrahim','وَإِبْرَاهِيمُ يَجُودُ بِنَفْسِهِ')+evidence('Kabir başında','kabir','فَرَأَيْتُ عَيْنَيْهِ تَدْمَعَانِ');
 if(topic===1)$('detail').innerHTML='<h2>Her gözyaşı ağıt mı?</h2><p class="lead">Dört mezhebin ortak görüşüyle başlayalım. '+source.fikih[2]+'</p>'+
 '<article><b>Kişi sesini kontrol edebiliyorsa</b><div class="schools">'+schools.map(([s],i)=>btn('school'+i,s)).join('')+'</div><div id="ruling" aria-live="polite"></div></article>'+
 more('Kabir ziyaretinde ağlamak','<p>'+source.ziyaret[2]+'</p>'+link('ziyaret')+' · Kuveyt Fıkıh Ansiklopedisi, §15')+
 '<div class="refs">'+link('fikih','Kuveyt Fıkıh Ansiklopedisi, VIII, 172–174')+link('alternatif','Diğer erişim')+'</div><small>Görüşler eğitim amacıyla özetlendi. Kişisel bir fetva içermez.</small>';
 if(topic===1)school(currentSchool);
 if(topic===2)$('detail').innerHTML='<h2>Bir şehri ne birleştirir?</h2><p class="lead">Medine adı bizi aynı müellifin <i>Uyûnü’l-eser</i>’ine götürüyor. Vesika’nın iki maddesini karşılaştır.</p>'+
 evidence('Dinî aidiyet','din','لليهود دينهم وللمسلمين دينهم')+evidence('Ortak savunma','savunma','وأن بينهم النصر على من دهم يثرب')+
 more('“İlk yazılı anayasa” kimin yorumu?','<p>'+source.ilk[2]+' Madde numaralarında TDV sıralaması kullanıldı.</p>'+link('ilk','Mustafa Özkan · TDV'))+
 '<div class="refs">'+link('vesika','Uyûnü’l-eser, I, 319 · İslâmweb')+link('ilk','TDV · 25a ve 44')+'</div>';
}
function school(i){
 currentSchool=i;all('.schools button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 $('ruling').innerHTML='<p>'+schools[i][1]+'</p>'+(i===2?link('nevevi','Nevevî, el-Mecmûʿ, V, 280–281'):'');
}


const key='nuruluyun.birsatir.v1';
let local=true, state={won:[false,false,false],pins:[false,false,false],notes:['','','']};
try{
 const restored=JSON.parse(localStorage.getItem(key));
 if(restored&&['won','pins','notes'].every(k=>Array.isArray(restored[k])&&restored[k].length===3)){
  if(Number.isSafeInteger(restored.best)&&restored.best>=6)state.best=restored.best;state.won=restored.won.map(Boolean);state.pins=restored.pins.map(Boolean);state.notes=restored.notes.map(x=>String(x).slice(0,600))
 }
}catch{local=false}
function persist(){try{localStorage.setItem(key,JSON.stringify(state))}catch{local=false}}
const dialog=$('modal');
let timer;
function toast(text){
 const host=dialog.open?$('modal'):document.body;host.append($('toast'));$('toast').textContent=text;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2400)
}
function modal(t,body){
 $('title').textContent=t;$('body').innerHTML=body;
 if(!dialog.open)dialog.showModal();
 document.body.classList.add('lock');dialog.scrollTop=0;$('title').focus({preventScroll:true})
}
function close(){dialog.close();document.body.classList.remove('lock')}
dialog.addEventListener('close',()=>{if(!dialog.open)document.body.classList.remove('lock');$('toast').textContent=''});
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()});
function count(){return state.won.filter(Boolean).length}
function marks(){return '<span class="marks" aria-hidden="true">'+state.won.map((v,i)=>v?stamp:'<span>'+String(i+1)+'</span>').join('')+'</span>'}
function update(){
 $('trail').innerHTML=marks()+'<span>Kanıt Avı <strong>'+count()+'/3</strong></span>'+ico('right');
 $('play').innerHTML=ico(state.won[topic]?'ok':'target')+(state.won[topic]?'Yeniden oyna':['İki rivayeti ayır','Kavramları eşleştir','Maddeleri bul'][topic])+ico('go');
 $('pin').innerHTML=ico(state.pins[topic]?'ok':'save')+(state.pins[topic]?'Defterde':'Deftere ekle');$('pin').setAttribute('aria-pressed',state.pins[topic]);
 let n=state.pins.filter((v,i)=>v||state.notes[i]).length;
 $('saved').hidden=!n;$('saved').textContent=n;
 all('[data-topic]').forEach((b,i)=>b.classList.toggle('won',state.won[i]));
}
const games=[
 {name:'İki rivayeti ayır',guide:'Bir anlatımda iki farklı olay karışmış olabilir. Her ayrıntı için dayanağına dokun.',opts:['Nûru’l-uyûn, s. 82', 'Buhârî 1303','Buhârî 1285','Bu üçünden çıkmaz'], clues:['Doğum yeri ve anne adı burada.','İbrâhim’in son anlarını anlatır.','Bu rivayet bir kızının defni hakkındadır.','Önce olayın kiminle ilgili olduğuna bak.'],
 tasks:[
 ['“İbrâhim son nefeslerini verirken Hz. Peygamber’in gözleri yaşardı.”',1,'Rivayette geçen يَجُودُ بِنَفْسِهِ ifadesi, zamanı belirliyor.'],
 ['“Hz. Peygamber kızlarından birinin kabri başında gözyaşı döktü.”',2,'Enes b. Mâlik’in kabir başındaki anlatısında defnedilen kişi Hz. Peygamber’in kızlarından biridir.'],
 ['“Hz. Peygamber İbrâhim’in kabri başında ağladı.”',3,'İki olayı birleştiren bu cümleyi seçili üç kaynak doğrulamıyor. Diğer kaynaklar için ayrıca araştırma gerekir.']]},
 {name:'Kavramları eşleştir',guide:'Her örneği ait olduğu başlıkla eşleştir. Örnekler alıştırma için yazıldı.',opts:['Sessiz gözyaşı','İstemsiz sesli ağlama','Niyâha'],clues:['Bu başlıkta ses yok.','Bu durumda insan sesini tutamıyor.','Her sesli ağlama niyâha sayılmaz.'],
 tasks:[
 ['Bir kişi üzüntüsünden kendini tutamıyor. Ağlarken sesi duyuluyor, ağıt yakmıyor.',1,'Ölçüt yalnızca sesin duyulması değil. Fıkıh kaynakları kişinin kendini tutamamasını ayrıca ele alıyor.'],
 ['Bir kişi feryat ederek ağıt yakıyor.',2,'Burada belirleyici olan feryatla ağıt yakılması. Fıkıh metninde buna niyâha deniyor.'],
 ['Bir kişinin gözlerinden yaş akıyor. Hiç ses çıkarmıyor.',0,'Sessiz gözyaşı ve hüzün dört mezhebin ortak görüşünde câiz görülüyor.']]},
 {name:'Maddeleri bul',guide:'Vesika’nın metniyle bir araştırmacının yorumunu birbirinden ayır.',opts:['Madde 25a','Madde 44','Araştırmacı yorumu'],clues:['25a ortak topluluğu ve dinî aidiyeti konu alır.','44, saldırı karşısında yardımlaşmayı anlatır.','Yorum, belgenin kendi hükmünden farklı bir katmandır.'],
 tasks:[
 ['Yesrib’e saldırıldığında taraflar birbirine yardım eder.',1,'44. maddede النصر sözcüğüyle ifade edilen ortak savunma yükümlülüğünü buldun.'],
 ['Yahudiler ve Müslümanlar kendi dinlerini korur.',0,'25a, Benî Avf Yahudileri ile müminleri birlikte anarken her topluluğun kendi dinini koruduğunu kaydeder.'],
 ['Belge, tarihte tespit edilebilen ilk yazılı anayasadır.',2,'Bu değerlendirme Muhammed Hamîdullah’a ait. Bir belgenin içeriği ile tarihçinin değerlendirmesini ayırdın.']]}
];
let step=0;
function trail(){
 modal('Kanıt Avı','<div class="center">'+marks()+'<h3>'+(count()===3?'Üç mührü de topladın!':count()+' / 3 mühür')+'</h3><p>Üç görevi tamamla, her birinden bir mühür kazan. Takılırsan ipucunu oku ve tekrar dene.</p></div>'+
 games.map((g,i)=>btn('level'+i,'<span class="token">'+(state.won[i]?stamp:'0'+(i+1))+'</span><span><small>'+titles[i]+' · '+seals[i]+' mührü</small>'+g.name+'</span>'+ico('right'),'choice')).join('')+
 btn('memory',ico('cards')+' Hafıza oyunu · 6 çifti bul','ink wide')+
 (count()===3?btn('notes',ico('book')+' Okuma defterini al','ink wide'):'')+
 '<div class="endlinks"><a href="../bes-uygulama/#play">Kelime eşleştirme oyunu ↗</a>'+btn('share','Arkadaşını davet et')+'</div>')
}
function game(i){
 if(i!==undefined){choose(i);step=0}
 const g=games[topic];
 modal(g.name,'<div class="spreadline"><span class="kicker">'+seals[topic]+' mührü</span><strong>'+(step+1)+' / 3</strong></div><div class="ticks">'+g.tasks.map((_,i)=>'<i class="'+(i<step?'past':i===step?'active':'')+'"></i>').join('')+'</div><p class="lead">'+g.guide+'</p><h3 class="clue">'+g.tasks[step][0]+'</h3><div class="answers">'+g.opts.map((v,i)=>btn('opt'+i,'<span>'+String.fromCharCode(i+65)+'</span>'+v,'answer')).join('')+'</div><div id="result" role="status"></div><div id="continue"></div>'+btn('see',ico('open')+' Kaynağa göz at','quiet'));
}
function pick(i){
 const g=games[topic],task=g.tasks[step],correct=task[1]===i;
 const b=all('.answer')[i];b.classList.add(correct?'yes':'no');
 $('result').className=correct?'yes':'no';
 $('result').innerHTML='<b>'+(correct?'Doğru eşleştirme. ':'Bir daha bak. ')+'</b>'+(correct?task[2]:g.clues[i]+' Tekrar dene.');
 if(!correct){$('result').scrollIntoView({block:'nearest'});return}
 all('.answer').forEach(b=>b.disabled=true);
 if(step===2){state.won[topic]=true;persist();update()}
 $('continue').innerHTML=btn('continue',(step===2?'Mührünü gör':'Sonraki ipucu')+ico('go'),'ink wide');
 q('#continue button').focus({preventScroll:true});q('#continue button').scrollIntoView({block:'nearest'});
}
function earned(){
 const next=state.won.findIndex(v=>!v);
 modal(next<0?'Üç mühür tamam!':'Mührünü kazandın','<div class="center win mark'+topic+'">'+stamp+'<h3>'+seals[topic]+' mührü</h3><p>'+['İki rivayetin hangi ayrıntıları aktardığını ayırdın.','Gözyaşının ne zaman ağıttan ayrıldığını gösterdin.','Vesika’nın hükümlerini araştırmacının yorumundan ayırdın.'][topic]+'</p>'+marks()+'</div>'+
 (next<0?btn('memory',ico('cards')+' Final · Hafıza oyunu','ink wide')+btn('notes',ico('book')+' Okuma defterini aç','quiet wide'):btn('read'+next,'Sıradaki alan · '+titles[next]+ico('go'),'ink wide'))+
 btn('ai',ico('stars')+' Modele bir soru sor','quiet wide')+btn('share','Bir arkadaşını oyuna davet et','quiet wide'))
}
function summary(i){
 return sets[i].map(k=>source[k][1]+' — '+source[k][2]).join('\n')+(i===1?'\n'+schools.map(s=>s.join(' — ')).join('\n'):'')
}
function notebook(){
 let s='Nûru’l-uyûn · Okuma defterim\n'+book+', s. 40 ve 82\n'+count()+' / 3 mühür\n';
 titles.forEach((t,i)=>{
  if(!state.pins[i]&&!state.notes[i]&&!state.won[i])return;
  s+='\n'+t+(state.won[i]?' • '+seals[i]+' mührü':'')+'\n'+summary(i)+'\n';
  if(state.notes[i])s+='Notum — '+state.notes[i]+'\n';
  const refs=i===1?['fikih','nevevi','ziyaret']:i===2?['vesika','ilk']:['ibrahim','kabir'];
  s+=refs.map(k=>urls[k]).join('\n')+'\n';
 });
 return s+'\n'+URLBASE;
}
function notes(){
 modal('Okuma defterim','<div class="spreadline">'+marks()+'<b>'+count()+' / 3 mühür</b></div><p class="lead">'+(local?'Notların ve mühürlerin bu tarayıcıda saklanır.':'Bu tarayıcıda kayıt kapalı. Notlarını ayrılmadan önce indir.')+' Kişisel bilgi yazma.</p>'+
 titles.map((t,i)=>'<section class="record"><div class="spreadline"><b>'+t+'</b>'+btn('pin'+i,(state.pins[i]?ico('ok')+' Eklendi':ico('save')+' Kaynakları ekle'),'quiet')+'</div>'+
 (state.pins[i]||state.won[i]?more('Kaynak özetini gör','<p class="pre">'+summary(i)+'</p>'):'')+
 '<textarea data-note="'+i+'" maxlength="600" rows="2" placeholder="'+['İki rivayeti hangi ayrıntı ayırıyor?','Hangi kavramı yeni öğrendin?','Taraflar neyi birlikte üstleniyor?'][i]+'" aria-label="'+t+' notum"></textarea></section>').join('')+
 '<div class="actions">'+btn('download','Defteri indir','ink')+btn('print',ico('print')+' Yazdır / PDF','line')+'</div>'+btn('clear','Notları ve oyun ilerlemesini sil','quiet'));
 all('[data-note]').forEach(el=>{el.value=state.notes[+el.dataset.note];el.oninput=()=>{state.notes[+el.dataset.note]=el.value;persist();update()}});
}


function lesson(){
 modal('Nasıl kullanılır?', '<p class="lead">Telefonunla yaklaşık beş dakikada ilk turu tamamlayabilirsin.</p>'+
 ['Renkli bir kelimeye dokun. Arapça kelime gruplarını anlamlarıyla birlikte görmek için “Kelime kelime”yi aç.',
 'Hadis, Fıkıh veya Hukuk tarihi bölümünde kaynağı incele. Ok işaretli bağlantılar eserin ilgili kaydını yeni sekmede açar.',
 'Kanıt Avı’ndaki üç görevi tamamla. Yanlış yaptığında ipucuyla yeniden dene. Her görev bir mühür kazandırır.',
 'Yapay zekâ bölümünde bir soru sor. Eşleşmeyi kontrol et, gerekirse doğru kaynağı sen öğret.',
 'Kendi cümleni Defterim’e yaz. Notlarını ve kazandığın mühürleri kaydet veya yazdır.'].map((s,i)=>'<div class="step"><b>0'+(i+1)+'</b><span>'+s+'</span></div>').join('')+btn('first','Okumaya başla '+ico('go'),'ink wide'))
}
function edition(){
 modal('Kaynaklar ve yöntem','<h3>Ana metin</h3><p>'+book+'. Hicret s. 40, İbrâhim’in doğumu ve vefatı s. 82. Üç nokta, alıntının devam ettiğini gösterir. Renkli vurgular, Türkçe anlamlar ve konu bağlantıları atölye için hazırlandı.</p>'+
 '<h3>Rivayetler ve fıkıh</h3><div class="refs">'+link('ibrahim')+link('kabir')+link('ziyaret')+'</div><p>Kuveyt Fıkıh Ansiklopedisi, “Bükâ”, VIII, 172–174, §14–15. Şâfiî görüşlerinin ayrıntısı için Nevevî’nin açıklamasına da bakıldı.</p><div class="refs">'+link('fikih','Arapça PDF')+link('alternatif','Alternatif metin')+link('nevevi','el-Mecmûʿ, V, 280–281')+'</div>'+
 '<h3>Medine Vesikası</h3><p>Madde numaraları TDV’de kullanılan sıralamayı izler. Arapça parçalar İbn Seyyidinnâs’ın daha kapsamlı eserinden alındı. Bu iki hüküm s. 40’taki hicret cümlesine ek bilgidir.</p><div class="refs">'+link('vesika','Uyûnü’l-eser, I, 319 · İslâmweb')+link('ilk','Mustafa Özkan · TDV')+'</div>'+
 '<h3>Atölye yöntemi</h3><p>Kaynak özetleri önceden hazırlandı. Oyun örnekleri ve değerlendirme cümleleri alıştırma amacıyla yazıldı. Model yalnız kaynak önerir. Sorular ve düzeltmeler bu sekmenin belleğinde kalır. Defterin ve oyun ilerlemen bu tarayıcıda saklanır.</p>')
}
const questions=['Hz. Peygamber ne zaman gözyaşı döktü?','Ağlamakla ağıt yakmak aynı mı?','Medine’yi kim savunacak?'];
const prompts=['İbrâhim’in kabri başında ağlama iddiasını incele. Anlatılan olayları kişi ve zaman bakımından ayır. Bu üç kaydın doğrulamadığı ayrıntıyı açıkla.','Sessiz gözyaşı, irade dışı sesli ağlama ve niyâhayı karşılaştır. Ağıt olmadan sesli ağlama konusunda mezheplerin ortak noktalarını ve farklı görüşleri göster. Kişisel dinî hüküm verme.','Aynı şehri savunmak için aynı dine mensup olmak gerekiyor muydu? İki madde üzerinden açıkla. “İlk” nitelemesinin kime ait olduğunu belirt.'];
let ask='';
function ai(prompt=false){
 const tabs='<div class="aitabs">'+btn('ai','Kaynak bul',prompt?'':'chosen')+btn('prompt','İstem hazırla',prompt?'chosen':'')+'</div>';
 if(prompt){
  modal('Yapay zekâ atölyesi',tabs+'<h3>'+titles[topic]+' · Kaynakları karşılaştır</h3><p>Bir sohbet aracına erişimin varsa bu isteği kopyalayıp deneyebilirsin. Sonra her cümleyi asıl kaynaktan kontrol et.</p><textarea id="prompt" rows="10" aria-label="Örnek istem"></textarea>'+btn('copyPrompt',ico('copy')+' İstemi kopyala','ink wide')+'<p class="lead">Bu sayfa yazdıklarını başka bir uygulamaya göndermez.</p>');
  $('prompt').value=prompts[topic]+' Yalnızca aşağıdaki özetleri kullan. Her bilgi için kaynak adını yaz. Sonunda hangi bilginin verilerden çıkarılamadığını belirt.\n\n'+summary(topic)+(topic===1?'\nGörüşler, ağıt eşlik etmeyen ve iradeyle gerçekleşen sesli ağlama hakkındadır. Kaynaklar Kuveyt Fıkıh Ansiklopedisi VIII §14–15 ve Nevevî, el-Mecmûʿ V 280–281.':topic===2?'\nVesika metni, Uyûnü’l-eser I, 319. Madde numaraları TDV sıralamasını izler.':'');
  return
 }
 modal('Yapay zekâ atölyesi',tabs+'<h3>Hangi kaynağa bakmalıyım?</h3><p class="lead">Cihazındaki model, soruna uygun bir kaynak önerir. Sekiz kayıt arasından doğru olanı seçebiliyor mu?</p>'+
 '<div class="ask"><input type="text" autocomplete="off" maxlength="240" id="question" placeholder="Kısa bir soru yaz…" aria-label="Kaynak sorusu" enterkeyhint="search">'+btn('search',ico('search')+' Bul','ink')+'</div>'+
 '<div class="examples">'+questions.map((s,i)=>btn('sample'+i,s)).join('')+'</div><div id="output" aria-live="polite"></div>'+
 '<div id="aboutModel">'+more('Model nasıl öğreniyor?','<p>Model örnek sorulardaki kelimeleri ve üçlü harf dizilerini karşılaştırır. Her kaynak için en yakın üç örneği tartar. Eşleşme zayıfsa öneri vermez. Benzer bir soru farklı bir olayı anlatabilir. Metni mutlaka açıp kontrol et.</p><p>Yeni bir örnek öğrettikten sonra sorunu başka kelimelerle tekrarla. Düzeltmeler sayfayı yenileyene kadar geçerli.</p>')+'</div><div id="trained"></div>');
 $('question').value=ask;$('question').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)find()};
 $('question').oninput=()=>{$('output').replaceChildren()};training();
 if(ask)find();
}
function training(){$('trained').innerHTML=bul.adet()?'<div class="spreadline"><small>Öğrettiğin soru sayısı '+bul.adet()+'</small>'+btn('resetAI','Öğrettiklerimi sil','quiet')+'</div>':''}
function find(taught=false){
 ask=$('question').value.trim();
 if(ask.length<3){$('output').textContent='Birkaç kelimelik bir soru yaz.';return}
 const r=bul.ara(ask),item=source[r.id];
 $('output').innerHTML='<div class="match"><div class="kicker">'+(taught?'Model örneğini kaydetti':'Modelin önerisi')+'</div>'+
 (item?'<h3>'+item[1]+'</h3><p>'+item[2]+'</p><small id="near"></small><div class="refs">'+btn('read'+item[0],'Metinde kontrol et '+ico('go'),'quiet')+(r.id!=='ana'?link(r.id,'Asıl kaynağı aç'):'')+'</div>':'<h3>Tek bir kaynak seçemedim.</h3><p>Bir olay veya kavram seçerek soruyu daralt. Dilersen doğru kaydı sen göster.</p>')+
 '</div>'+more(item?'Başka bir kaynak öğret':'Modele eşleşmeyi öğret','<p>Sorunu doğrulayan kaydı seç. Emin değilsen önce metni incele.</p><select aria-label="Öğretilecek kaynak" id="train"><option value="">Kaynak seç</option>'+Object.keys(source).map(k=>'<option value="'+k+'">'+source[k][1]+'</option>').join('')+'</select>'+btn('teach','Bu eşleşmeyi öğret','line wide'));
 if(item)$('near').textContent='En yakın örnek soru → '+r.ornek;
 if(taught)training();
}
async function copy(id){
 const el=$(id);
 try{await navigator.clipboard.writeText(el.value);toast('Kopyalandı.')}
 catch{el.focus();el.select();el.setSelectionRange(0,el.value.length);let ok=false;try{ok=document.execCommand('copy')}catch{}toast(ok?'Kopyalandı.':'Metin seçildi. Kopyala komutunu kullan.')}
}
function share(){
 modal('Atölyeyi paylaş','<div class="center"><img class="qr" src="qr.png" alt="Atölye bağlantısını açan QR kod" width="210" height="210"><h3>Bir satırdan üç alana</h3><p>QR kodu okut veya bağlantıyı paylaş. Herkes kendi telefonunda sıfırdan başlar. Notların ve cevapların bağlantıya eklenmez.</p></div><input id="url" aria-label="Atölye bağlantısı" value="'+URLBASE+'" readonly>'+btn('url',ico('copy')+' Bağlantıyı kopyala','ink wide')+'<div class="endlinks"><a href="qr.png" download="Atolye_QR.png">QR kodu indir</a>'+btn('challenge','Oyun bağlantısını kopyala')+'</div>')
}
const commands={memory,
 close,help:lesson,edition,share,notes,trail,ai:()=>ai(),prompt:()=>ai(true),copyPrompt:()=>copy('prompt'),url:()=>{$('url').value=URLBASE;copy('url')},
 challenge:()=>{$('url').value=URLBASE+'#oyun';copy('url')},gloss:()=>{gloss=!gloss;renderBook()},
 back:()=>moveTo($('metin')),first:()=>{close();chapter(0)},prev:()=>chapter(1-page),next:()=>chapter(1-page),
 contents:()=>modal('Metin seç',chapters.map((c,i)=>btn('page'+i,'<span class="token">0'+(i+1)+'</span><span>'+c+' <small>s. '+pages[i]+'</small></span>'+ico('right'),'choice')).join('')+'<p>Alıntıları atölyedeki keşif sırasıyla okuyabilirsin.</p>'+btn('edition','Baskı ve kaynak bilgileri','quiet')),
 save:()=>{state.pins[topic]=!state.pins[topic];persist();update();toast(state.pins[topic]?'Kaynaklar defterine eklendi.':'Defter işareti kaldırıldı.')},
 game:()=>game(topic),continue:()=>{if(step===2)earned();else{step++;game()}},
 see:()=>{const body=$('body');const note=document.createElement('div');note.className='match pre';note.textContent=summary(topic);q('[data-do="see"]').hidden=true;body.append(note);note.scrollIntoView({block:'nearest'})},
 search:()=>find(),teach:()=>{if(bul.ogret(ask,$('train').value))find(true);else toast('Önce bir soru ve kaynak seç.')},
 resetAI:()=>{bul.sifirla();ask='';ai();toast('Yeni örnekler silindi.')},
 download:()=>{const url=URL.createObjectURL(new Blob([notebook()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Okuma-defterim.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)},
 print:()=>{$('print').textContent=notebook();close();setTimeout(()=>window.print(),100)},
 clear:()=>modal('Defterini sıfırla','<p>Bu tarayıcıdaki notlar, kaynak işaretleri, mühürler ve oyun rekoru silinecek. İstersen önce defterini indirebilirsin.</p><div class="actions">'+btn('notes','Vazgeç','line')+btn('erase','Tümünü sil','ink')+'</div>'),
 erase:()=>{state={won:[false,false,false],pins:[false,false,false],notes:['','','']};persist();update();notes()}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const {topic:t,word:k,do:act}=b.dataset;
 if(b.dataset.tile!==undefined)return flip(+b.dataset.tile);
 if(t!==undefined)return choose(ids.indexOf(t));
 if(k!==undefined){const key=b.closest('#translation')?'#translation':b.closest('#passage')?'#passage':'#hint';choose(+k,true);if(innerWidth>900)q(key+' [data-word="'+k+'"]')?.focus({preventScroll:true});return}
 if(!act)return;
 if(commands[act])return commands[act]();
 const i=Number(act.slice(-1));
 switch(act.slice(0,-1)){
  case 'read':close();choose(i);moveTo($('research'));break;
  case 'level':game(i);break;
  case 'opt':pick(i);break;
  case 'page':close();chapter(i);break;
  case 'school':school(i);break;
  case 'sample':$('question').value=questions[i];find();break;
  case 'pin':state.pins[i]=!state.pins[i];persist();update();notes();break
 }
});
choose(0);



// Aynı bilginin iki tarafını çeşitli denemelerde farklı konumlarda göster.
const pairs=[
 ['İbrâhim’in son anları','Buhârî 1303','İbrâhim’in son nefesleri Buhârî 1303’te anlatılıyor.'],
 ['Kızının defni','Buhârî 1285','Buhârî 1285’teki kabir başı sahnesi Hz. Peygamber’in kızlarından birinin defniyle ilgili.'],
 ['Annesinin kabrini ziyaret','Müslim 976b','Hz. Peygamber’in annesinin kabrini ziyareti Müslim 976b’de aktarılıyor.'],
 ['Dinî aidiyet','Vesika 25a','25a’da tarafların kendi dinlerini koruduğu belirtiliyor.'],
 ['Ortak savunma','Vesika 44','44. maddede saldırı karşısında yardımlaşma yer alıyor.'],
 ['Feryatla ağıt yakmak','Niyâha','Fıkıh kaynakları niyâha ile sessizce gözyaşı dökmeyi ayırıyor.']
];
let deck=[],turned=[],moves=0,matched=0;
function memory(){
 moves=0;matched=0;turned=[];
 let side=()=>{const a=pairs.map((_,i)=>i);for(let i=5;i>0;i--){const r=Math.floor(Math.random()*(i+1));[a[i],a[r]]=[a[r],a[i]]}return a};
 deck=[...side(),...side()];
 modal('Hafıza oyunu','<div id="scores" class="spreadline"></div><p class="lead">Üstten bir bilgi, alttan bir karşılık kartı aç. Altı çifti en az hamlede bul.</p><div class="board">'+deck.map((_,i)=>'<button class="tile" data-tile="'+i+'"></button>').join('')+'</div><div id="explain" role="status">İlk kartını seç.</div><div class="endlinks">'+btn('trail',ico('left')+' Kanıt Avı')+btn('memory','Yeniden karıştır')+'</div>');
 scores();deck.forEach((_,i)=>hideCard(i));
}
function scores(){
 $('scores').innerHTML='<b>'+matched+' / 6 çift</b><span>'+moves+' hamle</span><small>En iyi '+(state.best||'—')+'</small>'
}
function hideCard(i){
 const el=q('[data-tile="'+i+'"]');el.classList.remove('face','miss');el.innerHTML=ico(i<6?'open':'scroll')+'<span>'+(i+1)+'</span>';
 el.setAttribute('aria-label',(i<6?'Bilgi':'Karşılık')+' kartı '+(i+1));
}
function flip(i){
 if(turned.length===2){turned.forEach(hideCard);turned=[]}
 if(turned.includes(i))return;
 const side=+(i>=6),el=q('[data-tile="'+i+'"]');
 if(turned.length&&side===+(turned[0]>=6)){
  $('explain').textContent='Bir çift için diğer renkten kart seç.';return
 }
 el.classList.add('face');el.textContent=pairs[deck[i]][side];el.removeAttribute('aria-label');turned.push(i);
 if(turned.length===1){$('explain').textContent=side?'Şimdi bir lacivert bilgi kartı aç.':'Şimdi bir yeşil karşılık kartı aç.';return}
 moves++;
 if(deck[turned[0]]===deck[i]){
  matched++;turned.forEach(k=>{const card=q('[data-tile="'+k+'"]');card.classList.add('pair');card.disabled=true});turned=[];
  $('explain').textContent='Eşleşti! '+pairs[deck[i]][2];
  if(matched===6){
   const best=!state.best||moves<state.best;
   if(best){state.best=moves;persist()}
   $('explain').innerHTML='<b>Altı çift tamam! '+moves+' hamle.'+(best?' Yeni kişisel rekor!':'')+'</b><p>'+pairs[deck[i]][2]+'</p>'+btn('share','Arkadaşını davet et '+ico('go'),'ink wide');
   $('explain').scrollIntoView({block:'nearest'});
  }
 }else{
  turned.forEach(k=>q('[data-tile="'+k+'"]').classList.add('miss'));
  const info=turned.find(k=>k<6);
  $('explain').textContent='Bu ikisi eşleşmedi. '+pairs[deck[info]][2]+' Yeni bir kart aç.';
 }
 scores()
}

function route(){if(location.hash==='#oyun')trail();else if(location.hash==='#hafiza')memory();else if(location.hash==='#model')ai();else if(dialog.open)close()}
route();window.addEventListener('hashchange',route);
