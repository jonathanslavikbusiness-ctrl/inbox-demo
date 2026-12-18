(()=>{const M=[[/^(AI\/)?lead\b/i,'lead'],[/^(AI\/)?urgent\b/i,'urgent'],[/^(AI\/)?(billing|invoice)/i,'billing'],[/^(AI\/)?spam\b/i,'spam'],[/^(AI\/)?client\b/i,'client'],[/^(AI\/)?vendor\b/i,'vendor']];
const kind=t=>{t=t.trim();if(t.length>24)return null;for(const[r,k]of M)if(r.test(t))return k;return null};
const AIRX=/AI\/[A-Za-z]+/,NARX=/needs approval/i;
const inSvg=n=>{const e=n.nodeType===1?n:n.parentElement;return !e||e.namespaceURI==='http://www.w3.org/2000/svg'||!!e.closest('svg')};
function paint(r){const q=s=>{const o=r.matches&&r.matches(s)?[r]:[];return o.concat([...r.querySelectorAll(s)])};
 q('.chip,.pill,.lbl,.label,[class*="chip"],[class*="tag"]:not(i)').forEach(e=>{if(e.dataset.cat)return;const t=e.textContent;const k=kind(t);if(k&&/^AI\//.test(t.trim())){e.classList.add('cat','cat-'+k);e.dataset.cat=k}});
 q('i.tag:not(.amb)').forEach(d=>{if(d.dataset.cat)return;const t=(d.parentElement&&d.parentElement.textContent)||'';const m=t.match(AIRX);const k=m&&kind(m[0]);if(k){d.classList.add('cat-'+k);d.dataset.cat=k}});
 const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;const hits=[];
 while(n=w.nextNode()){const v=n.nodeValue;if(v.length<200&&(AIRX.test(v)||NARX.test(v)))hits.push(n.parentElement)}
 hits.forEach(e=>{if(!e||e.closest('svg'))return;
  if(!e.dataset.cat&&!e.childElementCount&&/^(SPAN|B|EM)$/.test(e.tagName)){const t=e.textContent.trim();if(/^AI\/[A-Za-z]+$/.test(t)&&!(e.parentElement&&e.parentElement.querySelector(':scope>i.tag'))){const k=kind(t);if(k){e.classList.add('cat','cat-'+k);e.dataset.cat=k}}}
  approve(e);if(e.parentElement&&e.parentElement.childElementCount===1)approve(e.parentElement)})}
const HAND='<svg class="nai" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 8.6V3.9a1 1 0 0 1 2 0v3.6M7.2 7.2V2.9a1 1 0 0 1 2 0v4.3M9.2 7.4V3.6a1 1 0 0 1 2 0v5.3M5.2 8.4l-.9-1.1a1 1 0 0 0-1.6 1.2l2.1 3.4A3.6 3.6 0 0 0 8 13.6h.7a3.6 3.6 0 0 0 3.5-3.6V6.3a1 1 0 0 0-1-1"/></svg>';
function approve(e){if(!/^(SPAN|B|EM|STRONG|DIV|P)$/.test(e.tagName)||e.dataset.na||e.childElementCount>1)return;const t=e.textContent.trim();if(!/^(needs approval|needs approval:?)$/i.test(t)&&!/^NEEDS APPROVAL/.test(t))return;if(t.length>80)return;if(e.querySelector('.nai'))return;
 if(/^NEEDS APPROVAL/.test(t)&&e.childElementCount===0&&t.length<=15){e.textContent='Needs approval'}
 if(e.childElementCount===0||/^NEEDS APPROVAL/.test(t)){e.dataset.na='1';e.classList.add('na');e.insertAdjacentHTML('afterbegin',HAND)}}
const CI={lead:'<circle cx="6.5" cy="5.5" r="2.5"/><path d="M2 13.5c.6-2.5 2.4-4 4.5-4s3.9 1.5 4.5 4M12.5 5v4M10.5 7h4"/>',
 client:'<path d="M3 4.5h10v6.5H7l-3 2.5V11H3z"/>',
 urgent:'<path d="M9 1.8L3.8 9h3.7L7 14.2 12.2 7H8.5z"/>',
 billing:'<path d="M4 2h8v12l-2-1.2L8 14l-2-1.2L4 14z"/><path d="M6.3 5.5h3.4M6.3 8h3.4"/>',
 vendor:'<path d="M1.8 4.5h7.5v6.5H1.8zM9.3 7h3l2 2.2V11h-5"/><circle cx="4.5" cy="11.8" r="1.2"/><circle cx="11.8" cy="11.8" r="1.2"/>',
 spam:'<circle cx="8" cy="8" r="5.6"/><path d="M4.1 4.1l7.8 7.8"/>'};
function icons(r){const q=s=>(r.matches&&r.matches(s)?[r]:[]).concat([...r.querySelectorAll(s)]);q('[data-cat]').forEach(e=>{if(e.dataset.ic)return;const k=e.dataset.cat;if(!CI[k])return;e.dataset.ic='1';
 const svg='<svg class="cai" viewBox="0 0 16 16" aria-hidden="true">'+CI[k]+'</svg>';
 if(e.tagName==='I'){e.classList.add('cdot');e.innerHTML=svg}else{e.insertAdjacentHTML('afterbegin',svg);e.classList.add('cic')}})}
const XI=[[/^phishing$/i,'<path d="M10.5 2v6.5a3.5 3.5 0 0 1-7 0V7"/><path d="M3.5 7l-1.5 1.5M3.5 7L5 8.5"/><circle cx="10.5" cy="2" r=".9"/>'],
 [/^hidden instructions$/i,'<path d="M2 8s2.2-4 6-4 6 4 6 4-2.2 4-6 4-6-4-6-4z"/><circle cx="8" cy="8" r="1.7"/><path d="M2.5 13.5l11-11"/>'],
 [/^draft$/i,'<path d="M10.5 2.5l3 3-7.5 7.5H3v-3z"/>']];
function extra(r){const q=s=>(r.matches&&r.matches(s)?[r]:[]).concat([...r.querySelectorAll(s)]);q('[class*="cat-"]:not([data-cat])').forEach(e=>{const m=e.className.match(/cat-(lead|client|billing|vendor|spam|urgent)/);if(m&&e.tagName!=='I'){e.dataset.cat=m[1]}});
 q('.chip,.ipill,.fl').forEach(e=>{if(e.dataset.xi||e.childElementCount)return;const t=e.textContent.trim();const h=XI.find(x=>x[0].test(t));if(!h)return;e.dataset.xi='1';e.classList.add('cic');e.insertAdjacentHTML('afterbegin','<svg class="cai" viewBox="0 0 16 16" aria-hidden="true">'+h[1]+'</svg>')});
 q('i.tag.amb:not(.cdot)').forEach(d=>{d.classList.add('cdot','hand');d.innerHTML=HAND.replace('class="nai"','class="cai"');const sib=d.parentElement&&d.parentElement.querySelector('.nai');sib&&sib.remove()})}
const run=r=>{paint(r);extra(r);icons(r)};
let pend=new Set(),q=0;
const flush=()=>{q=0;const P=pend;pend=new Set();P.forEach(r=>{if(r.isConnected)run(r)})};
const mo=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1&&n.nodeType!==3)continue;if(inSvg(n))continue;const r=n.nodeType===3?n.parentElement:n;if(r&&r!==document.documentElement&&r!==document.body)pend.add(r)}
 if(pend.size&&!q)q=requestAnimationFrame(flush)});
run(document.body);['win','works','examples','tested'].forEach(i=>{const e=document.getElementById(i);e&&mo.observe(e,{childList:true,subtree:true})});mo.observe(document.body,{childList:true})})();
