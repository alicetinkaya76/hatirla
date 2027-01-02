const works={
 mekke:{name:'Mekke panoraması',date:'yaklaşık 1845',author:'Muhammed Abdullah',img:'mekke-1845.jpg',alt:'Mekke vadisinde Kâbe ve çevresini gösteren suluboya panoramadan ayrıntı',link:'https://www.khalilicollections.org/collections/hajj-and-the-arts-of-pilgrimage/khalili-collection-islamic-art-panoramic-view-of-mecca-mss1077/'},
 medine:{name:'Medine',date:'yaklaşık 1880',author:'Qatar Digital Library',img:'medine-1880.jpg',alt:'Osmanlı döneminde Medine’nin bir fotoğrafından ayrıntı',link:'https://commons.wikimedia.org/wiki/File:General_view_of_Medina_around_1880.jpg'},
 harita:{name:'Hicaz haritası',date:'1829',author:'J. L. Burckhardt',img:'hicaz-1829.jpg',alt:'Burckhardt’ın Arabistan seyahatlerini gösteren basılı haritadan ayrıntı',link:'https://commons.wikimedia.org/wiki/File:ARABIA_%281814%29%2C_a_Map_to_illustrate_Burckhardt%27s_travels.jpg'}
};
export function illustration(id,caption=false){
 const work=works[id],url='./arsiv/'+work.img;
 const img='<span class="plate '+id+'"><img '+(caption?'fetchpriority="high"':'loading="lazy"')+' src="'+url+'" alt="'+(caption?work.alt:'')+'"></span>';
 return caption?'<figure class="frontispiece"><a href="'+url+'" target="_blank" rel="noopener" title="Görselin tamamını aç">'+img+'</a><figcaption><a href="'+work.link+'" target="_blank" rel="noopener noreferrer"><i>'+work.name+'</i> · '+work.date+' · '+work.author+' ↗</a></figcaption></figure>':img
}
export function credits(){
 const items=Object.values(works).map(({name,date,author,img,link})=>'<li><a href="'+link+'" target="_blank" rel="noopener noreferrer">'+name+' ↗</a> · '+author+', '+date+' · <a target="_blank" rel="noopener" href="./arsiv/'+img+'">Tam görsel</a></li>').join('');
 return '<h3>Görsel arşivi</h3><p>Görseller 19. yüzyıla ait. Şehirlerin siyer dönemindeki görünümünü belgelemek için kullanılmıyor. Bilgi haritasındaki çizgiler konular arasındaki ilişkiyi gösterir.</p><ul class="credits">'+items+'</ul><p>Khalili Collections’ın Mekke panoraması (MSS 1077) ve British Library’nin haritası kamu malıdır. Medine fotoğrafı CC0 ile paylaşılmıştır.</p><h3>Sayfa tasarımı</h3><p>Dergi düzeni ve renklerde <a href="https://publicdomainreview.org/" target="_blank" rel="noopener noreferrer">The Public Domain Review</a> örnek alındı. <a href="./yazi/alegreya-LICENSE.txt">Alegreya</a>, <a href="./yazi/open-sans-LICENSE.txt">Open Sans</a> ve <a href="../bir-satir/yazi/amiri-LICENSE.txt">Amiri</a> yazı tipleri açık lisanslarıyla sunuluyor.</p>'
}
