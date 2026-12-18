// motion layer for the demo page: progressive enhancement only.
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=document.documentElement;
if(!reduce)R.classList.add('m');
const $=(s,r=document)=>[...r.querySelectorAll(s)];
const once=(els,fn,opt={threshold:.2})=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fn(e.target);io.unobserve(e.target)}}),opt);els.forEach(el=>io.observe(el))};

// 1. clean scroll reveal: heading + main blocks fade up once, stagger of at most 3 per section
$('.hero .c>*').forEach((k,i)=>{k.classList.add('rv');k.style.setProperty('--d',i*120+'ms')});
$('section > .c').forEach(c=>[...c.children].forEach((k,i)=>{k.classList.add('rv');k.style.setProperty('--d',(i%3)*90+'ms')}));
once($('.rv'),el=>el.classList.add('in'),{threshold:0,rootMargin:'0px 0px 120px 0px'});

// 2. highlighter strokes draw when seen
once($('.hl'),el=>el.classList.add('in'),{threshold:.6});

// 3. hero chat: typing dots, then the answer, then the flag pops, then the note
const ans=document.querySelector('.hero .ans');
if(ans&&!reduce){const t=document.createElement('div');t.className='typing';t.innerHTML='<i></i><i></i><i></i>';ans.before(t);ans.style.display='none';
 setTimeout(()=>{t.remove();ans.style.display='';[...ans.children].forEach((k,i)=>k.style.transitionDelay=i*260+'ms');requestAnimationFrame(()=>ans.classList.add('go'));
  const f=ans.querySelector('.flag');const n=[...ans.children].findIndex(k=>k.contains(f));
  setTimeout(()=>{f&&f.classList.add('pop');document.querySelector('.hero .hnote')?.classList.add('in')},n*260+600)},900)}

// 4. test sheet: PASS stamps in row by row, with a live tally
const ts=document.querySelector('.ts');
if(ts&&$('.p',ts).length){const ps=$('.p',ts);const tally=document.createElement('p');tally.className='small';tally.innerHTML='<span class="tally">0 of '+ps.length+'</span> passed';(ts.closest('.frame')||ts).before(tally);const tn=tally.firstChild;
 if(reduce){ps.forEach(p=>p.classList.add('in'));tn.textContent=ps.length+' of '+ps.length}
 else once([ts],()=>ps.forEach((p,i)=>setTimeout(()=>{p.classList.add('in');tn.textContent=(i+1)+' of '+ps.length},250+i*180)),{threshold:.25})}

// 5. examples: crossfade on tab switch + arrow keys between tabs
const ex=document.getElementById('ex');
if(ex){new MutationObserver(()=>{ex.classList.remove('swap');void ex.offsetWidth;ex.classList.add('swap')}).observe(ex,{childList:true});
 document.getElementById('tabs')?.addEventListener('keydown',e=>{if(!/Arrow(Left|Right)/.test(e.key))return;const b=$('#tabs button');const i=b.indexOf(document.activeElement);if(i<0)return;const j=(i+(e.key=='ArrowRight'?1:-1)+b.length)%b.length;b[j].focus();b[j].click();e.preventDefault()})}

// 6. package table: highlight the column under the pointer
const pk=document.querySelector('table.pk');
if(pk){pk.addEventListener('mouseover',e=>{const c=e.target.closest('td,th');if(!c)return;const i=c.cellIndex;$('.hov',pk).forEach(x=>x.classList.remove('hov'));if(i>0)$('tr',pk).forEach(r=>r.cells[i]&&r.cells[i].classList.add('hov'))});pk.addEventListener('mouseleave',()=>$('.hov',pk).forEach(x=>x.classList.remove('hov')))}

// 7. slim sticky bar after the hero, with a reading-progress line
const hero=document.querySelector('.hero');
const bar=document.createElement('div');bar.className='sbar';bar.setAttribute('aria-hidden','true');
bar.innerHTML='<div class="c"><div><b>AI inbox agent</b><span>From $249 · Ready in 3 to 14 days</span></div><a href="#packages" tabindex="-1">See packages</a></div><div class="pg"></div>';
document.body.append(bar);const pg=bar.querySelector('.pg');
let tick=false,heroH=hero?hero.offsetHeight:600,maxY=0,on=false,last=-1;
const meas=()=>{heroH=hero?hero.offsetHeight:600;maxY=Math.max(0,R.scrollHeight-innerHeight)};
const upd=()=>{tick=false;const y=scrollY;const o=y>heroH-60;if(o!==on){on=o;last=-1;bar.classList.toggle('on',o)}
 if(!on)return;const p=maxY>0?Math.min(1,y/maxY):0;if(p!==last){last=p;pg.style.transform='scaleX('+p+')'}};
meas();let rm=0,rt=0,lastBH=document.body.offsetHeight;const remeas=()=>{if(rm)return;rm=requestAnimationFrame(()=>{rm=0;meas();upd()})};
addEventListener('resize',remeas,{passive:true});addEventListener('load',remeas);
if('ResizeObserver' in window)new ResizeObserver(es=>{const h=es[0].borderBoxSize&&es[0].borderBoxSize[0]?es[0].borderBoxSize[0].blockSize:es[0].contentRect.height;if(Math.abs(h-lastBH)<2)return;lastBH=h;clearTimeout(rt);rt=setTimeout(remeas,150)}).observe(document.body);
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
})();
