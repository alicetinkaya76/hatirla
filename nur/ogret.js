// Local, authored exercise. No learner input is sent to a model or evaluated automatically.
const pages=[
 ['Takas günü','Salı günkü kitap takasına 24 öğrenci katıldı. Takasa 60 kitap getirildi.'],
 ['Kitapların yolculuğu','45 kitap yeni okuruna ulaştı. Kalan 15 kitap okul kütüphanesine ayrıldı.']
];
const labels=['Uydurma kaynak','Yanlış sayfa','Bozuk alıntı','Anlamı çarpıtma','Doğru, koru'];
const cards=[
 {text:'Takasa 24 öğrenci katıldı (s. 2).',answer:1,page:1,
  why:'24 sayısı doğru, fakat katılımcı sayısı ilk sayfada. Sayfa numarasını düzeltmek yeterli.'},
 {text:'Bültendeki “Veli anketi” ekine göre takası 20 veli izledi.',answer:0,page:0,
  why:'Bültenin tamamı iki sayfa. Böyle bir ek yok. Veli sayısı için bu bülteni kaynak gösteremeyiz.'},
 {text:'Takasa toplam 60 kitap getirildi (s. 1).',answer:4,page:1,
  why:'İlk sayfa 60 kitap getirildiğini söylüyor. Özetin sözcükleri değişebilir. Sayı, anlam ve yer doğru.'},
 {text:'İkinci sayfada aynen “Okul kütüphanesine 15 kitap ayrıldı.” yazıyor.',answer:2,page:2,
  why:'Anlam korunmuş ama sözcükler değişmiş. Tırnak içindeki cümle kaynakla birebir aynı olmalı. Özeti tırnaksız da verebilirsin.'},
 {text:'Okul kütüphanesi takasa 15 kitap gönderdi (s. 2).',answer:3,page:2,
  why:'15 sayısı metinde var. Ama kitapların yönü tersine dönmüş. Kitaplar kütüphaneye ayrılmış, oradan gelmemiş.'}
];
const question='Takasa kaç öğrenci katıldı? Kaç öğrenci kitap getirdi?';
const faulty='Takasa katılan 60 öğrencinin hepsi kitap getirdi (s. 1).';
const example='60 kitap getirildi, 24 öğrenci katıldı. Her katılımcı kitap getirmiş olmayabilir. İki soruyu ayrı yanıtla. Bilinmeyen sayıyı tahmin etme.';
const revised=['Takasa 24 öğrenci katıldı.','Her öğrenci kitap getirdi.','Toplam 60 kitap getirildi.'];
const hints=['24 öğrenci ilk sayfada açıkça belirtiliyor. Diğer cümlelerde fazladan bir varsayım ara.','Katılımcı sayısını biliyoruz. Kitapları kaç kişinin getirdiğini bilmiyoruz.','60 kitap bilgisi ilk sayfada yer alıyor. Öğrencilerin her biri hakkında ne söyleyebiliriz?'];
const key='lab.teach.v1';
const bounded=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const valid=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;
const here='Yanıtlar bu oyun için yazıldı. Bazılarına bilerek hata eklendi.';

export function mountTeach(root,ctx){
 const {read,write,esc,icon,copy}=ctx;
 const old=read(key)||{};
 function resume(d){
  const turn=valid(d.turn,cards.length)?d.turn:0;
  const answers=Array.isArray(d.answers)?d.answers.slice(0,turn+1):[];
  const ok=answers.length>=turn&&answers.every(a=>valid(a,labels.length));
  const stage=ok&&answers.length===cards.length&&['teach','check','done'].includes(d.stage)?d.stage:'cards';
  return {turn:ok?turn:0,answers:ok?answers:[],stage,note:bounded(d.note,420),trial:bounded(d.trial,1600),choice:valid(d.choice,revised.length)?d.choice:null}
 }
 let d=resume(old),storageOK=true;
 const find=sel=>root.querySelector(sel);
 const title=s=>'<h2 class="og-title" tabindex="-1">'+esc(s)+'</h2>';
 const btn=(action,label,mark='',css='og-main')=>'<button type="button" data-og="'+action+'" class="'+css+'">'+(mark?icon(mark):'')+esc(label)+'</button>';
 function save(){
  const ok=write(key,d)!==false;
  if(d.stage==='done')storageOK=write('lab.teach.done',true)!==false&&ok;
  else storageOK=ok;
  const node=find('.og-storage');
  if(node)node.textContent=status()
 }
 function status(){
  return storageOK?'İlerlemen bu tarayıcıda saklanır.':'Bu tarayıcıda kaydedilemedi. Sayfayı kapatmadan bitir.'
 }
 function source(highlight=0,open=true){
  return '<details class="og-source"'+(open?' open':'')+'><summary>'+icon('book')+'İki Yaprak · Okul bülteni</summary>'+
   '<div class="og-pages">'+pages.map(([label,text],i)=>'<div class="og-page'+(highlight===i+1?' og-hit':'')+'"><b>s. '+(i+1)+' · '+label+'</b><p>'+text+'</p></div>').join('')+
   '<small>Hayalî bültenin tamamı · 2 sayfa, ek yok</small></div></details>'
 }
 const model=(label,text)=>'<div class="og-quote"><b>'+esc(label)+'</b><p>'+esc(text)+'</p></div>';
 function cardsView(){
  const card=cards[d.turn],chosen=d.answers[d.turn],locked=chosen!==undefined;
  const correct=chosen===card.answer;
  const bar=cards.map((c,i)=>'<i class="'+(d.answers[i]===undefined?(i===d.turn?'og-now':''):d.answers[i]===c.answer?'og-right':'og-learn')+'"></i>').join('');
  return '<div class="og-row"><b>Metni denetle · '+(d.turn+1)+' / '+cards.length+'</b><span>3–4 dk</span></div>'+
   '<div class="og-progress" aria-hidden="true">'+bar+'</div>'+
   (d.turn===0?title('Bu cümleyi nasıl düzeltirsin?')+'<p>Sen öğretmensin. Her cümleyi bültenle karşılaştır. Doğru olanı koru.</p>':'')+
   source(locked?card.page:0)+model('Örnek yapay zekâ yanıtı',card.text)+
   (locked?
    '<div class="og-feedback'+(correct?'':' og-rethink')+'" role="status" tabindex="-1"><b>'+
    (correct?'Doğru karar · '+labels[chosen]:'Seçimin · '+labels[chosen]+'</b><b>Bu kez · '+labels[card.answer])+'</b><p>'+card.why+'</p></div>'+
    btn('next',d.turn===cards.length-1?'Şimdi sen öğret':'Sonraki cümle','arrow'):
    '<div class="og-choices" role="group" aria-label="Cümle hakkında tek bir karar ver">'+labels.map((l,i)=>'<button type="button" data-og="choose" data-i="'+i+'">'+(i===4?icon('check'):'')+l+'</button>').join('')+'</div>')+
   (d.turn===0?'<small>'+here+'</small>':'')
 }
 function teach(){
  return '<div class="og-row"><b>Öğretmen sırası sende</b><span>2. tur</span></div>'+
   title('Hatayı nasıl anlatırsın?')+
   '<p>'+question+'</p>'+source(1)+model('İlk yanıt · Temsilî',faulty)+
   '<label class="og-label">Modele geri bildirimin<textarea rows="3" maxlength="420" name="note" placeholder="60 neyi sayıyor? Hangi bilgi eksik? Ne yapmasını istersin?">'+esc(d.note)+'</textarea></label>'+
   btn('sample','Örnek düzeltme kullan','spark','og-link')+
   '<p class="og-error" role="alert" hidden></p>'+
   btn('try','Düzeltilmiş örneği sına','arrow')+
   '<small>İkinci yanıt da hazır bir örnek. Yazdıkların modele gönderilmez.</small>'
 }
 function prompt(){
  return 'Yalnızca bu hayalî okul bültenine dayan.\n'+pages.map((x,i)=>'s. '+(i+1)+' · '+x[1]).join('\n')+
   '\n\nSoru: '+question+'\nİlk taslak: '+faulty+'\nGeri bildirimim: '+d.note.trim()+
   '\n\nBu geri bildirimi kaynakla denetle. Taslağı iki kısa cümleyle düzelt, dayandığın sayfayı göster ve kaynakta eksik bilgiyi belirt.'
 }
 function trial(){
  return '<details class="og-extra"><summary>Gerçek bir sohbetle dene · İsteğe bağlı</summary>'+
   '<div class="og-stack"><p>İstemi kopyalayıp kullandığın yapay zekâya yapıştır. İstemde bülten, ilk taslak ve geri bildirimin var. Kişisel bilgi ekleme.</p>'+
   btn('copy','Düzeltme istemini kopyala','copy','og-plain')+
   '<textarea name="fallback" rows="4" readonly aria-label="Kopyalanacak istem" hidden></textarea>'+
   '<label class="og-label">Gelen yanıtı buraya yapıştır<textarea name="trial" rows="4" maxlength="1600" placeholder="Sadece bu tarayıcıda saklanır.">'+esc(d.trial)+'</textarea></label>'+
   '<p>Yanıtı kendin denetle. 24 ve 60 neyi sayıyor? Model, eksik bilgiyi açıkça belirtiyor mu? Gerekirse aynı sohbette düzeltme iste.</p></div></details>'
 }
 function check(){
  return '<div class="og-row"><b>Son kontrol</b><span>3. tur</span></div>'+
   title('Hangi cümle hâlâ kanıtsız?')+
   '<p>Model sayıyı düzeltti. Aşağıdaki örnekte kaynağın desteklemediği tek cümleye dokun.</p>'+source(1)+
   '<div class="og-pick" role="group" aria-label="İkinci yanıtta desteksiz cümleyi seç">'+revised.map((line,i)=>'<button type="button" data-og="check" data-i="'+i+'" aria-pressed="'+(d.choice===i)+'"><span>'+(i+1)+'</span>'+line+'</button>').join('')+'</div>'+
   (d.choice===null?'':'<div class="og-feedback og-rethink" role="status" tabindex="-1"><p>'+hints[d.choice]+'</p></div>')+
   btn('edit','Geri bildirimimi düzenle','','og-link')+trial()
 }
 function done(){
  const count=cards.filter((c,i)=>d.answers[i]===c.answer).length;
  return '<div class="og-row"><b>'+icon('check')+' Son kontrol tamam</b><span>İlk tur · '+count+' / 5</span></div>'+
   title('“Her öğrenci”yi yakaladın.')+'<p>'+hints[1]+'</p>'+
   model('Kaynakla uyumlu yanıt','Takasa 24 öğrenci katıldı ve 60 kitap getirildi. Kitapları kaç öğrencinin getirdiği belirtilmiyor (s. 1).')+
   '<div class="og-feedback"><b>Bir sonraki sohbette</b><p>Hatanın yerini göster. Dayanağını yaz. Modelden eksik bilgiyi belirtmesini iste. Sonra yeni cevabı baştan kontrol et.</p></div>'+
   '<details class="og-extra"><summary>Geri bildirimin ve ilk turun</summary><div class="og-stack"><p dir="auto">'+esc(d.note)+'</p>'+
   cards.map((c,i)=>'<div class="og-item"><p>'+esc(c.text)+'</p><b>'+labels[c.answer]+'</b><small>'+c.why+'</small></div>').join('')+'</div></details>'+
   trial()+'<a class="og-main" href="#lab/uret">Üretime geç '+icon('arrow')+'</a>'+
   '<div class="og-bottom"><a class="og-link" href="#lab">Atölyeye dön</a>'+btn('again','Yeniden dene','history','og-link')+'</div>'
 }
 function render(target){
  const body=({cards:cardsView,teach,check,done})[d.stage]();
  root.innerHTML='<div class="og-task"><div class="og-stack og-board" tabindex="-1">'+body+'</div><small class="og-storage">'+status()+'</small></div>';
  if(!target)return;
  const el=find(target)||find('.og-board');
  el.focus({preventScroll:true});
  el.scrollIntoView({block:target==='.og-board'?'start':'nearest'})
 }
 function warn(value){
  const alert=find('.og-error');
  alert.hidden=false;alert.textContent=value;find('[name=note]').focus()
 }
 root.oninput=e=>{
  const field=e.target;
  if(field.name==='note'){
   d.note=field.value;find('.og-error').hidden=true
  }else if(field.name==='trial')d.trial=field.value;
  else return;
  save()
 };
 root.onclick=async e=>{
  const trigger=e.target.closest('button[data-og]');
  if(!trigger||!root.contains(trigger))return;
  const {og,i}=trigger.dataset,n=Number(i);
  switch(og){
   case 'choose':
    if(d.stage!=='cards'||!valid(n,labels.length)||d.answers.length!==d.turn)return;
    d.answers.push(n);save();render('.og-feedback');return;
   case 'next':
    if(d.turn<cards.length-1)d.turn++;else d.stage='teach';
    break;
   case 'sample':{
    const note=find('[name=note]');
    if(d.note.trim()&&d.note!==example&&!confirm('Kendi geri bildirimin örnekle değiştirilsin mi?'))return;
    d.note=note.value=example;save();find('.og-error').hidden=true;note.focus();return
   }
   case 'try':
    if(d.note.trim().length<3)return warn('Bir düzeltme yaz veya örneği kullan.');
    d.stage='check';d.choice=null;break;
   case 'edit':d.stage='teach';break;
   case 'copy':{
    const text=prompt();
    try{await copy(text)}catch{
     const field=find('[name=fallback]');
     if(field){field.hidden=false;field.value=text;field.select()}
    }
    return
   }
   case 'check':
    if(!valid(n,revised.length))return;
    d.choice=n;
    if(n===1)d.stage='done';
    else{save();render('.og-feedback');return}
    break;
   case 'again':
    if(!confirm('Geri bildirimin ve bu oyundaki taslağın silinsin mi? Tamamlama kaydın korunur.'))return;
    d=resume({});break;
   default:return
  }
  save();render('.og-board')
 };
 render()
}
