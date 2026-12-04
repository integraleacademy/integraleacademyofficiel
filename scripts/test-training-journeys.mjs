/** Run against a running site with Playwright installed, as for test-site-ui.mjs. */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.UI_TEST_BASE_URL || 'http://127.0.0.1:3000';
const routes = [
  ...['aps', 'a3p-apr', 'ssiap-1', 'ssiap-2', 'ssiap-3', 'sst'].map(slug => '/formations-securite/' + slug),
  '/despvaeouinitial', '/dirigeant', '/vaedirigeant', '/vtc', '/bts',
  ...['mos', 'mco', 'ndrc', 'commerce-international', 'professions-immobilieres', 'comptabilite-gestion', 'gpme'].map(slug => '/bts/' + slug),
];

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1508, height: 800 }, reducedMotion: 'reduce' });
  await page.addInitScript(() => sessionStorage.setItem('integrale-academy-project-popup-dismissed', 'true'));
  let mosLayout;
  for (const route of routes) {
    const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 200, route);
    if (route.startsWith('/bts/')) {
      const course = page.locator('main[data-bts]');
      await course.waitFor();
      assert.equal(await page.locator('#global-contact-cta-title, #project-popup-title').count(), 0, route);
      assert.equal(await page.locator('[data-site-footer]').count(), 1, route);
      const layout = await course.evaluate(root => {
        const template = root.querySelector('[data-course-design]');
        const signature = element => `${element.tagName}.${element.className}`;
        return {
          sections: [...template.children].filter(el => el.tagName !== 'SCRIPT').map(signature),
          colour: getComputedStyle(root).getPropertyValue('--bts-700').trim(),
          accordions: ['metier', 'alternance', 'programme', 'examens', 'admission'].map(id => root.querySelectorAll(`#${id} details`).length),
          benefits: [...root.querySelectorAll('#avantages-bts img')].map(img => img.getAttribute('src')),
          reviews: [...root.querySelectorAll('#avis-google article')].map(card => card.querySelector('h3')?.textContent),
          footerActions: [...document.querySelectorAll('[data-fixed-actions]')].map(el => el.getAttribute('data-fixed-actions')),
        };
      });
      if (route === '/bts/mos') mosLayout = layout;
      else assert.deepEqual(layout, mosLayout, route);
    }

    const journey = page.locator('section[data-visual-format="landscape"][data-enhanced="true"]');
    await journey.waitFor({ state: 'attached' });
    const positions = await journey.evaluate(section => {
      const group = section.firstElementChild;
      const scale = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
      const top = parseFloat(getComputedStyle(group).top) * scale;
      const track = section.getBoundingClientRect();
      return { top, start: scrollY + track.top - top, travel: track.height - group.getBoundingClientRect().height };
    });
    assert.ok(positions.travel > 0, route);
    await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), positions.start - 80);
    await page.mouse.move(400, 440);
    const stepCount = route === '/formations-securite/a3p-apr' ? 2 : 4;
    assert.equal(await journey.locator('nav button').count(), stepCount, route);
    if (route === '/formations-securite/a3p-apr') {
      const sectionLabels = await page.locator('main p').filter({ hasText: /^\d{2} — / }).allTextContents();
      assert.deepEqual(sectionLabels.map(label => label.slice(0, 2)),
        ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10']);
      assert.equal(await page.getByRole('heading', { name: 'Un cadre sérieux pour un métier exigeant' }).count(), 0);
      const skills = page.locator('#competences');
      const exercise = page.locator('#pedagogie article');
      assert.equal(await skills.getByRole('heading', { name: 'Évaluer les risques' }).count(), 1);
      assert.doesNotMatch(await page.locator('#metier').innerText(), /risques/i);
      assert.doesNotMatch(await journey.locator('header + ol').textContent(), /risques/i);
      assert.equal(await exercise.count(), 1);
      assert.doesNotMatch(await exercise.innerText(), /risques/i);
      assert.equal(await exercise.locator('img').count(), 1);
      assert.deepEqual(await exercise.locator('ol li strong').allTextContents(),
        ['Briefing', 'Découverte du lieu', 'Répartition des rôles', 'Mise en situation', 'Débriefing']);
    }
    const order = Array.from({ length: stepCount }, (_, index) => index + 1);
    for (const step of [...order, ...order.slice(0, -1).reverse(), stepCount]) {
      const y = positions.start + (step - 0.5) * positions.travel / stepCount;
      await page.mouse.wheel(0, y - await page.evaluate(() => scrollY));
      await page.waitForFunction(y => Math.abs(scrollY - y) < 3, y);
      await journey.locator('nav button').nth(step - 1).and(page.locator('[aria-current="step"]')).waitFor();
      const layout = await journey.evaluate(section => {
        const panel = section.querySelector('li[data-current="true"]');
        const visual = panel.querySelector('[data-scene]');
        const bottom = Math.max(panel.firstElementChild.getBoundingClientRect().bottom, visual.getBoundingClientRect().bottom);
        const next = section.querySelector('[data-journey-continuation]').firstElementChild;
        return { top: section.querySelector('header').getBoundingClientRect().top, gap: next.getBoundingClientRect().top - bottom };
      });
      assert.ok(Math.abs(layout.top - positions.top) < 3, route + ' étape ' + step + ' hors du point d’arrêt');
      assert.ok(layout.gap >= -1 && layout.gap <= 48, route + ' espace sous le bloc ' + layout.gap);
      if (step === 3) {
        const offset = await journey.evaluate(section => {
          const visual = section.querySelector('li[data-current="true"] [data-scene]');
          const title = visual.querySelector('[data-practice-title]');
          const sheet = visual.querySelector('[data-practice-sheet]');
          return title && sheet ? Math.abs(title.getBoundingClientRect().top - sheet.getBoundingClientRect().top) : 0;
        });
        assert.ok(offset <= 24, route + ' alignement du titre et des exercices ' + offset);
      }
    }
    const exit = positions.start + positions.travel + 120;
    await page.mouse.wheel(0, exit - await page.evaluate(() => scrollY));
    await page.waitForFunction(y => Math.abs(scrollY - y) < 3, exit);
    const heading = await journey.locator('header').first().boundingBox();
    assert.ok(heading.y < positions.top - 80, route + ' sortie après la dernière étape');
    console.log(route + ' OK');
  }
} finally {
  await browser.close();
}
