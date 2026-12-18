// Working demo actions: assign, approve & send, mark handled, send drafts. Session only, no storage.
(()=>{
const X=window.INBOXAPI,ST=window.INBOX_STAFF||{};const w=document.getElementById('win');if(!X||!w)return;
const {S,D,by}=X,side=w.querySelector('.side'),list=w.querySelector('.list'),read=w.querySelector('.read');
const names=Object.keys(ST);if(!names.length)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const first=n=>n.split(' ')[0];
const av=(n,c='av pic')=>`<span class="${c}" aria-hidden="true"><img src="img/avatars/${ST[n].av}.svg" alt="" width="24" height="24" decoding="async"></span>`;
const PLUS='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6.5" cy="5" r="2.5"/><path d="M2 13c.5-2.6 2.2-4 4.5-4s4 1.4 4.5 4M12.6 4.5v4M10.6 6.5h4"/></svg>';
const CHECK='<svg class="okk" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.3"/><path d="M5.2 8.2l2 2 3.6-4"/></svg>';
const PLANE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5L21 3l-6.5 18-3.2-7.3z"/><path d="M11.3 13.7L21 3"/></svg>';
const ORIG={};D.forEach(e=>{ORIG[e.id]=e.owners});
const done={};let busy=false,pulsed=false,pop=null,toast=null,toastT=0,opener=null,caught=0,collapsed=false;
const count=n=>D.filter(e=>e.owners.some(o=>o.name===n)).length;
const mobRd=()=>X.mob.matches;

// sidebar: team section
const hd=document.createElement('div');hd.className='sh tmh';hd.textContent='Team inboxes';side.append(hd);
names.forEach(n=>{const d=document.createElement('div');d.className='si team';d.dataset.f='team:'+n;d.setAttribute('role','button');d.tabIndex=0;d.setAttribute('aria-label',n+' inbox');
 d.innerHTML=`${av(n,'av pic tav')}<span>${esc(first(n))}</span><em>${count(n)}</em>`;side.append(d)});
const tEl=n=>side.querySelector(`.si.team[data-f="team:${n}"]`);
const sEl=f=>side.querySelector(`.si[data-f="${f}"]`);
const needsEl=sEl('needs');
if(needsEl){const cu=document.createElement('span');cu.className='cu';cu.innerHTML=CHECK+'All caught up';needsEl.append(cu)}
X.syncSide();
const ems=()=>{const m={};side.querySelectorAll('.si[data-f]').forEach(el=>{const e=el.querySelector('em');m[el.dataset.f]=e?e.textContent:''});return m};
function recountAll(){const b=ems();X.recount();names.forEach(n=>{const el=tEl(n);if(el)el.querySelector('em').textContent=count(n)});
 const a=ems();Object.keys(a).forEach(f=>{if(a[f]!==b[f]){const em=sEl(f).querySelector('em');if(em&&!X.reduce&&sEl(f).getClientRects().length)em.animate(+a[f]>+b[f]||b[f]===''?[{transform:'scale(1)'},{transform:'scale(1.6)'},{transform:'scale(1)'}]:[{transform:'translateY(-8px)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.3,1.4,.5,1)'});
  const si=sEl(f);if(si&&!X.reduce&&si.getClientRects().length){si.classList.remove('hit');void si.offsetWidth;si.classList.add('hit')}}});
 syncNeeds()}

function syncNeeds(){if(!needsEl)return;const n=X.counts().needs;
 if(n===0){if(!caught&&!collapsed){needsEl.classList.add('caught');caught=setTimeout(collapse,1900)}}
 else{clearTimeout(caught);caught=0;if(collapsed||needsEl.classList.contains('caught')){needsEl.classList.remove('caught','gone');collapsed=false;if(!X.reduce)needsEl.animate([{opacity:0},{opacity:1}],{duration:250})}}}
function collapse(){caught=0;if(!needsEl||X.counts().needs)return;
 const fin=()=>{needsEl.classList.add('gone');collapsed=true;if(S.f==='needs')X.setFilter('inbox')};
 if(X.reduce||!needsEl.getClientRects().length){fin();return}
 const h=needsEl.offsetHeight,desk=!X.mob.matches;
 const a=needsEl.animate(desk?[{opacity:1,height:h+'px',transform:'none'},{opacity:0,height:'0px',transform:'translateX(-10px)'}]:[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.85)'}],{duration:340,easing:'ease-in-out',fill:'forwards'});
 a.onfinish=()=>{fin();a.cancel()}}

function patchList(){list.querySelectorAll('.mr').forEach(r=>{const e=by(r.dataset.id);if(!e||r.querySelector('.una,.mav'))return;const cr=r.querySelector('.cr');if(!cr)return;
 if(done[e.id]&&e.owners.length)cr.insertAdjacentHTML('beforeend',`<span class="mav" title="${esc(e.owners[0].name)}">${av(e.owners[0].name,'av pic')}</span>`);
 else if(e.needs&&!e.cl&&!e.owners.length){const t=r.querySelector('.l1 time');t&&t.insertAdjacentHTML('beforebegin','<span class="una" data-na="1">Unassigned</span>')}})}
const btn=(c,i,t,extra='')=>`<button type="button" class="${c}"${extra}>${i}<span>${t}</span></button>`;
function patchPane(){const e=by(S.sel);if(!e)return;
 if(e.needs){const ban=read.querySelector('.ban.b2'),bo=ban&&ban.querySelector('.bo');if(bo){const bh=ban.querySelector('.bh');
  if(e.cl){ban.classList.add('cleared');if(bh)bh.textContent=e.cl==='Sent'?'Approved':'Handled';
   const who=e.owners.length?first(e.owners[0].name):'you';
   bo.innerHTML=CHECK+`<span class="bol">${e.cl==='Sent'?'Approved and sent just now':'Marked handled by '+esc(who)}</span>`}
  else{
   if(!e.owners.length)bo.innerHTML=`<span class="bol">Not assigned yet</span>`+btn('asg',PLUS,'Assign',' aria-haspopup="menu" aria-expanded="false"');
   else{if(done[e.id])bo.innerHTML=`<span class="bol">Sent to</span>${X.staff(e.owners[0])}<span class="bol">just now</span>${CHECK}`;
    bo.insertAdjacentHTML('beforeend',e.draft?btn('aact pri','',"Approve &amp; send"):btn('aact pri','',"Mark handled"))}
   const a=bo.querySelector('.asg');if(a&&!pulsed){pulsed=true;a.classList.add('pulse')}}}}
 if(e.draft&&e.sent){const dh=read.querySelector('.dh b'),df=read.querySelector('.df');if(dh)dh.textContent='Sent reply';if(df)df.innerHTML=`<span class="sentok">${CHECK}Sent just now</span>`;const dc=read.querySelector('.dc');dc&&dc.classList.add('sentc')}}
w.addEventListener('inbox:render',ev=>{if(ev.detail.what==='list')patchList();else{closePop();patchPane()}});
patchList();patchPane();

// clicks inside the reading pane
read.addEventListener('click',ev=>{const e=by(S.sel);if(!e||busy)return;
 const a=ev.target.closest('.asg');if(a){pop?closePop(true):openPop(a);return}
 const k=ev.detail===0;
 if(ev.target.closest('.send')){if(!e.sent)doSend(e.id,false,k);return}
 const b=ev.target.closest('.aact');if(b){e.draft?doSend(e.id,true,k):doHandle(e.id,k)}});

// popover
function openPop(b){closePop();opener=b;const e=by(S.sel);
 const p=document.createElement('div');p.className='asgp';p.setAttribute('role','menu');p.setAttribute('aria-label','Assign to');
 p.innerHTML='<div class="ap-h">Assign to</div>'+names.map(n=>`<button type="button" role="menuitem" class="ap-i" data-n="${esc(n)}">${av(n)}<span class="ap-n">${esc(n)}</span><span class="ap-r">${esc(ST[n].role)}</span></button>`).join('');
 document.body.append(p);pop=p;b.setAttribute('aria-expanded','true');
 const r=b.getBoundingClientRect(),pw=p.offsetWidth,ph=p.offsetHeight,vw=document.documentElement.clientWidth;
 let l=Math.min(Math.max(8,r.left),vw-pw-8),t=r.bottom+6;if(t+ph>innerHeight-8&&r.top-ph-6>8)t=r.top-ph-6;
 p.style.left=l+scrollX+'px';p.style.top=t+scrollY+'px';
 const it=[...p.querySelectorAll('.ap-i')];it[0].focus({preventScroll:true});
 p.addEventListener('click',ev=>{const c=ev.target.closest('.ap-i');if(c)doAssign(e.id,c.dataset.n,ev.detail===0)});
 p.addEventListener('keydown',ev=>{const k=ev.key,i=it.indexOf(document.activeElement);
  if(k==='ArrowDown'||k==='ArrowUp'){ev.preventDefault();it[(i+(k==='ArrowDown'?1:-1)+it.length)%it.length].focus({preventScroll:true})}
  else if(k==='Home'||k==='End'){ev.preventDefault();it[k==='Home'?0:it.length-1].focus({preventScroll:true})}
  else if(k==='Escape'){ev.preventDefault();ev.stopPropagation();closePop(true)}
  else if(k==='Tab'){closePop(true)}})}
function closePop(refocus){if(!pop)return;pop.remove();pop=null;if(opener){opener.setAttribute('aria-expanded','false');if(refocus&&opener.isConnected)opener.focus({preventScroll:true})}}
document.addEventListener('pointerdown',ev=>{if(pop&&!pop.contains(ev.target)&&!(opener&&opener.contains(ev.target)))closePop()});
addEventListener('resize',()=>closePop());

// state changes + animations
function snap(e){return{owners:e.owners,cl:e.cl,sent:e.sent,d:done[e.id]}}
function restore(e,s){e.owners=s.owners;if(s.cl)e.cl=s.cl;else delete e.cl;if(s.sent)e.sent=s.sent;else delete e.sent;if(s.d)done[e.id]=s.d;else delete done[e.id]}
function rerender(){X.renderList(false);X.showPane(false);recountAll();dirty()}
function flight(from,tgt,mkHTML,cls,W,H,lift,after,rot=0){
 const t=tgt&&tgt.getClientRects().length?tgt.getBoundingClientRect():null;
 if(X.reduce||!t||mobRd()&&w.classList.contains('rd')){if(!X.reduce&&mobRd()){const b=read.querySelector('.bk');b&&b.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:500})}after();return}
 const fl=document.createElement('div');fl.className=cls;fl.innerHTML=mkHTML;
 fl.style.cssText=`left:${from.left+from.width/2-W/2}px;top:${from.top+from.height/2-H/2}px;width:${W}px;height:${H}px`;document.body.append(fl);
 const dx=t.left+t.width/2-(from.left+from.width/2),dy=t.top+t.height/2-(from.top+from.height/2);
 const a=fl.animate([{transform:`rotate(${rot}deg)`,opacity:1,offset:0},{transform:`translate(${dx*.45}px,${dy*.45-lift}px) scale(.8) rotate(${rot-2}deg)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.16) rotate(${rot}deg)`,opacity:.25,offset:1}],{duration:700,easing:'cubic-bezier(.45,0,.25,1)',fill:'forwards'});
 a.onfinish=()=>{fl.remove();after()}}
function commit(e,before,apply,msg,viaKey){apply();rerender();showToast(msg,()=>{restore(e,before);rerender();const f=read.querySelector('.aact,.asg');f&&f.focus({preventScroll:true})},viaKey);busy=false}

function doAssign(id,n,viaKey){closePop();if(busy)return;busy=true;
 const e=by(id),before=snap(e),row=list.querySelector(`.mr[data-id="${id}"]`),from=(row||read.querySelector('.asg')||read).getBoundingClientRect();
 const mk=row&&row.querySelector('.mk');
 flight(from,tEl(n),`<span class="fm">${mk?mk.outerHTML:''}</span><span class="ft"><b>${esc(e.from)}</b><i>${esc(e.subject)}</i></span>`,'fly',Math.min(300,from.width||260),46,70,
  ()=>{const f=first(n);commit(e,before,()=>{e.owners=[{name:n,role:ST[n].role}];done[id]=1},`Assigned to ${esc(f)}. Demo only. In your Gmail setup the agent adds a task with ${esc(f)}\u2019s name on it.`,viaKey);const tr=document.querySelector('.tryit');tr&&tr.classList.add('gone')})}

function doHandle(id,viaKey){if(busy)return;busy=true;const e=by(id),before=snap(e),f=e.owners.length?first(e.owners[0].name):'you';
 commit(e,before,()=>{e.cl='Handled'},`Marked handled by ${esc(f)}. Demo only. In your setup you tick the task off in Google Tasks.`,viaKey)}

function doSend(id,approve,viaKey){if(busy)return;busy=true;const e=by(id),before=snap(e);
 const card=read.querySelector('.dc'),b=read.querySelector('.send')||read.querySelector('.aact'),from=(b||read).getBoundingClientRect();
 if(card&&!X.reduce)card.animate([{transform:'none',opacity:1},{transform:'translateY(-8px)',opacity:1,offset:.4},{transform:'translateY(-14px)',opacity:.6}],{duration:520,easing:'ease-out',fill:'forwards'});
 const sn=sEl('sent'),sr=sn&&sn.getBoundingClientRect();const ang=sr?Math.atan2(sr.top+sr.height/2-(from.top+from.height/2),sr.left+sr.width/2-(from.left+from.width/2))*180/Math.PI+45:0;
 flight(from,sn,PLANE,'plane2',24,24,60,()=>{
  commit(e,before,()=>{e.sent=true;if(approve&&e.needs)e.cl='Sent'},approve?'Approved and sent. Demo only. In Gmail you press Send on the draft yourself; the agent never does.':'Sent. Demo only. In Gmail you press Send on the draft yourself; the agent never does.',viaKey)},ang)}

function showToast(msg,undo,viaKey){clearTimeout(toastT);toast&&toast.remove();
 const t=document.createElement('div');t.className='asgt';t.setAttribute('role','status');
 t.innerHTML=`<span class="atm">${msg}</span><button type="button" class="tu">Undo</button>`;
 document.body.append(t);toast=t;
 t.querySelector('.tu').addEventListener('click',()=>{clearTimeout(toastT);toast=null;t.remove();undo()});
 if(!X.reduce)t.animate([{opacity:0,transform:'translate(-50%,12px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:220,easing:'ease-out'});
 if(viaKey)t.querySelector('.tu').focus({preventScroll:true});
 toastT=setTimeout(()=>hideToast(t),9000)}
function hideToast(t){if(t!==toast)return;const f=t.contains(document.activeElement);toast=null;const rm=()=>{t.remove();if(f){const r=list.querySelector('.sel');r&&r.focus({preventScroll:true})}};
 if(X.reduce)rm();else t.animate([{opacity:1},{opacity:0}],{duration:200}).onfinish=rm}

// hint + reset
const wn=document.querySelector('.wnote');let rs=null;
if(wn){const h=document.createElement('p');h.className='tryit';
 h.innerHTML='<svg viewBox="0 0 36 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 4C22 6 32 14 30 34M24 28l6 7 4-8"/></svg><span>Try it: open <button type="button" class="tl">B. B. Wolf\u2019s email</button> and assign it. Everything here works.</span>';
 h.querySelector('.tl').addEventListener('click',()=>{S.f='inbox';S.q='';const sr=w.querySelector('.srch input');if(sr)sr.value='';S.sel='18';S.p=0;X.syncSide();X.renderList(false);X.showPane(true);X.go();if(X.mob.matches)w.classList.add('rd');const r=list.querySelector('.sel');r&&r.focus({preventScroll:true})});
 rs=document.createElement('button');rs.type='button';rs.className='rsd';rs.textContent='Reset demo';rs.addEventListener('click',reset);
 wn.after(h);h.after(rs)}
function dirty(){const d=D.some(e=>e.cl||e.sent||done[e.id]);rs&&rs.classList.toggle('on',d)}
function reset(){clearTimeout(caught);caught=0;toast&&(clearTimeout(toastT),toast.remove(),toast=null);closePop();
 D.forEach(e=>{e.owners=ORIG[e.id];delete e.cl;delete e.sent});Object.keys(done).forEach(k=>delete done[k]);
 needsEl&&needsEl.classList.remove('caught','gone');collapsed=false;
 X.renderList(false);X.showPane(false);recountAll();dirty();
 const tr=document.querySelector('.tryit');tr&&tr.classList.remove('gone')}
})();
