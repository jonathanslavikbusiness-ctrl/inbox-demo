/* glide.js: buttery smooth scrolling (Lenis-style easing, written from scratch, no dependencies).
   Wheel and trackpad input is eased toward its target, and in-page links glide to their section.
   Off for reduced motion, touch devices, and any element that can scroll by itself (dialogs, sideways strips). */
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer:fine)').matches)return;
const R=document.documentElement;R.style.scrollBehavior='auto';R.classList.add('glide');
let target=scrollY,cur=scrollY,raf=0,ours=false,lastSet=-1;
const max=()=>R.scrollHeight-innerHeight;
const clamp=v=>Math.max(0,Math.min(max(),v));
const ease=0.2; // share of the remaining distance per 60fps frame (time-corrected for 120Hz): ~0.3s settle, low lag
let lt=0;
function step(t){const dt=lt?Math.min(50,t-lt):16.7;lt=t;const k=1-Math.pow(1-ease,dt/16.7);const d=target-cur;
 if(Math.abs(d)<0.5){cur=target;raf=0;lt=0}else{cur+=d*k;raf=requestAnimationFrame(step)}
 const y=Math.round(cur*2)/2;if(y!==lastSet){lastSet=y;ours=true;scrollTo(0,y)}}
function go(t){target=clamp(t);if(!raf){cur=scrollY;raf=requestAnimationFrame(step)}}
// let elements that scroll by themselves keep the wheel (order sheet, popovers, sideways strips)
function ownScroller(el,dy,dx){for(;el&&el!==document.body&&el!==R;el=el.parentElement){
 const c=getComputedStyle(el);
 if(Math.abs(dx)>Math.abs(dy)&&/(auto|scroll)/.test(c.overflowX)&&el.scrollWidth>el.clientWidth)return true;
 if(/(auto|scroll)/.test(c.overflowY)&&el.scrollHeight>el.clientHeight){
  if((dy<0&&el.scrollTop>0)||(dy>0&&el.scrollTop+el.clientHeight<el.scrollHeight-1))return true}
 if(c.position==='fixed'&&el.getAttribute('role')==='dialog')return true}
 return false}
// trackpads already glide natively on the compositor (zero lag): only smooth notched mouse wheels
let pad=false,padT=0;
const isPad=e=>{const now=performance.now();if(now-padT<400)return pad;padT=now;
 pad=e.deltaX!==0||(e.wheelDeltaY?e.wheelDeltaY===-3*e.deltaY:(e.deltaMode===0&&Math.abs(e.deltaY)<50));return pad};
// a blocking wheel listener makes the browser wait for JavaScript on every scroll (input lag),
// so it is only attached after a real notched mouse wheel is seen; trackpads never get one.
let hooked=false;
/* wheel smoothing disabled 12-18: trackpad detection is unreliable on Retina (fractional deltas), and a
   misdetected trackpad got hijacked = input lag + chop. Native scrolling is the smoothest on a Mac.
   Only in-page link glides remain. */
void hooked;
function onWheel(e){if(e.ctrlKey||e.defaultPrevented)return; // pinch-zoom stays native
 if(isPad(e)){padT=performance.now();if(raf){cancelAnimationFrame(raf);raf=0;lt=0}return}
 let dy=e.deltaY,dx=e.deltaX;if(e.deltaMode===1){dy*=16;dx*=16}else if(e.deltaMode===2){dy*=innerHeight}
 if(Math.abs(dx)>Math.abs(dy)*1.2)return; // sideways swipes: native
 if(ownScroller(e.target,dy,dx))return;
 if(document.querySelector('.osh.on,[role=dialog][open],.asgp:not([hidden])')&&e.target.closest('.osh,.odlg,[role=dialog],.asgp'))return;
 e.preventDefault();if(!raf)target=scrollY;go(target+dy)}
// keyboard, scrollbar drags, find-in-page: follow them instead of fighting them
addEventListener('scroll',()=>{if(ours){ours=false;return}if(raf){cancelAnimationFrame(raf);raf=0}target=cur=scrollY;lastSet=-1},{passive:true});
addEventListener('resize',()=>{target=clamp(target)},{passive:true});
// in-page links glide too (sticky bar height respected via scroll-padding-top)
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey)return;
 const id=a.getAttribute('href').slice(1);const el=id&&document.getElementById(id);if(!el)return;
 e.preventDefault();const pad=parseFloat(getComputedStyle(R).scrollPaddingTop)||0;
 go(el.getBoundingClientRect().top+scrollY-pad);history.pushState(null,'','#'+id);
 setTimeout(()=>{if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','-1');el.focus({preventScroll:true})},650)});
// public hook so other scripts can glide (e.g. "Show fewer" scroll-back)
window.glideTo=y=>go(y);
})();
