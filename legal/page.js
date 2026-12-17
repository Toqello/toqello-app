(function(){
var DOC=document.documentElement.getAttribute('data-doc')||(/terms-of-service/.test(location.pathname)?'tos':'privacy');
var art=document.querySelector('.tq-art');if(!art)return;
var h1=art.querySelector('.tq-art-h')||art.querySelector('h1');
var hid=[].slice.call(art.children).filter(function(c){return c!==h1&&!c.classList.contains('tq-kick')});hid.forEach(function(c){c.style.visibility='hidden'});
var vq=(/[?&]v=([1-9][0-9]{0,3})(&|$)/.exec(location.search)||[])[1]||'';
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function inl(s){return esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\[([^\]]{1,120})\]\((https:\/\/[^\s)]{1,300})\)/g,'<a href="$2">$1</a>')}
function md(t){var L=String(t||'').split('\n'),o='',ul=0,tb=0,p=[];
 function fp(){if(p.length){o+='<p>'+inl(p.join(' '))+'</p>';p=[]}}
 function cl(){if(ul){o+='</ul>';ul=0}if(tb){o+='</tbody></table></div>';tb=0}}
 L.forEach(function(l){var x=l.trim();
  if(/^\|/.test(x)){fp();if(ul){o+='</ul>';ul=0}if(/^\|[\s|:-]+\|$/.test(x))return;var c=x.replace(/^\||\|$/g,'').split('|').map(function(s){return s.trim()});
   if(!tb){o+='<div class="tq-tbl"><table><thead><tr>'+c.map(function(s){return '<th>'+inl(s)+'</th>'}).join('')+'</tr></thead><tbody>';tb=1}else o+='<tr>'+c.map(function(s){return '<td>'+inl(s)+'</td>'}).join('')+'</tr>';return}
  if(/^- /.test(x)){fp();if(tb){o+='</tbody></table></div>';tb=0}if(!ul){o+='<ul>';ul=1}o+='<li>'+inl(x.slice(2))+'</li>';return}
  if(!x){fp();cl();return}
  if(/^## /.test(x)){fp();cl();o+='<h2>'+inl(x.slice(3))+'</h2>';return}
  cl();p.push(x)});fp();cl();return o}
function day(s){var d=new Date(s);return isNaN(d)?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}
fetch('/api/legal/'+DOC+(vq?'?v='+vq:''),{credentials:'omit'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j.ok)return;
 var keep=h1?h1:null;[].slice.call(art.children).forEach(function(c){if(c!==keep&&!c.classList.contains('tq-kick'))c.remove()});
 if(h1)h1.textContent=j.title||h1.textContent;document.title=(j.title||'')+' · Toqello';
 var meta=document.createElement('p');meta.className='tq-meta';meta.textContent='Version '+j.v+(j.at?', in force since '+day(j.at):'')+'.';art.append(meta);
 var b=document.createElement('div');b.className='tq-body';b.setAttribute('data-live','1');b.innerHTML=md(j.t);art.append(b);
 var old=(j.all||[]).filter(function(x){return x.v!=j.v});if(old.length){var p=document.createElement('p');p.className='tq-meta';p.append('Other versions: ');old.forEach(function(x,i){var a=document.createElement('a');a.href=location.pathname+'?v='+x.v;a.textContent='version '+x.v+(x.at?' ('+day(x.at)+')':'');if(i)p.append(', ');p.append(a)});if(vq){p.append(', ');var c=document.createElement('a');c.href=location.pathname;c.textContent='current version';p.append(c)}art.append(p)}
}).catch(function(){}).then(function(){if(!document.querySelector('.tq-art .tq-body[data-live]')){hid.forEach(function(c){c.remove()});var m=document.createElement('p');m.className='tq-meta';m.textContent='This page did not load. Refresh the page in a minute.';art.append(m)}});
})();
