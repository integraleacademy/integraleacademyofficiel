'use client';

import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AD_SESSION_COOKIE, grantedAdSession, readAdClick, readAdSession, type AdClick } from '@/lib/google-ad-click';

function currentSession() {
  const part = document.cookie.split('; ').find(item => item.startsWith(AD_SESSION_COOKIE + '='));
  try { return readAdSession(part && decodeURIComponent(part.slice(AD_SESSION_COOKIE.length + 1))); }
  catch { return readAdSession(); }
}

function saveSession(value: string) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = AD_SESSION_COOKIE + '=' + encodeURIComponent(value) + '; Path=/; SameSite=Lax' + secure;
}

const preferencesEvent = 'academy-ad-preferences';

export function AdPreferenceButton() {
  return <button type="button" className="font-bold underline underline-offset-4" onClick={() => window.dispatchEvent(new Event(preferencesEvent))}>Modifier mon choix pour Google Ads</button>;
}

export function AdClickPreference() {
  const params = useSearchParams();
  const pending = useRef<AdClick | undefined>(undefined);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener(preferencesEvent, open);
    return () => window.removeEventListener(preferencesEvent, open);
  }, []);

  useEffect(() => {
    const click = params && readAdClick(params);
    if (!click) return;
    const session = currentSession();
    if (session.choice === 'granted') saveSession(grantedAdSession(click));
    if (session.choice === 'unset') {
      pending.current = click;
      setVisible(true);
    }
  }, [params]);

  function choose(granted: boolean) {
    const previous = currentSession();
    const click = pending.current || (previous.choice === 'granted' ? previous.click : undefined);
    saveSession(granted ? grantedAdSession(click) : 'denied');
    pending.current = undefined;
    setVisible(false);
  }

  if (!visible) return null;
  return <aside aria-labelledby="ad-choice-title" className="fixed inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[10000] mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:left-auto sm:right-5">
    <h2 id="ad-choice-title" className="text-base font-bold">Mesure des demandes issues de Google Ads</h2>
    <p className="mt-2 text-sm leading-5">Acceptez-vous que nous conservions l’identifiant du clic pendant cette session pour relier votre éventuelle demande de formation à la publicité Google ?</p>
    <div className="mt-3 flex gap-2">
      {(['Refuser', 'Accepter'] as const).map(label => <button key={label} type="button" className="flex-1 rounded-lg border border-slate-400 px-4 py-2 text-sm font-bold hover:bg-slate-100" onClick={() => choose(label === 'Accepter')}>{label}</button>)}
    </div>
  </aside>;
}
