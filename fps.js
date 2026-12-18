/* fps.js: smoothness meter, only with ?fps in the URL. Shows live frames per second and dropped frames while scrolling,
   plus the slowest frame and what caused it (Long Animation Frames API, Chromium), so tests on a real Mac give numbers. */
(()=>{if(!/[?&]fps\b/.test(location.search))return;
const box=document.createElement('div');
box.style.cssText='position:fixed;right:12px;bottom:12px;z-index:99999;font:600 12px/1.45 ui-monospace,Menlo,monospace;background:rgba(20,23,31,.92);color:#fff;padding:10px 12px;border-radius:10px;min-width:210px;pointer-events:auto;white-space:pre';
document.body.appendChild(box);
let last=performance.now(),frames=0,drops=0,worst=0,hz=60,sec=performance.now(),fpsNow=0,scrolling=false,stopT=0,run={f:0,d:0};
const gaps=[];
// measure the display refresh rate first (ProMotion = 120)
addEventListener('scroll',()=>{scrolling=true;clearTimeout(stopT);stopT=setTimeout(()=>{scrolling=false},250)},{passive:true});
let loaf=[];try{new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(e.duration>20)loaf.push(e)})).observe({type:'long-animation-frame',buffered:false})}catch(e){}
function tick(t){const dt=t-last;last=t;frames++;
 if(gaps.length<60){gaps.push(dt);if(gaps.length===60){const s=[...gaps].sort((a,b)=>a-b);hz=Math.round(1000/s[30]/10)*10||60}}
 const budget=1000/hz;
 if(scrolling){run.f++;if(dt>budget*1.5){run.d+=Math.round(dt/budget)-1;drops+=Math.round(dt/budget)-1}if(dt>worst)worst=dt}
 if(t-sec>=500){fpsNow=Math.round(frames*1000/(t-sec));frames=0;sec=t;
  const lf=loaf.slice(-1)[0];let why='';
  if(lf){const sc=(lf.scripts||[]).sort((a,b)=>b.duration-a.duration)[0];why='\nslow frame: '+Math.round(lf.duration)+'ms'+(sc?' · '+((sc.sourceURL||'').split('/').pop()||sc.invoker||'script')+' '+Math.round(sc.duration)+'ms':' · render/paint')}
  box.textContent='screen '+hz+'Hz · now '+fpsNow+' fps'+(scrolling?' · scrolling':'')+'\nwhile scrolling: '+run.f+' frames, '+run.d+' dropped ('+(run.f?Math.round(100*run.d/(run.f+run.d)):0)+'%)\nworst frame: '+Math.round(worst)+'ms'+why+'\n(click to reset)'}
 requestAnimationFrame(tick)}
box.addEventListener('click',()=>{run={f:0,d:0};drops=0;worst=0;loaf=[]});
requestAnimationFrame(tick);
})();
