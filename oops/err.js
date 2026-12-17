// Toqello: page not found (window.YD_ERR = 404) and no access (403). Static text, no API calls.
(function(){
if(window.top!==window.self){document.documentElement.style.display='none';try{window.top.location=window.self.location.href}catch(_){}return}
var ART='<svg viewBox="0 0 440 360" aria-hidden="true"><ellipse cx="206" cy="312" rx="190" ry="34" fill="#152847"></ellipse><ellipse cx="206" cy="294" rx="184" ry="36" fill="#C8D3E3"></ellipse><ellipse cx="206" cy="286" rx="184" ry="36" fill="#FFFFFF"></ellipse><ellipse cx="206" cy="284" rx="122" ry="20" fill="#E3EAF4"></ellipse><g transform="rotate(16 238 150)"><ellipse cx="238" cy="196" rx="146" ry="15" fill="#B98900"></ellipse><path d="M92 196C92 108 152 52 238 52C324 52 384 108 384 196Z" fill="#FEC800"></path><path d="M300 69C352 91 384 136 384 196H336C336 140 326 98 300 69Z" fill="#E0A900"></path><path d="M124 172C128 124 158 92 198 80" fill="none" stroke="#FFE88A" stroke-width="13" stroke-linecap="round"></path><path d="M80 194C80 188 84 184 90 184H386C392 184 396 188 396 194C396 200 392 204 386 204H90C84 204 80 200 80 194Z" fill="#FEC800"></path><path d="M226 40H250V56H226Z" fill="#E0A900"></path><circle cx="238" cy="28" r="18" fill="#FEC800"></circle></g></svg>';
var N=window.YD_ERR==403,s='',W='https://cdn.prod.website-files.com/6b12e5defe3a71ad01b8d775/';try{s=sessionStorage.getItem('yd-app-s')||''}catch(_){}
var on=/^[a-f0-9]{32}$/.test(s)&&!N;
function e(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
var R=document.getElementById('yd-err');if(!R){R=e('div');R.id='yd-err';document.body.insertBefore(R,document.body.firstChild)}
var lg=e('a','er-logo');lg.href=on?'/app/home':'/app/login';[['er-l','6b21b3844ebe11c20e1da2a5_toqello-logo-kleur.svg'],['er-d','6b21b3966b81c35cfdf28600_toqello-logo-kleur-op-donker.svg']].forEach(function(x){var i=e('img',x[0]);i.src=W+x[1];i.alt='Toqello';i.width=146;i.height=50;lg.append(i)});
var c=e('main',N?'er-card':'er-lost'),b=e('a','er-btn',on?'Go to the Counter':'Go to sign in');b.href=lg.getAttribute('href');
if(N)c.append(e('p','er-kick','No access'),e('h1','er-h1','This isn\u2019t open for you yet'),e('p','er-lead','Your email address has no access to Toqello. Need it? Ask the approver at your company to invite you.'),b);
else{R.className='er-navy';var x=e('div','er-text'),h=e('h1','er-h1','This page is '),p=e('div','er-art'),l=e('p','er-lead',on?'Or go straight to your ':'');h.append(e('span',null,'off the menu.'));
if(on){var r=e('a',null,'results'),q=e('a',null,'files');r.href='/app/results';q.href='/app/files';l.append(r,' or ',q,'.')}
x.append(h,e('p','er-lead','It moved, or it never existed. Your work is safe.'),b);if(on)x.append(l);x.append(e('p','er-code','Error 404'));
p.innerHTML=ART;c.append(x,p)}
R.replaceChildren(lg,c,e('p','er-foot','Toqello \u00b7 YellowDolphins Agency B.V., KVK 42213142'));
document.title=(N?'No access':'Page not found')+' \u00b7 Toqello';
})();
