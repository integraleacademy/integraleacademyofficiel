const preferenceKey = 'integraleacademy:film-muted';
let mutedInMemory = false;

/** Only an explicit sound choice is shared by the films in this tab. */
export function prefersMutedFilms() {
  try {
    const stored = window.sessionStorage.getItem(preferenceKey);
    if (stored !== null) return stored === 'true';
  } catch { /* Storage can be unavailable in private browsing. */ }
  return mutedInMemory;
}

export function rememberFilmMute(muted: boolean) {
  mutedInMemory = muted;
  try { window.sessionStorage.setItem(preferenceKey, String(muted)); } catch { /* Keep the choice in memory. */ }
}

export function onFilmActivation(activate: () => void) {
  function handle(event: Event) {
    if (!event.isTrusted || document.hidden) return;
    if (event instanceof KeyboardEvent && (event.repeat || !['Enter', ' '].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey)) return;
    // Let the player handle its own sound, seek and pause buttons.
    if (event.target instanceof Element && event.target.closest('video, audio, iframe, [data-film-control], input, textarea, select, [contenteditable="true"]')) return;
    activate();
  }
  // A tap on ordinary text in iOS can emit pointerup without a click.
  // Native scrolling cancels the touch pointer before pointerup.
  function handleTap(event: PointerEvent) {
    if (event.isPrimary && (event.pointerType === 'touch' || event.pointerType === 'pen')) handle(event);
  }
  document.addEventListener('pointerup', handleTap);
  document.addEventListener('click', handle);
  document.addEventListener('keydown', handle);
  return () => {
    document.removeEventListener('pointerup', handleTap);
    document.removeEventListener('click', handle);
    document.removeEventListener('keydown', handle);
  };
}

export async function playVisibleFilm(video: Pick<HTMLVideoElement, 'play' | 'muted'>, stillVisible: () => boolean, muteForAutoplay: () => void) {
  try {
    await video.play();
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'NotAllowedError') || video.muted || !stillVisible()) throw error;
    muteForAutoplay();
    await video.play();
  }
}
