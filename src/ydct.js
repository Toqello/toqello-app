(function(){
// The three actions of the week on the counter. Without them (not switched on, or no answer) the page keeps what waits for a yes.
function css(){if(document.getElementById('yt-css'))return;var s=document.createElement('style');s.id='yt-css';
 s.textContent='.ap-ac{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:12px}.ap-ac>li{background:var(--d-card);box-shadow:var(--sh1);border-radius:14px;padding:16px 20px;display:grid;grid-template-columns:24px minmax(0,1fr) auto auto;gap:4px 16px;align-items:center;min-width:0}.ap-ac>li>svg{width:24px;height:24px;color:var(--d-ink)}.ap-ac b{display:block;font-size:16px;line-height:22px;overflow-wrap:anywhere}.ap-ac p{margin:2px 0 0;font-size:14px;line-height:20px;color:var(--d-mut);overflow-wrap:anywhere}.ap-acm{font-size:13px;color:var(--d-mut);white-space:nowrap}.ap-acl{grid-column:2/-1;display:flex;flex-wrap:wrap;gap:0 20px;align-items:center;font-size:14px;color:var(--d-mut)}.ap-acl button{min-height:44px;padding:0;border:0;background:none;font:inherit;font-weight:600;color:var(--d-link);cursor:pointer}.ap-acl button:hover{text-decoration:underline}.ap-acl button:focus-visible{outline:3px solid var(--focus);outline-offset:2px;border-radius:4px}.ap-acl button[aria-busy=true]{opacity:.6;cursor:progress}.ap-ac .ap-btn{flex:none;text-decoration:none}.ap-ac>li.off{box-shadow:none;background:transparent;border:1px solid var(--d-line)}.ap-ac>li.off b{font-weight:600}.ap-acw{margin:0 0 24px}.ap-acf{overflow:hidden}.ap-acf .ap-face{margin:0 0 0 16px}@media(max-width:560px){.ap-ac>li{grid-template-columns:24px minmax(0,1fr) auto;padding:16px}.ap-ac>li>.ap-btn{grid-column:2/-1;justify-self:start;margin-top:8px}.ap-acl{grid-column:2/-1}}';
 document.head.appendChild(s)}
var NW=['No','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'];
function num(n){return n>=0&&n<=10?NW[n].toLowerCase():String(n)}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
// "Three actions are ready. The first one takes ten minutes."
function lead(L){var o=L.filter(function(a){return a.s=='open'}),n=o.length;if(!n)return '';var m=+o[0].m||0;return cap(num(n))+(n==1?' action is':' actions are')+' '+(n<L.length?'left':'ready')+'.'+(m?' '+(n==1?'It':'The first one')+' takes '+num(m)+' minute'+(m==1?'':'s')+'.':'')}
function last(p){if(!p||!p.n)return '';var t=[];if(p.d)t.push(p.d+' done');if(p.m)t.push(p.m+' moved');return t.length?'Last week: '+t.join(', ')+'.':'Last week nothing was finished. This week is a fresh start.'}
var OC=[['conversation','We talked'],['meeting','We planned a meeting'],['none','No answer']];
window.YDCT=function(H){var e=H.e;
 function mount(box,on){css();var J=null,FIRST=1,ask='';
  function load(){return H.call({a:'ctl'}).then(function(j){if(!j||!j.ok||!j.on||!Array.isArray(j.l)||!j.l.length){on(0);return}J=j;draw()}).catch(function(){on(0)})}
  function go(a,d,o,b){if(b){if(b.getAttribute('aria-busy')=='true')return;b.setAttribute('aria-busy','true')}var q={a:'ctd',id:a.id,d:d};if(o)q.o=o;
   H.call(q).then(function(j){if(j&&j.ok&&j.l){J=j;ask='';draw(a.id);return}if(b)b.removeAttribute('aria-busy');if(j&&j.reason=='view')return;if(j&&j.reason=='state'){H.toast(['Already handled','Someone on your team was first. This is how it stands now.']);load();return}H.toast(['That did not work','Nothing changed. Try again in a moment.'])}).catch(function(){if(b)b.removeAttribute('aria-busy');H.toast(['That did not work','Nothing changed. Try again in a moment.'])})}
  function lk(t,l,f){var b=e('button',null,t);b.type='button';b.setAttribute('aria-label',t+': '+l);b.onclick=function(){f(b)};return b}
  function row(a,yel){var li=e('li',a.s=='open'?null:'off'),t=e('div'),s=a.s;li.dataset.id=a.id;t.append(e('b',null,a.t));
   li.append(H.ic(s=='done'?'approve':a.k=='call'?'phone':a.k=='approve'||a.k=='reply'?'approve':a.k=='post'?'post':a.k=='mail'?'mail':'actions'),t);
   if(s!='open'){t.append(e('p',null,s=='done'?'Done':s=='moved'?'Moved to Monday':'Skipped'));if(!H.view&&!a.au)li.append(e('span'),lkw(lk('Undo',a.t,function(b){go(a,'undo','',b)})));return li}
   if(a.y)t.append(e('p',null,a.y));li.append(e('span','ap-acm',a.m+' min'));
   var ext=/^https?:/.test(a.u||''),go1=e('a','ap-btn ap-sm'+(yel?'':' ap-ghost'),a.k=='approve'||a.k=='reply'?'Review':ext?'See company':'Start');go1.href=a.u||'/app/home';if(ext){go1.target='_blank';go1.rel='noopener noreferrer'}go1.setAttribute('aria-label',go1.textContent+': '+a.t);li.append(go1);
   var r=e('div','ap-acl');li.append(r);if(H.view){if(a.o)r.append('Taken by someone on the team');return li}
   if(ask==a.id){r.setAttribute('role','group');r.setAttribute('aria-label','How did it go?');r.append(e('span',null,'How did it go?'));OC.forEach(function(o){r.append(lk(o[1],a.t,function(b){go(a,'done',o[0],b)}))});r.append(lk('Cancel',a.t,function(){ask='';draw(a.id)}));return li}
   if(a.o==2)r.append(e('span',null,'A colleague is on it'));
   r.append(lk('Done',a.t,function(b){if(a.k=='call'){ask=a.id;draw(a.id)}else go(a,'done','',b)}),lk('Move to Monday',a.t,function(b){go(a,'move','',b)}),lk('Skip',a.t,function(b){go(a,'skip','',b)}));
   if(a.o!=2)r.append(lk(a.o==1?'Give it back':'I\u2019ll do it',a.t,function(b){go(a,'mine','',b)}));return li}
  function lkw(b){var r=e('div','ap-acl');r.style.gridColumn='auto';r.append(b);return r}
  function draw(id){var L=J.l,N=[],open=L.filter(function(a){return a.s=='open'}),dn=L.filter(function(a){return a.s=='done'}).length;
   if(!open.length){var c=H.card('ap-acf'),f=H.face(dn?'done':'empty');if(f)c.append(f);c.append(e('h2','ap-h2',dn==L.length?cap(num(dn))+' out of '+num(L.length)+'. Nice work.':dn?'That was your week.':'Nothing on your plate right now.'),e('p','ap-muted','Your next three actions are here on Monday.'));N.push(c)}
   var ul=e('ul','ap-ac');ul.setAttribute('aria-label','Your actions this week');L.forEach(function(a){ul.append(row(a,a===open[0]))});N.push(ul);
   var w=last(J.p);if(w)N.push(e('p','ap-muted ap-acw',w));box.replaceChildren.apply(box,N);on(1,lead(L));
   if(id&&!FIRST){var li=box.querySelector('li[data-id="'+id+'"]'),b=li&&(li.querySelector('.ap-acl button')||li.querySelector('.ap-btn'));if(b)b.focus()}FIRST=0}
  return load()}
 // Staff, on the page of one company: the two switches and this week
 function kitchen(cid,kc){var c=H.card(),b=e('div');c.append(e('h2','ap-h2','Counter'),b);b.append(e('p','ap-muted','Loading\u2026'));
  function q(o){return kc(Object.assign({c:cid},o)).then(function(j){if(!j||!j.ok)throw j&&j.reason||0;return j})}
  function sw(k,t,h,v,off){var l=e('label','kc-ck'),i=e('input'),x=e('span');l.style.margin='0 0 12px';i.type='checkbox';i.checked=!!v;i.disabled=!!off;x.append(e('b',null,t),e('br'),h);l.append(i,x);
   i.onchange=function(){var o={a:'kcx'},w=i.checked;o[k]=w?1:0;i.disabled=true;q(o).then(function(j){H.toast(['Saved',t+(w?' is on.':' is off.')]);show(j);var n=b.querySelector('input[data-k='+k+']');if(n)n.focus()}).catch(function(z){if(z=='auth')return;i.checked=!w;i.disabled=false;H.toast(['That did not save',z=='table'?'The counter is not set up in the database yet.':'Nothing changed. Try again in a moment.'])})};i.dataset.k=k;return l}
  function show(j){b.replaceChildren();if(!j.ready){b.append(e('p','ap-muted','Not available yet: the counter is not set up in the database.'));return}
   b.append(sw('on','Three actions a week','Off: the counter shows what waits for a yes.',j.on),sw('msg','Monday and Friday email','To everyone at this company who can sign in and has not switched it off.',j.msg,!j.on));
   if(j.l.length){var u=e('ul');u.style.cssText='margin:8px 0 0;padding:0 0 0 18px;font-size:14px;line-height:24px;overflow-wrap:anywhere';j.l.forEach(function(a){u.append(e('li',null,a.t+' \u00b7 '+(a.s=='open'?'open':a.s=='done'?(a.au?'done in its own screen':'done'):a.s=='moved'?'moved to Monday':'skipped')))});b.append(e('h3','ap-h3','This week'),u)}
   else if(j.on)b.append(e('p','ap-muted','The first three are picked when someone of this company opens the counter, or on Monday.'));
   var w=last(j.p);if(w)b.append(e('p','ap-muted',w))}
  q({a:'kcw'}).then(show).catch(function(z){if(z!='auth')b.replaceChildren(e('p','ap-muted','The counter didn\u2019t load. Try again in a minute.'))});return c}
 return{mount:mount,kitchen:kitchen,lead:lead,last:last}}})();
