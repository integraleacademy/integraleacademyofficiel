'use client';

import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { LaunchFireworks, type FireworkControls } from './LaunchFireworks';
import { LaunchSky } from './LaunchSky';
import styles from './LaunchWelcome.module.css';

const sessionKey = 'ia-welcome-december-2026';
let dismissedInTab = false;

function wasDismissed() {
  try { return dismissedInTab || sessionStorage.getItem(sessionKey) === '1'; }
  catch { return dismissedInTab; }
}

function WelcomeDialog({ onDismiss }: { onDismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const discover = useRef<HTMLButtonElement>(null);
  const fireworks = useRef<FireworkControls | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const [leaving, setLeaving] = useState(false);

  useLayoutEffect(() => {
    const node = dialog.current;
    if (!node?.showModal) { onDismiss(); return; }
    node.showModal();
    discover.current?.focus({ preventScroll: true });
    return () => { window.clearTimeout(closeTimer.current); node.close(); };
  }, [onDismiss]);

  function dismiss() {
    if (leaving) return;
    function finish() { dialog.current?.close(); onDismiss(); }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
    setLeaving(true);
    closeTimer.current = window.setTimeout(finish, 340);
  }

  return createPortal(
    <dialog ref={dialog} className={styles.dialog} data-leaving={leaving || undefined}
      aria-labelledby="launch-welcome-title" onCancel={event => { event.preventDefault(); dismiss(); }}>
      <div className={styles.sky}>
        <LaunchSky className={styles.skyArt} />
        <LaunchFireworks className={styles.fireworks} controls={fireworks} />
      </div>
      <div className={styles.frame}>
        <div className={styles.masthead}>
          <Image className={styles.logo} src="/images/logo.png" width={5906} height={1772}
            sizes="(max-width: 600px) 140px, 190px" loading="eager" alt="Intégrale Academy" />
          <button type="button" className={styles.skip} onClick={dismiss} aria-label="Passer l’introduction">
            Passer <span className={styles.cross} aria-hidden="true">×</span>
          </button>
        </div>
        <div className={styles.message}>
          <div className={styles.ornament} aria-hidden="true"><i /><b>✦</b><i /></div>
          <h2 className={styles.title} id="launch-welcome-title">
            <span className={styles.welcome}>Bienvenue</span>{' '}
            <span className={styles.subtitle}>sur notre nouveau site internet.</span>
          </h2>
          <button ref={discover} type="button" className={styles.discover} onClick={() => {
            fireworks.current?.bouquet();
            dismiss();
          }}>
            Découvrir le site <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className={styles.foot}>
          <p>Faites le premier pas vers votre futur métier&nbsp;!</p>
          <button type="button" className={styles.bouquet} onClick={() => fireworks.current?.bouquet()}>
            <span aria-hidden="true">✧</span> Lancer un bouquet
          </button>
        </div>
      </div>
    </dialog>, document.body
  );
}

export function LaunchWelcome({ endsAt }: { endsAt: number }) {
  const [view, setView] = useState<'checking' | 'open' | 'ready' | 'expired'>('checking');
  const replay = useRef<HTMLButtonElement>(null);
  const openedByReplay = useRef(false);

  useEffect(() => {
    let timer: number;
    function checkDeadline() {
      window.clearTimeout(timer);
      const remaining = endsAt - Date.now();
      if (remaining <= 0) { setView('expired'); return; }
      // Browsers use a signed 32-bit delay. A visit can start more than 24 days before expiry.
      timer = window.setTimeout(checkDeadline, Math.min(remaining, 2_147_000_000));
    }
    setView(window.location.hash || wasDismissed() ? 'ready' : 'open');
    checkDeadline();
    window.addEventListener('pageshow', checkDeadline);
    document.addEventListener('visibilitychange', checkDeadline);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pageshow', checkDeadline);
      document.removeEventListener('visibilitychange', checkDeadline);
    };
  }, [endsAt]);

  const dismiss = useCallback(() => {
    dismissedInTab = true;
    try { sessionStorage.setItem(sessionKey, '1'); } catch { /* The in-memory flag covers this visit. */ }
    setView(Date.now() < endsAt ? 'ready' : 'expired');
    const target = openedByReplay.current ? replay.current : document.getElementById('home-hero-title');
    target?.focus({ preventScroll: true });
  }, [endsAt]);

  if (view === 'expired') return null;
  return <div hidden={view === 'checking'} data-home-welcome-pending={view !== 'ready' || undefined}>
    <button ref={replay} type="button" className={styles.replay} onClick={() => {
      openedByReplay.current = true;
      setView(Date.now() < endsAt ? 'open' : 'expired');
    }}>
      <span aria-hidden="true">✧</span> Revoir l’animation
    </button>
    {view === 'open' && <WelcomeDialog onDismiss={dismiss} />}
  </div>;
}
