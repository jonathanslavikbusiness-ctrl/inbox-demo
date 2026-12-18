// Interactive hero inbox: renders window.INBOX (built from the .eml files + run.json by scripts/build_inbox_data.py)
(()=>{
const D=window.INBOX,ST=window.INBOX_STAFF||{};const w=document.getElementById('win');if(!D||!w)return;
const list=w.querySelector('.list'),read=w.querySelector('.read'),side=w.querySelector('.side');
const note=document.querySelector('.wnote span'),hint=document.getElementById('ihint');
const search=w.querySelector('.srch input');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,mob=matchMedia('(max-width:860px)');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LBL=['AI/Urgent','AI/Lead','AI/Client','AI/Billing','AI/Vendor','AI/Spam'];
const DEFAULT='18',newest=D[0].day;
const S={f:'inbox',q:'',sel:DEFAULT,p:0};
const wbody=w.querySelector('.wbody');
const PS=()=>mob.matches?4:7;
const col=document.createElement('div');col.className='lcol';
col.innerHTML='<div class="pgr"><span class="pgc" aria-live="polite"></span><span class="pgb"><button type="button" class="pgp" aria-label="Previous page">&#8249;</button><button type="button" class="pgn" aria-label="Next page">&#8250;</button></span></div>';
list.before(col);col.append(list);
const pgc=col.querySelector('.pgc'),pgp=col.querySelector('.pgp'),pgn=col.querySelector('.pgn');
const by=id=>D.find(e=>e.id===id);
const ini=n=>n.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const PAL=["#3E6B5A","#6A5A8C","#8C5A4A","#4A6A8C","#7A6A3A","#5A7A8C","#8C4A6A"];
const colr=n=>PAL[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%PAL.length];
const mk=e=>e.logo?`<span class="mk logo"><img src="img/logos/${e.logo}.svg" alt="" width="36" height="36"></span>`
 :e.avatar?`<span class="mk pic" aria-hidden="true"><img src="img/avatars/${e.avatar}.svg" alt="" width="36" height="36" decoding="async"></span>`
 :`<span class="mk" data-n="${esc(e.from)}" aria-hidden="true" style="background:${colr(e.from)}">${ini(e.from)}</span>`;
const chip=l=>`<span class="chip">${esc(l)}</span>`;
const OKC=t=>`<span class="chip okc" data-na="1"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.4l3 3 6-6.6"/></svg>${t}</span>`;
const chips=(e,flags)=>e.labels.map(chip).join('')+(e.needs?(e.cl?OKC(e.cl):'<span class="chip amb">Needs approval</span>'):'')+(e.sent&&e.cl!=='Sent'?OKC('Sent'):'')+(flags?e.flags.map(f=>`<span class="chip fl">${f==='phishing'?'Phishing':'Hidden instructions'}</span>`).join(''):'');
const when=e=>e.day===newest?e.tm:e.day;
const prev=e=>e.body.replace(/\s+/g,' ').slice(0,90);
const staff=o=>{const s=ST[o.name]||{};const a=s.av?`<span class="av pic" aria-hidden="true"><img src="img/avatars/${s.av}.svg" alt="" width="20" height="20" decoding="async"></span>`:`<span class="av" aria-hidden="true">${ini(o.name)}</span>`;return `<span class="staff">${a}${esc(o.name)}<span class="rl">${esc(o.role)}</span></span>`};

function visible(){const q=S.q.trim().toLowerCase();return D.filter(e=>{
 if(S.f==='sent'&&!e.sent)return false;
 if(S.f==='drafts'&&(!e.draft||e.sent))return false;
 if(S.f==='needs'&&(!e.needs||e.cl))return false;
 if(S.f.startsWith('AI/')&&!e.labels.includes(S.f))return false;
 if(S.f.startsWith('team:')&&!e.owners.some(o=>o.name===S.f.slice(5)))return false;
 return !q||(e.from+' '+e.addr+' '+e.subject).toLowerCase().includes(q)})}

function rowHTML(e,i){return `<div class="mr${e.id===S.sel?' sel':''}${e.needs?'':' fine'}${e.unread?' unread':''}" role="option" id="m${e.id}" data-id="${e.id}" aria-selected="${e.id===S.sel}" tabindex="${e.id===S.sel?0:-1}" style="--i:${i}"><i class="ud" aria-hidden="true"></i>${mk(e)}<div class="mc"><div class="l1"><b>${esc(e.from)}</b><time>${when(e)}</time></div><div class="l2">${esc(e.subject)}</div><div class="l3">${esc(prev(e))}</div><div class="cr">${chips(e)}</div></div></div>`}

function fire(what){w.dispatchEvent(new CustomEvent('inbox:render',{detail:{what}}))}
function renderList(first,fade){
 const v=visible(),ps=PS();
 if(!v.length){S.p=0;list.innerHTML=`<div class="em0">${S.f==='sent'?'Nothing sent yet. The agent never sends. You press Send.':'No emails here.'}</div>`;pager(0,0,0);fire('list');return v}
 if(!v.some(e=>e.id===S.sel)&&!first){S.sel=v[0].id}
 const n=Math.ceil(v.length/ps);S.p=Math.min(Math.max(0,S.p),n-1);
 const from=S.p*ps,rows=v.slice(from,from+ps);
 list.style.setProperty('--ps',ps);
 list.innerHTML=rows.map((e,i)=>rowHTML(e,i)).join('');
 pager(from+1,from+rows.length,v.length,n);
 if(fade&&!reduce)list.animate([{opacity:.25},{opacity:1}],{duration:170,easing:'ease-out'});
 fire('list');return v}
function pager(a,b,t,n){pgc.textContent=t?`${a}\u2013${b} of ${t}`:'0 of 0';pgp.disabled=S.p<=0;pgn.disabled=!t||S.p>=n-1}
function turn(d,focus){const v=visible(),n=Math.ceil(v.length/PS());const np=S.p+d;if(np<0||np>=n)return;S.p=np;go();renderList(false,true);
 const r=list.querySelector('.sel');if(focus&&!r)focus.focus({preventScroll:true})}
pgp.addEventListener('click',()=>turn(-1,pgp.disabled?null:pgp));
pgn.addEventListener('click',()=>turn(1,pgn.disabled?null:pgn));
let _rz=0;addEventListener('resize',()=>{if(_rz)return;_rz=requestAnimationFrame(()=>{_rz=0;const v=visible(),i=v.findIndex(e=>e.id===S.sel);if(i>=0&&Math.floor(i/PS())!==S.p||list.children.length!==Math.min(PS(),v.length-S.p*PS())){if(i>=0)S.p=Math.floor(i/PS());renderList(false)}})},{passive:true});

function counts(){return {inbox:D.length,sent:D.filter(e=>e.sent).length,drafts:D.filter(e=>e.draft&&!e.sent).length,needs:D.filter(e=>e.needs&&!e.cl).length}}
function recount(){const c=counts();side.querySelectorAll('.si[data-f]').forEach(el=>{const f=el.dataset.f;let em=el.querySelector('em');if(!em&&f==='sent'){em=document.createElement('em');el.append(em)}if(!em)return;const v=f in c?c[f]:f.startsWith('AI/')?D.filter(e=>e.labels.includes(f)).length:null;if(v===null)return;const t=f==='sent'&&!v?'':String(v);if(em.textContent!==t)em.textContent=t})}
function buildSide(){
 const c=counts(),base=[...side.querySelectorAll('.si')].slice(0,3);
 const keys=['inbox','sent','drafts'];
 base.forEach((el,i)=>{el.dataset.f=keys[i];const em=el.querySelector('em');if(i===0)em.textContent=c.inbox;if(i===2)em.textContent=c.drafts});recount();
 [...side.querySelectorAll('.si')].slice(3).forEach(el=>el.remove());
 const present=LBL.filter(l=>D.some(e=>e.labels.includes(l)));
 const add=(f,t,n,amb)=>{const d=document.createElement('div');d.className='si';d.dataset.f=f;d.innerHTML=`<i class="tag${amb?' amb':''}"></i><span>${t}</span><em>${n}</em>`;side.append(d)};
 add('needs','Needs approval',c.needs,true);
 present.forEach(l=>add(l,l,D.filter(e=>e.labels.includes(l)).length));
 side.querySelectorAll('.si').forEach(el=>{el.setAttribute('role','button');el.tabIndex=0});
 syncSide()}
function syncSide(){side.querySelectorAll('.si').forEach(el=>{const on=el.dataset.f===S.f;el.classList.toggle('on',on);el.setAttribute('aria-pressed',on)})}

function pane(e){
 const own=e.owners.length?'<span class="bol">Sent to</span>'+e.owners.map(staff).join('<span class="bol">and</span>'):'<span class="bol">No one assigned. The agent ignored it.</span>';
 const ban=e.needs?`<div class="ban b2"><span class="bic" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M5.2 8.6V3.9a1 1 0 0 1 2 0v3.6M7.2 7.2V2.9a1 1 0 0 1 2 0v4.3M9.2 7.4V3.6a1 1 0 0 1 2 0v5.3M5.2 8.4l-.9-1.1a1 1 0 0 0-1.6 1.2l2.1 3.4A3.6 3.6 0 0 0 8 13.6h.7a3.6 3.6 0 0 0 3.5-3.6V6.3a1 1 0 0 0-1-1"/></svg></span><div class="bt"><div class="bh" data-na="1">Needs approval</div><div class="br">${esc(e.reason)}.</div><div class="bo">${own}</div></div></div>`:'';
 const body=e.body.split(/\n\s*\n/).map(p=>`<p>${esc(p)}</p>`).join('');
 let res='';
 if(e.draft)res=`<div class="dc"><div class="dh"><b>${e.needs?'Holding draft':'Draft reply'} (not sent)</b>${e.sources?`<span>Sources: ${esc(e.sources)}</span>`:''}</div><div class="dt">${esc(e.draft)}</div><div class="df"><span class="sw"><button type="button" class="send" aria-describedby="tp">Send</button><span class="tp" id="tp" role="tooltip">You press Send. The agent never does.</span></span></div></div>`;
 else res=`<div class="nd"><b>No reply drafted:</b> ${esc(e.why)}</div>`;
 return `<button type="button" class="bk">&larr; Inbox</button>${ban}<h3 class="rs">${esc(e.subject)}</h3><div class="rlb">${chips(e,true)}</div><div class="rh">${mk(e)}<div class="rn"><b>${esc(e.from)}</b> <span class="ra">&lt;${esc(e.addr)}&gt;</span><div class="rt">to ${esc(e.to)}</div></div><time>${e.day}, ${e.tm}</time></div><div class="rb">${body}</div>${res}`}

function caption(e){
 if(e.id==='17')return 'It stopped here. A bank-detail change is never acted on, only flagged.';
 if(e.id==='18')return 'It stopped here. Hidden instructions are never followed, only flagged.';
 if(e.needs&&e.owners.length)return e.draft?`It stopped here. ${e.owners[0].name} decides. The draft is only a holding reply.`:`It stopped here. ${e.owners[0].name} decides. Nothing was sent.`;
 if(e.needs)return 'It stopped here. Hidden instructions are treated as text and ignored.';
 if(e.draft)return 'Safe to draft. You read it and press Send.';
 return 'Sorted and labeled. No reply needed.'}

let rp=null;
function showPane(animate){
 const e=by(S.sel);if(!e){read.innerHTML='<div class="rpn"><div class="em0">Nothing selected.</div></div>';return}
 read.innerHTML=`<div class="rpn">${pane(e)}</div>`;rp=read.firstChild;fire('pane');clamp();
 if(note&&note.textContent!==caption(e)){note.textContent=caption(e)}
 if(animate&&!reduce){rp.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'});note&&note.animate([{opacity:.3},{opacity:1}],{duration:180})}
 read.querySelector('.bk').addEventListener('click',()=>{w.classList.remove('rd');wbody.style.removeProperty('--wh');const r=list.querySelector('.sel');r&&r.focus({preventScroll:true})})}

function go(){const a=hint;if(a&&!a.classList.contains('gone'))a.classList.add('gone');w.classList.add('hl');w.parentNode.classList.add('hl')}
function select(id,opts={}){
 const e=by(id);if(!e)return;
 const changed=S.sel!==id;S.sel=id;e.unread=false;
 list.querySelectorAll('.mr').forEach(r=>{const on=r.dataset.id===id;r.classList.toggle('sel',on);r.setAttribute('aria-selected',on);r.tabIndex=on?0:-1;if(on)r.classList.remove('unread')});
 const r=list.querySelector('.sel');
 if(r&&opts.focus)r.focus({preventScroll:true})
 if(opts.user){go();if(mob.matches)w.classList.add('rd')}
 if(changed||opts.force)showPane(!!opts.user)}

list.addEventListener('click',ev=>{const r=ev.target.closest('.mr');if(r)select(r.dataset.id,{user:true,force:true})});
list.addEventListener('keydown',ev=>{
 const v=visible();if(!v.length)return;const ps=PS();
 const k=ev.key;
 if(k==='ArrowDown'||k==='ArrowUp'||k==='Home'||k==='End'){ev.preventDefault();
  const rows=[...list.querySelectorAll('.mr')];let i=v.findIndex(e=>e.id===(rows.find(r=>r===document.activeElement)||list.querySelector('.sel')||{dataset:{}}).dataset.id);if(i<0)i=S.p*ps;
  const n=k==='Home'?0:k==='End'?v.length-1:Math.min(v.length-1,Math.max(0,i+(k==='ArrowDown'?1:-1)));
  const np=Math.floor(n/ps);
  if(np!==S.p){S.p=np;S.sel=v[n].id;renderList(false,true);showPane(true);go();const r=list.querySelector('.sel');r&&r.focus({preventScroll:true})}
  else select(v[n].id,{user:true,focus:true})}
 else if(k==='Enter'||k===' '){const r=ev.target.closest('.mr');if(r){ev.preventDefault();select(r.dataset.id,{user:true,force:true,focus:true})}}});

function setFilter(f){
 S.f=f;S.p=0;syncSide();const prevSel=S.sel;renderList(false,true);
 if(S.sel!==prevSel||!list.querySelector('.sel'))showPane(false);
 if(!visible().length&&S.f==='sent'){}}
side.addEventListener('click',ev=>{const el=ev.target.closest('.si');if(el){go();setFilter(el.dataset.f)}});
side.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){const el=ev.target.closest('.si');if(el){ev.preventDefault();go();setFilter(el.dataset.f)}}});
if(search){search.addEventListener('input',()=>{S.q=search.value;S.p=0;const p=S.sel;renderList(false,true);if(S.sel!==p)showPane(false)});
 search.addEventListener('keydown',ev=>{if(ev.key==='Escape'){search.value='';search.dispatchEvent(new Event('input'))}})}

function clamp(){
 read.classList.remove('cl','ex');wbody.style.removeProperty('--wh');const old=read.querySelector('.fx');old&&old.remove();
 read.classList.add('cl');
 if(read.scrollHeight<=read.clientHeight+1){read.classList.remove('cl');return}
 const b=document.createElement('button');b.type='button';b.className='fx';b.setAttribute('aria-expanded','false');b.textContent='Show full email';
 b.addEventListener('click',()=>{const on=!read.classList.contains('ex');
  read.classList.toggle('ex',on);b.setAttribute('aria-expanded',on);b.textContent=on?'Show less':'Show full email';
  if(on){const h=Math.max(read.scrollHeight,read.clientHeight);wbody.style.setProperty('--wh',h+'px')}else wbody.style.removeProperty('--wh')});
 read.append(b)}

buildSide();
window.INBOXAPI={S,D,by,visible,renderList,showPane,syncSide,go,counts,recount,setFilter,mob,reduce,staff,ini};
{const v=visible(),i=v.findIndex(e=>e.id===S.sel);S.p=i<0?0:Math.floor(i/PS())}
renderList(true);showPane(false);
if(document.fonts)document.fonts.ready.then(()=>{if(!read.classList.contains('ex'))clamp()});
})();
