/** Start the site, install Playwright locally and run this script with Node. */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.UI_TEST_BASE_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ['--autoplay-policy=document-user-activation-required'],
});

function installTestPlayer({ policy, initialVolume }) {
  let interacted = false;
  window.addEventListener('click', event => { if (event.isTrusted) interacted = true; }, true);
  window.filmPlayers = {};
  window.YT = { Player: class {
    constructor(frame, { events }) {
      this.events = events;
      this.state = -1;
      this.muted = true;
      this.volume = initialVolume;
      this.attempts = [];
      window.filmPlayers[frame.closest('[data-film]').dataset.film] = this;
      setTimeout(() => this.events.onReady({ target: this }), 0);
    }
    playVideo() {
      this.attempts.push(this.muted);
      // YouTube can accept the gesture before it has received the first media frame.
      if (policy === 'blocked' && interacted && this.state === -1) return;
      if (policy === 'forced-mute' && !interacted) this.muted = true;
      if (policy === 'allowed' || policy === 'forced-mute' || interacted || (policy === 'muted-only' && this.muted)) this.setState(1);
      else setTimeout(() => this.events.onAutoplayBlocked({ target: this }), 0);
    }
    setState(state) { this.state = state; this.events.onStateChange({ target: this, data: state }); }
    pauseVideo() { this.setState(2); }
    getPlayerState() { return this.state; }
    getVolume() { return this.volume; }
    setVolume(value) { this.volume = value; }
    isMuted() { return this.muted; }
    mute() { this.muted = true; }
    unMute() { this.muted = false; }
    destroy() {}
  } };
}

async function showPlayer(section) {
  // Pinned sections on A3P can shift the target while the page is loading.
  await section.page().waitForFunction(key => {
    const target = document.querySelector(`[data-film="${key}"] [class*="_stage"]`);
    target?.scrollIntoView({ block: 'center', behavior: 'instant' });
    return Boolean(window.filmPlayers[key]);
  }, await section.getAttribute('data-film'), { polling: 200 });
}

try {
  const nativeCases = [
    ['/bts/mos', 1440, '/bts-mos/paysage.mp4', true],
    ['/bts/mos', 390, '/bts-mos/portrait.mp4', false],
    ['/formations-securite/aps', 1440, '/aps/presentation.mp4', true],
    ['/formations-securite/a3p-apr', 390, '/a3p/presentation.mp4', false],
    ['/dirigeant', 390, '/desp/initiale-ou-vae.mp4', false],
    ['/vaedirigeant', 1440, '/desp/initiale-ou-vae.mp4', true],
    ['/despvaeouinitial', 390, '/desp/initiale-ou-vae.mp4', false],
    ['/vtc', 390, '/vtc/preparer-un-itineraire.mp4', false],
  ];
  for (const [path, width, file, activateBeforeScroll] of nativeCases) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    if (!activateBeforeScroll) {
      // Headless Chromium can allow sound even on a fresh visit. Exercise the
      // policy refusal while letting the real MP4 decode and play in the browser.
      await page.addInitScript(() => {
        const nativePlay = HTMLMediaElement.prototype.play;
        let activated = false;
        document.addEventListener('click', event => { if (event.isTrusted) activated = true; }, true);
        HTMLMediaElement.prototype.play = function () {
          if (!activated && !this.muted) return Promise.reject(new DOMException('Gesture required', 'NotAllowedError'));
          return nativePlay.call(this);
        };
      });
    }
    await page.goto(base + path, { waitUntil: 'domcontentloaded' });
    const selector = path === '/vtc' ? '#extrait-vtc' : '#presentation-video';
    const section = page.locator(selector);
    const video = section.locator('video');
    if (path === '/bts/mos') assert.equal(await video.locator('source').count(), 2);
    if (activateBeforeScroll) await page.locator('h1').click();
    if (!activateBeforeScroll) {
      await page.waitForFunction(selector => {
        const section = document.querySelector(selector);
        section?.querySelector('video')?.scrollIntoView({ block: 'center', behavior: 'instant' });
        return section?.querySelector('[data-film-control="play"]');
      }, selector, { polling: 200 });
      assert.deepEqual(await video.evaluate(v => [v.paused, v.muted, v.currentTime]), [true, false, 0]);
      const start = section.getByRole('button', { name: 'Lire avec le son' });
      if (path === '/bts/mos' || path === '/vtc') await start.click();
      else await section.getByRole('heading').first().click();
    }
    await page.waitForFunction(selector => {
      const element = document.querySelector(selector)?.querySelector('video');
      element?.scrollIntoView({ block: 'center', behavior: 'instant' });
      return element?.currentTime > .2 && !element.muted && element.volume > 0;
    }, selector, { polling: 200 });
    assert.ok(await video.evaluate((v, suffix) => v.controls && new URL(v.currentSrc).pathname.endsWith(suffix), file));
    const disable = section.getByRole('button', { name: 'Couper le son' });
    if (await disable.count()) {
      await disable.click();
      await section.getByRole('heading').first().click();
      assert.equal(await video.evaluate(v => v.muted), true);
      await section.getByRole('button', { name: 'Activer le son' }).click();
      assert.ok(await video.evaluate(v => !v.paused && !v.muted && v.volume > 0));
    }
    await video.evaluate(v => v.pause());
    await page.waitForFunction(selector => !document.querySelector(selector).querySelector('video').autoplay, selector);
    await section.getByRole('heading').first().click();
    assert.ok(await video.evaluate(v => v.paused));
    await page.close();
    console.log(`${path} · ${width}px · ${file} OK`);
  }
  const scenarios = [
    ['/formations-securite/aps', 'aps', 'allowed', 37, 1440],
    ['/formations-securite/a3p-apr', 'a3p', 'muted-only', 0, 1440],
    ['/formations-securite/aps', 'aps', 'blocked', 63, 390],
    ['/dirigeant', 'desp', 'muted-only', 42, 390],
    ['/vaedirigeant', 'desp', 'allowed', 59, 1440],
    ['/formations-securite/a3p-apr', 'neo', 'forced-mute', 50, 390],
  ];
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  for (const [path, film, policy, initialVolume, width] of scenarios) {
    const page = await context.newPage();
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(installTestPlayer, { policy, initialVolume });
    // The original YouTube film takes over if a school-hosted MP4 cannot load.
    await page.route('**/videos/**/*.mp4*', route => route.abort());
    await page.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<title>Test</title>' }));
    await page.goto(base + path, { waitUntil: 'domcontentloaded' });
    const section = page.locator(`[data-film="${film}"]`);
    await showPlayer(section);
    const frame = section.locator('iframe');
    await frame.waitFor();
    assert.equal(new URL(await frame.getAttribute('src')).searchParams.get('mute'), '0');
    assert.equal(new URL(await frame.getAttribute('src')).searchParams.get('autoplay'), '1');
    const attempts = [false];
    const start = section.getByRole('button', { name: 'Lire avec le son' });
    if (policy !== 'allowed') await start.waitFor();
    await page.waitForFunction(([key, count]) => window.filmPlayers[key]?.attempts.length >= count, [film, attempts.length]);
    const readPlayer = () => page.evaluate(key => {
      const p = window.filmPlayers[key];
      return { attempts: p.attempts, volume: p.volume, muted: p.muted, state: p.state };
    }, film);
    const initial = await readPlayer();
    assert.deepEqual(initial.attempts, attempts);
    assert.equal(initial.state === 1, policy === 'allowed');
    assert.equal(initial.volume, initialVolume || 70);

    const enable = section.getByRole('button', { name: 'Activer le son' });
    const disable = section.getByRole('button', { name: 'Couper le son' });
    if (policy === 'allowed') {
      await disable.click();
      await enable.press('Enter');
    } else {
      await start.press('Enter');
    }
    await disable.waitFor();
    if (policy === 'blocked') {
      const loading = await readPlayer();
      assert.equal(loading.muted, false);
      assert.equal(loading.state, -1);
      await page.evaluate(key => window.filmPlayers[key].setState(1), film);
    }
    const audible = await readPlayer();
    assert.equal(audible.state, 1);
    assert.equal(audible.muted, false);
    assert.ok(audible.volume > 0);
    await disable.click();
    await enable.waitFor();
    assert.equal((await readPlayer()).muted, true);
    assert.equal((await readPlayer()).state, 1);
    // A change from YouTube's own controls also updates the page button.
    await page.evaluate(key => window.filmPlayers[key].unMute(), film);
    await disable.waitFor();
    if (film === 'a3p') {
      const report = page.locator('[data-film="neo"]');
      await showPlayer(report);
      await page.waitForFunction(() => window.filmPlayers.neo?.getPlayerState() === 1);
      assert.equal((await readPlayer()).state, 2);
    }
    await page.close();
    console.log(`${path} · ${policy} · ${width}px OK`);
  }
  await context.close();
} finally {
  await browser.close();
}
