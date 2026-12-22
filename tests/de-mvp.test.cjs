const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4187';
const api = 'https://inquiry.panpantechnology.com/api/inquiries';

test('German MVP pages responsive layout and inquiry flow', async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    const context = await browser.newContext();
    await context.addInitScript(() => {
      window.qaEvents = [];
      document.addEventListener('einksmart:analytics', (e) => window.qaEvents.push(e.detail));
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));

    const dePaths = [
      '/de/',
      '/de/produkte.html',
      '/de/e-paper-digital-signage.html',
      '/de/kontakt.html',
      '/de/datenschutz.html',
      '/de/produkte/canvas-a2-28-5.html',
      '/de/produkte/canvas-a1-40-5.html',
      '/de/produkte/canvas-a3-20-2.html',
      '/de/produkte/canvas-31-5.html',
      '/de/produkte/e6-displaymodule.html',
      '/de/blog/',
      '/de/blog/grosse-e-ink-displays-vergleich.html',
      '/de/blog/alternativen-zu-samsung-the-frame.html',
      '/de/blog/farbige-e-ink-bilderrahmen-2026.html',
    ];

    for (const width of [1440, 390, 360]) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of dePaths) {
        await page.goto(base + path);
        await page.locator('img').evaluateAll((nodes) => nodes.forEach((n) => (n.loading = 'eager')));
        await page.waitForFunction(() => Array.from(document.images).every((n) => n.complete));
        const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
        assert.equal(noOverflow, true, `horizontal overflow ${width} ${path}`);
        const broken = await page
          .locator('img[src]')
          .evaluateAll((nodes) => nodes.filter((n) => !n.complete || n.naturalWidth === 0).map((n) => n.src));
        assert.deepEqual(broken, [], `broken images ${path}`);
      }
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(base + '/de/kontakt.html?model=AES-2850V&intent=sample');
    assert.equal(await page.locator('[name=model]').inputValue(), 'AES-2850V');
    assert.equal(await page.locator('[name=intent]').inputValue(), 'sample');
    assert.ok((await page.locator('[data-prefill-note]').textContent()).includes('Vorausgewähltes Modell:'));

    await page.locator('[name=name]').fill('LOCAL QA DE');
    await page.locator('[name=email]').fill('qa-de@example.test');
    let payload;
    await page.route(api, async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ status: 500, contentType: 'application/json', body: '{"ok":false}' });
    });
    await page.locator('button[type=submit]').click();
    await page.waitForSelector('[data-inquiry-status][data-state=error]');
    assert.ok((await page.locator('[data-inquiry-status]').textContent()).includes('Der Eingang konnte nicht bestätigt werden'));
    assert.equal(payload.language, 'de');
    assert.equal(payload.product_interest, 'AES-2850V - sample');

    await page.unroute(api);
    await page.route(api, (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
    );
    await page.locator('button[type=submit]').click();
    await page.waitForSelector('[data-inquiry-status][data-state=success]');
    assert.ok((await page.locator('[data-inquiry-status]').textContent()).includes('Ihre Anfrage ist eingegangen'));
    const leadEvents = await page.evaluate(() => window.qaEvents.filter((e) => e.name === 'generate_lead'));
    assert.equal(leadEvents.length, 1);
    assert.deepEqual(errors, []);
    await context.close();
  } finally {
    await browser.close();
  }
});
