/** Run against a local or deployed site with Playwright installed. */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.UI_TEST_BASE_URL || 'http://127.0.0.1:3000';
const targets = ['#formations-securite', '#formation-vtc', '#bts', '#bachelors', '#masteres', '#titres-professionnels'];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });

try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const response = await page.goto(base, { waitUntil: 'load' });
    assert.equal(response.status(), 200);
    const hero = page.locator('[aria-labelledby="home-hero-title"]');
    const menu = hero.getByRole('navigation', { name: 'Accès direct aux formations' });
    const carousel = hero.getByRole('region', { name: 'Nos univers de formation' });
    const activeLink = menu.locator('a[aria-current="true"]');
    const activeSlide = carousel.locator('[data-current="true"] a');
    const broken = await hero.locator('a').evaluateAll(links => links.map(a => a.getAttribute('href'))
      .filter(href => !href?.startsWith('#') || !document.getElementById(href.slice(1))));
    assert.deepEqual(broken, [], 'Every hero link must reach a section on the homepage');
    assert.deepEqual(await menu.getByRole('link').evaluateAll(links => links.map(a => a.hash)), targets);

    for (const target of targets) {
      assert.equal(await activeLink.count(), 1);
      assert.equal(await activeLink.getAttribute('href'), target);
      assert.equal(await activeSlide.getAttribute('href'), target);
      await carousel.getByRole('button', { name: 'Univers suivant' }).click();
    }

    await menu.getByRole('link', { name: 'Chauffeur VTC' }).click();
    await page.waitForURL(new URL('#formation-vtc', base).href);
    assert.equal(await activeLink.getAttribute('href'), '#formation-vtc');
    assert.equal(await activeSlide.getAttribute('href'), '#formation-vtc');

    if (width === 1440) {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await carousel.getByRole('button', { name: 'Reprendre le défilement des univers' }).click();
      await page.mouse.move(0, 0);
      await menu.locator('a[href="#bts"][aria-current="true"]').waitFor({ timeout: 15000 });
      assert.equal(await activeSlide.getAttribute('href'), '#bts');
    }
    await page.close();
  }
  console.log('Homepage hero links and carousel selection verified on desktop and mobile.');
} finally {
  await browser.close();
}
