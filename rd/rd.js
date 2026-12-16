// my.YellowDolphins responsible disclosure page (public). Footer script of Webflow page /legal/responsible-disclosure. Static text, no API calls.
(function(){
if(window.top!==window.self){document.documentElement.style.display='none';try{window.top.location=window.self.location.href}catch(_){}return}
var LOGO='https://cdn.prod.website-files.com/6b12e5defe3a71ad01b8d775/6b12e5defe3a71ad01b8d99d_yellowdolphins-logo.png',GH='https://github.com/yellowdolphinsagency/myyellowdolphins/security/advisories/new',ST='https://my.yellowdolphins.io/.well-known/security.txt';
function e(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
function a(t,h){var l=e('a',null,t);l.href=h;l.target='_blank';l.rel='noopener';return l}
var css="html,body{margin:0;background:#F4F5F7}#yd-rd{min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:28px 16px 40px;box-sizing:border-box;font-family:'Open Sans',Arial,sans-serif;color:#141414}#yd-rd *{box-sizing:border-box}"+
".rd-logo{display:block;height:44px;width:auto;max-width:260px;margin:4px auto 22px}.rd-card{width:100%;max-width:820px;background:#fff;border:1px solid #E3E6EB;border-radius:16px;overflow:hidden}"+
".rd-top{background:#1D335B;color:#fff;padding:26px 28px 24px}.rd-kick{margin:0;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#FEC800}.rd-h1{margin:8px 0 10px;font-family:'Bebas Neue',Arial,sans-serif;font-weight:400;font-size:46px;line-height:1}.rd-lead{margin:0;font-size:16px;line-height:26px;color:#E6EAF2}"+
".rd-body{padding:8px 28px 28px}.rd-sec{padding:20px 0 4px;border-top:1px solid #E3E6EB}.rd-sec:first-child{border-top:0}.rd-sec h2{margin:0 0 8px;font-family:'Bebas Neue',Arial,sans-serif;font-weight:400;font-size:28px;line-height:1.1;color:#1D335B}"+
".rd-sec p{margin:0 0 12px;font-size:16px;line-height:26px;color:#333}.rd-sec ol{margin:0 0 14px;padding:0 0 0 22px;font-size:16px;line-height:26px;color:#333}.rd-sec li{margin:0 0 6px}.rd-sec a{color:#0A6FA3;font-weight:600}"+
".rd-two{display:grid;grid-template-columns:1fr 1fr;gap:16px}.rd-box{background:#F4F5F7;border-radius:12px;padding:16px 18px}.rd-box h3{margin:0 0 8px;font-size:15px;font-weight:700;color:#141414}.rd-box ol{margin:0;font-size:15px;line-height:24px}"+
".rd-pw{margin:0;padding:16px 28px 20px;border-top:1px solid #E3E6EB;text-align:center;font-size:12px;color:#5B6577}.rd-pw a{color:#0A6FA3}"+
"@media(max-width:600px){.rd-two{grid-template-columns:1fr}.rd-h1{font-size:40px}.rd-top,.rd-body{padding-left:18px;padding-right:18px}}";
css+=':focus-visible{outline:3px solid #0A6FA3;outline-offset:2px}';var st=e('style');st.textContent=css;document.head.append(st);
var R=document.getElementById('yd-app');if(!R){R=e('div');R.id='yd-app';document.body.insertBefore(R,document.body.firstChild)}
var W=e('div');W.id='yd-rd';R.replaceChildren(W);document.title='Responsible disclosure \u00b7 my.YellowDolphins';
function ol(items){var o=e('ol');items.forEach(function(x){var li=e('li');(Array.isArray(x)?x:[x]).forEach(function(p){li.append(typeof p=='string'?document.createTextNode(p):p)});o.append(li)});return o}
function sec(h,parts){var s=e('section','rd-sec');s.append(e('h2',null,h));parts.forEach(function(p){s.append(typeof p=='string'?e('p',null,p):p)});return s}
function box(h,items){var b=e('div','rd-box');b.append(e('h3',null,h),ol(items));return b}
var lg=e('img','rd-logo');lg.src=LOGO;lg.alt='YellowDolphins';lg.height=44;
var c=e('div','rd-card'),top=e('div','rd-top');
top.append(e('p','rd-kick','my.YellowDolphins \u00b7 Security'),e('h1','rd-h1','Responsible disclosure'),e('p','rd-lead','Found a weak spot in my.YellowDolphins? Tell us first. Our clients trust us with their plans, files and data, and we would much rather fix a problem with you than read about it later.'));
var b=e('div','rd-body');
var two=e('div','rd-two');
two.append(box('What we ask of you',[
 'Report the issue to us first, and keep it between us until it is fixed.',
 'Show the problem, nothing more. Collect only what you need to prove it, and never look at, change or delete data that belongs to someone else.',
 'Use your own account and your own data. Reached someone else\u2019s data by accident? Stop there and tell us.',
 'Keep it light. No denial of service, no high-volume scanning, no social engineering, no phishing, no spam and no physical attacks.',
 'Request only a few sign-in or signing codes while you test. Every code is a real email or text message.',
 'Give us enough to reproduce it: the URL or endpoint, the steps and what an attacker could do with it.',
 'Delete anything confidential you obtained once the issue is fixed.'
]),box('What we promise you',[
 'We confirm your report within 3 working days, with our first assessment.',
 'We keep you posted at least every 7 days until the issue is fixed.',
 'We aim to fix critical and high issues within 30 days.',
 'We take no legal action against you when you follow these rules in good faith.',
 'We treat your report and your details as confidential. Reporting under a pseudonym is fine.',
 'We tell you when the fix is live and, if you want, credit you by name.',
 'We reward every new, valid report: at least a \u20ac50 gift voucher.'
]));
b.append(sec('The ground rules',['These rules cover my.YellowDolphins only. They are based on the common responsible disclosure approach used across the Dutch security community, rewritten in our own words.',two]));
b.append(sec('What is in scope',[ol([
 'The client portal at my.yellowdolphins.io, including its API under /api.',
 'The public signing and consent pages of my.yellowdolphins.io.',
 'The Customer Flows script we serve from my.yellowdolphins.io.',
 ['The portal\u2019s public code on ',a('GitHub','https://github.com/yellowdolphinsagency/myyellowdolphins'),'.']
]),'Out of scope: our marketing website, our clients\u2019 own websites, and the third-party platforms we build on. Found something in one of those platforms? Please report it to that vendor. Findings without a demonstrated impact (such as a missing header on a page without sensitive actions) and unverified scanner output are out of scope too.']));
b.append(sec('How to report',[ol([
 ['Report privately through ',a('GitHub private vulnerability reporting',GH),'.'],
 ['No GitHub account? Use the contact in our ',a('security.txt',ST),'.']
]),'Please do not open a public issue or post about it before we have fixed it.']));
b.append(sec('A reward on the house',['Every valid report of a vulnerability we did not know about yet earns a reward. How much depends on the severity and the quality of your report, with a minimum of a \u20ac50 gift voucher. Only the first report of an issue counts, and only when you followed the ground rules above.']));
b.append(sec('Take the credit',['We are grateful for every report and happy to credit you publicly. Once the fix is live, we would like to agree with you on what we publish and when.']));
c.append(top,b);
var pw=e('p','rd-pw');pw.append(document.createTextNode('my.YellowDolphins by '),a('YellowDolphins Agency B.V.','https://www.yellowdolphins.io'));c.append(pw);
W.append(lg,c);
})();
