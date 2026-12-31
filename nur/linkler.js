// Only these work/location pairs have been checked against the cited editions.
// A generic title, “shamela” or “aynı yer” is not enough to identify a passage.
const editions=new Map([
  ['el-Muhtasar, 1/128','https://shamela.ws/book/12715/120'],
  ['Dürûs ve İber, s. 81','https://shamela.ws/book/20364/66'],
  ["er-Rahîku'l-Mahtûm, s. 203",'https://shamela.ws/book/9820/199'],
  ['Enfâl 41','https://quran.com/tr/enfal/41']
]);
const escapeText=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hrefPattern=/https:\/\/[^\s<>"'“”‘’\x00-\x1F\x7F]+/iy;
const titlePattern=/\[([^\]\[\r\n]{1,200})\]\((https:\/\/[^\s()<>"'“”‘’\x00-\x1F\x7F]+)\)/iy;
function exactEdition(text,index){
  if(index&&!/[\s(\[«“]/u.test(text[index-1]))return;
  for(const [name,href] of editions){
    const candidate=text.slice(index,index+name.length);
    if(candidate.replace('’',"'")!==name)continue;
    const tail=text.slice(index+name.length);
    if(tail&&!/^[\s)\]»”.,;!?]/u.test(tail))continue;
    if(/^\s*(?:[-–—/]|[.,]\d)/u.test(tail))continue;
    return {raw:candidate,label:candidate,href,known:true};
  }
}
function tokenAt(text,index){
  const ch=text[index];
  if(ch==='['){
    titlePattern.lastIndex=index;
    const m=titlePattern.exec(text);
    if(m&&m[1].trim())return {raw:m[0],label:m[1].trim(),href:m[2]};
  }
  if((ch==='h'||ch==='H')&&(!index||!/[\p{L}\p{N}_/@]/u.test(text[index-1]))){
    hrefPattern.lastIndex=index;
    const m=hrefPattern.exec(text);
    if(m){
      // Keep punctuation that belongs to a balanced path, not a closing sentence.
      let raw=m[0].replace(/[.,;:!?،؛؟…»\]]+$/u,'');
      let extra=(raw.match(/\)/g)||[]).length-(raw.match(/\(/g)||[]).length;
      while(extra-->0&&raw.endsWith(')'))raw=raw.slice(0,-1);
      raw=raw.replace(/[.,;:!?،؛؟…»\]]+$/u,'');
      return {raw,label:raw,href:raw,bare:true};
    }
  }
  return exactEdition(text,index);
}
function anchor({label,href,host,known,bare},compact){
  // Show the actual domain for visitor-supplied labels, even on touch screens.
  const visible=compact&&bare?host:label;
  const domain=!known&&!bare?' <bdi class="refDomainN">'+escapeText(host)+'</bdi>':'';
  return '<a class="refLinkN" href="'+escapeText(href)+'" target="_blank" rel="noopener noreferrer" title="'+escapeText(host)+'"><bdi>'+escapeText(visible)+'</bdi>'+domain+'</a>';
}
function readSummary(value){
  const text=String(value??'');
  const links=new Map();
  let html='',plain='',start=0,i=0;
  while(i<text.length){
    const token=tokenAt(text,i);
    if(!token){i++;continue}
    let url;
    try{url=new URL(token.href)}catch{}
    if(!url||url.protocol!=='https:'||url.username||url.password||/[\\\u202A-\u202E\u2066-\u2069]/u.test(token.href)){
      i+=token.raw.length;
      continue;
    }
    token.href=url.href;
    token.host=url.hostname.replace(/^www\./,'');
    const before=text.slice(start,i);
    plain+=before+token.label;
    html+=escapeText(before)+anchor(token,false);
    if(!links.has(token.href))links.set(token.href,token);
    i+=token.raw.length;
    start=i;
  }
  return {html:html+escapeText(text.slice(start)),plain:plain+text.slice(start),links:[...links.values()]};
}
export function linkedSummary(text){return readSummary(text).html}
export function cardSummary(text){
  const {plain,links}=readSummary(text);
  // Cards have a three-line preview. Keep the links visible and keyboard reachable.
  return '<p dir="auto">'+escapeText(plain)+'</p>'+(links.length?
    '<div class="refListN" role="group" aria-label="Özetteki kaynaklar">'+links.slice(0,4).map(t=>anchor(t,true)).join('')+
    (links.length>4?'<span>Tümü için başlığı aç.</span>':'')+'</div>':'');
}
