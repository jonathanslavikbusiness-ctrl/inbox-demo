// "You press Send" easter egg in #works: the human step actually sends, with a paper plane + a dry joke.
(()=>{const sec=document.getElementById('works');if(!sec)return;
const LINES=["Sent by a real human. The AI just watched.","Human: 1. Robot: 0. That's the whole point.","The AI typed it. You decided. Teamwork.","Merle's tune-up is booked. The agent is a little jealous.","Sent. No robot was allowed near this button."];
let k=0;const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function wire(b){if(b.dataset.sendWired)return;b.dataset.sendWired='1';b.setAttribute('role','button');b.tabIndex=0;b.setAttribute('aria-label','Press Send (demo)');
 const card=b.closest('.wn,.win,.iw,.mw,[class*="win"]')||b.parentElement;const sub=card&&[...card.querySelectorAll('small')].find(s=>/not sent/i.test(s.textContent));
 const go=()=>{if(b.classList.contains('sent'))return;const label=b.textContent;b.classList.add('sent');b.textContent='Sent ✓';if(sub){sub.dataset.o=sub.textContent;sub.textContent='Sent by you · just now'}
  const r=b.getBoundingClientRect(),host=document.body;
  if(!RM){const pl=document.createElement('span');pl.className='plane';pl.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 11.5L21 3l-6.5 18-3.2-7.3z"/><path d="M11.3 13.7L21 3"/></svg>';pl.style.left=(r.left+r.width/2-12)+'px';pl.style.top=(r.top+scrollY-6)+'px';host.append(pl);setTimeout(()=>pl.remove(),1300);
   for(let i=0;i<10;i++){const c=document.createElement('i');c.className='cf';c.style.left=(r.left+r.width/2)+'px';c.style.top=(r.top+scrollY+r.height/2)+'px';c.style.background=['#28C840','#FFD84D','#3B7BEF','#FF5F57','#8A5CE6'][i%5];const a=Math.PI*2*i/10+Math.random()*.4,d=40+Math.random()*30;c.style.setProperty('--x',Math.cos(a)*d+'px');c.style.setProperty('--y',Math.sin(a)*d-20+'px');host.append(c);setTimeout(()=>c.remove(),900)}}
  const t=document.createElement('span');t.className='sendtoast';t.setAttribute('role','status');t.textContent=LINES[k++%LINES.length];t.style.left=(r.left+r.width/2)+'px';t.style.top=(r.top+scrollY-14)+'px';host.append(t);
  setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),400);b.classList.remove('sent');b.textContent=label;if(sub&&sub.dataset.o)sub.textContent=sub.dataset.o},3200)};
 b.addEventListener('click',go);b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})}
const scan=()=>sec.querySelectorAll('.sendbtn').forEach(wire);scan();
if(!sec.querySelector('.sendbtn'))document.addEventListener('DOMContentLoaded',scan);setTimeout(scan,1500)})();
