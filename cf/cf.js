/* my.YellowDolphins Customer Flows form (onboarding wizard and NPS) for client websites.
   Usage: <div id="ydcf" data-flow="onb"></div> plus this script (pinned commit + SRI).
   Styling contract: inherits font and colour from the page; base CSS sits in @layer ydcf, so any site CSS wins
   (except choice chips and score buttons since cf-1.0.6, scoped to .ydcf so a site button reset cannot hide them);
   tokens --ydcf-* (accent, accent-text, border, radius, pill, title); fixed classes ydcf-*; optional site classes via data-btn-class, data-btn2-class,
   data-input-class, data-title-class; data-style="bare" turns the look off (layout only); data-layout card|split|plain.
   Only textContent is used for text from the server. No secrets live here. */
(function () {
  'use strict';
  var CF_VER = 'cf-1.0.8';
  var API = 'https://app.toqello.com/api/cf';
  var root = document.getElementById('ydcf') || document.querySelector('[data-ydcf]');
  if (!root || root.getAttribute('data-ydcf-ready')) return;
  root.setAttribute('data-ydcf-ready', CF_VER);
  var FLOW = root.getAttribute('data-flow') === 'nps' ? 'nps' : 'onb';
  var BARE = root.getAttribute('data-style') === 'bare';
  var SAFE_CLS = /^[A-Za-z0-9_ -]{1,80}$/;
  function attr(n) { var v = root.getAttribute(n); return v && SAFE_CLS.test(v) ? v.trim() : '' }

  // Token arrives in the fragment (#t=...) so it never reaches servers, logs or analytics; ?t= still works. Strip it at once.
  var hp = new URLSearchParams(location.hash.replace(/^#/, '')), qp = new URLSearchParams(location.search);
  var T = hp.get('t') || qp.get('t') || '';
  var STOP = FLOW === 'nps' && (hp.get('x') || qp.get('x')) === 'stop';
  if (hp.has('t') || qp.has('t')) { hp.delete('t'); qp.delete('t'); hp.delete('x'); qp.delete('x'); try { history.replaceState(null, '', location.pathname + (qp.toString() ? '?' + qp : '') + (hp.toString() ? '#' + hp : '')) } catch (e) { } }

  var CSS_LAYOUT =
    '.ydcf{box-sizing:border-box;max-width:var(--ydcf-max-width,640px);margin:0 auto}.ydcf *{box-sizing:border-box}' +
    '.ydcf[data-layout=split]{max-width:var(--ydcf-max-width,980px)}' +
    '.ydcf-load{display:flex;align-items:center;gap:10px;opacity:.8}.ydcf-spin{width:18px;height:18px;flex:0 0 18px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:ydcf-spin .8s linear infinite}@keyframes ydcf-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.ydcf-spin{animation-duration:2.4s}}' +
    '.ydcf-split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr)}' +
    '.ydcf-aside{min-height:220px;overflow:hidden}.ydcf-aside img{display:block;width:100%;height:100%;object-fit:cover}' +
    '.ydcf-row{display:flex;gap:var(--ydcf-gap,16px);flex-wrap:wrap}.ydcf-row>*{flex:1 1 140px}' +
    '.ydcf-actions{display:flex;gap:12px;flex-wrap:wrap;align-items:center}' +
    '.ydcf-choices{display:flex;flex-wrap:wrap;gap:8px}' +
    '.ydcf-scale{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:6px}' +
    '.ydcf-ends{display:flex;justify-content:space-between;gap:12px}' +
    '.ydcf-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    '@media (max-width:720px){.ydcf-split{grid-template-columns:1fr}.ydcf-aside{min-height:160px;max-height:220px}}' +
    '@media (max-width:420px){.ydcf-scale{grid-template-columns:repeat(6,minmax(0,1fr))}}' +
    '.ydcf-scale.ydcf-scale--5{grid-template-columns:repeat(5,minmax(0,1fr))}';
  var CSS_LOOK =
    '.ydcf{--ydcf-accent:#FEC800;--ydcf-accent-text:#141414;--ydcf-radius:12px;--ydcf-pill:999px;--ydcf-border:rgba(127,127,127,.35);--ydcf-gap:16px;--ydcf-muted:currentColor;--ydcf-error:#B42318;font:inherit;color:inherit;line-height:1.5}' +
    '.ydcf-panel{padding:clamp(20px,4vw,40px)}' +
    '.ydcf[data-layout=card] .ydcf-panel{border:1px solid var(--ydcf-border);border-radius:var(--ydcf-radius)}' +
    '.ydcf[data-layout=split] .ydcf-split{border:1px solid var(--ydcf-border);border-radius:var(--ydcf-radius);overflow:hidden}' +
    '.ydcf[data-layout=plain] .ydcf-panel{padding:0}' +
    '.ydcf-aside{background:var(--ydcf-accent)}' +
    '.ydcf-top{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0;padding:0 0 18px}' +
    '.ydcf-lang{display:flex;gap:4px}.ydcf-lang button{font:inherit;font-size:.8em;line-height:1;padding:.45em .7em;border:1px solid var(--ydcf-border);border-radius:var(--ydcf-pill);background:transparent;color:inherit;cursor:pointer}' +
    '.ydcf-lang button[aria-pressed=true]{background:var(--ydcf-accent);color:var(--ydcf-accent-text);border-color:var(--ydcf-accent)}' +
    '.ydcf-progress{flex:1;max-width:260px}.ydcf-progress-text{font-size:.8em;opacity:.75;margin:0;padding:0 0 6px}' +
    '.ydcf-progress-track{height:6px;border-radius:999px;background:var(--ydcf-border);overflow:hidden}.ydcf-progress-bar{height:100%;background:var(--ydcf-accent);transition:width .25s}' +
    '.ydcf-title{font:inherit;font-size:1.6em;line-height:1.2;font-weight:700;color:var(--ydcf-title,inherit);margin:0;padding:0 0 .5em}' +
    '.ydcf-intro{margin:0;padding:0 0 1.75em}.ydcf-label{display:block;color:var(--ydcf-title,inherit);font-weight:700;font-size:1.15em;line-height:1.3;margin:0;padding:0 0 .4em}' +
    '.ydcf-help{margin:0;padding:0 0 .9em;opacity:.75;font-size:.92em}' +
    '.ydcf-input,.ydcf-select,.ydcf-textarea{display:block;width:100%;font:inherit;color:inherit;background:transparent;border:1px solid var(--ydcf-border);border-radius:calc(var(--ydcf-radius)*.66);padding:.75em .9em;margin:0}.ydcf-input+.ydcf-label,.ydcf-select+.ydcf-label,.ydcf-textarea+.ydcf-label{padding-top:1.25em}' +
    '.ydcf-textarea{min-height:7em;resize:vertical}.ydcf-sublabel{display:block;font-size:.85em;margin:0;padding:0 0 .3em;opacity:.8}' +
    '.ydcf-choices{margin:0}' +
    '.ydcf-ends{font-size:.8em;opacity:.75;margin:0;padding:6px 0 1.5em}' +
    '.ydcf-btn{font:inherit;font-weight:700;padding:.8em 1.5em;border:1px solid var(--ydcf-accent);border-radius:var(--ydcf-pill);background:var(--ydcf-accent);color:var(--ydcf-accent-text);cursor:pointer;text-decoration:none;display:inline-block}' +
    '.ydcf-btn--ghost{background:transparent;color:inherit;border-color:var(--ydcf-border)}' +
    '.ydcf-btn[disabled]{opacity:.5;cursor:default}' +
    '.ydcf-error{color:var(--ydcf-error);font-size:.92em;min-height:1.4em;margin:0;padding:.6em 0 0}' +
    '.ydcf-check{display:flex;gap:.6em;align-items:flex-start;margin:0;cursor:pointer}.ydcf-check input{margin-top:.3em;width:1.1em;height:1.1em;accent-color:var(--ydcf-accent)}' +
    '.ydcf-foot{font-size:.72em;letter-spacing:.01em;opacity:.55;margin:0;padding:22px 0 0;text-align:center}.ydcf-foot a{color:inherit;text-decoration:none}.ydcf-foot a:hover{text-decoration:underline}.ydcf-foot b{font-weight:600}' +
    '.ydcf-actions{padding-top:1.25em}.ydcf :focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '@media (max-width:480px){.ydcf-actions .ydcf-btn{flex:1 1 auto;text-align:center}}';
  // cf-1.0.6: chips and score buttons sit outside the layer (scoped to .ydcf), so a site-wide button reset cannot make them look like plain text.
  var CSS_FIRM =
    '.ydcf .ydcf-choice{font:inherit;display:inline-flex;align-items:center;gap:.55em;min-height:44px;padding:.55em 1.1em .55em .85em;border:1px solid var(--ydcf-border);box-shadow:inset 0 0 0 1px var(--ydcf-border);border-radius:var(--ydcf-pill);background:transparent;color:inherit;cursor:pointer;transition:background .15s,box-shadow .15s}' +
    '.ydcf .ydcf-choice::before{content:"";flex:0 0 1em;width:1em;height:1em;box-sizing:border-box;border:2px solid currentColor;border-radius:min(4px,var(--ydcf-radius));opacity:.6}' +
    '.ydcf .ydcf-choice[role=radio]::before{border-radius:50%}' +
    '.ydcf .ydcf-choice:hover{box-shadow:inset 0 0 0 2px var(--ydcf-accent)}' +
    '.ydcf .ydcf-choice--on{background:var(--ydcf-accent);color:var(--ydcf-accent-text);border-color:var(--ydcf-accent);box-shadow:inset 0 0 0 1px var(--ydcf-accent)}' +
    '.ydcf .ydcf-choice--on::before{opacity:1;background:currentColor;box-shadow:inset 0 0 0 2px var(--ydcf-accent)}' +
    '.ydcf .ydcf-score{font:inherit;font-weight:700;aspect-ratio:1;min-width:0;border:1px solid var(--ydcf-border);border-radius:calc(var(--ydcf-radius)*.66);background:transparent;color:inherit;cursor:pointer}' +
    '.ydcf .ydcf-score--on{background:var(--ydcf-accent);color:var(--ydcf-accent-text);border-color:var(--ydcf-accent)}';
  function addCss(id, txt, firm) { if (document.getElementById(id)) return; var s = document.createElement('style'); s.id = id; s.textContent = firm ? txt : '@layer ydcf{' + txt + '}'; (document.head || document.documentElement).appendChild(s) }
  addCss('ydcf-css-layout', CSS_LAYOUT);
  if (!BARE) { addCss('ydcf-css-look', CSS_LOOK); addCss('ydcf-css-firm', CSS_FIRM, true) }

  var CLS = { btn: attr('data-btn-class'), btn2: attr('data-btn2-class'), input: attr('data-input-class'), title: attr('data-title-class') };
  var DEF = {
    nl: { pickMany: 'Kies wat bij je past, meer dan één mag.', pickOne: 'Kies er één.', err: { x: 'Er ging iets mis. Probeer het later nog eens.', none: 'Open deze pagina via de link in je e-mail.', slow: 'Even te veel pogingen. Probeer het over een minuut opnieuw.', token: 'Deze link hoort bij een andere pagina.', origin: 'Deze pagina is nog niet aangesloten.' }, months: ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'] },
    en: { pickMany: 'Pick all that apply.', pickOne: 'Pick one.', err: { x: 'Something went wrong. Please try again later.', none: 'Please open this page from the link in your email.', slow: 'Too many tries. Please try again in a minute.', token: 'This link belongs to another page.', origin: 'This page is not connected yet.' }, months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] }
  };
  var LG = (document.documentElement.lang || 'nl').slice(0, 2) === 'en' ? 'en' : 'nl';

  function el(tag, a, kids) {
    var e = document.createElement(tag);
    if (a) for (var k in a) { if (!Object.prototype.hasOwnProperty.call(a, k) || a[k] == null) continue; if (k === 'text') e.textContent = a[k]; else if (k === 'cls') e.className = a[k]; else e.setAttribute(k, a[k]) }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c) });
    return e;
  }
  function withCls(base, extra) { return extra ? base + ' ' + extra : base }
  function btn(text, ghost) { return el('button', { type: 'button', cls: withCls('ydcf-btn' + (ghost ? ' ydcf-btn--ghost' : ''), ghost ? CLS.btn2 : CLS.btn), text: text }) }
  function input(tag, a) { a = a || {}; a.cls = withCls('ydcf-' + (tag === 'select' ? 'select' : tag === 'textarea' ? 'textarea' : 'input'), CLS.input); return el(tag, a) }
  function title(text) { return el('h2', { cls: withCls('ydcf-title', CLS.title), tabindex: '-1', text: text }) }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild) }

  // Shell: layout wrapper, panel, footer
  var panel = el('div', { cls: 'ydcf-panel' });
  function applyLook(look) {
    look = look || {};
    var layout = root.getAttribute('data-layout');
    if (!/^(card|split|plain)$/.test(layout || '')) layout = /^(card|split|plain)$/.test(look.layout || '') ? look.layout : 'card';
    root.className = withCls('ydcf', root.className.replace(/(^|\s)ydcf(\s|$)/g, ' ').trim());
    root.setAttribute('data-layout', layout);
    ['btn', 'btn2', 'input', 'title'].forEach(function (k) { if (!CLS[k] && typeof look[k] === 'string' && SAFE_CLS.test(look[k])) CLS[k] = look[k].trim() });
    var v = '';
    if (/^#[0-9a-fA-F]{3,8}$/.test(look.accent || '')) v += '--ydcf-accent:' + look.accent + ';';
    if (/^#[0-9a-fA-F]{3,8}$/.test(look.accentText || '')) v += '--ydcf-accent-text:' + look.accentText + ';';
    if (/^#[0-9a-fA-F]{3,8}$/.test(look.border || '')) v += '--ydcf-border:' + look.border + ';';
    if (typeof look.radius === 'number' && look.radius >= 0 && look.radius <= 32) v += '--ydcf-radius:' + Math.round(look.radius) + 'px;';
    // cf-1.0.7: title colour, and buttons that follow the corner radius instead of the pill shape.
    if (/^#[0-9a-fA-F]{3,8}$/.test(look.titleCol || '')) v += '--ydcf-title:' + look.titleCol + ';';
    if (look.square === true) v += '--ydcf-pill:' + (typeof look.radius === 'number' && look.radius >= 0 && look.radius <= 32 ? Math.round(look.radius) : 12) + 'px;';
    if (v && !BARE) { var old = document.getElementById('ydcf-css-client'); if (old) old.remove(); addCss('ydcf-css-client', '.ydcf{' + v + '}') }
    clear(root);
    var foot = el('p', { cls: 'ydcf-foot' }, [el('a', { href: 'https://yellowdolphins.io/?utm_source=customer_flows&utm_medium=referral', target: '_blank', rel: 'noopener' }, [document.createTextNode('Powered by '), el('b', { text: 'my.YellowDolphins' })])]);
    if (layout === 'split') {
      var aside = el('div', { cls: 'ydcf-aside', 'aria-hidden': look.img ? null : 'true' });
      if (typeof look.img === 'string' && /^https:\/\/[^\s"<>]{4,300}$/.test(look.img)) aside.appendChild(el('img', { src: look.img, alt: look.imgAlt || '', loading: 'lazy', referrerpolicy: 'no-referrer' }));
      root.appendChild(el('div', { cls: 'ydcf-split' }, [aside, panel]));
    } else root.appendChild(panel);
    root.appendChild(foot);
  }
  function fail(msg) { clear(panel); panel.appendChild(el('p', { cls: 'ydcf-intro', role: 'alert', text: msg })) }

  function call1(body) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then(function (r) { return r.json().catch(function () { return { ok: false, reason: 'x' } }) })
      .catch(function () { return { ok: false, reason: 'x' } });
  }
  // One automatic retry after 1.5 s on a network or server hiccup (safe: answers are idempotent per step).
  function call(body) {
    return call1(body).then(function (r) {
      if (r && !r.ok && /^(x|upstream|error)$/.test(r.reason || '')) return new Promise(function (res) { setTimeout(function () { res(call1(body)) }, 1500) });
      return r;
    });
  }
  function errMsg(r, E) { r = r || {}; return r.msg || (E && E[r.reason]) || DEF[LG].err[r.reason] || (E && E.x) || DEF[LG].err.x }

  applyLook({});
  if (!/^[0-9]{5}-[a-f0-9]{32}$/.test(T)) { fail(DEF[LG].err.none); return }
  // cf-1.0.5: a spinner while the settings load.
  // cf-1.0.7: --ydcf-title (titles and questions) and --ydcf-pill (button shape); both settable per client.
  // cf-1.0.6: choice chips show a checkbox or radio mark and a short 'pick' hint, so they read as clickable.
  panel.appendChild(el('p', { cls: 'ydcf-intro ydcf-load', 'aria-live': 'polite' }, [el('span', { cls: 'ydcf-spin', 'aria-hidden': 'true' }), el('span', { text: (document.documentElement.lang || '').slice(0, 2) === 'en' ? 'Loading…' : 'Even laden…' })]));

  // Stop surveys (cf-1.0.3): link "&x=stop" in the NPS emails takes the person off the Surveys list, after one click.
  if (STOP) {
    applyLook({});
    var ST = { nl: ['Geen enquêtes meer?', 'Je krijgt dan geen korte enquêtes meer van ons. Over je project en onze samenwerking blijf je gewoon mails krijgen.', 'Stop enquêtes', 'Klaar. Je krijgt geen enquêtes meer van ons.'],
      en: ['No more surveys?', 'You will no longer get our short surveys. You will still hear from us about your work together.', 'Stop surveys', 'Done. You will not get our surveys anymore.'] };
    var lg0 = (document.documentElement.lang || '').slice(0, 2) === 'en' ? 'en' : 'nl', S = ST[lg0];
    clear(panel); var go = btn(S[2]), er = errorBox();
    panel.appendChild(title(S[0])); panel.appendChild(el('p', { cls: 'ydcf-intro', text: S[1] })); panel.appendChild(er); panel.appendChild(el('div', { cls: 'ydcf-actions' }, [go]));
    go.onclick = function () {
      go.disabled = true;
      call({ a: 'cfu', t: T, f: 'nps' }).then(function (r) {
        if (r && r.ok) { clear(panel); var h = title(S[3]); panel.appendChild(h); try { h.focus() } catch (e) { } return }
        go.disabled = false; er.textContent = errMsg(r, null);
      });
    };
    return;
  }
  call({ a: 'cfg', t: T, f: FLOW }).then(function (j) {
    if (!j || !j.ok) { applyLook({}); return fail(errMsg(j, null)) }
    var C = j.cfg || {};
    LG = j.lg === 'en' ? 'en' : 'nl';
    applyLook(C.look);
    var langs = { };
    langs[LG] = { tx: C.tx || {}, intro: C.intro || '', q: C.q, qt: null, nextl: C.wiz && C.wiz.next ? C.wiz.next.label : '' };
    if (C.alt && (C.alt.lg === 'nl' || C.alt.lg === 'en')) langs[C.alt.lg] = { tx: C.alt.tx || {}, intro: C.alt.intro || '', q: C.alt.q, qt: C.alt.qt || null, nextl: C.alt.nextl || '' };
    if (FLOW === 'nps') return nps(C, langs);
    if (C.wiz && Array.isArray(C.wiz.qs)) return wizard(C, langs);
    return birthday(C, langs);
  });

  // ---------- shared bits ----------
  function langSwitch(langs, onChange) {
    var keys = Object.keys(langs); if (keys.length < 2) return null;
    var box = el('div', { cls: 'ydcf-lang', role: 'group', 'aria-label': 'Language' });
    ['nl', 'en'].forEach(function (k) {
      if (!langs[k]) return;
      var b = el('button', { type: 'button', 'aria-pressed': k === LG ? 'true' : 'false', lang: k, text: k.toUpperCase() });
      b.onclick = function () { if (LG === k) return; LG = k; onChange() };
      box.appendChild(b);
    });
    return box;
  }
  function errorBox() { return el('p', { cls: 'ydcf-error', role: 'alert' }) }

  // ---------- onboarding wizard ----------
  function wizard(C, langs) {
    var W = C.wiz, all = W.qs.filter(function (q) { return q && typeof q.k === 'string' });
    var qs = all.filter(function (q) { return !(W.skipKnown && q.has) });
    var answers = {}, idx = -1, busy = false;
    function tx() { return langs[LG].tx || {} }
    function qText(q) { var o = langs[LG].qt && langs[LG].qt[q.k]; return { t: (o && o.t) || q.t || '', h: (o && o.h != null) ? o.h : (q.h || ''), ol: (o && o.ol) || q.ol || q.o || [] } }
    function frame(showProgress) {
      clear(panel);
      var top = el('div', { cls: 'ydcf-top' });
      if (showProgress && qs.length) {
        var n = idx + 1, X = tx();
        top.appendChild(el('div', { cls: 'ydcf-progress' }, [
          el('p', { cls: 'ydcf-progress-text', text: n + ' ' + (X.of || 'of') + ' ' + qs.length }),
          el('div', { cls: 'ydcf-progress-track', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(qs.length), 'aria-valuenow': String(n) }, [el('div', { cls: 'ydcf-progress-bar', style: 'width:' + Math.round(n / qs.length * 100) + '%' })])
        ]));
      } else top.appendChild(el('span'));
      var ls = langSwitch(langs, render); if (ls) top.appendChild(ls);
      panel.appendChild(top);
    }
    function render() { if (idx < 0) start(); else if (idx < qs.length) step(); else finish(true) }
    function start() {
      frame(false); var X = tx();
      var h = title(X.title || ''); panel.appendChild(h);
      panel.appendChild(el('p', { cls: 'ydcf-intro', text: langs[LG].intro || X.intro || '' }));
      var go = btn(X.start || 'Start'); go.onclick = function () { idx = 0; render() };
      panel.appendChild(el('div', { cls: 'ydcf-actions' }, [go]));
      if (!qs.length) go.onclick = function () { idx = qs.length; render() };
    }
    function step() {
      var q = qs[idx], X = tx(), Q = qText(q); frame(true);
      var id = 'ydcf-' + q.k, err = errorBox(), get, field;
      var lab = el('label', { cls: 'ydcf-label', for: id, id: id + '-l', tabindex: '-1', text: Q.t });
      panel.appendChild(lab);
      // cf-1.0.6: choice questions always say what to do, so it is clear the options can be clicked.
      if (!Q.h && (q.type === 'multi' || q.type === 'one')) Q.h = DEF[LG][q.type === 'multi' ? 'pickMany' : 'pickOne'];
      if (Q.h) panel.appendChild(el('p', { cls: 'ydcf-help', id: id + '-h', text: Q.h }));
      var prev = answers[q.k];
      if (q.type === 'text' || q.type === 'phone' || q.type === 'url') {
        field = input('input', { id: id, type: q.type === 'phone' ? 'tel' : q.type === 'url' ? 'url' : 'text', autocomplete: q.type === 'phone' ? 'tel' : q.type === 'url' ? 'url' : (q.k === 'job' ? 'organization-title' : 'on'), maxlength: String(q.max || 200), 'aria-describedby': Q.h ? id + '-h' : null });
        if (typeof prev === 'string') field.value = prev; panel.appendChild(field);
        get = function () { var v = field.value.trim(); return v ? v : null };
      } else if (q.type === 'note') {
        field = input('textarea', { id: id, maxlength: String(q.max || 1000), 'aria-describedby': Q.h ? id + '-h' : null });
        if (typeof prev === 'string') field.value = prev; panel.appendChild(field);
        get = function () { var v = field.value.trim(); return v.length >= 2 ? v : null };
      } else if (q.type === 'date') {
        var d = input('select', { id: id, 'aria-label': X.day || 'Day' }, []), m = input('select', { id: id + '-m', 'aria-label': X.month || 'Month' });
        d.appendChild(el('option', { value: '', text: '' })); m.appendChild(el('option', { value: '', text: '' }));
        for (var i = 1; i <= 31; i++) d.appendChild(el('option', { value: (i < 10 ? '0' : '') + i, text: String(i) }));
        DEF[LG].months.forEach(function (nm, k) { m.appendChild(el('option', { value: (k < 9 ? '0' : '') + (k + 1), text: nm })) });
        if (typeof prev === 'string' && /^\d\d-\d\d$/.test(prev)) { d.value = prev.slice(0, 2); m.value = prev.slice(3) }
        panel.appendChild(el('div', { cls: 'ydcf-row' }, [el('div', {}, [el('span', { cls: 'ydcf-sublabel', text: X.day || 'Day' }), d]), el('div', {}, [el('span', { cls: 'ydcf-sublabel', text: X.month || 'Month' }), m])]));
        get = function () { var dd = +d.value, mm = +m.value, max = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mm - 1]; return dd && mm && dd <= max ? d.value + '-' + m.value : null };
      } else if (q.type === 'one' || q.type === 'multi') {
        var multi = q.type === 'multi', sel = multi ? (Array.isArray(prev) ? prev.slice() : []) : (typeof prev === 'string' ? prev : null);
        var box = el('div', { cls: 'ydcf-choices', role: multi ? 'group' : 'radiogroup', 'aria-labelledby': id + '-l', 'aria-describedby': id + '-h' });
        (q.o || []).forEach(function (val, i) {
          var on = multi ? sel.indexOf(val) >= 0 : sel === val;
          var b = el('button', { type: 'button', cls: 'ydcf-choice' + (on ? ' ydcf-choice--on' : ''), role: multi ? null : 'radio', 'aria-pressed': multi ? String(on) : null, 'aria-checked': multi ? null : String(on), text: Q.ol[i] || val });
          b.onclick = function () {
            if (multi) { var p = sel.indexOf(val); if (p >= 0) sel.splice(p, 1); else sel.push(val) } else sel = val;
            [].forEach.call(box.children, function (c, j) { var o = multi ? sel.indexOf(q.o[j]) >= 0 : sel === q.o[j]; c.className = 'ydcf-choice' + (o ? ' ydcf-choice--on' : ''); if (multi) c.setAttribute('aria-pressed', String(o)); else c.setAttribute('aria-checked', String(o)) });
            err.textContent = '';
          };
          box.appendChild(b);
        });
        panel.appendChild(box);
        get = function () { return multi ? (sel.length ? sel.slice() : null) : sel };
      } else if (q.type === 'bool' && q.k === 'optin') {
        var cb = el('input', { type: 'checkbox', id: id }); if (prev === true) cb.checked = true;
        panel.appendChild(el('label', { cls: 'ydcf-check', for: id }, [cb, el('span', { text: X.yes || 'Yes' })]));
        get = function () { return cb.checked ? true : null };
      } else if (q.type === 'bool') {
        var val2 = typeof prev === 'boolean' ? prev : null, yn = el('div', { cls: 'ydcf-choices', role: 'radiogroup', 'aria-labelledby': id + '-l' });
        [[true, X.yes || 'Yes'], [false, X.no || 'No']].forEach(function (p) {
          var b = el('button', { type: 'button', role: 'radio', 'aria-checked': String(val2 === p[0]), cls: 'ydcf-choice' + (val2 === p[0] ? ' ydcf-choice--on' : ''), text: p[1] });
          b.onclick = function () { val2 = p[0]; [].forEach.call(yn.children, function (c, j) { var o = (j === 0) === val2; c.className = 'ydcf-choice' + (o ? ' ydcf-choice--on' : ''); c.setAttribute('aria-checked', String(o)) }) };
          yn.appendChild(b);
        });
        panel.appendChild(yn); get = function () { return val2 };
      } else if (q.type === 'tz') {
        field = input('select', { id: id });
        var zones = []; try { zones = Intl.supportedValuesOf('timeZone') } catch (e) { zones = ['Europe/Amsterdam', 'Europe/Brussels', 'Europe/London', 'Europe/Berlin', 'America/New_York', 'UTC'] }
        var mine = ''; try { mine = Intl.DateTimeFormat().resolvedOptions().timeZone } catch (e) { }
        zones.forEach(function (z) { field.appendChild(el('option', { value: z, text: z.replace(/_/g, ' ') })) });
        field.value = typeof prev === 'string' ? prev : (zones.indexOf(mine) >= 0 ? mine : zones[0]);
        panel.appendChild(field); get = function () { return field.value || null };
      } else { get = function () { return null } }
      panel.appendChild(err);
      var back = btn(X.back || 'Back', true), next = btn(idx === qs.length - 1 ? (X.done || 'Finish') : (X.next || 'Next'));
      var acts = [back]; if (!q.req) { var skip = btn(X.skip || 'Skip', true); skip.onclick = function () { if (busy) return; idx++; render() }; acts.push(skip) }
      acts.push(next);
      back.onclick = function () { if (busy) return; idx = Math.max(-1, idx - 1); render() };
      next.onclick = function () {
        if (busy) return;
        var v = get();
        if (v === null) { if (q.req) { err.textContent = X.req || ''; return } idx++; return render() }
        busy = true; next.disabled = true;
        call({ a: 'cfp', t: T, f: 'onb', k: q.k, v: v }).then(function (r) {
          busy = false; next.disabled = false;
          if (r && r.ok) { answers[q.k] = v; idx++; return render() }
          if (r && (r.reason === 'bad' || r.reason === 'req')) { err.textContent = errMsg(r, X.err) || X.bad; return }
          fail(errMsg(r, X.err));
        });
      };
      panel.appendChild(el('div', { cls: 'ydcf-actions' }, acts));
      if (field && field.tagName === 'INPUT') field.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); next.click() } });
      (field || lab).focus({ preventScroll: true });
      lab.scrollIntoView && root.getBoundingClientRect().top < 0 && root.scrollIntoView({ block: 'start' });
    }
    var done = null;
    function finish(send) {
      var X = tx();
      function show(r) {
        clear(panel); var top = el('div', { cls: 'ydcf-top' }, [el('span')]); var ls = langSwitch(langs, function () { finish(false) }); if (ls) top.appendChild(ls); panel.appendChild(top);
        var h = title(X.ok || ''); panel.appendChild(h);
        var nx = r && r.next, url = nx && typeof nx.url === 'string' && /^https:\/\/[^\s"<>]{4,300}$/.test(nx.url) ? nx.url : '';
        if (url) panel.appendChild(el('div', { cls: 'ydcf-actions' }, [el('a', { cls: withCls('ydcf-btn', CLS.btn), href: url, target: '_blank', rel: 'noopener', text: (langs[LG].nextl || (nx && nx.label) || X.nextl || '') })]));
        h.focus({ preventScroll: true });
      }
      if (!send) return show(done);
      if (busy) return; busy = true;
      clear(panel); panel.appendChild(el('p', { cls: 'ydcf-intro', 'aria-live': 'polite', text: '…' }));
      call({ a: 'cfp', t: T, f: 'onb', k: 'fin', v: null }).then(function (r) {
        busy = false;
        if (r && r.ok) { done = r; return show(r) }
        if (r && r.reason === 'req' && r.k) { var i = qs.map(function (q) { return q.k }).indexOf(r.k); if (i >= 0) { idx = i; render(); return } }
        fail(errMsg(r, X.err));
      });
    }
    render();
  }

  // ---------- legacy birthday form (server without wizard) ----------
  function birthday(C, langs) {
    function draw() {
      clear(panel); var X = langs[LG].tx || {};
      var top = el('div', { cls: 'ydcf-top' }, [el('span')]); var ls = langSwitch(langs, draw); if (ls) top.appendChild(ls); panel.appendChild(top);
      panel.appendChild(title(X.title || '')); panel.appendChild(el('p', { cls: 'ydcf-intro', text: langs[LG].intro || '' }));
      var d = input('select', { 'aria-label': X.day || 'Day' }), m = input('select', { 'aria-label': X.month || 'Month' });
      d.appendChild(el('option', { value: '', text: '' })); m.appendChild(el('option', { value: '', text: '' }));
      for (var i = 1; i <= 31; i++) d.appendChild(el('option', { value: (i < 10 ? '0' : '') + i, text: String(i) }));
      DEF[LG].months.forEach(function (nm, k) { m.appendChild(el('option', { value: (k < 9 ? '0' : '') + (k + 1), text: nm })) });
      panel.appendChild(el('span', { cls: 'ydcf-label', text: X.label || '' }));
      panel.appendChild(el('div', { cls: 'ydcf-row' }, [el('div', {}, [el('span', { cls: 'ydcf-sublabel', text: X.day || '' }), d]), el('div', {}, [el('span', { cls: 'ydcf-sublabel', text: X.month || '' }), m])]));
      var err = errorBox(), go = btn(X.btn || 'Send');
      panel.appendChild(el('div', { cls: 'ydcf-actions' }, [go])); panel.appendChild(err);
      go.onclick = function () {
        var dd = +d.value, mm = +m.value, max = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mm - 1];
        if (!dd || !mm || dd > max) { err.textContent = X.bad || ''; return }
        go.disabled = true;
        call({ a: 'cfp', t: T, f: 'onb', bd: d.value + '-' + m.value }).then(function (r) {
          if (r && r.ok) { clear(panel); panel.appendChild(title(r.ty || X.ok || '')); return }
          go.disabled = false; err.textContent = errMsg(r, X.err);
        });
      };
    }
    draw();
  }

  // ---------- NPS ----------
  function nps(C, langs) {
    // cf-1.0.4: k 'p' = project score 1 to 5, otherwise the 0 to 10 NPS question.
    var s = null, ans = [], sent = null, P = C.k === 'p', LO = P ? 1 : 0, HI = P ? 5 : 10;
    function draw() {
      var X = langs[LG].tx || {}, Q = langs[LG].q || C.q || [];
      clear(panel);
      var top = el('div', { cls: 'ydcf-top' }, [el('span')]); var ls = langSwitch(langs, function () { sent ? thanks() : draw() }); if (ls) top.appendChild(ls); panel.appendChild(top);
      panel.appendChild(title(X.title || '')); panel.appendChild(el('p', { cls: 'ydcf-intro', text: langs[LG].intro || '' }));
      var mainId = 'ydcf-main';
      panel.appendChild(el('span', { cls: 'ydcf-label', id: mainId, text: X.main || '' }));
      var sc = el('div', { cls: 'ydcf-scale' + (P ? ' ydcf-scale--5' : ''), role: 'radiogroup', 'aria-labelledby': mainId });
      for (var i = LO; i <= HI; i++) (function (n) {
        var b = el('button', { type: 'button', role: 'radio', 'aria-checked': String(s === n), cls: 'ydcf-score' + (s === n ? ' ydcf-score--on' : ''), text: String(n) });
        b.onclick = function () { s = n; [].forEach.call(sc.children, function (c, j) { c.className = 'ydcf-score' + (j + LO === n ? ' ydcf-score--on' : ''); c.setAttribute('aria-checked', String(j + LO === n)) }); err.textContent = '' };
        sc.appendChild(b);
      })(i);
      panel.appendChild(sc);
      panel.appendChild(el('div', { cls: 'ydcf-ends' }, [el('span', { text: LO + ' · ' + (X.lo || '') }), el('span', { text: (X.hi || '') + ' · ' + HI })]));
      var fields = Q.map(function (q, k) {
        var id = 'ydcf-q' + k, f;
        panel.appendChild(el('label', { cls: 'ydcf-label', for: id, text: q.t }));
        if (q.k === 'c') { f = input('select', { id: id }); f.appendChild(el('option', { value: '', text: '' })); (q.o || []).forEach(function (o) { f.appendChild(el('option', { value: o, text: o })) }) }
        else f = input('textarea', { id: id, maxlength: '1000' });
        if (ans[k]) f.value = ans[k];
        panel.appendChild(f); return f;
      });
      var err = errorBox(), go = btn(X.btn || 'Send');
      panel.appendChild(el('div', { cls: 'ydcf-actions' }, [go])); panel.appendChild(err);
      go.onclick = function () {
        if (s === null) { err.textContent = X.pick || ''; return }
        ans = fields.map(function (f) { return f.value.slice(0, 1000) });
        go.disabled = true;
        call({ a: 'cfp', t: T, f: 'nps', s: s, ans: ans }).then(function (r) {
          if (r && r.ok) { sent = r; return thanks() }
          go.disabled = false;
          if (r && (r.reason === 'score' || r.reason === 'bad')) { err.textContent = X.pick || ''; return }
          fail(errMsg(r, X.err));
        });
      };
    }
    function thanks() {
      var X = langs[LG].tx || {}, r = sent, g = r.g;
      clear(panel);
      var top = el('div', { cls: 'ydcf-top' }, [el('span')]); var ls = langSwitch(langs, thanks); if (ls) top.appendChild(ls); panel.appendChild(top);
      var ty = (X.ty && X.ty[g]) || r.ty || '';
      var h = title(ty); panel.appendChild(h);
      if (r.rev && /^https:\/\/[^\s"<>]{4,300}$/.test(r.rev)) {
        var lbl = g === 'p' ? (X.rev || r.revl) : (X.revn || r.revl);
        panel.appendChild(el('div', { cls: 'ydcf-actions' }, [el('a', { cls: withCls('ydcf-btn' + (g === 'p' ? '' : ' ydcf-btn--ghost'), g === 'p' ? CLS.btn : CLS.btn2), href: r.rev, target: '_blank', rel: 'noopener', text: lbl || '' })]));
      }
      h.focus({ preventScroll: true });
    }
    draw();
  }
})();
