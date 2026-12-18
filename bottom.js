// Bottom half: turns the packages table (#pk), founder, closing and footer into cards and a panel. Reads the page's own data; no config needed.
(()=>{
const tbl=document.querySelector('#pk table.pk');if(!tbl)return;
const money0=n=>'$'+n.toLocaleString('en-US');
const chk='<svg viewBox="0 0 18 18"><path d="M3.5 9.5l3.6 3.5L14.5 5"/></svg>';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const isYes=v=>/^(yes|included|automatic)$/i.test(v),isNo=v=>/^(no|—|-|–)$/i.test(v);
const heads=[...tbl.querySelectorAll('thead th')].slice(1);
const rows=[...tbl.querySelectorAll('tbody tr:not(.act)')].map(r=>({l:r.querySelector('th').textContent.trim(),v:[...r.querySelectorAll('td')].map(t=>t.textContent.trim())}));
const btns=[...tbl.querySelectorAll('tr.act td')].slice(1).map(td=>td.innerHTML);
let mid=heads.findIndex(h=>h.classList.contains('team'));if(mid<0)mid=1;
const meta=/^(Delivery|Fixes after|Revisions)/i;
const sec=document.getElementById('packages'),c=sec.querySelector('.c');
const cards=document.createElement('div');cards.className='pcards';
const inboxPg=/inbox/i.test(document.title);
const lastP=+heads[heads.length-1].querySelector('.pr').textContent.replace(/\D/g,'');
heads.forEach((h,i)=>{
 const nm=h.querySelector('.nm').textContent,pr=h.querySelector('.pr').textContent,fit=h.querySelector('.fit').textContent;
 const pn=+pr.replace(/\D/g,'');
 const items=rows.filter(r=>!meta.test(r.l)).slice(0,6).map(r=>{const no=isNo(r.v[i]),diff=new Set(r.v.map(x=>x.toLowerCase())).size>1;
  if(no)return '<li class="no"><svg viewBox="0 0 18 18"><path d="M5 9h8"/></svg><span>'+esc(r.l)+'</span></li>';
  return '<li>'+chk+'<span>'+esc(r.l)+(isYes(r.v[i])?'':'<em'+(diff?' class="df"':'')+'>'+esc(r.v[i])+'</em>')+'</span></li>'}).join('');
 const dl=rows.filter(r=>meta.test(r.l)).sort((a,b)=>/^Delivery/i.test(b.l)-/^Delivery/i.test(a.l)).map(r=>'<div><dt>'+esc(r.l)+'</dt><dd>'+esc(r.v[i])+'</dd></div>').join('');
 const why=inboxPg?'Runs automatically, '+money0(lastP-pn)+' less than '+heads[heads.length-1].querySelector('.nm').textContent:'Everything most teams need';
 const d=document.createElement('div');d.className='pc rv'+(i===mid?' mid sel':'');d.style.setProperty('--d',i*100+'ms');
 d.innerHTML=(i===mid?'<span class="tag">Best value</span>':'')+'<div class="nm"><button type="button" class="pick" aria-pressed="false">'+esc(nm)+'</button></div><div class="pr">'+esc(pr)+'<span class="ot">one-time</span></div>'+(i===mid?'<div class="why">'+esc(why)+'</div>':'')+'<div class="fit"><small>Best for</small>'+esc(fit)+'</div><ul>'+items+'</ul><dl>'+dl+'</dl>'+(btns[i]||'');
 cards.append(d)});
const hd=document.createElement('div');hd.className='obh';
hd.innerHTML='<h3>Build your order</h3><ol class="osteps"><li><i>1</i>Pick a package</li><li><i>2</i>Add extras</li><li><i>3</i>Send your order</li></ol>';
tbl.closest('#pk').before(hd);tbl.closest('#pk').before(cards);
// compare table
const cmpChk='<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11"/><path d="M6.5 11.3l3 2.9 6-6.4"/></svg>';
tbl.querySelectorAll('tbody td:not(:empty)').forEach(td=>{const v=td.textContent.trim();if(td.closest('.act'))return;
 if(/^(yes|included)$/i.test(v)){td.innerHTML=cmpChk+'<span class="sr">Included</span>';td.classList.add('cyes')}else if(isNo(v)){td.innerHTML='<i aria-hidden="true"></i><span class="sr">Not included</span>';td.classList.add('cno')}});
const pk=document.getElementById('pk');pk.style.display='block';
const cmp=document.createElement('div');cmp.className='cmp';cmp.id='cmp';cmp.innerHTML='<div><div class="in2"></div></div>';
cmp.querySelector('.in2').append(tbl);
const cx=document.createElement('div');cx.className='cx';
cx.innerHTML='<button aria-expanded="false" aria-controls="cmp"><span>Compare every detail</span><svg viewBox="0 0 14 14"><path d="M2 5l5 5 5-5"/></svg></button>';
const btn=cx.querySelector('button');
btn.addEventListener('click',()=>{const o=!cmp.classList.contains('open');btn.setAttribute('aria-expanded',o);btn.querySelector('span').textContent=o?'Hide details':'Compare every detail';
 if(o){cmp.classList.add('open');setTimeout(()=>cmp.classList.add('ov'),480)}else{cmp.classList.remove('ov');cmp.classList.remove('open')}});
// below the cards: chips, guarantee, expander
const below=document.createElement('div');below.className='pbelow rv';

/* add-on icons + one-line benefit (iOS Settings-style icon tiles) */
const AOI=[[/inbox/i,'#3B7BEF','<path d="M3 12.5h4l1.5 2.5h3l1.5-2.5h4"/><path d="M5 5.5h10l2 7v3.5H3v-3.5z"/>','Sort a second inbox too, like billing@'],
 [/categor/i,'#8A5CE6','<path d="M3.5 10.5V4h6.5l6.5 6.5-6 6z"/><circle cx="7" cy="7.5" r="1.2"/>','Add your own label, like Warranty'],
 [/tuning/i,'#16A085','<path d="M4 6h12M4 10h12M4 14h12"/><circle cx="8" cy="6" r="1.6"/><circle cx="13" cy="10" r="1.6"/><circle cx="7" cy="14" r="1.6"/>','More rule tweaks after launch'],
 [/support/i,'#E0453A','<path d="M4 11a6 6 0 0 1 12 0v3a1.5 1.5 0 0 1-1.5 1.5H13v-5h3M4 11v3a1.5 1.5 0 0 0 1.5 1.5H7v-5H4"/>','Help and fixes, month to month'],
 [/trap|test/i,'#F59E0B','<path d="M10 3l6 2.5v4.5c0 3.6-2.6 6-6 7-3.4-1-6-3.4-6-7V5.5z"/><path d="M7.5 10l1.8 1.8 3.4-3.6"/>','Test 10 more tricky emails'],
 [/skill/i,'#8A5CE6','<path d="M11 3L5 11h4.5L9 17l6-8h-4.5z"/>','One more repeat task, done for you'],
 [/doc/i,'#3B7BEF','<path d="M6 3h6l3 3v11H6z"/><path d="M12 3v3h3M8.5 10h4M8.5 13h4"/>','Load 10 more files into its memory'],
 [/24|deliver|rush/i,'#E0453A','<circle cx="10" cy="10.5" r="6"/><path d="M10 7.5v3l2 1.5M8 3h4"/>','Delivered within 24 hours']];
const aoHit=n=>AOI.find(x=>x[0].test(n));
const aoIcon=n=>{const h=aoHit(n);return h?'<span class="aic" style="background:'+h[1]+'"><svg viewBox="0 0 20 20" aria-hidden="true">'+h[2]+'</svg></span>':''};
const aoDesc=n=>{const h=aoHit(n);return h?h[3]:''};
const ad=sec.querySelector('.addons');
const ADD=[];let adNote='';
if(ad){const t=ad.textContent.trim().replace(/^Add-ons:\s*/i,'');const m=t.match(/^(.*?\$\d+(?: a month)?)\.(\s+|$)/)||[null,t];const first=m[1];adNote=t.slice(first.length).replace(/^\.\s*/,'');
 first.split(/,\s+/).forEach(s=>{const x=s.match(/^(.*?)\s*\$(\d+)(\s*(?:a month|\/month|\/mo))?$/);if(x)ADD.push({n:x[1],p:+x[2],rec:!!x[3]})});
 ad.remove()}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const sel={tier:mid,on:new Set()};
const tiers=heads.map(h=>({n:h.querySelector('.nm').textContent.trim(),p:+h.querySelector('.pr').textContent.replace(/[^\d]/g,'')}));
if(ADD.length){const chips=document.createElement('div');chips.className='chips';
 chips.innerHTML='<span class="lbl" id="aol"><i>2</i>Add extras <em>optional</em></span><div class="aos" role="group" aria-labelledby="aol">'+ADD.map((a,i)=>'<label class="ao"><input type="checkbox" data-i="'+i+'"><span class="in">'+aoIcon(a.n)+'<span class="mk2"><svg class="ck" viewBox="0 0 18 18"><path d="M3.5 9.5l3.6 3.5L14.5 5"/></svg><svg class="pls" viewBox="0 0 18 18"><path d="M9 3.5v11M3.5 9h11"/></svg></span><b>$'+a.p+(a.rec?'/mo':'')+'</b><span class="t">'+esc(cap(a.n))+'<small>'+esc(aoDesc(a.n))+'</small></span></span></label>').join('')+'</div>';
 below.append(chips)}
if(adNote){const p=document.createElement('p');p.className='pnote small';p.textContent=adNote;below.append(p)}
const g=sec.querySelector('.guar');if(g)below.append(g);
cards.after(below);below.after(cx);cx.after(cmp);
// founder
const f=document.querySelector('#who .fdr');
if(f){const wrap=f.children[1],img=f.querySelector('img'),h2=f.querySelector('h2'),p=f.querySelector('p');
 const card=document.createElement('div');card.className='fcard rv';
 const top=document.createElement('div');top.className='top';const nmw=document.createElement('div');nmw.innerHTML='<div class="nm2">Jonathan</div><div class="rl">Builds and tests every setup himself</div>';top.append(img,nmw);
 h2.removeAttribute('style');p.removeAttribute('style');
 // move nodes (keeps the placeholder HTML comment next to the paragraph)
 const kids=[...wrap.childNodes];card.append(top,...kids);f.replaceWith(card)}
// closing
const cl=document.querySelector('section.close .c');
if(cl){const h=cl.querySelector('h2'),b=cl.querySelector('.btn'),ft=cl.querySelector('footer');
 const pn=document.createElement('div');pn.className='cpanel rv';const r=document.createElement('p');r.className='reas';r.textContent='No passwords · I fix it until it passes, within your revisions';
 b.textContent='Order on Upwork';b.dataset.order='';pn.append(h,b,r);cl.prepend(pn);ft.append(' © OmenClick');}

// order builder
const inbox=/inbox/i.test(document.title);
const money=n=>'$'+n.toLocaleString('en-US');
const calc=()=>{const t=tiers[sel.tier];const idx=[...sel.on].sort((a,b)=>a-b);const one=idx.filter(i=>!ADD[i].rec).map(i=>ADD[i]);const rec=idx.filter(i=>ADD[i].rec).map(i=>ADD[i]);
 return{t,one,rec,total:t.p+one.reduce((a,x)=>a+x.p,0),mo:rec.reduce((a,x)=>a+x.p,0)}};
const list=a=>a.length<2?a.join(''):a.length==2?a.join(' and '):a.slice(0,-1).join(', ')+', and '+a[a.length-1];
const message=()=>{const o=calc();let m="Hi Jonathan, I'd like the "+o.t.n+" package ("+money(o.t.p)+")";
 const ex=o.one.map(x=>x.n+' (+'+money(x.p)+')');if(ex.length)m+=' with '+list(ex);
 m+=', total '+money(o.total)+'.';
 if(o.rec.length)m+=' I would also like '+list(o.rec.map(x=>x.n+' ('+money(x.p)+' a month)'))+'.';
 m+=inbox?' A bit about my inbox: [which email you use / what you want sorted and drafted]. Thanks!':' A bit about us: [team size / what you want it to do]. Thanks!';return m};
const bagI='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 7h11l-.9 9.2a1 1 0 0 1-1 .8H6.4a1 1 0 0 1-.9-.8z"/><path d="M7.5 7V5.8a2.5 2.5 0 0 1 5 0V7"/></svg>';
const pkI='<span class="aic" style="background:#14171F"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3l6 3v8l-6 3-6-3V6z"/><path d="M4 6l6 3 6-3M10 9v8"/></svg></span>';
const xI='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 3.5l7 7M10.5 3.5l-7 7"/></svg>';
const bar=document.createElement('div');bar.className='sum';
bar.innerHTML='<div class="orh"><p class="sstep"><i>3</i>Your order</p><span class="bagw">'+bagI+'<b class="bcnt">1</b></span></div><ul class="rcl one"></ul><div class="ormo"><div class="ormi"><p class="orgh">Monthly</p><ul class="rcl mo"></ul></div></div><hr class="orhr"><div class="ortot"><span>Total</span><b class="tot" id="stot"></b></div><p class="sfee">Upwork adds its own service fee at checkout.</p><button type="button" class="btn sbtn" data-order=""><span class="obl"></span><svg class="obck" viewBox="0 0 18 18" aria-hidden="true"><path d="M3.5 9.5l3.6 3.5L14.5 5"/></svg></button><span class="sr" id="slive" aria-live="polite"></span>';
below.after(bar);
const ob=document.createElement('div');ob.className='obar';
ob.innerHTML='<div class="odw"><div class="odi"><ul class="rcl odl"></ul></div></div><div class="obr"><button type="button" class="otg" aria-expanded="false" aria-label="Show order"><span class="ol2">Total</span><b class="tot2"></b><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 9l5-5 5 5"/></svg></button><button type="button" class="btn sbtn2" data-order=""><span class="obl"></span><svg class="obck" viewBox="0 0 18 18" aria-hidden="true"><path d="M3.5 9.5l3.6 3.5L14.5 5"/></svg></button></div>';
document.body.append(ob);
const otg=ob.querySelector('.otg');
const setDr=o=>{ob.classList.toggle('open',o);otg.setAttribute('aria-expanded',o);otg.setAttribute('aria-label',o?'Hide order':'Show order')};
otg.addEventListener('click',()=>setDr(!ob.classList.contains('open')));
let reached=false,secV=false,rcV=false;
const upd=()=>{const on=reached&&secV&&!rcV;ob.classList.toggle('on',on);if(!on)setDr(false)};
if('IntersectionObserver' in window){
 new IntersectionObserver(es=>es.forEach(e=>{reached=e.isIntersecting||e.boundingClientRect.top<0;upd()}),{rootMargin:'0px 0px -35% 0px'}).observe(cards);
 new IntersectionObserver(es=>es.forEach(e=>{secV=e.isIntersecting;upd()})).observe(sec);
 new IntersectionObserver(es=>es.forEach(e=>{rcV=e.isIntersecting;upd()}),{rootMargin:'0px 0px -64px 0px'}).observe(bar)}
const smo=null,sbtn=bar.querySelector('.sbtn'),sbtn2=ob.querySelector('.sbtn2'),slive=bar.querySelector('#slive'),stot=bar.querySelector('#stot'),tot2=ob.querySelector('.tot2'),bcnt=bar.querySelector('.bcnt'),bagw=bar.querySelector('.bagw');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
const ticks=new WeakMap();
const tick=(el,to)=>{const from=+(el.dataset.v||to);el.dataset.v=to;cancelAnimationFrame(ticks.get(el));
 if(fast||reduce.matches||from===to||document.hidden||!(rcV||ob.classList.contains('on'))){el.textContent=money(to);return}
 const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/400),e=1-Math.pow(1-k,3);el.textContent=money(Math.round(from+(to-from)*e));if(k<1)ticks.set(el,requestAnimationFrame(f))};ticks.set(el,requestAnimationFrame(f))};
let fast=false;
const anim=(el,c)=>{if(fast||reduce.matches)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};
const rowHTML=(icon,name,sub,price,rm)=>'<div class="orwi"><div class="orr">'+icon+'<span class="orn">'+name+(sub?'<small>'+sub+'</small>':'')+'</span><b class="orp">'+price+'</b>'+(rm!=null?'<button type="button" class="orx" data-rm="'+rm+'" aria-label="Remove '+esc(name)+'">'+xI+'</button>':'')+'</div></div>';
const rowsMap=new Map(),ul1=bar.querySelector('.rcl.one'),ulM=bar.querySelector('.rcl.mo'),rmo=bar.querySelector('.ormo'),dl=ob.querySelector('.odl');
const addRow=(i)=>{const a=ADD[i],ul=a.rec?ulM:ul1;const li=document.createElement('li');li.className='orw';li.dataset.k='a'+i;li.dataset.i=i;
 li.innerHTML=rowHTML(aoIcon(a.n),esc(cap(a.n)),'',money(a.p)+(a.rec?'/mo':''),i);
 const nx=[...ul.children].find(x=>x.dataset.i!=null&&+x.dataset.i>i);ul.insertBefore(li,nx||null);rowsMap.set(i,li);
 if(fast||reduce.matches)li.classList.add('in');else{void li.offsetHeight;li.classList.add('in')}};
const dropRow=(i)=>{const li=rowsMap.get(i);rowsMap.delete(i);if(!li)return;
 if(fast||reduce.matches){li.remove();return}
 li.classList.remove('in');setTimeout(()=>li.remove(),260)};
let pkRow=null,lastTot=null,lastCnt=1;
const render=()=>{const o=calc();
 cards.querySelectorAll('.pc').forEach((c,i)=>{const on=i===sel.tier;c.classList.toggle('sel',on);c.querySelector('.pick').setAttribute('aria-pressed',on)});
 if(!pkRow){pkRow=document.createElement('li');pkRow.className='orw in';pkRow.dataset.k='pk';ul1.prepend(pkRow)}
 pkRow.innerHTML=rowHTML(pkI,esc(o.t.n)+' package','One-time',money(o.t.p),null);
 ADD.forEach((a,i)=>{const on=sel.on.has(i),has=rowsMap.has(i);if(on&&!has)addRow(i);else if(!on&&has)dropRow(i)});
 rmo.classList.toggle('in',o.rec.length>0);
 dl.innerHTML='<li class="orw in">'+rowHTML(pkI,esc(o.t.n)+' package','One-time',money(o.t.p),null)+'</li>'+[...o.one,...o.rec].map(x=>'<li class="orw in">'+rowHTML(aoIcon(x.n),esc(cap(x.n)),x.rec?'Monthly':'',money(x.p)+(x.rec?'/mo':''),ADD.indexOf(x))+'</li>').join('');
 tick(stot,o.total);tick(tot2,o.total);
 if(lastTot!=null&&o.total>lastTot)anim(stot,'up');lastTot=o.total;
 const cnt=1+sel.on.size;bcnt.textContent=cnt;if(cnt>lastCnt){anim(bagw,'bump');anim(bcnt,'pop')}lastCnt=cnt;
 sbtn.querySelector('.obl').innerHTML='Order '+esc(o.t.n)+' · <span id="sbt"></span>';tick(sbtn.querySelector('#sbt'),o.total);
 sbtn2.querySelector('.obl').textContent='Order '+o.t.n;
 slive.textContent=o.t.n+' package, total '+money(o.total)+(o.mo?', plus '+money(o.mo)+' a month':'')};
const floatPrice=(inp,txt)=>{if(fast||reduce.matches||!inp.parentNode.animate)return;
 const r=inp.parentNode.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 const tb=(ob.classList.contains('on')?ob.querySelector('.otg'):bagw).getBoundingClientRect();let dx=tb.left+tb.width/2-cx,dy=tb.top+tb.height/2-cy;
 if(tb.bottom<0||tb.top>innerHeight){dx=0;dy=-70}
 const d=Math.hypot(dx,dy);if(d>220){dx*=220/d;dy*=220/d}
 const el=document.createElement('span');el.className='fpr';el.textContent=txt;el.style.left=cx+'px';el.style.top=cy+'px';document.body.append(el);
 const an=el.animate([{opacity:0,transform:'translate(-50%,-50%) scale(.7)'},{opacity:1,transform:'translate(-50%,-50%) translate(0,-14px) scale(1.05)',offset:.2},{opacity:0,transform:'translate(-50%,-50%) translate('+dx+'px,'+dy+'px) scale(.8)'}],{duration:850,easing:'cubic-bezier(.3,.7,.3,1)'});
 an.onfinish=()=>el.remove()};
cards.addEventListener('click',e=>{const c=e.target.closest('.pc');if(!c||e.target.closest('.btn'))return;sel.tier=[...cards.children].indexOf(c);render()});
below.addEventListener('change',e=>{const i=+e.target.dataset.i;if(isNaN(i))return;e.target.checked?sel.on.add(i):sel.on.delete(i);render();if(e.target.checked)floatPrice(e.target,'+'+money(ADD[i].p)+(ADD[i].rec?'/mo':''))});
document.addEventListener('click',e=>{const x=e.target.closest('[data-rm]');if(!x)return;const i=+x.dataset.rm;sel.on.delete(i);const inp=below.querySelector('input[data-i="'+i+'"]');if(inp)inp.checked=false;render()});
// sheet
const sh=document.createElement('div');sh.className='osh';sh.hidden=true;
sh.innerHTML='<div class="obg" data-x></div><div class="odlg" role="dialog" aria-modal="true" aria-labelledby="otl" tabindex="-1"><button type="button" class="ox" data-x aria-label="Close"><svg viewBox="0 0 14 14"><path d="M3 3l8 8M11 3l-8 8"/></svg></button><h3 id="otl">Your order</h3><ul class="oli"></ul><div class="otot"><span>Total</span><b id="otv"></b></div><p class="omo" hidden></p><label class="omsg" for="omsg">Your message</label><textarea id="omsg" readonly rows="6"></textarea><button type="button" class="btn ocopy">Copy message</button><a class="osec" href="#packages"><!-- TODO: Upwork listing URL --><span>Continue on Upwork</span></a><p class="ohint">Paste the message in Upwork\'s message box.</p><p class="ofee">Upwork adds its own service fee at checkout.</p></div>';
document.body.append(sh);
const dlg=sh.querySelector('.odlg'),ta=sh.querySelector('#omsg'),cp=sh.querySelector('.ocopy');let last=null,tm;
const fill=()=>{const o=calc();
 sh.querySelector('.oli').innerHTML='<li><span>'+esc(o.t.n)+' package</span><b>'+money(o.t.p)+'</b></li>'+o.one.map(x=>'<li><span>'+esc(cap(x.n))+'</span><b>+'+money(x.p)+'</b></li>').join('');
 sh.querySelector('#otv').textContent=money(o.total);
 const mo=sh.querySelector('.omo');mo.hidden=!o.rec.length;mo.textContent=o.rec.map(x=>'+ '+money(x.p)+'/mo '+cap(x.n)).join('  ·  ');
 ta.value=message()};
const open=i=>{if(i!=null&&i>=0)sel.tier=i;render();fill();last=document.activeElement;cp.textContent='Copy message';cp.classList.remove('done');
 sh.hidden=false;document.documentElement.classList.add('olock');void sh.offsetWidth;sh.classList.add('on');dlg.focus()};
const close=()=>{sh.classList.remove('on');document.documentElement.classList.remove('olock');
 setTimeout(()=>{sh.hidden=true},reduce.matches?0:260);if(last&&last.focus)last.focus()};
sh.addEventListener('click',e=>{if(e.target.closest('[data-x]'))close()});
sh.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();return}
 if(e.key!=='Tab')return;const f=[...dlg.querySelectorAll('button,a[href],textarea')].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;
 const a=f[0],z=f[f.length-1],cur=document.activeElement;
 if(e.shiftKey&&(cur===a||cur===dlg)){e.preventDefault();z.focus()}else if(!e.shiftKey&&cur===z){e.preventDefault();a.focus()}});
sh.querySelector('.osec').addEventListener('click',()=>{/* TODO: Upwork listing URL */setTimeout(close,0)});
cp.addEventListener('click',async()=>{const txt=ta.value;let ok=false;
 try{await navigator.clipboard.writeText(txt);ok=true}catch(_){}
 if(!ok){ta.focus();ta.select();try{ok=document.execCommand('copy')}catch(_){}}
 clearTimeout(tm);
 if(ok){cp.textContent='Copied \u2713';cp.classList.add('done')}else{ta.focus();ta.select();cp.textContent='Press Cmd+C or Ctrl+C to copy'}
 tm=setTimeout(()=>{cp.textContent='Copy message';cp.classList.remove('done')},2600)});
// order buttons: cards, compare table, summary, closing panel
const tierOf=el=>{const c=el.closest('.pc');if(c)return[...cards.children].indexOf(c);const td=el.closest('tr.act td');if(td)return[...td.parentNode.children].indexOf(td)-1;return null};
let busy=false;
document.addEventListener('click',e=>{const b=e.target.closest('.pc .btn,tr.act .btn,[data-order]');if(!b||!document.body.contains(b))return;
 e.preventDefault();const i=tierOf(b);
 if(b.classList.contains('sbtn')||b.classList.contains('sbtn2')){if(busy)return;if(fast||reduce.matches){open(null);return}
  busy=true;b.classList.add('ook');setTimeout(()=>{b.classList.remove('ook');busy=false;open(null)},480);return}
 open(i==null?null:i)});
render();
if(/[?&]selftest=1/.test(location.search)){fast=true;let pass=0,fail=0;const inp=[...document.querySelectorAll('.ao input')];
 tiers.forEach((t,ti)=>{for(let mask=0;mask<(1<<ADD.length);mask++){sel.tier=ti;sel.on=new Set();ADD.forEach((a,i)=>{if(mask>>i&1)sel.on.add(i)});render();
  let one=0,mo=0;ADD.forEach((a,i)=>{if(mask>>i&1){if(a.rec)mo+=a.p;else one+=a.p}});
  const exp=t.p+one,got=+stot.textContent.replace(/\D/g,''),btn=+sbtn.textContent.replace(/^.*\$/,'').replace(/\D/g,''),gm=[...bar.querySelectorAll('.rcl.mo .orp')].reduce((x,y)=>x+ +y.textContent.replace(/\D/g,''),0),nr=bar.querySelectorAll('.rcl.one .orw').length+bar.querySelectorAll('.rcl.mo .orw').length,tt=+tot2.textContent.replace(/\D/g,'');
  fill();const msg=+(ta.value.match(/total \$([\d,]+)/)||[0,'-1'])[1].replace(/,/g,'');
  const ok=got===exp&&btn===exp&&gm===mo&&msg===exp&&tt===exp&&nr===1+ADD.filter((a,i)=>mask>>i&1).length;ok?pass++:fail++;
  console.log((ok?'PASS ':'FAIL ')+t.n+' mask='+mask+' expected $'+exp+(mo?' +$'+mo+'/mo':'')+' got $'+got+' button $'+btn+' msg $'+msg)}});
 sel.tier=mid;sel.on=new Set();fast=false;render();inp.forEach(i=>i.checked=false);
 console.log('SELFTEST '+(fail?'FAIL':'PASS')+' '+pass+'/'+(pass+fail))}
})();
