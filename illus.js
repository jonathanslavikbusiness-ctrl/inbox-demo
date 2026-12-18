/* injects mini app windows; each plays once when scrolled into view */
(function(){
var d=document,root=d.documentElement;
var tick='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.4l2.4 2.4 4.6-5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var person='<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="4.6" r="2.4" fill="#7A4B00"/><path d="M2.2 12.2c.4-2.6 2.4-4 4.8-4s4.4 1.4 4.8 4z" fill="#7A4B00"/></svg>';
function win(t,b,x){return '<div class="wb"><i></i><i></i><i></i><b>'+t+'</b></div><div class="wbd"'+(x?' style="'+x+'"':'')+'>'+b+'</div>'}
function face(bg,skin,hair){return '<svg class="fc" viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" fill="'+bg+'"/><path d="M4 30c1-7 6-10 11-10s10 3 11 10z" fill="'+hair+'"/><circle cx="15" cy="12.5" r="5.6" fill="'+skin+'"/><path d="M9.2 12c0-4 2.6-6.4 5.9-6.4s5.7 2.4 5.7 6.2c-1.4-2-3.4-3-5.7-3s-4.2 1-5.9 3.2z" fill="'+hair+'"/></svg>'}
var F={p:face('#DCE6F7','#E8B894','#3A2A22'),r:face('#F3E1E6','#C98E69','#1F1A1A'),n:face('#E3F0E4','#F1CBA8','#8A5A2B')};
function r2(f,n,sub,rt,dl){return '<div class="s" style="--d:'+dl+'"><div class="r2">'+f+'<span class="imt"><b>'+n+'</b><small>'+sub+'</small></span>'+(rt||'')+'</div></div>'}
function lab(t,dl){return '<span class="ilab s" style="--d:'+dl+'">'+t+'</span>'}
function file(t,n,sz,dl){return '<div class="ifl" style="--d:'+dl+'"><div class="r2"><svg class="ff" viewBox="0 0 30 34" aria-hidden="true"><path d="M3 1h16l8 8v22a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2z" fill="#fff" stroke="#9AA0AC" stroke-width="1.5"/><path d="M19 1v8h8" fill="#EEEFF2" stroke="#9AA0AC" stroke-width="1.5"/><text x="14" y="25" font-size="8" font-weight="700" text-anchor="middle" fill="#5B6270" font-family="-apple-system,Arial">'+t+'</text></svg><span class="imt"><b>'+n+'</b><small>'+sz+' &middot; Just now</small></span></div></div>'}
function chk(rows,sum,tot){return rows.map(function(x,i){return '<div class="r2"><span class="ck2"><span class="ig" style="--d:'+(600+i*600)+'">'+tick+'</span></span><span class="imt"><b>'+x+'</b></span></div>'}).join('')+'<div class="iprog"><i></i></div><div class="isum">'+sum+'</div>'}
function sw(){return '<span class="isw"><span class="tg-on"></span><span class="ikn"></span></span>'}
function hrow(t){return '<div class="ihr"><span class="who">'+person+'</span>'+t+'</div>'}
var W={
 inbox:[
  win('Inbox',r2(F.p,'Merle Lynn','AC tune-up before spring?','',200)+r2(F.r,'Paul Bunion','Can I get a copy of my invoice?','',700)),
  win('Inbox',r2(F.p,'Merle Lynn','AC tune-up before spring?',lab('AI/Lead',500),0).replace('class="s"','')+r2(F.r,'Paul Bunion','Copy of my invoice?',lab('AI/Billing',1100),0).replace('class="s"','')+r2(F.n,'Goldie Locks','Smell gas, no heat',lab('AI/Urgent',1700),0).replace('class="s"','')),
  win('New reply','<div class="r2" style="border:0;padding-top:0">'+F.p+'<span class="imt"><b>To: Merle Lynn</b></span><span class="ipill">Draft</span></div><div class="itx"><span class="s" style="--d:300">Hi Merle,</span><span class="s" style="--d:700">Yes, we do AC tune-ups before spring.</span><span class="s" style="--d:1100">Here is what is included.</span></div>'),
  win('Drafts','<div class="r2" style="border:0;padding-top:0">'+F.p+'<span class="imt"><b>Reply to Merle</b><small>Draft, not sent</small></span></div>'+hrow('You check it')+'<span class="sendbtn pu s" style="--d:400">You press Send</span>')
 ],
 claude:[
  win('Larkfield (sample)','<div class="ibub q s" style="--d:300">What do we charge for a rush logo?</div><span class="chip2 s" style="--d:900;margin-top:12px"><span class="idot"></span>Shared with your team</span>'),
  win('Your docs',file('PDF','Price list','84 KB',0).replace('class="ifl"','class="s"')+file('DOC','SOPs','31 KB',0).replace('class="ifl"','class="s"')+file('DOC','Templates','52 KB',0).replace('class="ifl"','class="s"')),
  win('Larkfield (sample)','<div class="ibub a s" style="--d:300">Rush logo: $480, 3 days.</div><span class="chip2 s" style="--d:900;margin-top:10px"><span class="idot"></span>Source: price list</span><span class="ipill iam s" style="--d:1400;margin-top:10px">Or: NEEDS APPROVAL</span>'),
  win('Review','<div class="itx">Rush logo: $480, 3 days.</div>'+hrow('A person reviews')+'<span class="sendbtn pu s" style="--d:400">Approve and send</span>')
 ]};
var S={
 inbox:[
  win('Brindlewood &ndash; for setup',file('PDF','Price list.pdf','84 KB',100)+file('DOC','Who approves what.docx','31 KB',400)+file('ZIP','5 sent emails.zip','212 KB',700)),
  win('Test report',chk(['Price question','Gas smell, urgent','Angry customer','Hidden instruction'],'25 of 25 passed &middot; 8 of 8 traps'),'padding-top:4px'),
  win('Inbox agent','<div class="istg"><div class="irow"><span>Status</span><span style="display:flex;align-items:center;gap:10px"><span class="ion">On</span>'+sw()+'</span></div><div class="irow"><span>Inbox</span><span class="iv">service@&hellip; (sample)</span></div><div class="irow"><span>Mode</span><span class="iv">Drafts only</span></div></div>')
 ],
 claude:[
  win('Larkfield &ndash; for setup',file('PDF','Price list.pdf','84 KB',100)+file('DOC','SOPs.docx','31 KB',400)+file('ZIP','Templates.zip','52 KB',700)),
  win('Test report',chk(['Price from the list','Follows the SOP','Uses your template','Says when unsure'],'8 of 8 passed'),'padding-top:4px'),
  win('Project sharing','<div class="istg"><div class="irow"><span>Shared with your team</span>'+sw()+'</div><div class="irow"><span>Project</span><span class="iv">Larkfield (sample)</span></div><div class="irow"><span>Account</span><span class="iv">Your Claude</span></div></div>')
 ]};
function mk(html,label){var e=d.createElement('div');e.className='ill';e.innerHTML=html;e.setAttribute('role','img');e.setAttribute('aria-label',label);return e}
var acct=d.querySelector('#account h2'),isInbox=acct&&/Send/.test(acct.textContent);
var key=isInbox?'inbox':'claude',ills=[];
root.classList.add('ill-on');
d.querySelectorAll('#works .wk').forEach(function(li,i){
 var h=li.querySelector('.ill');h.innerHTML=W[key][i];h.setAttribute('role','img');h.setAttribute('aria-label','Step '+(i+1)+' illustration');ills.push(h);
 if(i==3){var s=d.createElement('span');s.className='stoplbl';s.textContent=isInbox?'The agent stops here':'Claude stops here';li.insertBefore(s,li.firstChild)}
});
d.querySelectorAll('#how .steps li').forEach(function(li,i){
 var e=mk(S[key][i],['Shared folder with files arriving','Test report ticking to passed','Settings with the switch turning on'][i]);
 li.insertBefore(e,li.firstChild);ills.push(e);
});
var acc=d.querySelector('#account .acc');
if(acc){
 var wrap=d.createElement('div');wrap.className='acc2';
 acc.parentNode.insertBefore(wrap,acc);wrap.appendChild(acc);var e;
 var lockI='<svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><rect x="1.5" y="7" width="11" height="8" rx="2" fill="none" stroke="#1F7A4D" stroke-width="1.6"/><path d="M4 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="#1F7A4D" stroke-width="1.6"/></svg>';
 var tk='<span style="color:#1F7A4D;display:flex"><svg width="14" height="14" viewBox="0 0 12 12"><path d="M2.5 6.4l2.4 2.4 4.6-5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
 if(isInbox) e=mk(win('Drafts only','<div class="isafe"><div class="iln">'+tk+'The agent writes drafts</div><div class="iln">'+tk+'The workflow has no Send step</div><div class="iln">'+person+'A person presses Send</div></div>'),'Drafts only: the workflow has no Send step');
 else e=mk(win('Screen share','<div class="iscr"><div class="itb"></div><span class="ibl" style="top:28px;width:90px"></span><span class="ibl" style="top:42px;width:140px"></span><span class="ibl" style="top:56px;width:60px"></span><span class="ibtn">Click</span><svg class="icur" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2l9 5-4 1.2L6.6 12z" fill="#14171F" stroke="#fff" stroke-width="1"/></svg></div><div class="ilock">'+lockI+'<span><b>You click &middot; I guide.</b> No passwords shared.</span></div>'),'Screen share: you click, I guide. No passwords shared.');
 wrap.appendChild(e);ills.push(e);
}
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(rm||!('IntersectionObserver' in window)){root.classList.remove('ill-on');return}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('go');io.unobserve(x.target)}})},{threshold:.35});
ills.forEach(function(e){io.observe(e)});
})();
