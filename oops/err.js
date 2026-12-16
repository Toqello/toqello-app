// Toqello: page not found (window.YD_ERR = 404) and no access (403). Static text, no API calls.
(function(){
if(window.top!==window.self){document.documentElement.style.display='none';try{window.top.location=window.self.location.href}catch(_){}return}
var N=window.YD_ERR==403,s='',W='https://cdn.prod.website-files.com/6b12e5defe3a71ad01b8d775/';try{s=sessionStorage.getItem('yd-app-s')||''}catch(_){}
var on=/^[a-f0-9]{32}$/.test(s)&&!N;
function e(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
var R=document.getElementById('yd-err');if(!R){R=e('div');R.id='yd-err';document.body.insertBefore(R,document.body.firstChild)}
var lg=e('a','er-logo');lg.href=on?'/app/home':'/app/login';[['er-l','6b21b3844ebe11c20e1da2a5_toqello-logo-kleur.svg'],['er-d','6b21b3966b81c35cfdf28600_toqello-logo-kleur-op-donker.svg']].forEach(function(x){var i=e('img',x[0]);i.src=W+x[1];i.alt='Toqello';i.width=146;i.height=50;lg.append(i)});
var c=e('main','er-card'),b=e('a','er-btn',on?'Go to the Counter':'Go to sign in');b.href=lg.getAttribute('href');
c.append(e('p','er-kick',N?'No access':'Page not found'),e('h1','er-h1',N?'This isn\u2019t open for you yet':'This page isn\u2019t here'),e('p','er-lead',N?'Your email address has no access to Toqello. Need it? Ask the approver at your company to invite you.':'This page moved or never existed. Your work is safe.'),b);
R.replaceChildren(lg,c,e('p','er-foot','Toqello \u00b7 YellowDolphins Agency B.V., KVK 42213142'));
document.title=(N?'No access':'Page not found')+' \u00b7 Toqello';
})();
