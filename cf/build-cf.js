// Builds the Customer Flows form script (cf/cf.js -> dist/cf.min.js) and prints the two lines for the client page.
const { minify } = require('terser'); const fs = require('fs'); const crypto = require('crypto');
const REPO = process.env.REPO || 'Toqello/toqello-app';
(async () => {
  const src = fs.readFileSync(__dirname + '/cf.js', 'utf8');
  const VER = (/var CF_VER = '(cf-[\d.]+)'/.exec(src) || [])[1]; if (!VER) throw 'no CF_VER';
  let js = (await minify(src, { compress: { passes: 2 }, mangle: true, format: { ascii_only: true } })).code;
  js = '/*! my.YellowDolphins Customer Flows ' + VER + ' */' + js;
  fs.mkdirSync(__dirname + '/../dist', { recursive: true });
  fs.writeFileSync(__dirname + '/../dist/cf.min.js', js);
  const sri = 'sha384-' + crypto.createHash('sha384').update(js).digest('base64');
  const url = `https://cdn.jsdelivr.net/gh/${REPO}@${process.env.REF || VER}/dist/cf.min.js`;
  console.log('cf', VER, js.length, 'bytes, gzip', require('zlib').gzipSync(js).length);
  console.log(`<div id="ydcf" data-flow="onb"></div>\n<script src="${url}" integrity="${sri}" crossorigin="anonymous" defer></script>`);
})();
