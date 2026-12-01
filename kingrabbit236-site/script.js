const photos = window.PHOTOS;
const collections = window.COLLECTIONS;
const viewer = document.querySelector('#viewer');
const heroPhotos = photos.filter(photo => photo.hero);
let current = 0, hero = 0, returnFocus, touchStart;
const count = (n, total) => String(n + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
const element = (tag, className, text) => {
 const node = document.createElement(tag); if(className) node.className = className;
 if(text !== undefined) node.textContent = text; return node;
};
collections.forEach(collection => {
 const section = element('section', 'collection'); section.id = collection.id;
 const head = element('div', 'collection-head');
 const heading = element('div'); heading.append(element('p','eyebrow',collection.english),element('h2','',collection.title));
 head.append(heading,element('p','collection-note',collection.note));
 const gallery = element('div', 'gallery');
 photos.forEach((photo,index) => {
  if(photo.collection !== collection.id) return;
  const figure = element('figure', 'photo ' + photo.layout);
  const button = element('button'); button.setAttribute('aria-label','展映：' + photo.title);
  const img = element('img'); img.src=photo.src; img.alt=photo.alt; img.loading='lazy'; img.decoding='async'; img.width=photo.width; img.height=photo.height;
  button.append(img); button.addEventListener('click',()=>openViewer(index));
  const caption = element('figcaption'), text = element('div');
  text.append(element('h3','',photo.title),element('p','',photo.subtitle));
  caption.append(text,element('span','photo-action','观看')); figure.append(button,caption); gallery.append(figure);
 });
 section.append(head,gallery); document.querySelector('#collections').append(section);
});
function showHero(direction) {
 hero = (hero + direction + heroPhotos.length) % heroPhotos.length;
 const photo=heroPhotos[hero], img=document.querySelector('#hero-image');
 img.src=photo.src; img.alt=photo.alt; img.style.objectPosition=photo.position || '50% 50%';
 const caption=document.querySelector('#hero-caption');
 caption.replaceChildren(document.createTextNode(photo.title + ' '),element('i','',photo.subtitle));
 document.querySelector('#hero-count').textContent=count(hero,heroPhotos.length);
}
function renderViewer() {
 const photo=photos[current],img=document.querySelector('#view-image');
 img.src=photo.src; img.alt=photo.alt;
 document.querySelector('#view-title').textContent=photo.title;
 document.querySelector('#view-subtitle').textContent=photo.subtitle;
 document.querySelector('#view-count').textContent=count(current,photos.length);
}
function openViewer(index) {
 returnFocus=document.activeElement; current=index; renderViewer();
 viewer.showModal(); document.body.style.overflow='hidden';
}
function move(direction) { current=(current+direction+photos.length)%photos.length; renderViewer(); }
document.querySelector('#prev-hero').onclick=()=>showHero(-1);
document.querySelector('#next-hero').onclick=()=>showHero(1);
document.querySelector('#open-viewer').onclick=()=>openViewer(photos.indexOf(heroPhotos[hero]));
document.querySelector('#close-viewer').onclick=()=>viewer.close();
document.querySelector('#prev-view').onclick=()=>move(-1);
document.querySelector('#next-view').onclick=()=>move(1);
viewer.addEventListener('close',()=>{ document.body.style.overflow=''; returnFocus?.focus(); });
viewer.addEventListener('keydown',event=>{
 if(event.key==='ArrowLeft'){event.preventDefault();move(-1);}
 if(event.key==='ArrowRight'){event.preventDefault();move(1);}
});
const stage=document.querySelector('.view-stage');
stage.addEventListener('touchstart',event=>{touchStart=event.touches.length===1?{x:event.touches[0].clientX,y:event.touches[0].clientY}:null;},{passive:true});
stage.addEventListener('touchend',event=>{
 if(!touchStart)return;
 const dx=event.changedTouches[0].clientX-touchStart.x,dy=event.changedTouches[0].clientY-touchStart.y;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx>0?-1:1);
 touchStart=null;
},{passive:true});
stage.addEventListener('touchcancel',()=>touchStart=null,{passive:true});
document.querySelector('#year').textContent=new Date().getFullYear();
showHero(0);

