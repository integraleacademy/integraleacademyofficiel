import assert from 'node:assert/strict';
import test from 'node:test';
import { playVisibleFilm, prefersMutedFilms, rememberFilmMute } from '../src/lib/course-film-sound';

test('la lecture avec son est demandée par défaut et le choix explicite peut être modifié', () => {
  assert.equal(prefersMutedFilms(), false);
  rememberFilmMute(true);
  assert.equal(prefersMutedFilms(), true);
  rememberFilmMute(false);
  assert.equal(prefersMutedFilms(), false);
});

test('la bande-son continue si le navigateur autorise la lecture automatique audible', async () => {
  const attempts: boolean[] = [];
  const video = { muted: false, async play() { attempts.push(this.muted); } };
  await playVisibleFilm(video, () => true, () => assert.fail('Le navigateur autorise déjà le son'));
  assert.deepEqual(attempts, [false]);
});

test('un refus du son laisse la vidéo défiler sans enregistrer une préférence pour le silence', async () => {
  const attempts: boolean[] = [];
  const video = { muted: false, async play() {
    attempts.push(this.muted);
    if (!this.muted) throw new DOMException('Gesture required', 'NotAllowedError');
  } };
  await playVisibleFilm(video, () => true, () => { video.muted = true; });
  assert.deepEqual(attempts, [false, true]);
  assert.equal(prefersMutedFilms(), false);
});

test('une pause, un blocage même en sourdine ou une erreur média ne déclenchent pas de relance', async () => {
  for (const [muted, visible, name] of [[false, false, 'NotAllowedError'], [true, true, 'NotAllowedError'], [false, true, 'NotSupportedError']] as const) {
    let attempts = 0;
    const video = { muted, async play() { attempts++; throw new DOMException('Playback failed', name); } };
    await assert.rejects(playVisibleFilm(video, () => visible, () => assert.fail('Aucune relance attendue')), { name });
    assert.equal(attempts, 1);
  }
});
