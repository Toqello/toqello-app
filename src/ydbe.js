// Blog editor: the blog as blocks (section heading, subheading, paragraph, list, FAQ question, call to action), word counts per section and in total, and the checks next to it. Saves as the same text the rest of the app reads.
window.YDBE=(function(){
function e(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
var KIND={h2:'Section heading',h3:'Subheading',p:'Paragraph',ul:'List',img:'Image',faq:'FAQ question',cta:'Call to action'};
var IMG=/^!\[([^\]\n]{0,200})\]\((https:\/\/[^\s)]{3,500})\)$/;function okUrl(u){return /^https:\/\/[^\s)<>"']{3,500}$/.test(String(u||'').trim())}
var AIW=['delve','tapestry','unlock','unleash','seamless','game-changer','revolutionize','elevate','leverage','in today\u2019s fast-paced','navigate the','realm','embark','testament to','robust'];
function css(){if(document.getElementById('be-css'))return;var s=e('style');s.id='be-css';s.textContent=
 '.be{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:20px;align-items:start;margin-top:8px}@media(max-width:900px){.be{grid-template-columns:1fr}}'+
 '.be-ti{font-size:20px!important;font-weight:700}.be-l{display:flex;flex-direction:column;gap:10px;margin-top:12px}'+
 '.be-b{border:1px solid var(--d-line,#E3E6EB);border-radius:12px;padding:10px 12px;background:var(--d-card,#fff)}.be-b.h2{background:var(--d-waitbg,#F4F5F7)}'+
 '.be-bh{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 0 6px}.be-bh b{font-size:13px;flex:1 1 auto}.be-bh small{font-size:13px;color:var(--d-mut,#5B6577)}'+
 '.be-bh button{min-width:44px;min-height:44px;border:1px solid var(--d-line,#E3E6EB);border-radius:10px;background:var(--d-card,#fff);color:inherit;cursor:pointer;font-size:14px}'+
 '.be-b textarea,.be-b input{width:100%;box-sizing:border-box;font:inherit;font-size:15px;line-height:22px;border:1px solid var(--d-line,#E3E6EB);border-radius:8px;padding:8px 10px;background:var(--d-card,#fff);color:inherit;resize:vertical}.be-b.h2 input{font-weight:700}.be-b .be-a{margin-top:6px}'+
 '.be-add{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:4px}.be-add select{min-height:44px;border-radius:10px;border:1px solid var(--d-line,#E3E6EB);padding:0 10px;font:inherit;background:var(--d-card,#fff);color:inherit}'+
 '.be-ck{border-radius:14px;background:var(--d-waitbg,#F4F5F7);padding:14px 16px;position:sticky;top:16px}.be-ck h3{margin:0 0 4px;font-size:16px}.be-ck .be-n{margin:0 0 10px;font-size:14px}.be-ck ul{list-style:none;margin:0;padding:0}.be-ck li{display:flex;gap:8px;align-items:flex-start;padding:5px 0;font-size:14px;line-height:20px}'+
 '.be-ck i{flex:0 0 20px;height:20px;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:12px;font-weight:700;line-height:20px}.be-ck i.ok{background:#1D335B;color:#fff}.be-ck i.wn{background:#FEC800;color:#141414}'+
 '.be-sx{margin-top:24px;display:grid;gap:14px}.be-sx h3{margin:0;font-size:16px}.be-f label{display:block;font-weight:700;font-size:14px;margin:0 0 4px}.be-f small{display:block;font-size:13px;color:var(--d-mut,#5B6577);margin-top:4px}.be-f input,.be-f textarea{width:100%;box-sizing:border-box;font:inherit;font-size:15px;border:1px solid var(--d-line,#E3E6EB);border-radius:8px;padding:8px 10px;background:var(--d-card,#fff);color:inherit}.be-f textarea.be-js{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;line-height:18px;min-height:160px}'+
 '.be-gp{border:1px solid var(--d-line,#E3E6EB);border-radius:12px;padding:12px 14px;background:var(--d-card,#fff);font-family:Arial,sans-serif}.be-gp span{display:block;font-size:13px;color:#4D5156;overflow-wrap:anywhere}.be-gp b{display:block;font-size:18px;line-height:24px;font-weight:400;color:#1A0DAB;margin:2px 0}.be-gp p{margin:0;font-size:14px;line-height:20px;color:#4D5156}.be-ex{display:flex;gap:8px;flex-wrap:wrap}';
 document.head.append(s)}
function words(t){return (String(t||'').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').match(/[A-Za-z\u00C0-\u024F0-9][A-Za-z\u00C0-\u024F0-9'\u2019-]*/g)||[]).length}
function parse(md){var B=[],faq=false,cur=null;String(md||'').split('\n').forEach(function(l){var x=l.trim();if(!x){cur=null;return}var m;
 if((m=IMG.exec(x))){B.push({k:'img',t:m[2],a:m[1]});cur=null;return}
 if((m=/^##\s+(.*)$/.exec(x))&&!/^###/.test(x)){faq=/\b(faq|frequently asked)/i.test(m[1]);B.push({k:'h2',t:m[1]});cur=null;return}
 if((m=/^###\s+(.*)$/.exec(x))){if(faq){cur={k:'faq',t:m[1],a:''};B.push(cur)}else{B.push({k:'h3',t:m[1]});cur=null}return}
 if((m=/^[-*]\s+(.*)$/.exec(x))){if(cur&&cur.k=='ul')cur.t+='\n'+m[1];else{cur={k:'ul',t:m[1]};B.push(cur)}return}
 if(cur&&cur.k=='faq'){cur.a=cur.a?cur.a+' '+x:x;return}
 if((m=/^\*\*([^*]+)\*\*$/.exec(x))){B.push({k:'cta',t:m[1]});cur=null;return}
 B.push({k:'p',t:x});cur=null});return B}
function clean(t){return String(t||'').replace(/[\u0000-\u001F]+/g,' ').replace(/\s+/g,' ').trim()}
function ser(B){var o=[];B.forEach(function(b){var t=clean(b.t);if(b.k=='ul'){var it=String(b.t||'').split('\n').map(clean).filter(Boolean);if(it.length)o.push(it.map(function(x){return '- '+x}).join('\n'));return}if(!t)return;
 if(b.k=='img'){if(okUrl(t))o.push('!['+clean(b.a).replace(/[\[\]]/g,'')+']('+t+')');return}
 if(b.k=='h2')o.push('## '+t);else if(b.k=='h3')o.push('### '+t);else if(b.k=='faq'){o.push('### '+t+(clean(b.a)?'\n'+clean(b.a):''))}else if(b.k=='cta')o.push('**'+t.replace(/\*/g,'')+'**');else o.push(t)});return o.join('\n\n')}
function bw(b){return b.k=='img'?0:b.k=='faq'?words(b.t)+words(b.a):b.k=='ul'?words(String(b.t).replace(/\n/g,' ')):words(b.t)}
function checks(ti,B,q){var C=[],add=function(ok,t){C.push({ok:ok,t:t})},tot=B.reduce(function(n,b){return n+bw(b)},0),band=(q&&q.w)||[600,1000],sq=clean(q&&q.sq||'').toLowerCase();
 add(tot>=band[0]&&tot<=Math.round(band[1]*1.1),tot<band[0]?'Too short: add about '+(band[0]-tot)+' words.':tot>band[1]*1.1?'Too long: cut about '+(tot-band[1])+' words.':'Length fits.');
 var fp=B.filter(function(b){return b.k=='p'})[0],fw=fp?words(fp.t):0;add(fw>=40&&fw<=60,fw>=40&&fw<=60?'The short answer is 40 to 60 words.':'Make the first paragraph a short answer of 40 to 60 words (now '+fw+').');
 var gap=0,mx=0;B.forEach(function(b){if(b.k=='h2'){mx=Math.max(mx,gap);gap=0}else gap+=bw(b)});mx=Math.max(mx,gap);add(mx<=350,mx<=350?'A section heading about every 300 words.':'Add a section heading: one part runs '+mx+' words.');
 var lp=B.filter(function(b){return (b.k=='p'||b.k=='faq')&&bw(b)>90}).length;add(!lp,lp?lp+' paragraph'+(lp==1?' is':'s are')+' long. Keep each to four lines.':'Paragraphs stay short.');
 var ln=(ser(B.filter(function(b){return b.k!='img'})).match(/\]\(https:\/\//g)||[]).length;add(ln>=2,ln>=2?ln+' links to other pages.':'Add '+(2-ln)+' more link'+(ln==1?'':'s')+' to your own pages.');
 if(sq){var hs=B.filter(function(b){return (b.k=='h2'||b.k=='h3')&&b.t.toLowerCase().indexOf(sq)>=0}).length,inT=String(ti||'').toLowerCase().indexOf(sq)>=0;add(inT&&hs>=2,inT&&hs>=2?'The search question is in the title and two headings.':'Put the search question in the title and in two headings.')}
 var IM=B.filter(function(b){return b.k=='img'});if(IM.length){var bu=IM.filter(function(b){return !okUrl(b.t)}).length,na=IM.filter(function(b){return okUrl(b.t)&&clean(b.a).length<5}).length;add(!bu&&!na,bu?'An image needs an address that starts with https://, or it is left out.':na?'Describe every image in a few words (alt text).':'Every image has an address and alt text.')}
 var all=(String(ti||'')+' '+ser(B.filter(function(b){return b.k!='img'}))),ds=/[\u2013\u2014]/.test(all);add(!ds,ds?'Replace the long dashes with a comma or a full stop.':'No long dashes.');
 var low=all.toLowerCase(),hit=AIW.filter(function(w){return low.indexOf(w)>=0});add(!hit.length,hit.length?'Words that sound machine-made: '+hit.slice(0,3).join(', ')+'.':'No words that sound machine-made.');
 return {tot:tot,band:band,C:C}}
function slugify(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').split('-').slice(0,8).join('-').slice(0,80)}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function inlH(t){return esc(t).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]\n]{1,120})\]\((https:\/\/[^\s)"]{3,300})\)/g,'<a href="$2">$1</a>')}
function html(ti,B){var o=['<h1>'+esc(ti)+'</h1>'];B.forEach(function(b){var t=String(b.t||'').trim();if(b.k=='ul'){var it=t.split('\n').map(function(x){return x.trim()}).filter(Boolean);if(it.length)o.push('<ul>'+it.map(function(x){return '<li>'+inlH(x)+'</li>'}).join('')+'</ul>');return}if(!t)return;
 if(b.k=='img'){if(okUrl(t))o.push('<figure><img src="'+esc(t)+'" alt="'+esc(clean(b.a))+'" loading="lazy"></figure>');return}
 if(b.k=='h2')o.push('<h2>'+inlH(t)+'</h2>');else if(b.k=='h3')o.push('<h3>'+inlH(t)+'</h3>');else if(b.k=='faq')o.push('<h3>'+inlH(t)+'</h3>'+(String(b.a||'').trim()?'<p>'+inlH(String(b.a).trim())+'</p>':''));else if(b.k=='cta')o.push('<p><strong>'+inlH(t.replace(/\*/g,''))+'</strong></p>');else o.push('<p>'+inlH(t)+'</p>')});return o.join('\n')}
function plain(t){return String(t||'').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/\*\*/g,'').replace(/\s+/g,' ').trim()}
function ld(ti,B,so,o){var d=o.d,lang=(d.lang||(d.q&&d.q.lang)||'en'),fp=B.filter(function(b){return b.k=='p'})[0],post={'@context':'https://schema.org','@type':'BlogPosting',headline:plain(so.t||ti).slice(0,110),description:plain(so.d||(fp?fp.t:'')).slice(0,170),inLanguage:lang=='nl'?'nl':'en'};
 if(d.at)post.dateCreated=String(d.at).slice(0,10);if(o.co)post.publisher={'@type':'Organization',name:o.co};if(so.q)post.about=plain(so.q);
 var F=B.filter(function(b){return b.k=='faq'&&String(b.t||'').trim()&&String(b.a||'').trim()}),out=[post];
 if(F.length)out.push({'@context':'https://schema.org','@type':'FAQPage',mainEntity:F.map(function(f){return{'@type':'Question',name:plain(f.t),acceptedAnswer:{'@type':'Answer',text:plain(f.a)}}})});
 return JSON.stringify(out.length==1?out[0]:out,null,2)}
function copy(t,ok){try{navigator.clipboard.writeText(t).then(ok,function(){})}catch(_){}}
function open(o){css();var d=o.d,B=parse(d.b),q=d.q||{},root=e('div','be'),L=e('div'),R=e('aside','be-ck');R.setAttribute('aria-label','Checks');R.setAttribute('aria-live','polite');root.append(L,R);
 var ti=e('input','ap-in be-ti');ti.value=d.t||'';ti.maxLength=160;ti.setAttribute('aria-label','Title');var list=e('div','be-l');L.append(ti,list);
 var host=(o.body.closest&&o.body.closest('.ck-li'))||o.body;host.replaceWith(root);
 function upd(){var r=checks(ti.value,B,q);R.replaceChildren(e('h3',null,'Checks'),e('p','be-n',r.tot.toLocaleString('en-US')+' words. Aim for '+r.band[0].toLocaleString('en-US')+' to '+r.band[1].toLocaleString('en-US')+'.'));var ul=e('ul');r.C.forEach(function(c){var li=e('li'),ic=e('i',c.ok?'ok':'wn',c.ok?'\u2713':'!');ic.setAttribute('aria-hidden','true');li.append(ic,e('span',null,(c.ok?'':'To check: ')+c.t));ul.append(li)});R.append(ul);
  var sec=null;list.querySelectorAll('.be-b').forEach(function(n,i){var b=B[i];if(!b)return;var sm=n.querySelector('.be-wc');if(!sm)return;if(b.k=='h2'){var s=0;for(var k=i+1;k<B.length&&B[k].k!='h2';k++)s+=bw(B[k]);sm.textContent='Section: '+s+' words'}else sm.textContent=bw(b)+' words'})}
 function draw(focus){list.replaceChildren();B.forEach(function(b,i){var n=e('div','be-b '+b.k),h=e('div','be-bh'),lab=e('b',null,KIND[b.k]),wc=e('small','be-wc');h.append(lab,wc);
   [['\u2191','Move up',-1],['\u2193','Move down',1]].forEach(function(m){var x=e('button',null,m[0]);x.type='button';x.setAttribute('aria-label',m[1]+': '+KIND[b.k]+' '+(i+1));x.disabled=(m[2]<0&&i==0)||(m[2]>0&&i==B.length-1);x.onclick=function(){var j=i+m[2];var t=B[i];B[i]=B[j];B[j]=t;draw(j)};h.append(x)});
   var rm=e('button',null,'\u00D7');rm.type='button';rm.setAttribute('aria-label','Remove: '+KIND[b.k]+' '+(i+1));rm.onclick=function(){B.splice(i,1);draw(Math.min(i,B.length-1))};h.append(rm);n.append(h);
   var f;if(b.k=='img'){f=e('input');f.type='url';f.maxLength=500;f.placeholder='https://'}else if(b.k=='h2'||b.k=='h3'||b.k=='cta'){f=e('input');f.maxLength=160}else{f=e('textarea');f.rows=b.k=='ul'?4:3}f.value=b.t;f.setAttribute('aria-label',b.k=='img'?'Image address '+(i+1):KIND[b.k]+' '+(i+1)+(b.k=='ul'?', one item per line':''));f.oninput=function(){b.t=f.value;upd()};n.append(f);
   if(b.k=='img'){var al=e('input','be-a');al.maxLength=200;al.placeholder='What the image shows';al.value=b.a||'';al.setAttribute('aria-label','Alt text '+(i+1));al.oninput=function(){b.a=al.value;upd()};n.append(al)}
   if(b.k=='faq'){var a=e('textarea','be-a');a.rows=3;a.value=b.a||'';a.setAttribute('aria-label','Answer '+(i+1));a.oninput=function(){b.a=a.value;upd()};n.append(a)}
   list.append(n);if(focus===i)f.focus()});
  var ad=e('div','be-add'),sl=e('select');sl.setAttribute('aria-label','Kind of block');Object.keys(KIND).forEach(function(k){var op=e('option',null,KIND[k]);op.value=k;if(k=='p')op.selected=true;sl.append(op)});
  var ab=e('button','ap-btn ap-ghost ap-sm','Add block');ab.type='button';ab.onclick=function(){B.push({k:sl.value,t:'',a:''});draw(B.length-1)};ad.append(sl,ab);list.append(ad);upd()}
 var S0=(d.m&&d.m.seo)||{},so={t:S0.t||'',d:S0.d||'',slug:S0.slug||'',q:S0.q||(q.sq||'')},sx=e('section','be-sx');sx.setAttribute('aria-label','Search and AI answers');L.append(sx);
 function fld(k,lab,max,hint,area){var w=e('div','be-f'),l=e('label',null,lab),id='be-'+k,f=e(area?'textarea':'input'),sm=e('small');l.htmlFor=id;f.id=id;if(max)f.maxLength=max+10;f.value=so[k];if(area)f.rows=2;
  function cnt(){sm.textContent=(hint?hint+' ':'')+(max?f.value.length+' of '+max+' characters.':'')}f.oninput=function(){so[k]=k=='slug'?f.value.toLowerCase().replace(/[^a-z0-9-]/g,'-').replace(/-{2,}/g,'-'):f.value;if(k=='slug'&&f.value!==so[k])f.value=so[k];cnt();prev()};cnt();w.append(l,f,sm);return w}
 var gp=e('div','be-gp'),jt=e('textarea','be-js');jt.readOnly=true;jt.id='be-ld';
 function prev(){var sl=so.slug||slugify(ti.value);gp.replaceChildren(e('span',null,'yourwebsite.com \u203A blog \u203A '+sl),e('b',null,(so.t||ti.value||'').slice(0,60)+((so.t||ti.value||'').length>60?'\u2026':'')),e('p',null,(so.d||plain((B.filter(function(b){return b.k=='p'})[0]||{}).t||'')).slice(0,155)));jt.value=ld(ti.value,B,so,o)}
 sx.append(e('h3',null,'Search'),fld('t','SEO title',60,'Shown as the blue line in Google.'),fld('d','Meta description',155,'The grey lines under it.',1),fld('slug','Address',80,'Lowercase words with a dash. Empty uses the title.'),fld('q','Search question',120,'The question a buyer types or asks an AI assistant.'),e('p','ap-muted','How it can look in Google'),gp);
 var aw=e('div','be-f'),al=e('label',null,'Structured data for AI answers');al.htmlFor='be-ld';aw.append(al,jt,e('small',null,'Paste it into the page of the blog. It names the blog and, when there is an FAQ, its questions and answers.'));sx.append(e('h3',null,'AI answers'),aw);
 var ex=e('div','be-ex'),cj=o.btn('Copy structured data','ap-sm ap-ghost',function(){copy('<script type="application/ld+json">\n'+jt.value+'\n</script>',function(){o.toast&&o.toast(['Copied','Paste it into the page of the blog.'])})}),ch=o.btn('Copy HTML','ap-sm ap-ghost',function(){copy(html(ti.value,B),function(){o.toast&&o.toast(['Copied','The blog as HTML, ready to paste.'])})}),dm=o.btn('Download Markdown','ap-sm ap-ghost',function(){var t='# '+clean(ti.value)+'\n\n'+ser(B)+'\n',bl=new Blob([t],{type:'text/markdown'}),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=(String(so.slug||'').replace(/^-+|-+$/g,'')||slugify(ti.value)||'blog')+'.md';document.body.append(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)});
 ex.append(cj,ch,dm);sx.append(e('h3',null,'Take it with you'),ex);
 var u0=upd;upd=function(){u0();prev()};
 draw();o.bar.replaceChildren(o.btn('Save','ap-sm',function(){var b=ser(B);if(words(b)<1){return}var sv={t:clean(so.t).slice(0,70),d:clean(so.d).slice(0,170),slug:String(so.slug||'').replace(/^-+|-+$/g,'').slice(0,80),q:clean(so.q).slice(0,120)};o.save(clean(ti.value),b,sv)}),o.btn('Cancel','ap-sm ap-ghost',o.cancel));ti.oninput=upd;return root}
return {open:open,parse:parse,ser:ser,checks:checks,words:words,html:html,ld:ld,slugify:slugify}})();
