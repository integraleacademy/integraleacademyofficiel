// The presentation and the Néo report on A3P share the visitor's explicit sound choice.
const preferences = new WeakMap<Element, { muted: boolean }>();

export function courseFilmSound(element: Element) {
  const page = element.closest('[data-course-design]') ?? element;
  let preference = preferences.get(page);
  if (!preference) {
    preference = { muted: true };
    preferences.set(page, preference);
  }
  return preference;
}

export async function playVisibleFilm(video: Pick<HTMLVideoElement, 'play' | 'muted'>, stillVisible: () => boolean) {
  try {
    await video.play();
  } catch (error) {
    // Permission to play sound on one film does not necessarily transfer to the next.
    if (!(error instanceof DOMException && error.name === 'NotAllowedError') || video.muted || !stillVisible()) throw error;
    video.muted = true;
    await video.play();
  }
}
