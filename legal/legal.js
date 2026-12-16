// my.YellowDolphins legal pages (public): renders window.YD_LEGAL (set by a data file such as legal/tc-v2.js) in the house style. The Terms & Conditions page also reads the latest published version from /api/tc.
(function(){
if(window.top!==window.self){document.documentElement.style.display='none';try{window.top.location=window.self.location.href}catch(_){}return}
var D=window.YD_LEGAL||null,LOGO='https://cdn.prod.website-files.com/6b12e5defe3a71ad01b8d775/6b12e5defe3a71ad01b8d99d_yellowdolphins-logo.png';
function e(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
function a(t,h){var l=e('a',null,t);l.href=h;return l}
var css="html,body{margin:0;background:#F4F5F7}#yd-lg{min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:28px 16px 40px;box-sizing:border-box;font-family:'Open Sans',Arial,sans-serif;color:#141414}#yd-lg *{box-sizing:border-box}"+
".lg-logo{display:block;height:44px;width:auto;max-width:260px;margin:4px auto 22px}.lg-card{width:100%;max-width:820px;background:#fff;border:1px solid #E3E6EB;border-radius:16px;overflow:hidden}"+
".lg-top{background:#1D335B;color:#fff;padding:26px 28px 24px}.lg-kick{margin:0;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#FEC800}.lg-h1{margin:8px 0 8px;font-family:'Bebas Neue',Arial,sans-serif;font-weight:400;font-size:46px;line-height:1}.lg-meta{margin:0;font-size:14px;line-height:22px;color:#E6EAF2;word-break:break-word}"+
".lg-draft{margin:0;padding:12px 28px;background:#FDECDC;color:#A34F10;font-size:14px;font-weight:700}"+
".lg-body{padding:8px 28px 28px}.lg-intro{margin:18px 0 0;font-size:15px;line-height:25px;color:#333}.lg-sec{padding:22px 0 4px;border-top:1px solid #E3E6EB;margin-top:18px}.lg-sec h2{margin:0 0 10px;font-family:'Bebas Neue',Arial,sans-serif;font-weight:400;font-size:28px;line-height:1.1;color:#1D335B}"+
".lg-p{margin:0 0 12px;font-size:15px;line-height:25px;color:#333}.lg-p b{color:#141414}.lg-ul{margin:0 0 12px;padding:0 0 0 20px;font-size:15px;line-height:25px;color:#333}.lg-ul li{margin:0 0 6px}"+
".lg-pw{margin:0;padding:16px 28px 20px;border-top:1px solid #E3E6EB;text-align:center;font-size:12px;line-height:20px;color:#5B6577}.lg-pw a{color:#0A6FA3}"+
"@media(max-width:600px){.lg-h1{font-size:38px}.lg-top,.lg-body,.lg-draft{padding-left:18px;padding-right:18px}}";
css+=':focus-visible{outline:3px solid #0A6FA3;outline-offset:2px}';var st=e('style');st.textContent=css;document.head.append(st);
var R=document.getElementById('yd-app');if(!R){R=e('div');R.id='yd-app';document.body.insertBefore(R,document.body.firstChild)}
var W=e('div');W.id='yd-lg';R.replaceChildren(W);
var lg=e('img','lg-logo');lg.src=LOGO;lg.alt='YellowDolphins';lg.height=44;
var c=e('div','lg-card');W.append(lg,c);
function day(s){var d=new Date(s);if(!s||isNaN(d))return'';try{return d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Amsterdam'})}catch(_){return''}}
function draw(D){c.replaceChildren();
if(!D||typeof D.t!='string'){c.replaceChildren();var t0=e('div','lg-top');t0.append(e('h1','lg-h1','Not available'),e('p','lg-meta','This page could not load. Try again in a few minutes.'));c.append(t0);return}
document.title=String(D.title||'Legal')+' \u00b7 my.YellowDolphins';
var top=e('div','lg-top');top.append(e('p','lg-kick','my.YellowDolphins \u00b7 Legal'),e('h1','lg-h1',String(D.title||'')));
var meta='Version '+D.v+(D.at?' \u00b7 '+day(D.at):'');if(D.h)meta+=' \u00b7 fingerprint '+String(D.h).slice(0,12)+'\u2026'+String(D.h).slice(-8);top.append(e('p','lg-meta',meta));c.append(top);
if(D.draft)c.append(e('p','lg-draft','Concept for review. Not published as our policy yet.'));
var b=e('div','lg-body');c.append(b);
// The text keeps the plain layout of the source: ==== banner lines, ---- around a numbered chapter title, "1.1  text" clauses and "- " bullets.
var L=D.t.replace(/\{\{\s*([A-Z_]+)\s*\}\}/g,function(_,k){return '['+k.replace(/_/g,' ')+']'}).split('\n'),i=0,sec=null,ul=null,intro=true,banner=0;
function host(){return sec||b}
function para(x){ul=null;var p=e('p',intro&&!sec?'lg-intro':'lg-p'),m=/^(\d+\.\d+)\s+(.*)$/.exec(x);if(m){p.append(e('b',null,m[1]+' '),document.createTextNode(m[2]))}else p.textContent=x;host().append(p)}
for(;i<L.length;i++){var s=L[i].replace(/\s+$/,'');
 if(/^=+$/.test(s)){banner++;continue}
 if(banner==1)continue;
 if(/^-{6,}$/.test(s)){var h=(L[i+1]||'').trim();if(/^\d+\.\s/.test(h)&&/^-{6,}$/.test((L[i+2]||'').trim())){sec=e('section','lg-sec');var hm=/^(\d+\.)\s+(.*)$/.exec(h),ht=hm[2].toLowerCase().replace(/\b(nis2|gdpr|sla|ai|eu)\b/g,function(w){return w.toUpperCase()}).replace(/my\.yellowdolphins/g,'my.YellowDolphins');sec.append(e('h2',null,hm[1]+' '+ht.charAt(0).toUpperCase()+ht.slice(1)));b.append(sec);ul=null;intro=false;i+=2;continue}continue}
 if(!s.trim()){ul=null;continue}
 if(/^- /.test(s)){if(!ul){ul=e('ul','lg-ul');host().append(ul)}ul.append(e('li',null,s.slice(2)));continue}
 para(s.trim())}
var pw=e('p','lg-pw');pw.append(document.createTextNode('my.YellowDolphins by YellowDolphins Agency B.V. \u00b7 '),a('Terms & Conditions','/legal/terms-conditions'),document.createTextNode(' \u00b7 '),a('Privacy policy','/legal/privacy-policy'),document.createTextNode(' \u00b7 '),a('Responsible disclosure','/legal/responsible-disclosure'));c.append(pw);
}
draw(D);
// Terms & Conditions: show the latest published version from the API when it answers; the static copy stays as fallback (also during the night).
if(D&&D.kind==='tc'){try{fetch('/api/tc',{method:'GET',credentials:'omit'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.ok&&typeof j.t=='string'&&j.kind==='tc'&&+j.v>=+(D.v||0)){j.title=D.title||'Terms & Conditions';draw(j)}}).catch(function(){})}catch(_){}}
})();
