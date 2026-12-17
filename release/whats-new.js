(function(){
var D={"v0-101-1":["Counter, Stations, Create, Tasks, Ask a chef","2026-12"],"how-toqello-started":["Sign-in, Create, Results, Regulars, Files, My profile","2026-12"],"v0-92-0":["Stations, Results, Files, My profile","2026-12"],"v0-84-15":["Sign-in","2026-12"],"v0-52-0":["Regulars, Menu, Ask a chef, Files, My profile, Counter","2026-12"],"v0-46-2":["Results, Counter, Files, My profile","2026-12"],"v0-43-0":["Results, Tasks, My profile","2026-12"],"v0-38-0":["Results, Counter, Tasks, My profile","2026-12"],"v0-31-0":["Tasks, Results, Counter, My profile","2026-12"],"v0-9-0":["Sign-in, Counter, Results, Tasks, My profile","2026-12"],"v0-13-0":["Files, Tasks, Counter, Results, My profile","2026-12"],"v0-19-0":["Tasks, Ask a chef, My profile, Sign-in","2026-12"],"v0-30-0":["Ask a chef, Files, Results, Tasks, Sign-in","2026-12"]};
var PER=10,MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
var items=[].slice.call(document.querySelectorAll('.w-dyn-item'));
items.forEach(function(el){var a=el.querySelector('a.tq-card'),s=el.querySelector('[data-slug]'),v=s&&s.getAttribute('data-slug');if(a&&v)a.href='/whats-new/'+encodeURIComponent(v)});
if(!items.length)return;
var wrap=items[0].closest('.w-dyn-list')||items[0].parentNode;
function n(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.]+/g,' ').trim()}
var all=items.map(function(el){var s=el.querySelector('[data-slug]'),v=s?s.getAttribute('data-slug'):'',d=D[v]||['',''];return{el:el,t:n(el.textContent),a:d[0].split(',').map(function(x){return x.trim()}).filter(Boolean),m:d[1]}});
var areas=[],months=[];all.forEach(function(x){x.a.forEach(function(a){if(areas.indexOf(a)<0)areas.push(a)});if(x.m&&months.indexOf(x.m)<0)months.push(x.m)});areas.sort();months.sort().reverse();
function mk(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
var bar=mk('div','tq-wn-bar'),f1=mk('div','tq-wn-f'),l1=mk('label'),q=mk('input');l1.textContent='Search';l1.htmlFor=q.id='tq-wn-q';q.type='search';q.placeholder='For example: dark theme';q.autocomplete='off';f1.append(l1,q);
function sel(id,lab,first,opts,fmt){var f=mk('div','tq-wn-f'),l=mk('label'),s=mk('select');l.textContent=lab;l.htmlFor=s.id=id;var o=mk('option');o.value='';o.textContent=first;s.append(o);opts.forEach(function(v){var p=mk('option');p.value=v;p.textContent=fmt?fmt(v):v;s.append(p)});f.append(l,s);return[f,s]}
var A=sel('tq-wn-a','Part of the app','All parts',areas),M=sel('tq-wn-m','Month','All months',months,function(v){var p=v.split('-');return MON[+p[1]-1]+' '+p[0]});
bar.append(f1,A[0]);if(months.length>1)bar.append(M[0]);
var found=mk('p','tq-wn-found');found.setAttribute('aria-live','polite');
var pg=mk('nav','tq-wn-pg');pg.setAttribute('aria-label','Pages');
wrap.parentNode.insertBefore(bar,wrap);wrap.parentNode.insertBefore(found,wrap);wrap.parentNode.insertBefore(pg,wrap.nextSibling);
var page=1;
function run(keep){if(!keep)page=1;var w=n(q.value).split(' ').filter(Boolean),a=A[1].value,m=M[1].value;
 var hit=all.filter(function(x){return w.every(function(z){return x.t.indexOf(z)>-1})&&(!a||x.a.indexOf(a)>-1)&&(!m||x.m==m)});
 var pages=Math.max(1,Math.ceil(hit.length/PER));if(page>pages)page=pages;
 all.forEach(function(x){x.el.hidden=true});hit.slice((page-1)*PER,page*PER).forEach(function(x){x.el.hidden=false});
 var filt=w.length||a||m;found.textContent=!filt?'':hit.length?hit.length+(hit.length==1?' update':' updates')+' found':'Nothing found. Try another word, or show all parts and months.';
 pg.replaceChildren();if(pages>1){var pv=mk('button','tq-wn-b'),nx=mk('button','tq-wn-b'),st=mk('span','tq-wn-st');pv.type=nx.type='button';pv.textContent='Newer';nx.textContent='Older';pv.disabled=page==1;nx.disabled=page==pages;st.textContent='Page '+page+' of '+pages;
  pv.onclick=function(){page--;run(1);bar.scrollIntoView({block:'start'})};nx.onclick=function(){page++;run(1);bar.scrollIntoView({block:'start'})};pg.append(pv,st,nx)}}
q.addEventListener('input',function(){run()});A[1].addEventListener('change',function(){run()});M[1].addEventListener('change',function(){run()});
var h=(location.hash||'').slice(1);if(h){var hh=decodeURIComponent(h).replace(/-/g,' ');areas.forEach(function(x){if(n(x)==n(hh))A[1].value=x})}
run()})();
