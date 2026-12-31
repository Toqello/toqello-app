window.YDU=function(H){var e=H.e,DK='yd-dev';
function css(){if(document.getElementById('ap-ucss'))return;var s=e('style');s.id='ap-ucss';s.textContent=".ap-uov{position:fixed;inset:0;z-index:70;background:rgba(10,15,25,.6);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}.ap-ubox{background:var(--d-card);border-radius:14px;padding:24px 22px;width:100%;max-width:420px;box-sizing:border-box;box-shadow:0 20px 50px rgba(10,15,25,.25)}.ap-ubox h2{font-family:var(--font-head);font-weight:400;font-size:30px;line-height:1.05;color:var(--navy);margin:0 0 8px;letter-spacing:.3px}.ap-ubox p{font-size:14px;line-height:21px;color:var(--d-ink2);margin:0 0 14px}.ap-uin{font:inherit;font-size:22px;letter-spacing:.3em;width:100%;box-sizing:border-box;border:1px solid var(--d-line);border-radius:10px;padding:10px 12px;margin:0 0 10px}.ap-uin:focus{outline:3px solid var(--focus);outline-offset:1px}.ap-umsg{font-size:13px;color:var(--d-kick);min-height:18px;margin:0 0 10px}.ap-urow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.ap-uk{background:none;border:0;font:inherit;font-size:13px;font-weight:600;color:var(--d-link);text-decoration:underline;cursor:pointer;min-height:40px;padding:0 6px}";document.head.append(s)}
function call(b){return H.post(Object.assign({s:H.S},b)).then(H.json).then(function(j){if(j._st==401||j.reason=='auth'){H.toLogin('Your session has ended. Sign in again.');throw 'auth'}return j})}
function btn(t,cls){var b=e('button',cls||'ap-btn',t);b.type='button';return b}
function confirm(){css();return new Promise(function(ok,no){
 var ov=e('div','ap-uov'),bx=e('div','ap-ubox'),last=document.activeElement;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',"Confirm it's you");ov.append(bx);document.body.append(ov);
 function close(v){document.removeEventListener('keydown',esc);ov.remove();try{last&&last.focus()}catch(_){}v?ok():no('cancel')}
 function esc(ev){if(ev.key=='Escape')close(0)}document.addEventListener('keydown',esc);
 function cancel(){var c=btn('Cancel','ap-uk');c.onclick=function(){close(0)};return c}
 function start(){bx.replaceChildren(e('h2',null,"Confirm it's you"),e('p',null,'Invoices and contracts get an extra lock. We email you a six-digit code, once per sign-in.'));
  var m=e('p','ap-umsg'),r=e('div','ap-urow'),b=btn('Email me a code');r.append(b,cancel());bx.append(m,r);b.focus();
  b.onclick=function(){b.disabled=true;b.textContent='Sending…';send(m,function(){b.disabled=false;b.textContent='Email me a code'})}}
 function send(m,undo){call({a:'up'}).then(function(j){if(j.ok)code('');else{undo();m.textContent='We could not send a code right now. Please try again in a few minutes.'}}).catch(function(z){if(z!='auth'){undo();m.textContent='Sending failed. Check your connection and try again.'}})}
 function code(msg){bx.replaceChildren(e('h2',null,'Check your inbox'),e('p',null,'We sent a six-digit code to your email. It works for five minutes.'));
  var i=e('input','ap-uin');i.inputMode='numeric';i.autocomplete='one-time-code';i.maxLength=6;i.setAttribute('aria-label','Six-digit code');
  var m=e('p','ap-umsg',msg),r=e('div','ap-urow'),b=btn('Confirm'),n=btn('Send a new code','ap-uk');r.append(b,n,cancel());bx.append(i,m,r);i.focus();
  n.onclick=function(){n.disabled=true;send(m,function(){});setTimeout(function(){n.disabled=false},20000)};
  function go(){var v=i.value.replace(/\D/g,'');if(v.length!=6){YDH.fe(i,'Enter the six digits from the email.');return}
   b.disabled=true;b.textContent='Checking…';call({a:'upv',code:v}).then(function(j){b.disabled=false;b.textContent='Confirm';
    if(j.ok){close(1);return}i.value='';
    m.textContent=j.reason=='wrong'?'That code is not correct. Try again.':j.reason=='locked'?'Too many wrong codes. Send a new code.':'This code is no longer valid. Send a new one.';i.focus()})
   .catch(function(z){b.disabled=false;b.textContent='Confirm';if(z!='auth')m.textContent='Checking failed. Check your connection and try again.'})}
  b.onclick=go;i.addEventListener('keydown',function(ev){if(ev.key=='Enter')go()})}
 start()})}
function land(cc){try{return cc?new Intl.DisplayNames(['en'],{type:'region'}).of(cc):''}catch(_){return ''}}
function ago(t){var d=Math.max(0,Math.floor(Date.now()/1000)-t);if(d<300)return 'active now';if(d<3600)return 'last active '+Math.round(d/60)+' minutes ago';if(d<86400){var h=Math.round(d/3600);return 'last active '+h+(h==1?' hour':' hours')+' ago'}var n=Math.round(d/86400);return 'last active '+n+(n==1?' day':' days')+' ago'}
function day(t){try{return new Date(t*1000).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}catch(_){return ''}}
function place(x){var l=land(x.cc);if(/^(NL|US|GB|PH|AE|CZ|DO|BS|MV)$/.test(x.cc||''))l='the '+l;return (x.ua||'A browser')+(l?' in '+l:'')}
function devRow(x,right){var r=e('div','ap-urow2'),t=e('div');t.append(e('div','ap-ulbl',place(x)),e('div','ap-muted',x.sub));r.append(t);if(right)r.append(right);return r}
function devCard(){var c=H.card(),has='';try{has=localStorage.getItem(DK)||''}catch(_){}
 if(!document.getElementById('ap-dcss')){var st=e('style');st.id='ap-dcss';st.textContent='.ap-urow2{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid var(--d-line)}.ap-urow2:first-child{border-top:0}.ap-urow2 button{white-space:nowrap;flex:none}.ap-ulbl{font-weight:700;color:var(--d-ink)}.ap-ulist{margin-top:8px}.ap-uh3{margin:20px 0 4px;font-size:16px;color:var(--d-ink)}';document.head.append(st)}
 c.append(e('h2','ap-h2','Where you are signed in'),e('p','ap-muted','Every browser where your account is open now. The country is where the sign-in came from. Sign out anything you don\u2019t recognize.'));
 var ls=e('div','ap-ulist');ls.append(e('p','ap-muted','Loading where you are signed in\u2026'));c.append(ls);
 var h3=e('h3','ap-uh3','Remembered devices'),dl=e('div','ap-ulist');c.append(h3,e('p','ap-muted',has?'This device is remembered, so you sign in without a code for 30 days.':'You can stay signed in on a device for 30 days. Tick the box when you enter your code.'),dl);
 var p=e('p','ap-muted','Used a shared computer, or lost a phone? Forget all remembered devices. You stay signed in here until you log out.');p.style.marginTop='8px';
 var m=e('p','ap-muted'),b=btn('Forget all devices','ap-btn ap-sm ap-ghost');b.style.marginTop='12px';c.append(p,b,m);
 function load(){if(!H.ncall){ls.replaceChildren();return}H.ncall({a:'sesl'}).then(function(j){if(!j||!j.ok)throw 0;ls.replaceChildren();dl.replaceChildren();
  (j.s||[]).forEach(function(x){x.sub=(x.me?'This browser, ':'')+ago(x.last)+(x.since?', signed in '+day(x.since):'');var o=null;if(!x.me){o=btn('Sign out','ap-btn ap-sm ap-ghost');o.onclick=function(){o.disabled=true;H.ncall({a:'sesx',id:x.id}).then(function(k){if(!k||!k.ok)throw 0;load()}).catch(function(){o.disabled=false;m.textContent='That did not work. Please try again in a minute.'})}}ls.append(devRow(x,o))});
  if(!(j.s||[]).length)ls.append(e('p','ap-muted','Only this browser.'));
  (j.d||[]).forEach(function(x){x.sub='Remembered since '+day(x.since)+', '+ago(x.last).replace('active now','used just now').replace('last active','last used');dl.append(devRow(x,null))});
 }).catch(function(z){if(z=='auth')return;ls.replaceChildren(e('p','ap-muted','The list could not be loaded. Try again in a minute.'))})}
 load();
 b.onclick=function(){b.disabled=true;call({a:'outall'}).then(function(j){if(!j.ok)throw 0;try{localStorage.removeItem(DK)}catch(_){}m.textContent='Done. Every device now asks for a code again.';load()}).catch(function(z){if(z!='auth')m.textContent='That did not work. Please try again in a few minutes.'}).then(function(){b.disabled=false})};
 return c}
return{confirm:confirm,devCard:devCard}};
