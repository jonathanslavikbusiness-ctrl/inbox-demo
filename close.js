// closing panel: free 3-email check. The request is copied, the buyer pastes it into Upwork (no off-platform contact).
(()=>{const cl=document.querySelector('section.close .c');if(!cl)return;const pn=cl.querySelector('.cpanel'),sub=cl.querySelector('.csub'),cb=cl.querySelector('.cbtn');if(!sub||!cb)return;
const h=(pn||cl).querySelector('h2');h&&h.after(sub);const ob=(pn||cl).querySelector('.btn');
const row=document.createElement('div');row.className='crow';(ob||sub).before(row);row.append(cb);if(ob){ob.classList.add('cord');row.append(ob)}
const st=document.createElement('p');st.className='cst';st.setAttribute('aria-live','polite');row.after(st);
const MSG="Hi Jonathan, I'd like the free 3-email check for the AI inbox agent. Below are 3 emails from my inbox with anything private removed. My business: [what you do], and I get about [number] emails a day.";
cb.addEventListener('click',async()=>{let ok=false;try{ok=await Promise.race([navigator.clipboard.writeText(MSG).then(()=>true),new Promise(r=>setTimeout(()=>r(false),900))])}catch(e){}
 if(ok){cb.textContent='Copied ✓';st.textContent="Paste it into Upwork's message box, then add your 3 emails."}
 else{st.textContent=MSG}
 setTimeout(()=>{cb.textContent='Copy my free-check request'},2600)})})();
