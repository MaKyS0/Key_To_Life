// Screenshots of the running site at fixed lyceum moments, from a browser in another timezone.
// Usage: node scripts/shots.mjs <out-dir> [base-url]   (start the site first: npm run build && npm start)
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';

// Playwright may be installed globally (NODE_PATH), which ESM imports do not search.
const { chromium } = createRequire(import.meta.url)('playwright');

const out = process.argv[2] ?? 'shots';
const base = process.argv[3] ?? 'http://localhost:3000';
mkdirSync(out, { recursive: true });

const MOMENTS = [
  ['fri-1143', '2026-12-11T11:43:27+05:00', ['/', '/zvonki', '/o-litsee', '/kontakty']],
  ['fri-0916', '2026-12-11T09:16:00+05:00', ['/']],
  ['fri-1310', '2026-12-11T13:10:00+05:00', ['/']],
  ['thu-1800', '2026-12-10T18:00:00+05:00', ['/']],
  ['holiday-1216', '2026-12-16T10:00:00+05:00', ['/']],
  ['sat-1226', '2026-12-26T10:00:00+05:00', ['/', '/o-litsee']],
  ['vacation-0105', '2027-01-05T10:00:00+05:00', ['/']],
];
const SIZES = [
  ['desktop', { width: 1440, height: 900 }],
  ['phone', { width: 390, height: 844 }],
];

const browser = await chromium.launch();
const errors = [];
for (const [name, iso, paths] of MOMENTS) {
  for (const [sizeName, viewport] of SIZES) {
    for (const path of paths) {
      const context = await browser.newContext({ viewport, timezoneId: 'Europe/Moscow', locale: 'ru-RU' });
      const page = await context.newPage();
      page.on('console', (m) => m.type() === 'error' && errors.push(`${name} ${path}: ${m.text()}`));
      page.on('pageerror', (e) => errors.push(`${name} ${path}: ${e.message}`));
      await page.clock.setFixedTime(new Date(iso));
      await page.goto(base + path);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(400);
      const file = `${out}/${name}${path === '/' ? '' : path.replaceAll('/', '-')}-${sizeName}.png`;
      await page.screenshot({ path: file, fullPage: sizeName === 'phone' || path === '/o-litsee' });
      await context.close();
    }
  }
}
await browser.close();
console.log(errors.length ? `console errors:\n${errors.join('\n')}` : 'console errors: 0');
process.exit(errors.length ? 1 : 0);
