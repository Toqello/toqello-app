// Writes out2/release.json: the head and footer code of every page for one commit, with the SRI hash of each file.
// Use: REF=<commit> node release/release.js   (after the commit is pushed)
// FONTS=google keeps the old font address, for a release before /cf/fonts/ answers on the portal host
const fs=require('fs'),cp=require('child_process'),crypto=require('crypto'),R=__dirname+'/../';
const REF=process.env.REF;if(!/^[a-f0-9]{7,40}$/.test(REF||''))throw 'REF missing';const REPO=process.env.REPO||'yellowdolphinsagency/myyellowdolphins';
const git=f=>cp.execFileSync('git',['show',REF+':'+f],{cwd:R,maxBuffer:1<<26}),rd=f=>git(f).toString('utf8').trim(),min=s=>s.replace(/\n+/g,'');
const tag=f=>'<script src="https://cdn.jsdelivr.net/gh/'+REPO+'@'+REF+'/'+f+'" integrity="sha384-'+crypto.createHash('sha384').update(git(f)).digest('base64')+'" crossorigin="anonymous"></script>';
const fonts=process.env.FONTS=='google'?'<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">':'<style>'+min(rd('release/fonts.css'))+'</style>',noidx='<meta name="robots" content="noindex,nofollow">',noref='<meta name="referrer" content="no-referrer">',color='<meta name="theme-color" content="#FEC800">';
const theme='<script>(function(){try{var t=localStorage.getItem("yd-theme");if(t=="dark"||t=="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()</script>';
const only='<style>body>*:not(#yd-app):not(script):not(style){display:none!important}</style>';
const app={head:rd('src/meta.html')+'\n'+fonts+'\n'+rd('oops/oops.css'),footer:rd('oops/oops.html')+'\n'+tag('dist/app.min.js')},P={};
['6b214ec1df0410deffd9946e','6b21698715cbba27077d1523','6b1aefc2c191538a5a05100a','6b1a55461ee196a1375df2fe','6b17e61b0910cb7f8735e35c','6b12e5defe3a71ad01b8d76f','6b12e5defe3a71ad01b8d76e','6b12e5defe3a71ad01b8d76c','6b12e5defe3a71ad01b8d76b','6b12e5defe3a71ad01b8d76a','6b12e5defe3a71ad01b8d769','6b12e5defe3a71ad01b8d768','6b12e5defe3a71ad01b8d767'].forEach(id=>{P[id]=app});
P['6b12e5defe3a71ad01b8d766']={head:[noidx,color,fonts,theme,'<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script>','<style>'+min(rd('release/login.css'))+'</style>'].join('\n'),footer:tag('login/login.js')};
const err=n=>({head:[noidx,color,fonts,theme,'<style>'+min(rd('release/err.css'))+'</style>'].join('\n'),footer:'<script>window.YD_ERR='+n+'</script>\n'+tag('oops/err.js')});
P['6b12e5defe3a71ad01b8d74b']=err(404);P['6b12e5defe3a71ad01b8d76d']=err(403);
const one={head:noidx+noref+'\n'+fonts+'\n'+only},pub=noref+'\n'+fonts+'\n'+only;
P['6b1c5cdb5b9a2426b2eea20e']=Object.assign({footer:tag('sign/sign.js')},one);P['6b1406f1816157643c854823']=Object.assign({footer:tag('consent/consent.js')},one);
P['6b1d070a656ae7344611d34d']={head:pub,footer:tag('legal/tc-v2.js')+'\n'+tag('legal/legal.js')};P['6b1d070a828f9a65a6fa0db0']={head:pub,footer:tag('legal/privacy-v3.js')+'\n'+tag('legal/legal.js')};P['6b1d033bbe588d3609f9a7c8']={head:pub,footer:tag('rd/rd.js')};
const out=[];Object.keys(P).forEach(id=>['head','footer'].forEach(l=>out.push({label:id+' '+l,set_page_freeform_code:{page_id:id,location:l,content:P[id][l]}})));
fs.mkdirSync(R+'out2',{recursive:true});fs.writeFileSync(R+'out2/release.json',JSON.stringify(out,null,1));
console.log(Object.keys(P).length+' pages, '+out.length+' blocks, largest '+Math.max(...out.map(x=>x.set_page_freeform_code.content.length))+' characters');
