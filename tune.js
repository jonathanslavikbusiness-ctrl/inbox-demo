// "See an example" under step 4: a short tuning demo inside the Drafts window. The owner tells a preference; it becomes a rule.
(()=>{const sec=document.getElementById('works');if(!sec)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function init(){const note=sec.querySelector('.tune'),ill=sec.querySelector('.ill[data-i="3"]');
 if(!note||!ill||note.dataset.tw)return;if(!ill.querySelector('.sendbtn')){setTimeout(init,300);return}note.dataset.tw='1';
 const fc=ill.querySelector('.fc'),who=ill.querySelector('.ihr .who');
 note.setAttribute('role','button');note.tabIndex=0;note.setAttribute('aria-label','See an example of tuning');
 note.querySelector('span').insertAdjacentHTML('beforeend','<span class="tgo">See an example &#9656;</span>');
 const L=document.createElement('div');L.className='tnl';
 L.innerHTML='<div class="yr"><span class="who"></span><div class="ibub">Say &ldquo;Hey&rdquo; instead of &ldquo;Hi&rdquo;, and sign off as Tina.</div></div>'
  +'<div class="gr"><span class="gc"><svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.4l2.4 2.4 4.6-5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Added to its rulebook</span><button type="button" class="rp">Replay &#8635;</button></div>'
  +'<div class="dr"><span class="fcw"></span><div class="dt" aria-live="polite"><span class="w a">Hi</span> Merle<span class="w b">,</span> <span class="w d">yes</span>, we do AC tune-ups&hellip;<span class="w e"></span></div></div>'
  +'<div class="cp"><span class="ct">Example. Every future draft follows it.</span></div>';
 if(who)L.querySelector('.who').innerHTML=who.innerHTML;if(fc)L.querySelector('.fcw').replaceWith(fc.cloneNode(true));
 ill.appendChild(L);
 const q=s=>L.querySelector(s),yr=q('.yr'),gr=q('.gr'),gc=q('.gc'),dr=q('.dr'),cp=q('.cp'),rp=q('.rp'),A=q('.a'),B=q('.b'),D=q('.d'),E=q('.e'),ct=q('.ct');
 let T=[],run=0;const at=(ms,f)=>T.push(setTimeout(f,ms));
 const reset=()=>{T.forEach(clearTimeout);T=[];[yr,gc,dr,cp,rp].forEach(e=>e.classList.remove('v'));[A,B,D,E].forEach(e=>e.classList.remove('hi'));
  A.textContent='Hi';B.textContent=',';D.textContent='yes';E.textContent='';ct.textContent='Example. Every future draft follows it.'};
 const type=(el,s,t0,gap)=>{[...s].forEach((_,i)=>at(t0+i*gap,()=>{el.textContent=s.slice(0,i+1)}))};
 const final=()=>{A.textContent='Hey';B.textContent='!';D.textContent='Yes';E.textContent=' \u2014 Tina';[A,B,D,E].forEach(e=>e.classList.add('hi'));[yr,gc,dr,cp,rp].forEach(e=>e.classList.add('v'))};
 const play=()=>{reset();L.classList.add('on');
  if(RM){final();return}
  void L.offsetWidth;
  at(60,()=>yr.classList.add('v'));at(1000,()=>gc.classList.add('v'));at(1500,()=>{dr.classList.add('v');cp.classList.add('v')});
  at(2000,()=>{A.textContent=''});type(A,'Hey',2150,110);
  at(2550,()=>{B.textContent='!';D.textContent='Yes'});
  type(E,' \u2014 Tina',2750,70);
  at(3300,()=>[A,B,D,E].forEach(e=>e.classList.add('hi')));
  at(4000,()=>rp.classList.add('v'))};
 const go=e=>{e.preventDefault();play()};
 note.addEventListener('click',go);note.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')go(e)});rp.addEventListener('click',go)}
init();document.addEventListener('DOMContentLoaded',init);setTimeout(init,1500)})();
