// my.YellowDolphins consent page (/app/consent), moved out of the Webflow footer on 14 Dec 2026 (v0.84.15, no night closure).
(function(){
if(window.top!==window.self){document.documentElement.style.display='none';try{window.top.location=window.self.location.href}catch(_){}return}
var VER='v0.84.15',HOOK='/api/cp',TK='yd-cn-t',LOGO='https://cdn.prod.website-files.com/6b12e5defe3a71ad01b8d775/6b12e5defe3a71ad01b8d7a5_logo-black.svg';
function e(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
var css="html,body{margin:0;background:#F4F5F7}#yd-cn{min-height:100vh;display:flex;justify-content:center;padding:28px 16px 40px;box-sizing:border-box;font-family:'Open Sans',Arial,sans-serif;color:#141414}#yd-cn *{box-sizing:border-box}"+
".cn-card{width:100%;max-width:600px;background:#fff;border:1px solid #E3E6EB;border-radius:16px;overflow:hidden;align-self:flex-start}.cn-top{background:#FEC800;padding:24px 24px 22px}.cn-kick{margin:0;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#141414}"+
".cn-h1{margin:8px 0 0;font-family:'Bebas Neue',Arial,sans-serif;font-weight:400;font-size:44px;line-height:1;color:#141414}.cn-body{padding:22px 24px 26px;display:grid;gap:16px}.cn-p{margin:0;font-size:16px;line-height:26px;color:#333}"+
".cn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.cn-th{position:relative;aspect-ratio:4/3;border-radius:10px;background:#DDE3EC;overflow:hidden;border:0;padding:0;font:inherit;cursor:default}.cn-th img,.cn-th video{display:block;width:100%;height:100%;object-fit:cover;background:#000}"+
".cn-th.v{cursor:pointer}.cn-th .pl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#fff;background:linear-gradient(135deg,#1D335B,#0A6FA3);font-size:13px;font-weight:700}.cn-th .pl b{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:18px}"+
".cn-th .ld{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;color:#5B6577;padding:8px;text-align:center}.cn-zoom{position:fixed;inset:0;background:rgba(20,20,20,.85);display:flex;align-items:center;justify-content:center;padding:16px;z-index:50;cursor:zoom-out}.cn-zoom img{max-width:100%;max-height:100%;border-radius:8px}"+
".cn-note{background:#F4F5F7;border-radius:12px;padding:14px 16px;font-size:15px;line-height:24px}.cn-note dl{display:grid;grid-template-columns:auto 1fr;gap:2px 12px;margin:0}.cn-note dt{font-weight:700}.cn-note dd{margin:0;overflow-wrap:anywhere}"+
".cn-tl{font-weight:700;font-size:14px;margin:0 0 6px}div.cn-terms{height:260px;overflow-y:auto;overscroll-behavior:contain}div.cn-terms:focus{outline:3px solid #0A6FA3;outline-offset:2px}.cn-terms h2{margin:0 0 10px;font-size:14px;line-height:20px;letter-spacing:.02em}.cn-terms h3{margin:14px 0 4px;font-size:14px;line-height:20px}.cn-terms p{margin:0 0 8px}.cn-terms a{color:#0A6FA3}.cn-terms .tv{margin:12px 0 0;font-size:12px;color:#5B6577}.cn-terms{width:100%;height:190px;resize:none;border:1px solid #7A8699;border-radius:10px;padding:12px 14px;font:14px/22px 'Open Sans',Arial,sans-serif;color:#333;background:#FAFBFC}"+
".cn-row{display:flex;gap:10px;flex-wrap:wrap}.cn-btn{flex:1 1 200px;display:flex;align-items:center;justify-content:center;text-align:center;min-height:48px;padding:0 22px;border-radius:999px;border:0;font:700 14px 'Open Sans',Arial,sans-serif;cursor:pointer}.cn-ok{background:#1E6B3A;color:#fff}.cn-no{background:#fff;color:#B42318;border:1px solid #E3E6EB}.cn-btn:disabled{opacity:.6;cursor:default}"+
".cn-al{display:none;margin:0;padding:10px 12px;border-radius:10px;background:#FDE8E6;color:#B42318;font-size:14px;font-weight:600}.cn-al.on{display:block}.cn-small{margin:0;font-size:13px;line-height:20px;color:#5B6577}"+
".cn-done{padding:44px 26px 34px;text-align:center}.cn-ic{width:68px;height:68px;border-radius:50%;margin:0 auto 16px;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700}.cn-ic.g{background:#E5F3EA;color:#1E6B3A}.cn-ic.r{background:#FDE8E6;color:#B42318}.cn-ic.n{background:#F4F5F7;color:#5B6577}"+
".cn-done .cn-h1{color:#1D335B;margin:0 0 10px}.cn-done .cn-p{color:#3A4352}.cn-pw{margin:0;padding:16px 24px 20px;border-top:1px solid #E3E6EB;text-align:center;font-size:12px;color:#5B6577}.cn-pw a{color:#0A6FA3}.cn-pw img{display:block;margin:0 auto 8px;width:32px;height:32px}"+
"@media(max-width:480px){.cn-h1{font-size:38px}.cn-top,.cn-body{padding-left:18px;padding-right:18px}.cn-grid{grid-template-columns:repeat(2,1fr)}}";
css+='.cn-btn:active{filter:brightness(.88)}.cn-btn[disabled]{background:#E3E6EB;border-color:#E3E6EB;color:#5B6577;cursor:default;filter:none}:focus-visible{outline:3px solid #0A6FA3;outline-offset:2px}';var st=e('style');st.textContent=css;document.head.append(st);
var R=document.getElementById('yd-app');if(!R){R=e('div');R.id='yd-app';document.body.insertBefore(R,document.body.firstChild)}
var W=e('div');W.id='yd-cn';R.replaceChildren(W);
// closed hours, as on the sign-in page
var CLO=0;function amsP(d){var o={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(d).forEach(function(p){o[p.type]=+p.value});return o}
function isClosed(){return false}
var TM=/^#?([a-fA-F0-9]{64})/.exec(location.hash||''),T=TM?TM[1].toLowerCase():'';if(/^[a-f0-9]{64}$/.test(T)){try{sessionStorage.setItem(TK,T)}catch(_){}}else{try{T=sessionStorage.getItem(TK)||''}catch(_){T=''}}
try{if(location.hash||location.search)history.replaceState(null,'','/app/consent')}catch(_){}
var L='en',X={
 en:{t:'Consent · my.YellowDolphins',kick:function(c){return c+' asks for your consent'},h:'May we use your photo?',hv:'May we use your video?',hi:function(n){return n?'Hi '+n+',':'Hi,'},
  intro:function(c){return c+' would like to use images in which you appear:'},for_:'For',where:'Where',long:'How long',until:'Until you withdraw it',terms:'Consent for the use of images',ok:'Approve',no:'Decline',
  small:function(c){return 'Your choice, the time and your IP address are saved as proof for '+c+(/\.$/.test(c)?'':'.')+' You receive a confirmation by email.'},play:'Tap to play',loading:'Loading…',fail:'Could not load this file.',
  wait:'Saving…',err:'Saving failed. Check your connection and try again.',
  tyA:function(n){return 'Thank you'+(n?', '+n:'')},tyD:'Your answer is saved',
  savedA:function(c,w){return 'Your consent is saved'+(w?' on '+w:'')+'. '+c+' receives a copy, and you get a confirmation by email.'},
  savedD:function(c,w){return 'You declined'+(w?' on '+w:'')+'. '+c+' will not use these images. You get a confirmation by email.'},
  already:'You already answered this request.',goneH:'This link no longer works',goneP:'The request was cancelled or has expired. Questions? Contact the company that sent you the email.',
  badH:'Something is missing',badP:'Open the link from the email again. If that does not work, contact the company that sent you the email.',errH:'Something went wrong',errP:'We could not load this page right now. Try again in a few minutes.',
  slowP:'That was a lot of tries in a short time. Wait a minute and try again.',closedH:'Closed for prep',closedP:'This page is available again from 6:00 (Amsterdam time). Your link keeps working until then.',
  pw:'Proudly powered by'},
 nl:{t:'Toestemming · my.YellowDolphins',kick:function(c){return c+' vraagt je toestemming'},h:'Mogen we je foto gebruiken?',hv:'Mogen we je video gebruiken?',hi:function(n){return n?'Hoi '+n+',':'Hoi,'},
  intro:function(c){return c+' wil graag beeldmateriaal gebruiken waarop jij te zien bent:'},for_:'Voor',where:'Waar',long:'Hoe lang',until:'Tot je het intrekt',terms:'Toestemming voor het gebruik van beeldmateriaal',ok:'Toestemming geven',no:'Afwijzen',
  small:function(c){return 'Je keuze, het tijdstip en je IP-adres worden als bewijs bewaard voor '+c+(/\.$/.test(c)?'':'.')+' Je krijgt een bevestiging per e-mail.'},play:'Tik om af te spelen',loading:'Laden…',fail:'Dit bestand kon niet worden geladen.',
  wait:'Opslaan…',err:'Opslaan is mislukt. Controleer je verbinding en probeer het opnieuw.',
  tyA:function(n){return 'Dank je'+(n?' wel, '+n:' wel')},tyD:'Je antwoord is opgeslagen',
  savedA:function(c,w){return 'Je toestemming is opgeslagen'+(w?' op '+w:'')+'. '+c+' krijgt een kopie en jij krijgt een bevestiging per e-mail.'},
  savedD:function(c,w){return 'Je hebt de aanvraag afgewezen'+(w?' op '+w:'')+'. '+c+' gebruikt deze beelden niet. Je krijgt een bevestiging per e-mail.'},
  already:'Je hebt deze aanvraag al beantwoord.',goneH:'Deze link werkt niet meer',goneP:'De aanvraag is ingetrokken of verlopen. Vragen? Neem contact op met het bedrijf dat je de e-mail stuurde.',
  badH:'Er ontbreekt iets',badP:'Open de link uit de e-mail opnieuw. Werkt dat niet, neem dan contact op met het bedrijf dat je de e-mail stuurde.',errH:'Er ging iets mis',errP:'We konden deze pagina nu niet laden. Probeer het over een paar minuten opnieuw.',
  slowP:'Dat waren veel pogingen in korte tijd. Wacht een minuut en probeer het opnieuw.',closedH:'Even gesloten',closedP:'Deze pagina is vanaf 6:00 uur weer beschikbaar. Je link blijft tot die tijd werken.',
  pw:'Proudly powered by'}};
function tx(){return X[L]||X.en}
var TERMS={
 en:function(c){return 'I give '+c+' permission to use the photos and videos shown on this page, in which I can be recognized, for the purpose and in the places listed above.\n\nI am 18 or older.\n\nThis consent applies until I withdraw it. To withdraw it, I contact '+c+'. Withdrawing does not affect use that took place before.\n\n'+c+' is responsible for the use of these images. YellowDolphins Agency B.V. records this consent on behalf of '+c+' and stores my choice, the time, my IP address and my browser as proof.'},
 nl:function(c){return 'Ik geef '+c+' toestemming om de foto’s en video’s op deze pagina, waarop ik herkenbaar ben, te gebruiken voor het doel en op de plekken die hierboven staan.\n\nIk ben 18 jaar of ouder.\n\nDeze toestemming geldt tot ik haar intrek. Intrekken doe ik door contact op te nemen met '+c+'. Intrekken heeft geen gevolgen voor gebruik dat al heeft plaatsgevonden.\n\n'+c+' is verantwoordelijk voor het gebruik van deze beelden. YellowDolphins Agency B.V. legt deze toestemming vast namens '+c+' en bewaart mijn keuze, het tijdstip, mijn IP-adres en mijn browser als bewijs.'}};
function post(b){b.t=T;return fetch(HOOK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)})}
function pj(r){return r.text().then(function(t){var j={};try{j=JSON.parse(t)}catch(_){}j._st=r.status;return j})}
function shell(){var c=e('div','cn-card');W.replaceChildren(c);return c}
function pw(c){var p=e('p','cn-pw'),i=e('img'),a=e('a',null,'Cooked up by YellowDolphins, the B2B marketing kitchen.');i.src=LOGO;i.alt='';i.width=32;i.height=32;a.href='https://yellowdolphins.io/?utm_source=myyld&utm_medium=web&utm_campaign=myyld_consent_page&utm_content=footer_credit';a.target='_blank';a.rel='noopener';p.append(i,a);c.append(p)}
function msg(ic,cls,h,p){var c=shell(),d=e('div','cn-done');d.append(e('div','cn-ic '+cls,ic),e('h1','cn-h1',h),e('p','cn-p',p));c.append(d);pw(c);document.title=tx().t}
function nlang(){var n=(navigator.language||'').toLowerCase();return n.indexOf('nl')==0?'nl':'en'}
function when(s){var d=new Date(s);if(!s||isNaN(d))return'';try{return d.toLocaleString(L=='nl'?'nl-NL':'en-US',{timeZone:'Europe/Amsterdam',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})}catch(_){return d.toLocaleString()}}
function closed(){L=L||nlang();msg('⏸','n',tx().closedH,tx().closedP);setInterval(function(){if(!isClosed())location.reload()},60000)}
function fail(j){var s=j&&j._st,r=j&&j.reason;if(s==503&&r=='closed'){closed();return}if(r=='gone'||s==404)msg('!','n',tx().goneH,tx().goneP);else if(s==429)msg('!','n',tx().errH,tx().slowP);else if(r=='bad'||s==400)msg('!','n',tx().badH,tx().badP);else msg('!','n',tx().errH,tx().errP)}
function media(slot,f){var th=e(f.v?'button':'div','cn-th'+(f.v?' v':''));slot.append(th);
 function load(){var ld=e('div','ld',tx().loading);th.replaceChildren(ld);return post({a:'cpm',f:f.i}).then(function(r){if(!r.ok)throw r.status;var ct=r.headers.get('Content-Type')||'';if(!/^(image|video)\//.test(ct))throw 'type';return r.blob()}).then(function(b){var u=URL.createObjectURL(b);return u}).catch(function(){ld.textContent=tx().fail;return null})}
 if(f.v){th.type='button';var pl=e('div','pl');pl.append(e('b',null,'▶'),e('span',null,tx().play));th.append(pl);th.onclick=function(){th.onclick=null;th.disabled=true;load().then(function(u){if(!u)return;var v=e('video');v.src=u;v.controls=true;v.playsInline=true;v.autoplay=true;th.replaceChildren(v);th.disabled=false})}}
 else load().then(function(u){if(!u)return;var i=e('img');i.src=u;i.alt='';th.replaceChildren(i);th.style.cursor='zoom-in';th.onclick=function(){var z=e('div','cn-zoom'),zi=e('img');zi.src=u;zi.alt='';z.append(zi);z.setAttribute('role','dialog');z.tabIndex=-1;function cz(){z.remove();document.removeEventListener('keydown',kz);th.focus()}function kz(ev){if(ev.key=='Escape')cz()}z.onclick=cz;document.addEventListener('keydown',kz);R.append(z);z.focus()}})}
function done(st,co,fn,at,again){var a=st=='approved';msg(a?'✓':'✕',a?'g':'r',a?tx().tyA(fn):tx().tyD,(again?tx().already+' ':'')+(a?tx().savedA(co,at):tx().savedD(co,at)))}
function terms2(t,tv){var d=e('div','cn-terms');d.tabIndex=0;d.setAttribute('role','region');d.setAttribute('aria-labelledby','cn-tl');
 String(t).split(/\n|\\n/).forEach(function(ln){ln=ln.trim();if(!ln)return;if(/^# /.test(ln)){d.append(e('h2',null,ln.slice(2)));return}if(/^## /.test(ln)){d.append(e('h3',null,ln.slice(3)));return}var p=e('p'),re=/\[\[([^|\]]*)\|([^\]]*)\]\]/g,i=0,m;while((m=re.exec(ln))){p.append(document.createTextNode(ln.slice(i,m.index)));if(/^https:\/\/[^\s"<>]+$/.test(m[2])){var a=e('a',null,m[1]);a.href=m[2];a.target='_blank';a.rel='noopener noreferrer';p.append(a)}else p.append(document.createTextNode(m[1]));i=re.lastIndex}p.append(document.createTextNode(ln.slice(i)));d.append(p)});
 if(tv)d.append(e('p','tv','('+tv+')'));return d}
function page(j){L=j.l=='nl'?'nl':'en';document.title=tx().t;document.documentElement.lang=L;var co=String(j.co||'').trim()||'The company',fn=String(j.fn||'').trim(),F=Array.isArray(j.f)?j.f.filter(function(x){return x&&/^[A-Za-z0-9_-]{10,80}$/.test(x.i||'')}):[];
 if(j.st=='approved'||j.st=='declined'){done(j.st,co,fn,when(j.da),true);return}
 var allV=F.length&&F.every(function(x){return x.v});
 var c=shell(),top=e('div','cn-top');top.append(e('p','cn-kick',tx().kick(co)),e('h1','cn-h1',allV?tx().hv:tx().h));c.append(top);
 var b=e('div','cn-body'),p=e('p','cn-p');p.append(document.createTextNode(tx().hi(fn)),e('br'),document.createTextNode(tx().intro(co)+' '));if(j.d){var q=e('i',null,'“'+j.d+'”');p.append(q)}b.append(p);
 var g=e('div','cn-grid');F.forEach(function(f){media(g,f)});b.append(g);
 var nt=e('div','cn-note'),dl=e('dl');[[tx().for_,j.m],[tx().where,j.u],[tx().long,tx().until]].forEach(function(r){if(!r[1])return;dl.append(e('dt',null,r[0]+':'),e('dd',null,r[1]))});nt.append(dl);b.append(nt);
 var tw=e('div');if(j.tx){tw.append(e('p','cn-tl',tx().terms),terms2(j.tx,j.tv));tw.firstChild.id='cn-tl'}else{var tl=e('label','cn-tl',tx().terms),ta=e('textarea','cn-terms');ta.id='cn-terms';tl.htmlFor='cn-terms';ta.readOnly=true;ta.value=TERMS[L](co)+(j.tv?'\n\n('+j.tv+')':'');tw.append(tl,ta)}b.append(tw);
 var al=e('p','cn-al');al.setAttribute('role','alert');var row=e('div','cn-row'),ok=e('button','cn-btn cn-ok',tx().ok),no=e('button','cn-btn cn-no',tx().no);ok.type=no.type='button';row.append(ok,no);b.append(al,row,e('p','cn-small',tx().small(co)));c.append(b);pw(c);
 function go(d,btn){if(ok.disabled)return;ok.disabled=no.disabled=true;var o=btn.textContent;btn.textContent=tx().wait;al.classList.remove('on');
  post({a:'cpd',d:d}).then(pj).then(function(r){if(r.ok&&(r.st=='approved'||r.st=='declined')){done(r.st,co,fn,r.already?'':(r.at||when(new Date().toISOString())),!!r.already);return}if(r._st==404||r._st==503||r.reason=='gone'){fail(r);return}throw 1})
   .catch(function(){ok.disabled=no.disabled=false;btn.textContent=o;al.textContent=tx().err;al.classList.add('on')})}
 ok.onclick=function(){go('a',ok)};no.onclick=function(){go('d',no)}}
L=nlang();
if(!/^[a-f0-9]{64}$/.test(T)){fail({_st:400,reason:'bad'});return}
W.append(e('p','cn-small',tx().loading));
post({a:'cpg'}).then(pj).then(function(j){if(j.ok)page(j);else fail(j)}).catch(function(){fail({})});
})();
