(function(){
// Error text under a field. It goes away as soon as the field changes.
var N=0;
function css(){if(document.getElementById('yh-css'))return;var s=document.createElement('style');s.id='yh-css';
 s.textContent='.ap-fer{display:block;flex-basis:100%;width:100%;margin:6px 0 0;font-size:13px;line-height:1.4;font-weight:600;color:var(--d-err)}.ap-fbad{border-color:var(--d-err)!important;background:var(--d-errbg)!important}';document.head.appendChild(s)}
function clear(i){var p=i&&i._yh;if(!p)return;i._yh=null;p.remove();i.classList.remove('ap-fbad');i.removeAttribute('aria-invalid');if(i._yhd)i.setAttribute('aria-describedby',i._yhd);else i.removeAttribute('aria-describedby')}
function fe(i,t){if(!i||!i.parentNode)return;css();clear(i);var p=document.createElement('span');p.className='ap-fer';p.id='yh-'+(++N);p.setAttribute('role','alert');p.textContent=t;
 var pr=i.parentNode,fx=0;try{var c=getComputedStyle(pr);fx=/flex/.test(c.display)&&c.flexWrap=='nowrap'&&c.flexDirection.indexOf('row')==0}catch(_){}
 (fx?pr:i).insertAdjacentElement('afterend',p);
 i._yhd=i.getAttribute('aria-describedby')||'';i._yh=p;i.classList.add('ap-fbad');i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',(i._yhd?i._yhd+' ':'')+p.id);
 function off(){i.removeEventListener('input',off);i.removeEventListener('change',off);clear(i)}i.addEventListener('input',off);i.addEventListener('change',off);i.focus()}
// Rows of a table become cards on a phone, with the column name in front of each value.
function rc(t){if(!t)return t;var h=t.querySelector('thead tr'),f=t.querySelector('tr');
 if(!h&&f&&f.querySelector('th')&&!f.querySelector('td')){var H=document.createElement('thead');t.insertBefore(H,t.firstChild);H.appendChild(f);h=f}
 if(!h)return t;var L=Array.prototype.map.call(h.children,function(x){return x.textContent.trim()});
 Array.prototype.forEach.call(t.querySelectorAll('tr'),function(r){if(r===h)return;var one=r.children.length==1&&r.children[0].colSpan>1;Array.prototype.forEach.call(r.children,function(c,i){if(i&&!one&&L[i]&&c.dataset.l==null)c.dataset.l=L[i]})});
 t.classList.add('ap-rc');return t}
// Marks the empty fields of a form that still need an answer, with the reason under each one, and moves to the first.
function lab(i){var t='';if(i.id){var l=document.querySelector('label[for="'+i.id+'"]');if(l)t=l.textContent}if(!t){var w=i.closest('label');if(w)t=w.textContent}if(!t)t=i.getAttribute('aria-label')||i.placeholder||'';return String(t).replace(/\s+/g,' ').replace(/\s*\(required\)\s*/i,'').trim()}
function opt(i,t){return /optional/i.test(t+' '+(i.placeholder||'')+' '+(i.getAttribute('aria-label')||''))||i.hasAttribute('data-opt')||!!i.closest('[data-optional],details:not([open])')}
function empties(root){var L=[];if(!root)return L;[].forEach.call(root.querySelectorAll('input,select,textarea'),function(i){var ty=(i.type||'').toLowerCase();if(/^(hidden|checkbox|radio|button|submit|reset|file|search|range|color|image)$/.test(ty)||i.disabled||i.readOnly||!i.offsetParent)return;if(String(i.value||'').trim())return;var t=lab(i);if(opt(i,t))return;L.push({i:i,t:t})});return L}
function mark(L){L.forEach(function(x,k){fe(x.i,'Fill this in.');if(!x.i._yhw){x.i._yhw=1;x.i.addEventListener('input',function(){if(String(this.value||'').trim())clear(this)});x.i.addEventListener('change',function(){if(String(this.value||'').trim())clear(this)})}if(k==0){try{x.i.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}try{x.i.focus({preventScroll:true})}catch(_){}}});return L.map(function(x){return x.t}).filter(Boolean)}
function need(root){return mark(empties(root))}
function named(root,msg){var W=String(msg||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/);var L=empties(root).filter(function(x){var w=x.t.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(function(y){return y.length>2&&!/^(the|your|and|for|with|this|that)$/.test(y)});return w.length&&w.length<=4&&w.every(function(y){return W.indexOf(y)>-1})});return mark(L.slice(0,1))}

// A wait you can see: a line of text, a bar that fills over the expected time and the seconds so far. Stop it with .done().
function wcss(){if(document.getElementById('yh-wcss'))return;var s=document.createElement('style');s.id='yh-wcss';
 s.textContent='.yh-wait{display:flex;flex-direction:column;gap:8px;padding:16px;border:1px solid var(--d-line);border-radius:12px;background:var(--d-card,transparent);margin:8px 0}.yh-wait b{font-size:15px;line-height:1.4}.yh-wbar{width:100%;max-width:420px;height:8px;border-radius:99px;background:var(--d-line);overflow:hidden}.yh-wbar i{display:block;height:100%;width:3%;background:var(--yel);border-radius:99px;transition:width .9s linear}.yh-wait small{font-size:13px;color:var(--d-mut,inherit)}@media (prefers-reduced-motion:reduce){.yh-wbar i{transition:none}}';document.head.appendChild(s)}
function wait(t,secs){wcss();secs=Math.max(2,+secs||10);var w=document.createElement('div');w.className='yh-wait';w.setAttribute('role','status');w.setAttribute('aria-live','polite');
 var b=document.createElement('b');b.textContent=t;var bar=document.createElement('div');bar.className='yh-wbar';bar.setAttribute('role','progressbar');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-label',t);var i=document.createElement('i');bar.append(i);
 var sm=document.createElement('small');w.append(b,bar,sm);var t0=Date.now(),said=0;
 function tick(){if(!w.isConnected&&Date.now()-t0>1500){clearInterval(h);return}var s=(Date.now()-t0)/1000,pc=Math.round(95*(1-Math.exp(-2.2*s/secs)));i.style.width=Math.max(3,pc)+'%';bar.setAttribute('aria-valuenow',String(pc));
  sm.textContent=s<secs*1.6?'About '+Math.max(1,Math.round(secs-s))+' seconds left. You can stay on this screen.':'Taking a bit longer than usual. Still working on it.';if(s>=secs*1.6&&!said){said=1}}
 var h=setInterval(tick,500);tick();w.done=function(){clearInterval(h);i.style.width='100%'};return w}
window.YDH={fe:fe,clear:clear,rc:rc,need:need,named:named,wait:wait}})();
