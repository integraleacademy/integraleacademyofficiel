import assert from 'node:assert/strict';
import test from 'node:test';
import { courseFilmSound, playVisibleFilm } from '../src/lib/course-film-sound';

test('les films commencent sans son et partagent le choix du visiteur sur la même fiche', () => {
  const page = {};
  const film = (parent: object) => ({ closest: () => parent }) as unknown as Element;
  assert.equal(courseFilmSound(film(page)).muted, true);
  courseFilmSound(film(page)).muted = false;
  assert.equal(courseFilmSound(film(page)).muted, false);
  assert.equal(courseFilmSound(film({})).muted, true);
});

test('une vidéo visible démarre sans clic même si le navigateur refuse le son', async () => {
  const attempts: boolean[] = [];
  const video = { muted: false, async play() {
    attempts.push(this.muted);
    if (!this.muted) throw new DOMException('Gesture required', 'NotAllowedError');
  } };
  await playVisibleFilm(video, () => true);
  assert.deepEqual(attempts, [false, true]);
});

test('une pause, un blocage même en sourdine ou une erreur média ne déclenchent pas de relance', async () => {
  for (const [muted, visible, name] of [[false, false, 'NotAllowedError'], [true, true, 'NotAllowedError'], [false, true, 'NotSupportedError']] as const) {
    let attempts = 0;
    const video = { muted, async play() { attempts++; throw new DOMException('Playback failed', name); } };
    await assert.rejects(playVisibleFilm(video, () => visible), { name });
    assert.equal(attempts, 1);
  }
});
