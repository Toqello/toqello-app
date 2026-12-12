// v0.73.0 Shopping, part 1: order from the Menu (turn a dish on or off, change the box) and Your orders (/app/menu#orders).
// Orders live in D1 via /api/n (non, nol, nox). The One Approver or the Contract Signer places an order; it waits for the Contract Signer
// to sign (signing with a text message code comes next). Only shown when the published catalog is live (window.YDCAT); never a price per credit.
window.YDO=function(H){var e=H.e,card=H.card,toast=H.toast,nc=H.ncall;
function can(){return H.isOA()||H.isCS()}
function live(){return !!(window.YDCAT&&Array.isArray(window.YDCAT.d)&&window.YDCAT.d.length)}
function cr(n){return (Math.round((+n||0)*2)/2).toLocaleString('en-US',{maximumFractionDigits:1})}
function q(o){return nc(o).then(function(j){if(!j||!j.ok)throw (j&&j.reason)||'err';return j})}
function why(z){return z=='have'?'This order is already waiting. You find it under Your orders.':z=='role'?'Only The One Approver or the Contract Signer can order.':z=='view'?'You are viewing as someone else. Changes are off.':z=='resign'?'Sign out and sign in with a code once, then try again.':z=='nocat'?'The menu is being updated. Try again later today.':'Try again in a moment.'}
function link(){var a=e('a','ap-more','See your orders');a.href='/app/menu#orders';return a}
function done(box,j,what){box.replaceChildren();var p=e('p','ap-mn-have','Order '+j.order.id+' is in. '+what+' Your Contract Signer signs it before anything changes.');box.append(p,link());toast(['Order placed','Order '+j.order.id+' waits for your Contract Signer.'])}
function note(id){var w=e('div'),l=e('label','ap-mn-lb','Anything we should know? (optional)'),t=e('textarea','ap-in ap-mn-ta');t.id=l.htmlFor=id;t.maxLength=300;t.rows=2;w.append(l,t);return{w:w,t:t}}
function clean(s){return String(s||'').replace(/[<>{}\\]/g,'').trim().slice(0,300)}
// Dish not on the table: add it to an order (with a format when the dish has formats).
function dish(x,as,fv){if(!can()||!live()||!(x.t=='m'||x.t=='p'))return false;
 var box=e('div','ap-mn-ask');box.append(e('p','ap-mn-sk','Add to your order'));var pick=null,F=(fv||[]).filter(function(v){return v.t!='r'});
 if(F.length){var fs=e('fieldset','ap-mn-fmt');fs.append(e('legend',null,'Format'));F.forEach(function(v,i){var l=e('label','ap-mn-fo'),r=e('input');r.type='radio';r.name='ap-mn-ofv';r.checked=i==0;if(i==0)pick=v;r.onchange=function(){pick=v};l.append(r,e('span',null,v.n),e('b',null,cr(v.c)+(x.t=='m'?' credits a month':' credits')));fs.append(l)});box.append(fs)}
 box.append(e('p','ap-mn-sn',x.t=='m'?'Starts right away once your Contract Signer signs. The rest of the current month is on us.':'Planned in a month of your sprint once your Contract Signer signs.'));
 var n=note('ap-mn-onote'),b=e('button','ap-btn ap-mn-go',H.isCS()?'Place your order':'Send to your Contract Signer');b.type='button';box.append(n.w,b);
 b.onclick=function(){b.disabled=true;q({a:'non',k:'dish_on',x:[x.s+(pick?':'+pick.k:'')],nt:clean(n.t.value)}).then(function(j){done(box,j,x.n+(pick?' ('+pick.n+')':'')+' is on it.')}).catch(function(z){if(z=='auth')return;b.disabled=false;toast(['Not ordered',why(z)])})};
 as.append(box);return true}
// Monthly dish on the table: turn it off at the end of the sprint.
function off(x,as){if(!can()||!live()||x.t!='m')return;var b=e('button','ap-btn ap-ghost','Turn off this dish');b.type='button';var box=e('div','ap-mn-ask');box.hidden=true;
 box.append(e('p','ap-mn-sn',x.n+' keeps running until your sprint ends. After that its credits are free for other dishes.'));var n=note('ap-mn-offnote');n.w.firstChild.textContent='What made you decide? (optional)';var r=e('div','ap-mn-br'),y=e('button','ap-btn','Turn off at the end of the sprint'),c=e('button','ap-mn-cx','Keep it');y.type=c.type='button';r.append(y,c);box.append(n.w,r);
 b.onclick=function(){b.hidden=true;box.hidden=false};c.onclick=function(){box.hidden=true;b.hidden=false};
 y.onclick=function(){y.disabled=true;q({a:'non',k:'dish_off',x:[x.s],nt:clean(n.t.value)}).then(function(j){done(box,j,x.n+' stops at the end of your sprint.')}).catch(function(z){if(z=='auth')return;y.disabled=false;toast(['Not ordered',why(z)])})};
 as.append(b,box)}
// Box change: upgrade starts once signed, a smaller box starts with the next sprint.
function box(act,b,cur,up){if(!can()||!live())return false;var bt=e('button','ap-btn'+(up?'':' ap-ghost'),up?'Upgrade to '+b.n:'Move down to '+b.n);bt.type='button';act.append(bt);
 bt.onclick=function(){act.replaceChildren();var t=e('p','ap-mn-sn',up?'Move from '+cur.n+' to '+b.n+'? It starts right away once your Contract Signer signs.':'Move from '+cur.n+' to '+b.n+' when your next sprint starts? Your Contract Signer signs the change.'),r=e('div','ap-mn-bxa'),y=e('button','ap-btn',H.isCS()?'Place your order':'Send to your Contract Signer'),n=e('button','ap-btn ap-ghost','Cancel');y.type=n.type='button';r.append(y,n);act.append(t,r);
  n.onclick=function(){act.replaceChildren();box(act,b,cur,up)};
  y.onclick=function(){y.disabled=n.disabled=true;q({a:'non',k:'box',x:b.k}).then(function(j){done(act,j,'Your box becomes '+b.n+(up?'.':' from your next sprint.'))}).catch(function(z){if(z=='auth')return;y.disabled=n.disabled=false;toast(['Not ordered',why(z)])})}};
 return true}
var ST={requested:['Waiting for your Contract Signer','ap-mn-st-w'],sent:['Out for signature','ap-mn-st-w'],signed:['Signed','ap-mn-st-ok'],active:['Active','ap-mn-st-ok'],cancelled:['Cancelled','ap-mn-st-x'],declined:['Declined','ap-mn-st-x']};
function fd(s){var d=new Date(String(s||''));return isNaN(d)?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}
function what(o){var L=Array.isArray(o.lines)?o.lines:[];if(o.kind=='box')return 'Box: '+(L[0]?L[0].n:'');var t=L.map(function(l){return l.n+(o.kind=='dish_on'?', '+cr(l.c)+(l.k=='monthly'?' credits a month':' credits'):'')}).join('; ');return (o.kind=='dish_off'?'Turn off ':'')+t}
function css(){if(document.getElementById('ap-docss'))return;var st=e('style');st.id='ap-docss';st.textContent='.ap-mn-ot{width:100%;border-collapse:collapse;font-size:14px;line-height:20px}.ap-mn-ot th{text-align:left;font-size:12px;color:var(--mut,#5B6577);padding:10px 8px;border-bottom:1px solid var(--line,#E3E6EB)}.ap-mn-ot td{padding:12px 8px;border-bottom:1px solid var(--line,#E3E6EB);vertical-align:top}.ap-mn-ot b{font-weight:700}.ap-mn-st{display:inline-block;font-size:12px;font-weight:700;border-radius:6px;padding:3px 8px;white-space:nowrap}.ap-mn-st-w{background:#FFF4CC;color:#6B4E00}.ap-mn-st-ok{background:#E3F4EA;color:#1E5E37}.ap-mn-st-x{background:var(--bg,#F4F6F8);color:var(--mut,#5B6577)}.ap-mn-ox{font:inherit;font-size:13px;font-weight:700;background:none;border:0;color:var(--link,#0A6FA3);cursor:pointer;padding:6px 0;min-height:36px}@media(max-width:700px){.ap-mn-ot .ap-mn-oh{display:none}.ap-mn-st{white-space:normal}}';document.head.append(st)}
function view(V,head){css();var bk=e('a','ap-more ap-mn-back','← Back to the menu');bk.href='/app/menu';V.append(bk);head('Menu','Your orders','Every change to your dishes or your box, and where it stands. Your Contract Signer signs each order before it starts.');
 var c=card(),body=e('div');c.append(body);V.append(c);body.append(e('p','ap-muted','Loading…'));
 q({a:'nol'}).then(function(j){var L=j.orders||[];body.replaceChildren();if(!L.length){body.append(e('p','ap-muted','No orders yet. Pick a dish on the menu to start one.'));return}
  var t=e('table','ap-mn-ot'),th=e('thead'),tr=e('tr');['Order','What','Placed','Status'].forEach(function(x,i){var z=e('th',i==2?'ap-mn-oh':null,x);z.scope='col';tr.append(z)});th.append(tr);var bd=e('tbody');
  L.forEach(function(o){var r=e('tr'),s=ST[o.status]||[o.status,'ap-mn-st-x'],a=e('div');r.append(e('td',null,o.id),e('td',null,what(o)),e('td','ap-mn-oh',fd(o.at)));var sc=e('td');sc.append(e('span','ap-mn-st '+s[1],s[0]),a);r.append(sc);
   if(o.status=='requested'&&can()){var x=e('button','ap-mn-ox','Cancel');x.type='button';x.onclick=function(){if(x.dataset.c!='1'){x.dataset.c='1';x.textContent='Sure? Cancel order';return}x.disabled=true;q({a:'nox',id:o.id}).then(function(){o.status='cancelled';sc.replaceChildren(e('span','ap-mn-st ap-mn-st-x','Cancelled'));a.replaceChildren();toast(['Cancelled','Order '+o.id+' is cancelled.'])}).catch(function(z){if(z=='auth')return;x.disabled=false;toast(['Not cancelled',z=='late'?'This order is already on its way.':why(z)])})};a.append(x)}
   bd.append(r)});t.append(th,bd);body.append(t)}).catch(function(z){if(z=='auth')return;body.replaceChildren(e('p','ap-muted',z=='resign'?'Sign out and sign in with a code once to see your orders.':'We couldn’t load your orders just now. Try again in a few minutes.'))})}
return{dish:dish,off:off,box:box,view:view,can:can,live:live}};
