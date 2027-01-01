// Optional fresh capture of the public shop only. This uses no signed-in session.
// The default render always uses the reviewed captures in assets/site.
const fs = require('node:fs');
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { shop } = require('../src/edit.json');
async function capture() {
  assert.equal(
    shop,
    'https://njeri-ink-nairobi.crewapps.site/',
    'Update this check for your own audited public site.',
  );
  const dir = 'out/new-captures';
  fs.mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' }),
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 411, height: 785 },
      deviceScaleFactor: 3,
      hasTouch: true,
      isMobile: true,
    });
    await page.route('**/*', (r) =>
      new URL(r.request().url()).origin === new URL(shop).origin ? r.continue() : r.abort(),
    );
    const response = await page.goto(shop);
    assert.equal(response?.status(), 200);
    await page.evaluate(() => document.fonts.ready);
    for (const name of ['Cream', 'Pink', 'Mint', 'Cream']) {
      const button = page.getByRole('radio', { name, exact: true });
      await button.tap();
      await page.waitForFunction(
        (colour) =>
          document.querySelector('svg[aria-label]')?.getAttribute('aria-label').includes(colour),
        name,
      );
      assert(await button.isChecked());
      const mail = await page.locator('a[href^="mailto:"]').first().getAttribute('href');
      assert(new URL(mail).searchParams.get('subject')?.includes(name));
      await page.waitForTimeout(550);
      assert.equal(await page.evaluate(() => window.scrollY), 0);
      await page.screenshot({ path: dir + '/live-' + name + '.png' });
      console.log('Checked', name);
    }
  } finally {
    await browser.close();
  }
}
capture().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
