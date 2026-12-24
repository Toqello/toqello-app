// Toqello review page (public, link with a token). Footer script of Webflow page /app/review. No bundle, no session.
(function(){
if(window.top!==window.self){document.documentElement.style.display='none';try{window.top.location=window.self.location.href}catch(_){}return}
var HOOK='/api/rv',LOGO='https://img.toqello.com/s/brand/logo-light.svg',LOGOD='https://img.toqello.com/s/brand/logo-dark.svg';
function e(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
var css=":root{--bg:#F4F5F7;--card:#fff;--ink:#141414;--mut:#5B6577;--line:#E3E6EB;--navy:#1D335B;--link:#0A6FA3;--head:#1D335B}"+
"@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#0D1726;--card:#152238;--ink:#EEF2F7;--mut:#9DA9BB;--line:#26354C;--link:#6CC4F0;--head:#E6EDF7}}:root[data-theme=dark]{--bg:#0D1726;--card:#152238;--ink:#EEF2F7;--mut:#9DA9BB;--line:#26354C;--link:#6CC4F0;--head:#E6EDF7}"+
"html,body{margin:0;background:var(--bg)}#yd-rv{min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:28px 16px 40px;box-sizing:border-box;font-family:'Open Sans',Arial,sans-serif;color:var(--ink)}#yd-rv *{box-sizing:border-box}"+
".rv-logo{display:block;height:40px;width:auto;margin:4px auto 22px}.rv-logo.d{display:none}@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .rv-logo.l{display:none}:root:not([data-theme=light]) .rv-logo.d{display:block}}:root[data-theme=dark] .rv-logo.l{display:none}:root[data-theme=dark] .rv-logo.d{display:block}"+
".rv-card{width:100%;max-width:720px;background:var(--card);border-radius:16px;overflow:hidden;box-shadow:0 1px 2px rgba(20,20,20,.06),0 0 0 1px var(--line)}.rv-top{background:#1D335B;color:#fff;padding:22px 24px}.rv-kick{margin:0;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#FEC800}"+
".rv-h1{margin:8px 0 0;font-family:'Bebas Neue',Arial,sans-serif;font-weight:400;font-size:40px;line-height:1.02;overflow-wrap:anywhere}.rv-body{padding:22px 24px 26px;display:grid;gap:18px}.rv-img{width:100%;max-width:420px;border-radius:12px;display:block}"+
".rv-txt{white-space:pre-wrap;overflow-wrap:anywhere;font-size:16px;line-height:26px;margin:0;padding:16px 18px;border-radius:12px;background:var(--bg)}.rv-mut{margin:0;font-size:14px;line-height:21px;color:var(--mut)}"+
".rv-f{display:flex;flex-direction:column;gap:6px}.rv-f label{font-weight:700;font-size:14px}.rv-in{width:100%;font:15px/22px 'Open Sans',Arial,sans-serif;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px}textarea.rv-in{min-height:96px;resize:vertical}"+
".rv-acts{display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding-top:18px;border-top:1px solid var(--line)}.rv-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 24px;border-radius:999px;border:0;font:700 15px 'Open Sans',Arial,sans-serif;cursor:pointer}"+
".rv-yes{background:#FEC800;color:#141414}.rv-note{background:transparent;color:var(--head);box-shadow:inset 0 0 0 1.5px var(--head)}.rv-btn:disabled{opacity:.55;cursor:default}:focus-visible{outline:3px solid #0A6FA3;outline-offset:2px}"+
".rv-foot{max-width:720px;width:100%;margin:18px 0 0;font-size:13px;line-height:20px;color:var(--mut);text-align:center}.rv-foot a{color:var(--link)}.rv-done{font-size:16px;line-height:25px;margin:0}.rv-who{margin:8px 0 0;font-size:15px;line-height:22px;color:#fff}.rv-cta{max-width:720px;width:100%;box-sizing:border-box;margin:18px 0 0;padding:18px 24px;border-radius:16px;background:var(--card);box-shadow:0 0 0 1px var(--line);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}.rv-cta b{font-size:16px;color:var(--head)}.rv-try{background:transparent;color:var(--head);box-shadow:inset 0 0 0 1.5px var(--head);text-decoration:none}";
var st=e('style');st.textContent=css;document.head.append(st);
var R=document.getElementById('yd-app');if(!R){R=e('div');R.id='yd-app';document.body.insertBefore(R,document.body.firstChild)}
var W=e('div');W.id='yd-rv';R.replaceChildren(W);
function logo(){[['l',LOGO],['d',LOGOD]].forEach(function(x){var i=e('img','rv-logo '+x[0]);i.src=x[1];i.alt=x[0]=='l'?'Toqello':'';if(x[0]=='d')i.setAttribute('aria-hidden','true');W.append(i)})}
function foot(cta){if(cta){var tr=e('div','rv-cta');tr.append(e('b',null,'Want this for your own team?'));var ta=e('a','rv-btn rv-try','Start a free trial');ta.href='https://toqello.com/?utm_source=share-link&utm_medium=app&utm_campaign=review';ta.target='_blank';ta.rel='noopener';tr.append(ta);W.append(tr)}var f=e('p','rv-foot');f.append('Shared with you through Toqello. Nothing goes out without the team\u2019s own yes. ');var a=e('a',null,'Privacy notice');a.href='/legal/privacy-notice';f.append(a);W.append(f)}
function card(k,h){var c=e('section','rv-card'),t=e('div','rv-top');t.append(e('p','rv-kick',k),e('h1','rv-h1',h));c.append(t);var b=e('div','rv-body');c.append(b);W.append(c);return b}
function stop(h,p){W.replaceChildren();logo();var b=card('Shared draft',h);b.append(e('p','rv-done',p));foot()}
var tk=(new URLSearchParams(location.search).get('t')||'');try{if(tk)history.replaceState(null,'',location.pathname)}catch(_){}
if(!/^[A-Za-z0-9_-]{32}$/.test(tk)){stop('This link does not work','Ask the person who shared it for a new link.');return}
function call(o){o.t=tk;return fetch(HOOK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o),credentials:'omit'}).then(function(r){return r.json().then(function(j){if(!r.ok||!j.ok)throw j&&j.reason||r.status;return j})})}
logo();var wait=e('p','rv-mut','Getting the draft\u2026');W.append(wait);
call({a:'get'}).then(function(d){W.replaceChildren();logo();
 var FN={post:'post',blog:'blog',case:'customer case',paper:'paper'},fn=FN[d.f]||'draft';
 var b=card('For your read',d.t||'A draft');
 b.parentNode.querySelector('.rv-top').append(e('p','rv-who',(d.co||'A team')+' shares this draft '+fn+' with you.'));
 b.append(e('p','rv-mut','Read it as it would go out. Say it looks good, or leave a short note.'),e('p','rv-mut','The team sees your answer next to the draft.'));
 if(d.img&&/^https:\/\//.test(d.img)){var im=e('img','rv-img');im.src=d.img;im.alt='';b.append(im)}
 b.append(e('p','rv-txt',d.b||''));
 var f1=e('div','rv-f'),l1=e('label',null,'Your name (optional)'),nm=e('input','rv-in');nm.id='rv-nm';l1.htmlFor='rv-nm';nm.maxLength=60;nm.autocomplete='name';f1.append(l1,nm);
 var f2=e('div','rv-f'),l2=e('label',null,'Note (optional with a yes)'),nt=e('textarea','rv-in');nt.id='rv-nt';l2.htmlFor='rv-nt';nt.maxLength=1000;f2.append(l2,nt);b.append(f1,f2);
 var a=e('div','rv-acts'),y=e('button','rv-btn rv-yes','Looks good'),n=e('button','rv-btn rv-note','Send note');y.type=n.type='button';a.append(y,n);b.append(a);
 var exp=new Date(d.exp);if(!isNaN(exp))b.append(e('p','rv-mut','This link works until '+exp.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})+'.'));
 function say(k){if(k=='note'&&nt.value.trim().length<2){nt.focus();l2.textContent='Write a short note first';return}y.disabled=n.disabled=true;call({a:'say',d:k,n:nt.value,nm:nm.value}).then(function(){stop('Thank you',k=='yes'?'Your yes is with the team. They decide when it goes out.':'Your note is with the team. They will look at it before anything goes out.')}).catch(function(z){y.disabled=n.disabled=false;l2.textContent=z=='full'?'This link has had enough answers. Ask for a new one.':'That did not go through. Try again in a minute.'})}
 y.onclick=function(){say('yes')};n.onclick=function(){say('note')};foot(1)
}).catch(function(z){stop(z=='gone'?'This link has ended':'This did not load',z=='gone'?'The draft moved on, or the link is older than two weeks. Ask the person who shared it for a new link.':'Refresh the page in a minute.')});
})();
