// FAQ accordion: turns the static Q&A list into click-to-expand rows (Apple/Stripe style). Without JS the list stays fully readable.
(()=>{const sec=document.getElementById('faq'),list=sec&&sec.querySelector('.faq');if(!list)return;
sec.classList.add('faqx');
const h2=sec.querySelector('h2');const sub=document.createElement('p');sub.className='fsub';sub.textContent='Straight answers before you order. Click a question to open it.';h2.after(sub);
const items=[...list.children];
items.forEach((it,i)=>{it.removeAttribute('style');const h=it.querySelector('h3'),p=it.querySelector('p');if(!h||!p)return;
 const id='fa'+i;const b=document.createElement('button');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',id);
 b.innerHTML='<span class="q"></span><span class="pm" aria-hidden="true"></span>';b.querySelector('.q').textContent=h.textContent;
 const ap=document.createElement('div');ap.className='ap';ap.id=id;ap.setAttribute('role','region');const w=document.createElement('div');w.append(p);ap.append(w);
 const hh=document.createElement('h3');hh.style.margin='0';hh.append(b);h.replaceWith(hh);it.append(ap);
 b.addEventListener('click',()=>{const o=!it.classList.contains('open');it.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});
const ctl=document.createElement('button');ctl.className='fctl';ctl.textContent='Open all';
ctl.addEventListener('click',()=>{const all=items.every(x=>x.classList.contains('open'));items.forEach(x=>{x.classList.toggle('open',!all);x.querySelector('button')?.setAttribute('aria-expanded',!all)});ctl.textContent=all?'Open all':'Close all'});
sub.after(ctl);
const fl=document.createElement('div');fl.className='fl';h2.before(fl);fl.append(h2,sub,ctl);
/* optional topic groups: items with data-g get a heading per group + a topic menu in the left column */
const groups=[];items.forEach(it=>{const g=it.dataset.g;if(g&&!groups.includes(g)){groups.push(g);const t=document.createElement('div');t.className='fgh';t.id='fg-'+groups.length;t.textContent=g;it.before(t)}});
if(groups.length>1){sec.classList.add('grouped');const nav=document.createElement('nav');nav.className='fnav';nav.setAttribute('aria-label','Question topics');
 groups.forEach((g,i)=>{const a=document.createElement('a');a.href='#fg-'+(i+1);a.innerHTML='<span></span><em></em>';a.querySelector('span').textContent=g;a.querySelector('em').textContent=items.filter(x=>x.dataset.g===g).length;
  a.addEventListener('click',e=>{e.preventDefault();{const t=document.getElementById('fg-'+(i+1));const y=t.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0);window.glideTo?window.glideTo(y):scrollTo(0,y)}});nav.append(a)});
 fl.append(nav);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const k=[...sec.querySelectorAll('.fgh')].indexOf(e.target);nav.querySelectorAll('a').forEach((a,j)=>a.classList.toggle('on',j===k))}}),{rootMargin:'-20% 0px -70% 0px'});
 sec.querySelectorAll('.fgh').forEach(h=>io.observe(h));nav.querySelector('a').classList.add('on')}
items[0]&&items[0].querySelector('button')?.click();
})();
