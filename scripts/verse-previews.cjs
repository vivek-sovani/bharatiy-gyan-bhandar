// Draws public/og/verses/<id>.jpg, the picture a chat app shows for a verse link, from the card on each built verse and hymn page.
// Run after a verse's words change: npm run build && node scripts/verse-previews.cjs   (needs Playwright)
const { chromium } = require('playwright');
const fs = require('fs');
const http = require('http');
const path = require('path');

const OUT = path.join(__dirname, '../out');
const TO = path.join(__dirname, '../public/og/verses');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2' };

(async () => {
  const server = http.createServer((req, res) => {
    let file = path.join(OUT, decodeURIComponent(req.url.split('?')[0]));
    if (file.endsWith('/')) file += 'index.html';
    if (!file.startsWith(OUT) || !fs.existsSync(file)) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  }).listen(0);
  const base = `http://localhost:${server.address().port}`;
  const pages = fs.readdirSync(path.join(OUT, 'verse-text')).map((f) => {
    const id = f.replace('.json', '');
    return { id, at: JSON.parse(fs.readFileSync(path.join(OUT, 'verse-text', f), 'utf8')).path ?? `/verses/${id}/` };
  });
  fs.mkdirSync(TO, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext();
  await context.addInitScript(() => { localStorage['bgb-lang'] = 'mr'; localStorage['bgb-theme'] = 'cream'; });
  await Promise.all([0, 1, 2, 3].map(async (k) => {
    const page = await context.newPage();
    for (let i = k; i < pages.length; i += 4) {
      await page.goto(`${base}${pages[i].at}`, { waitUntil: 'domcontentloaded' });
      // A save button that is ready means the card has been drawn with its fonts.
      await page.locator('.verse-share-actions .today-go:not([disabled])').waitFor();
      const jpg = await page.evaluate(() => {
        const card = document.querySelector('.verse-share canvas');
        const c = document.createElement('canvas');
        c.width = c.height = 900;
        const ctx = c.getContext('2d');
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--paper-elev');
        ctx.fillRect(0, 0, 900, 900);
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(card, 90, 0, 720, 900);
        return c.toDataURL('image/jpeg', 0.85).split(',')[1];
      });
      fs.writeFileSync(path.join(TO, `${pages[i].id}.jpg`), Buffer.from(jpg, 'base64'));
    }
  }));
  await browser.close();
  server.close();
  console.log(`verse previews: ${pages.length} → public/og/verses/`);
})();
