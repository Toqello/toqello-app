// Toqello sign-in page (/app/login), moved out of the Webflow footer on 14 Dec 2026 (v0.84.15, no night closure).

(function(){
if(window.top!==window.self){document.documentElement.style.display='none';try{window.top.location=window.self.location.href}catch(_){}return}
var CLO=0;function amsP(d){var o={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(d).forEach(function(p){o[p.type]=+p.value});return o}
function isClosed(){return false}
function openAt(){var n=new Date(),p=amsP(n),t=Date.UTC(p.year,p.month-1,p.day,6,0),q;for(var i=0;i<2;i++){q=amsP(new Date(t));t+=((6-q.hour)*60-q.minute)*60000}return new Date(t)}
function showClosed(){if(CLO)return;CLO=1;var o=document.getElementById('yd-oops');if(o)o.remove();var st=document.createElement('style');st.textContent="#yd-closed{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:32px 16px;box-sizing:border-box;background:#F4F5F7;font-family:'Open Sans',Arial,sans-serif;color:#141414;z-index:10000;overflow:auto}#yd-closed .yc-card{width:100%;max-width:560px;background:#fff;border:1px solid #E3E6EB;border-radius:14px;overflow:hidden}#yd-closed .yc-body{padding:32px 28px}#yd-closed .yc-kick{margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#A34F10}#yd-closed h1{margin:0 0 10px;font-family:'Bebas Neue',Arial,sans-serif;font-weight:400;font-size:46px;line-height:1;color:#1D335B}#yd-closed p.yc-t{margin:0 0 14px;font-size:16px;line-height:26px;color:#3A4352}#yd-closed p.yc-o{margin:0;font-size:15px;line-height:24px;font-weight:700;color:#141414}@media(max-width:480px){#yd-closed .yc-body{padding:26px 20px}#yd-closed h1{font-size:38px}}";document.head.append(st);
var d=document.createElement('div'),at=openAt(),loc='',w=document.createElement('div');d.id='yd-closed';d.setAttribute('role','alert');
try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone;if(tz&&tz!='Europe/Amsterdam'){var l=at.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});if(l!='06:00'&&l!='6:00')loc=', that’s '+l+' your time'}}catch(_){}
w.className='yc-card';w.innerHTML='<div class="yc-body"><p class="yc-kick">Closed · kitchen</p><h1>Closed for prep</h1><p class="yc-t">Our kitchen closes between midnight and 6:00 (Amsterdam time). That’s when we prep: fresh numbers and synced files for your day.</p><p class="yc-o"></p></div>';
w.querySelector('.yc-o').textContent='We open again at 6:00'+loc+'.';d.append(w);document.body.append(d);document.title='Closed for prep · Toqello';
setInterval(function(){if(!isClosed())location.reload()},60000)}
function cl503(r){if(r.status!=503)return Promise.resolve(r);return r.clone().text().then(function(t){var j={};try{j=JSON.parse(t)}catch(_){}if(j.reason=='closed'){showClosed();return new Promise(function(){})}return r})}
var VER='v0.99.1',HOOK='/api/a',SK='yd-app-s',SITEKEY='0x4AAAAAAGcVYmf85LHD7lPh',LOGO='https://cdn.prod.website-files.com/6b12e5defe3a71ad01b8d775/6b21b3966b81c35cfdf28600_toqello-logo-kleur-op-donker.svg';
function nx(){var n='';try{n=sessionStorage.getItem('yd-app-next')||'';sessionStorage.removeItem('yd-app-next')}catch(_){}return /^\/app\/(home|kitchen|results|regulars|files|assets|from-you|approve|requests|menu|company|team|me)(#[a-z][a-z-]{1,39})?$/.test(n)?n:'/app/home'}
try{if(/^[a-f0-9]{32}$/.test(sessionStorage.getItem(SK)||'')){location.replace(nx());return}}catch(_){}
var H=new URLSearchParams(location.hash.slice(1)),EM=(H.get('e')||'').split('?')[0].trim().toLowerCase().slice(0,120),PC='';
try{if(location.hash||location.search)history.replaceState(null,'','/app/login')}catch(_){}
var MSG='';try{MSG=sessionStorage.getItem('yd-app-msg')||'';sessionStorage.removeItem('yd-app-msg')}catch(_){}
var DK='yd-dev',DV='';try{DV=localStorage.getItem(DK)||''}catch(_){}if(!/^[a-f0-9]{32}$/.test(DV))DV='';
function dset(v){try{if(/^[a-f0-9]{32}$/.test(v||''))localStorage.setItem(DK,v);else localStorage.removeItem(DK)}catch(_){}DV=/^[a-f0-9]{32}$/.test(v||'')?v:''}
document.title='Sign in · Toqello';
function e(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
var R=document.getElementById('yd-app');if(!R){R=e('div');R.id='yd-app';document.body.insertBefore(R,document.body.firstChild)}
function post(b){return fetch(HOOK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(cl503).then(function(r){return r.text().then(function(t){try{return JSON.parse(t)}catch(_){return{}}})})}
var wrap=e('div','lg'),side=e('aside','lg-side'),img=e('img');img.src=LOGO;img.alt='Toqello';img.width=150;img.height=51;
var big=e('h2','lg-big','Your week is ready.');big.append(e('br'),e('span',null,'Three actions wait.'));
var ex=e('div','lg-ex'),exh=e('div','lg-exh');exh.append(e('p',null,'Monday, 08:30'),e('span',null,'Example'));
var exl=e('div','lg-exl');[['Call Brightwater back about backup','10 min','b'],['Approve Tom’s blog about the cloud','5 min','y'],['Answer one customer question','15 min','o']].forEach(function(x){var r=e('div','lg-exr '+x[2]);r.append(e('span',null,x[0]),e('b',null,x[1]));exl.append(r)});
ex.append(exh,e('p','lg-ext','Good morning. Three actions are ready. The first one takes ten minutes.'),exl);
var mid=e('div','lg-mid');mid.append(big,ex);ex.setAttribute('aria-hidden','true');
side.append(img,mid,e('p','lg-tag','More marketing. Same team.'));
var main=e('main','lg-main'),mc=e('div','lg-mc'),card=e('section','lg-card'),tsBox=e('div','ya-ts'),ft=e('footer','ya-foot'),nav=e('nav','ya-legal');nav.setAttribute('aria-label','Legal');
function lnk(t,h){var a=e('a',null,t);a.href=h;a.target='_blank';a.rel='noopener';a.style.color='var(--link,#0A6FA3)';return a}
var note=e('p');note.style.cssText='max-width:440px;width:100%;box-sizing:border-box;margin:16px 0 0;padding:12px 14px;border-radius:10px;background:var(--note-bg,#FFFFFF);border:1px solid var(--line,#E3E6EB);font-size:13px;line-height:20px;color:var(--note-ink,#3A4352)';
var nb=e('b',null,'Please note: ');nb.style.color='var(--ink,#141414)';
note.append(nb,'Toqello contains confidential information. You are responsible for keeping your sign-in details private. Suspect that someone is misusing your account? Let us know right away. Your use of Toqello falls under the ',lnk('Terms & Conditions','/legal/terms-conditions'),' agreed with your company. Read how we handle your personal data in our ',lnk('Privacy policy','/legal/privacy-policy'),'.');
[['Privacy policy','/legal/privacy-policy'],['Terms & Conditions','/legal/terms-conditions'],['Responsible disclosure','/legal/responsible-disclosure'],['Status','https://status.toqello.com/']].forEach(function(x){var l=e('a',null,x[0]);l.href=x[1];l.target='_blank';l.rel='noopener';nav.append(l)});
ft.append(nav,e('p',null,'Toqello · YellowDolphins Agency B.V., KVK 42213142 · © '+new Date().getFullYear()+' · '+VER));
mc.append(card,note,tsBox);main.append(e('div','lg-sp'),mc,ft);wrap.append(side,main);R.replaceChildren(wrap);
var TS='',TW=null,WAIT=[];
function tsInit(){if(window.turnstile){TW=turnstile.render(tsBox,{sitekey:SITEKEY,appearance:'interaction-only','refresh-expired':'auto',callback:function(t){TS=t;var w=WAIT;WAIT=[];w.forEach(function(f){f()})},'expired-callback':function(){TS=''},'error-callback':function(){TS=''}})}else setTimeout(tsInit,200)}tsInit();
function token(){return new Promise(function(ok,no){function take(){var t=TS;TS='';try{turnstile.reset(TW)}catch(_){}ok(t)}if(TS)take();else{WAIT.push(take);setTimeout(function(){no('t')},20000)}})}
var al;function say(t){al.textContent=t||'';al.classList.toggle('on',!!t)}
function field(lab,id,type,val){var w=e('div'),l=e('label','ya-l',lab);l.htmlFor=id;var i=e('input','ya-in');i.id=id;i.type=type;i.value=val||'';w.append(l,i);return{w:w,i:i}}
if(DV&&MSG=='You are signed out.'){post({a:'out',s:'00000000000000000000000000000000',d:DV}).catch(function(){});dset('')}
function devIn(){card.replaceChildren(e('h1','ya-h1','Welcome back'),e('p','ya-lead','Signing you in on this device…'));
 post({a:'dev',d:DV}).then(function(j){if(j&&j.ok&&/^[a-f0-9]{32}$/.test(j.s||'')){try{sessionStorage.setItem(SK,j.s)}catch(_){}dset(j.d);location.replace(nx())}else{dset('');stepEmail()}}).catch(function(){stepEmail()})}
function stepBack(){card.replaceChildren(e('h1','ya-h1','Welcome back'),e('p','ya-lead',MSG));MSG='';
 var row=e('div','ya-row'),b=e('button','ya-btn','Continue on this device'),n=e('button','ya-btn ya-lnk','Use another email');b.type=n.type='button';row.append(b,n);card.append(row);
 b.onclick=function(){devIn()};n.onclick=function(){stepEmail()};b.focus()}
var RE=/^[a-z0-9._%+-]{1,64}@[a-z0-9.-]{1,190}\.[a-z]{2,24}$/;
var CDK='yd-cd',CDT=null;function cdRead(){try{var c=JSON.parse(sessionStorage.getItem(CDK)||'null');return c&&c.e?c:null}catch(_){return null}}
function cdLeft(v){var c=cdRead();if(!c||c.e!=v)return 0;return Math.max(0,c.t+Math.min(c.n,5)*60000-Date.now())}
function cdHit(v){var c=cdRead();c=c&&c.e==v&&Date.now()-c.t<3600000?{e:v,n:c.n+1,t:Date.now()}:{e:v,n:1,t:Date.now()};try{sessionStorage.setItem(CDK,JSON.stringify(c))}catch(_){}}
function askCode(v){return token().then(function(t){return post({a:'code',e:v,t:t})}).then(function(j){if(!botMsg(j))cdHit(v);return j})}
function botMsg(j){return j&&(j.reason=='bot'||j.reason=='retry')}
function stepEmail(){card.replaceChildren(e('h1','ya-h1','Sign in'),e('p','ya-lead','Use your work email. We send you a six-digit code, so there is no password to remember.'));
 var f=field('Work email','ya-e','email',EM);f.i.autocomplete='email';f.i.maxLength=120;card.append(f.w);
 al=e('div','ya-al');al.setAttribute('role','alert');var row=e('div','ya-row'),b=e('button','ya-btn','Send me a code');b.type='button';row.append(b);var dm=e('p','ya-new','New to Toqello? '),da=e('a',null,'Book a demo');da.href='https://toqello.com/demo';da.target='_blank';da.rel='noopener';dm.append(da);card.append(al,row,dm);
 function go(){var v=f.i.value.trim().toLowerCase();if(!RE.test(v)){say('Enter a valid email address.');f.i.focus();return}
  if(cdLeft(v)>0){EM=v;stepCode('');return}b.disabled=true;b.textContent='Sending…';say('');askCode(v).then(function(j){b.disabled=false;b.textContent='Send me a code';if(botMsg(j)){say('We could not confirm you are human. Reload the page and try again.');return}EM=v;stepCode('')}).catch(function(){b.disabled=false;b.textContent='Send me a code';say('Sending failed. Check your connection, reload the page and try again.')})}
 b.onclick=go;f.i.addEventListener('keydown',function(ev){if(ev.key=='Enter')go()});if(MSG){say(MSG);MSG=''}f.i.focus()}
function stepCode(code){card.replaceChildren(e('h1','ya-h1','Check your inbox'),e('p','ya-lead','If '+EM+' has access to Toqello, we have sent you a six-digit code. It works for five minutes. Nothing after a minute? Check your spam folder.'));
 var f=field('Six-digit code','ya-c','text',code);f.i.className='ya-in ya-code';f.i.inputMode='numeric';f.i.autocomplete='one-time-code';f.i.maxLength=6;card.append(f.w);
 var rl=e('label'),cb=e('input'),rt=e('span');cb.type='checkbox';cb.id='ya-rd';cb.checked=!!DV;cb.style.cssText='width:20px;height:20px;margin:1px 0 0;flex:none;accent-color:var(--head,#1D335B)';rl.htmlFor='ya-rd';rl.style.cssText='display:flex;gap:10px;align-items:flex-start;margin:14px 0 4px;font-size:15px;line-height:22px;cursor:pointer';
 rt.append(e('b',null,'Remember this device for 30 days'),e('br'),e('span',null,"Only on a computer or phone you don't share."));rt.lastChild.style.cssText='font-size:13px;color:var(--mut,#5B6577)';rt.firstChild.style.fontWeight='600';rl.append(cb,rt);card.append(rl);
 al=e('div','ya-al');al.setAttribute('role','alert');var row=e('div','ya-row'),b=e('button','ya-btn','Sign in'),lr=e('div','ya-lr'),r=e('button','ya-btn ya-lnk','Send a new code'),n=e('button','ya-btn ya-lnk','Use another email');b.type=n.type=r.type='button';row.append(b);lr.append(r,n);card.append(al,row,lr);
 f.i.setAttribute('aria-describedby','ya-al');al.id='ya-al';f.i.addEventListener('input',function(){f.i.removeAttribute('aria-invalid')});
 function tick(){clearTimeout(CDT);var x=Math.ceil(cdLeft(EM)/1000);if(x>0){r.disabled=true;r.textContent='Send a new code ('+Math.floor(x/60)+':'+('0'+x%60).slice(-2)+')';CDT=setTimeout(tick,1000)}else{r.disabled=false;r.textContent='Send a new code'}}
 n.onclick=function(){clearTimeout(CDT);stepEmail()};r.onclick=function(){if(cdLeft(EM)>0)return;r.disabled=true;askCode(EM).then(function(j){say(botMsg(j)?'We could not confirm you are human. Reload the page and try again.':'If this address has access, a new code is on its way.')}).catch(function(){say('Sending failed. Try again.')}).then(tick)};tick();
 function go(){var v=f.i.value.replace(/\D/g,'');if(v.length!=6){say('Enter the six digits from the email.');f.i.focus();return}
  b.disabled=true;b.textContent='Checking…';say('');post({a:'verify',e:EM,code:v,rd:cb.checked?1:0}).then(function(j){b.disabled=false;b.textContent='Sign in';
   if(j&&j.ok&&/^[a-f0-9]{32}$/.test(j.s||'')){try{sessionStorage.setItem(SK,j.s)}catch(_){}dset(cb.checked?j.d:'');location.replace(nx())}
   else if(j&&j.reason=='wrong'){f.i.value='';f.i.setAttribute('aria-invalid','true');f.i.focus();say('That code is not correct. You have '+(+j.left||0)+((+j.left)==1?' try':' tries')+' left. Your work is safe.')}
   else if(j&&j.reason=='locked'){f.i.value='';say('Too many wrong codes. Request a new code, or try again tomorrow.')}
   else{f.i.value='';say('This code is no longer valid. Request a new one.')}
  }).catch(function(){b.disabled=false;b.textContent='Sign in';say('Checking failed. Check your connection and try again.')})}
 b.onclick=go;f.i.addEventListener('keydown',function(ev){if(ev.key=='Enter')go()});(code?b:f.i).focus()}
if(EM&&RE.test(EM)&&PC.length==6)stepCode(PC);else if(DV&&!MSG)devIn();else if(DV)stepBack();else stepEmail();
})();
