/* Full-screen navigation shared by the public pages. */
(() => {
 const trigger=document.querySelector('#menu-button');
 if(!trigger)return;
 const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10"/></svg>';
 const closeIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
 const links=[['Home','index.html'],['THE SHOP','shop.html'],['About her','about.html'],['Contact','index.html#contact']];
 const nav=document.createElement('nav');nav.id='mobile-nav';nav.className='fullscreen-nav';nav.hidden=true;nav.setAttribute('aria-label','Mobile navigation');
 nav.innerHTML='<div class="fullscreen-top"><span class="fullscreen-brand">RichDumash’s <small>CLOTHING</small></span><button class="fullscreen-close" aria-label="Close menu">'+closeIcon+'</button></div><div class="fullscreen-links"></div><div class="fullscreen-foot">Streetwear · Footwear · Accessories</div>';
 const list=nav.querySelector('.fullscreen-links');
 links.forEach(([label,href],index)=>{
  const a=document.createElement('a');a.href=href;a.style.setProperty('--link-index',index);
  if(label==='THE SHOP')a.classList.add('featured-nav');
  const number=document.createElement('small');number.textContent=String(index+1).padStart(2,'0');
  const text=document.createElement('span');text.textContent=label;
  a.append(number,text);a.insertAdjacentHTML('beforeend',arrow);list.append(a);
 });
 document.body.append(nav);
 const close=nav.querySelector('.fullscreen-close'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let timer=0,open=false;
 function hide(restore=true,immediate=false){
  if(!open)return;
  open=false;trigger.setAttribute('aria-expanded','false');document.documentElement.classList.remove('nav-open');
  const finish=()=>{nav.hidden=true;nav.classList.remove('is-closing');if(restore)trigger.focus()};
  if(immediate||reduced.matches){finish();return;}
  nav.classList.add('is-closing');timer=setTimeout(finish,160);
 }
 function show(){
  clearTimeout(timer);open=true;nav.hidden=false;nav.classList.remove('is-closing');document.documentElement.classList.add('nav-open');
  trigger.setAttribute('aria-expanded','true');close.focus({preventScroll:true});
 }
 trigger.addEventListener('click',()=>open?hide():show());
 close.addEventListener('click',()=>hide());
 nav.addEventListener('click',event=>{if(event.target.closest('a'))hide(false,true)});
 document.addEventListener('keydown',event=>{
  if(!open)return;
  if(event.key==='Escape'){event.preventDefault();hide();return;}
  if(event.key==='Tab'){
   const focusable=[close,...nav.querySelectorAll('a')],first=focusable[0],last=focusable[focusable.length-1];
   if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
 });
 matchMedia('(min-width: 851px)').addEventListener('change',event=>{if(event.matches)hide(false,true)});
})();
