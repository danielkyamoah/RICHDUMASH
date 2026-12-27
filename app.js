/* Store settings. Add full HTTPS social profile URLs when supplied. */
const storeConfig = {
 whatsapp: '233554525568',
 tiktok: '',
 snapchat: ''
};
const iconPaths = {
 bag:'<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
 menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 'up-right':'<path d="M6 18 18 6M8 6h10v10"/>',
 left:'<path d="m15 5-7 7 7 7"/>',
 right:'<path d="m9 5 7 7-7 7"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 phone:'<path d="M7 3 4 5c-2 4 3 12 9 15 3 2 5 1 7-2l-4-4-3 2c-3-1-5-3-6-6l2-3Z"/>',
 chat:'<path d="M21 11a9 9 0 0 1-13 8l-5 2 2-5a9 9 0 1 1 16-5Z"/><path d="M8 11h8"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 minus:'<path d="M5 12h14"/>',
 spark:'<path d="m12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3Z"/>',
 tiktok:'<path d="M14 3v12.5a4.5 4.5 0 1 1-4.5-4.5v3a1.5 1.5 0 1 0 1.5 1.5V3h3c.5 3 2.5 4.5 6 4.8V11c-2.5-.1-4.5-1-6-2.4Z" fill="currentColor" stroke="none"/>',
 snapchat:'<path d="M12 3c-4 0-6 3-6 7l.2 2-2.4 1.2c-.8.4-.8 1.1.2 1.5l2 .7c.6 2 1.8 2.5 3 2.6l.5 2 2.5-.9 2.5.9.5-2c1.2-.1 2.4-.6 3-2.6l2-.7c1-.4 1-1.1.2-1.5L17.8 12l.2-2c0-4-2-7-6-7Z"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+(iconPaths[name]||'')+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const categories=[
 {name:'Hoodies',group:'Clothing',color:'#843552',bg:'#e9d8d7'},
 {name:'Sneakers',group:'Footwear',color:'#62796e',bg:'#dce3db'},
 {name:'Jeans',group:'Clothing',color:'#435d80',bg:'#d9e0e8'},
 {name:'Shirts',group:'Clothing',color:'#a78e73',bg:'#eae0d0'},
 {name:'Caps',group:'Accessories',color:'#55514e',bg:'#dedbd5'},
 {name:'Slippers',group:'Footwear',color:'#4a4647',bg:'#e3d9d5'},
 {name:'Bags',group:'Accessories',color:'#8a5b40',bg:'#e7d9c9'},
 {name:'Watches',group:'Accessories',color:'#5c5150',bg:'#ddd8d2'},
 {name:'Spectacles',group:'Accessories',color:'#55453e',bg:'#e3d8c9'}
];
const $=s=>document.querySelector(s);
let selected='All', featured=0, bag={};
try { const saved=JSON.parse(localStorage.getItem('richdumash-bag')||'{}'); for(const item of categories){const q=Number(saved[item.name]);if(Number.isInteger(q)&&q>0&&q<=99)bag[item.name]=q} }catch(e){}
function saveBag(){try{localStorage.setItem('richdumash-bag',JSON.stringify(bag))}catch(e){}}
function updateCount(){$('#bag-count').textContent=Object.values(bag).reduce((a,b)=>a+b,0)}
function renderFilters(){
 $('#filters').innerHTML=['All','Clothing','Footwear','Accessories'].map(g=>'<button class="filter '+(g===selected?'active':'')+'" aria-pressed="'+(g===selected)+'" data-filter="'+g+'">'+g+'</button>').join('');
}
function renderGrid(){
 const list=categories.filter(c=>selected==='All'||c.group===selected);
 $('#product-grid').innerHTML=list.map(c=>'<article class="product-card enter"><div class="product-image" style="background:'+c.bg+'">'+productArt(c.name,c.color)+'</div><div class="product-info"><div><h3>'+c.name+'</h3><small>'+c.group+'</small></div><button class="add" data-add="'+c.name+'" aria-label="Add '+c.name+' to enquiry bag">'+icon('plus')+'</button></div></article>').join('');
}
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;selected=b.dataset.filter;renderFilters();renderGrid();$('#filters [data-filter="'+selected+'"]').focus()});
let toastTimer;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2200)}
$('#product-grid').addEventListener('click',e=>{
 const b=e.target.closest('[data-add]');if(!b)return;
 const name=b.dataset.add,select=b.closest('.product-card').querySelector('.card-size select');
 if(select&&!select.value){toast('Choose a size first');select.focus();return;}
 const key=StoreSizes.key(name,select?select.value:'');
 bag[key]=Math.min(99,(bag[key]||0)+1);saveBag();updateCount();toast(StoreSizes.label(key)+' added to your bag');
});
const features=['Hoodies','Sneakers','Jeans'];
function renderFeature(){const c=categories.find(x=>x.name===features[featured]);$('#hero-product').innerHTML='<div class="enter" style="width:100%;height:100%">'+productArt(c.name,c.color)+'</div>';$('#feature-name').textContent=c.name;$('.art-top span:last-child').textContent='0'+(featured+1)+' / 03'}
$('#prev').addEventListener('click',()=>{featured=(featured+features.length-1)%features.length;renderFeature()});
$('#next').addEventListener('click',()=>{featured=(featured+1)%features.length;renderFeature()});
const dialog=$('#bag-dialog');
function priceFor(key){return categories.find(c=>c.name===StoreSizes.decode(key).name)?.priceMinor}
function bagSummary(entries){
 let total=0,complete=true;
 for(const [name,quantity] of entries){const price=priceFor(name);if(StorePricing.valid(price))total+=price*quantity;else complete=false;}
 return {total,complete};
}
function renderBag(){
 const entries=Object.entries(bag);
 const list=$('#bag-items');list.replaceChildren();
 if(!entries.length){const p=document.createElement('p');p.textContent='Your bag is empty. Add a product from the collection to start an enquiry.';list.append(p)}
 for(const [name,q] of entries){
  const row=document.createElement('div');row.className='bag-row';
  const title=document.createElement('strong');title.textContent=StoreSizes.label(name);
  const price=document.createElement('small');price.className='bag-item-price';price.textContent=StorePricing.format(priceFor(name));title.append(price);
  const controls=document.createElement('div');controls.className='qty';
  for(const delta of [-1,1]){
   const b=document.createElement('button');b.dataset.change=name;b.dataset.delta=delta;
   b.setAttribute('aria-label',(delta<0?'Remove one ':'Add one ')+name);b.innerHTML=icon(delta<0?'minus':'plus');
   if(delta>0){const count=document.createElement('span');count.textContent=q;controls.append(count)}
   controls.append(b);
  }
  row.append(title,controls);list.append(row);
 }
 const summary=bagSummary(entries),total=$('#bag-total');total.hidden=!entries.length;
 total.textContent=summary.complete?'Estimated total: '+StorePricing.format(summary.total):'Known subtotal: '+StorePricing.format(summary.total)+' · Some prices are on request';
 $('#checkout').disabled=!entries.length;
}
$('#open-bag').addEventListener('click',()=>{renderBag();dialog.showModal()});
$('#close-bag').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
$('#bag-items').addEventListener('click',e=>{const b=e.target.closest('[data-change]');if(!b)return;const name=b.dataset.change;bag[name]=(bag[name]||0)+Number(b.dataset.delta);if(bag[name]<=0)delete bag[name];else bag[name]=Math.min(99,bag[name]);saveBag();updateCount();renderBag();const next=[...document.querySelectorAll('#bag-items [data-change]')].find(el=>el.dataset.change===name&&el.dataset.delta===b.dataset.delta);(next||$('#close-bag')).focus()});
function whatsappUrl(message){return 'https://wa.me/'+storeConfig.whatsapp+'?text='+encodeURIComponent(message)}
$('#checkout').addEventListener('click',()=>{
 const entries=Object.entries(bag);
 const items=entries.map(([name,q])=>q+' × '+StoreSizes.label(name)+' ('+StorePricing.format(priceFor(name))+')').join('\n');
 const summary=bagSummary(entries);
 if(items)window.open(whatsappUrl('Hello RichDumash’s Clothing! I would like to enquire about:\n'+items+'\n'+(summary.complete?'Estimated total: ':'Known subtotal: ')+StorePricing.format(summary.total)+'\nPlease confirm availability, sizes and prices.'),'_blank','noopener,noreferrer');
});
$('#contact-whatsapp').href=whatsappUrl('Hello RichDumash’s Clothing! I would like to enquire about your collection.');
$('#contact-whatsapp').target='_blank';$('#contact-whatsapp').rel='noopener noreferrer';
for(const name of ['tiktok','snapchat']){const url=storeConfig[name];if(/^https:\/\//i.test(url)){const old=$('.socials [data-icon="'+name+'"]').closest('button');const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',name);a.innerHTML=icon(name);old.replaceWith(a)}}
const menu=$('#menu-button'), nav=$('#mobile-nav');
function closeMenu(){nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.querySelector('[data-icon]').innerHTML=icon('menu')}
menu.addEventListener('click',()=>{if(!nav.hidden){closeMenu();return}nav.hidden=false;menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close menu');menu.querySelector('[data-icon]').innerHTML=icon('close')});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('click',e=>{if(!nav.hidden&&!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){closeMenu();menu.focus()}});
window.matchMedia('(min-width: 681px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
$('#year').textContent=new Date().getFullYear();
renderFilters();renderGrid();renderFeature();updateCount();
