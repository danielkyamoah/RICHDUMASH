/* Pointer motion is limited to fine pointers and respects reduced motion. */
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=window.matchMedia('(pointer: fine)');
const artPanel=document.querySelector('.hero-art');
let frame=0, tiltX=0, tiltY=0;
function applyTilt(){frame=0;artPanel.style.setProperty('--tilt-x',tiltX+'px');artPanel.style.setProperty('--tilt-y',tiltY+'px')}
artPanel.addEventListener('pointermove',event=>{
 if(reducedMotion.matches||!finePointer.matches)return;
 const rect=artPanel.getBoundingClientRect();
 tiltX=((event.clientX-rect.left)/rect.width-.5)*16;
 tiltY=((event.clientY-rect.top)/rect.height-.5)*12;
 if(!frame)frame=requestAnimationFrame(applyTilt);
});
artPanel.addEventListener('pointerleave',()=>{tiltX=0;tiltY=0;if(!frame)frame=requestAnimationFrame(applyTilt)});
if('IntersectionObserver' in window&&!reducedMotion.matches){
 const about=document.querySelector('.about');
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}},{threshold:.12});
 about.classList.add('reveal-ready');observer.observe(about);
 const cards=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(entry.isIntersecting){entry.target.classList.add('card-visible');cards.unobserve(entry.target)}
  }
 },{threshold:.12});
 const observeCards=()=>document.querySelectorAll('.product-card:not(.card-visible)').forEach(card=>cards.observe(card));
 observeCards();
 new MutationObserver(observeCards).observe(document.querySelector('#product-grid'),{childList:true});
}
if(!reducedMotion.matches){
 let progressFrame=0;
 const updateProgress=()=>{
  progressFrame=0;
  const distance=document.documentElement.scrollHeight-window.innerHeight;
  document.documentElement.style.setProperty('--scroll-progress',distance>0?Math.min(1,window.scrollY/distance):0);
 };
 window.addEventListener('scroll',()=>{if(!progressFrame)progressFrame=requestAnimationFrame(updateProgress)},{passive:true});
 window.addEventListener('resize',updateProgress);updateProgress();
}
