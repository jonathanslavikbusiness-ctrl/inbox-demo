// people layer: initials avatars (like Gmail/Outlook) + staff role chips. Draft text is never touched.
(()=>{
const ROLES={"Marcus Hale":"Owner","Tina Okafor":"Office manager","Raul Mendes":"Service manager","Ellen Voss":"Bookkeeper","Jamal Pierce":"Plumbing lead","Kayla Sutton":"Customer service","Ben Tran":"Estimator","Owen Rask":"On-call tech"};
const OWNER={"Ebenezer Screwge":"Ben Tran","Goldie Locks":"Owen Rask","Frank N. Stein":"Raul Mendes","B. B. Wolf":null}; // from results/run.json suggested_owner
const PAL=["#3E6B5A","#6A5A8C","#8C5A4A","#4A6A8C","#7A6A3A","#5A7A8C","#8C4A6A"];
const ini=n=>n.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const col=n=>PAL[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%PAL.length];
const AVS=new Set(["alex-reyes", "anita-brooks", "anita-fix", "art-pendragon", "b-b-wolf", "ben-tran", "billie-owens", "cap-ahab", "chris-navarro", "count-drippula", "dale-lately", "dana-whitfield", "dewey-dripps", "ebenezer-screwge", "ellen-voss", "frank-dubois", "frank-n-stein", "gary-antee", "goldie-locks", "gwen-alvarez", "hack-ellis", "helen-park", "humphrey-dumpty", "ichabod-crain", "jack-stalk", "jamal-pierce", "jess-from-leadflow", "kay-oss", "kayla-sutton", "kelsey-cooley", "kevin-o-neal", "lee", "marcus-hale", "marcus-lindqvist", "merle-lynn", "nat-gasser", "natalie-chen", "omar-haddad", "owen-rask", "pamela-ostrowski", "paul-bunion", "penny-wise", "perry-annum", "pete-piper", "priya-raman", "raul-mendes", "reese-kedule", "rip-van-wrinkle", "robin-hoodie", "rosa-delgado", "sal-urday", "sandy-plunkett", "scarlett-hood", "sherlock-homes", "sue-ingram", "tina-okafor", "troy-mullins", "wade-waters", "walt-greer", "warren-cole", "whit-rabbit", "will-ibuy"]);
const slug=n=>n.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
const av=(n,c)=>{const s=document.createElement('span');s.className='av';s.setAttribute('aria-hidden','true');const k=slug(n);if(AVS.has(k)){s.classList.add('pic');s.style.background='none';const i=new Image();i.src='img/avatars/'+k+'.svg';i.alt='';i.decoding='async';i.loading='lazy';s.append(i)}else{s.textContent=ini(n);s.style.background=c||col(n)}return s};
// upgrade any initials avatars already in the markup (e.g. the hero window) when the name is known
document.querySelectorAll('[data-name] .av, .av[data-name]').forEach(()=>{});
const chip=n=>{const k=slug(n);const a=AVS.has(k)?`<span class="av pic" aria-hidden="true"><img src="img/avatars/${k}.svg" alt="" width="20" height="20" decoding="async"></span>`:`<span class="av" aria-hidden="true">${ini(n)}</span>`;return `<span class="staff">${a}${n}<span class="rl">${ROLES[n]}</span></span>`};
document.querySelectorAll('.rows .f,.ts .f').forEach(f=>f.prepend(av(f.textContent.trim())));
const RX=new RegExp('\\b('+Object.keys(ROLES).join('|')+')\\b','g');
function decorate(){const ex=document.getElementById('ex');if(!ex)return;
 const b=ex.querySelector('.mail .h b');if(b&&!b.previousElementSibling?.classList.contains('av'))b.before(av(b.textContent.trim()));
 const name=b?b.textContent.trim():'';const did=ex.querySelector('.did');
 if(did&&!ex.querySelector('.own')&&name in OWNER){const o=document.createElement('div');o.className='own';o.innerHTML='Assigned to '+(OWNER[name]?chip(OWNER[name]):'<span class="staff" style="padding-left:8px">No one: ignored</span>');did.after(o)}
 ex.querySelectorAll('.ans p').forEach(p=>{if(p.closest('.ph,.gd')||p.querySelector('.staff'))return;if(RX.test(p.textContent)){RX.lastIndex=0;p.innerHTML=p.innerHTML.replace(RX,m=>chip(m))}RX.lastIndex=0});
 typeof aim==='function'&&aim()}
if(typeof show==='function'){const s=show;window.show=function(k){s(k);decorate()};decorate()}

// upgrade hardcoded initials avatars whose name is known (staff chips, hero rows)
const NAMES=Object.keys(ROLES).concat([...AVS]);
function upgrade(root){const L=root.querySelectorAll('.av,.mk');const all=root.matches&&root.matches('.av,.mk')?[root,...L]:L;all.forEach(a=>{if(a.querySelector('img'))return;const host=a.closest('.staff')||a.closest('.mr')||a.parentElement;const t=(host.textContent||'').replace(a.textContent,'').trim();const name=NAMES.find(n=>t.startsWith(n));const nm=typeof name==='string'?name:null;let k=nm?slug(nm):null;if(!k){const m=t.match(/^([A-Z][a-z'’]+(?: [A-Z][a-z'’]+)?)/);if(m)k=slug(m[1])}if(k&&AVS.has(k)){a.classList.add('pic');a.textContent='';a.style.background='none';const i=new Image();i.src='img/avatars/'+k+'.svg';i.alt='';a.append(i)}})}
let pend=new Set(),_q=0;const mo=new MutationObserver(ms=>{for(const m of ms)for(let n of m.addedNodes){if(n.nodeType===3)n=n.parentElement;if(!n||n===document.body||n.nodeType!==1||n.tagName==='IMG'||n.tagName==='svg'||n.closest('svg'))continue;pend.add(n)}
 if(pend.size&&!_q)_q=requestAnimationFrame(()=>{_q=0;const P=pend;pend=new Set();P.forEach(n=>{if(n.isConnected)upgrade(n)})})});upgrade(document);['win','works','examples','tested'].forEach(i=>{const e=document.getElementById(i);e&&mo.observe(e,{childList:true,subtree:true})});mo.observe(document.body,{childList:true});
})();
