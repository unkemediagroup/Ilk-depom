const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
(async () => { const dir = __dirname, out = process.argv[2], ids = (process.argv[3] || '1-20'); const [a, b2] = ids.split('-').map(Number); const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
  const srv = http.createServer((rq, rs) => { const f = path.join(dir, decodeURIComponent(rq.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { rs.writeHead(404); rs.end(); } else { rs.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); rs.end(d); } }); }).listen(0);
  const br = await chromium.launch(), p = await br.newPage(); p.on('console', m => console.log(m.text())); p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('http://localhost:' + srv.address().port + '/thumbs2.html'); await p.waitForFunction('window.READY', { timeout: 60000 });
  fs.mkdirSync(out, { recursive: true });
  for (let n = a; n <= (b2 || a); n++) { const d = await p.evaluate(i => document.getElementById('c' + i).toDataURL('image/png'), n); fs.writeFileSync(path.join(out, n + '.kapak.png'), Buffer.from(d.split(',')[1], 'base64')); }
  await br.close(); srv.close(); })();
