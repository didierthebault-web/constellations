const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const assert = require('node:assert/strict');
let pw;
try { pw = require('playwright'); }
catch { pw = require(path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')); }

(async () => {
  const root = path.resolve('dist');
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const local = url.pathname.replace(/^\/constellations\//, '/');
    const file = path.resolve(root, '.' + (local === '/' ? '/index.html' : local));
    if (!file.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
    fs.readFile(file, (err, body) => {
      if (err) { res.writeHead(404); return res.end(); }
      const type = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.json': 'application/json' }[path.extname(file)];
      res.writeHead(200, { 'Content-Type': type || 'application/octet-stream' }); res.end(body);
    });
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = process.env.TEST_URL || `http://127.0.0.1:${server.address().port}/constellations/`;
  const browser = await pw.chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || path.join(os.homedir(), 'AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe') });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => route.request().resourceType() === 'image' ? route.abort() : route.continue());
    await page.goto(url);
    await page.waitForSelector('html[data-ready=true]');
    const verify = async selector => {
      await page.waitForFunction(s => [...document.querySelectorAll(s)].every(i => i.complete && i.naturalWidth > 0), selector);
      assert.ok(await page.locator(selector).evaluateAll(images => images.every(i => i.src.startsWith('data:image/png;base64,'))));
    };
    await verify('#intro img, #notice img, .issue-mini img');
    await page.getByRole('button', { name: 'Collection', exact: true }).click();
    await verify('#modal img');
    await page.locator('#close-modal').click();
    await page.screenshot({ path: 'private/test-results/couverture-corrigee.png', fullPage: true });
    await page.locator('#speed').selectOption('0.55');
    await page.locator('#intro [data-action=deploy]').click();
    await page.locator('#animation-status').waitFor({ state: 'hidden', timeout: 10000 });
    assert.equal(await page.locator('#graph [data-node]').count(), 41);
    assert.deepEqual(errors, []);
    const report = { url, passed: true, separateImageRequestsBlocked: true, coverViews: ['introduction', 'panneau exploration', 'notice', 'collection'], animationCompleted: true, errors };
    fs.writeFileSync('private/test-results/cover-report.json', JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
})().catch(err => { console.error(err); process.exit(1); });
