/** Run against a local or deployed site with Playwright installed. */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.UI_TEST_BASE_URL || 'http://127.0.0.1:3000';
const pages = [
  ['/', '[aria-labelledby="home-hero-title"] > div'],
  ['/formations-securite/aps', '[data-course-content]'],
  ['/formations-securite/ssiap-1', '#presentation-video > div'],
  ['/bts/brochure/merci', '#brochure-thanks'],
  ['/bts/mos', '[aria-labelledby="mos-title"] > div, #presentation-video > div'],
  ['/parcoursalternance', '[data-site-native-scale] .wrap'],
  ['/financements', '#simulateur > div'],
  ['/planning', '#choisir-formation > .page-container'],
  ['/contact', '#coordonnees > div'],
  ['/faq', '[aria-labelledby="faq-contact-title"] > div'],
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  for (const [path, selector] of pages) {
    const response = await page.goto(new URL(path, base).href, { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 200, path);
    await page.locator(selector).first().waitFor({ state: 'visible' });
    for (const width of [390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const { viewport, scroll, content, chrome } = await page.evaluate(selector => {
        function bounds(selector) {
          return Array.from(document.querySelectorAll(selector), element => {
            const { x, right, width } = element.getBoundingClientRect();
            return { x, right, width };
          }).filter(rect => rect.width > 0);
        }
        return {
          viewport: document.documentElement.clientWidth,
          scroll: document.documentElement.scrollWidth,
          content: bounds(selector),
          chrome: bounds('.site-header > .page-container, [data-site-footer] > .page-container'),
        };
      }, selector);

      const gutter = viewport <= 900
        ? Math.max(20, Math.min(40, viewport * .04))
        : Math.max(20, Math.min(88, viewport * .0525));
      const edge = Math.max(0, (viewport - 1520) / 2) + gutter;
      const label = path + ' at ' + width + 'px';
      assert.ok(content.length > 0, label + ' missing content');
      assert.equal(chrome.length, 2, label + ' missing header or footer');
      assert.ok(scroll <= viewport + 1, label + ' horizontal overflow');
      for (const rect of [...chrome, ...content]) {
        assert.ok(Math.abs(rect.x - edge) <= 1, label + ' left edge ' + rect.x);
        assert.ok(Math.abs(viewport - rect.right - edge) <= 1, label + ' right edge ' + rect.right);
      }
    }
  }
  console.log('Section widths match on ' + pages.length + ' representative pages at five viewport sizes.');
} finally {
  await browser.close();
}
