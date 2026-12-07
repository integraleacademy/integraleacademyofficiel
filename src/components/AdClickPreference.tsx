'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AD_SESSION_COOKIE, grantedAdSession, readAdClick, readAdSession } from '@/lib/google-ad-click';

function currentSession() {
  const part = document.cookie.split('; ').find(item => item.startsWith(AD_SESSION_COOKIE + '='));
  try { return readAdSession(part && decodeURIComponent(part.slice(AD_SESSION_COOKIE.length + 1))); }
  catch { return readAdSession(); }
}

function saveSession(value: string) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = AD_SESSION_COOKIE + '=' + encodeURIComponent(value) + '; Path=/; SameSite=Lax' + secure;
}

export function ConsentedAdClick() {
  const params = useSearchParams();
  useEffect(() => {
    if (!params || currentSession().choice !== 'granted') return;
    const click = readAdClick(params);
    if (click) saveSession(grantedAdSession(click));
  }, [params]);
  return null;
}

export function AdClickPreference() {
  const [choice, setChoice] = useState<ReturnType<typeof readAdSession>['choice']>('unset');
  useEffect(() => { setChoice(currentSession().choice); }, []);

  function choose(granted: boolean) {
    if (granted) {
      const session = currentSession();
      const click = readAdClick(new URLSearchParams(location.search)) || (session.choice === 'granted' ? session.click : undefined);
      saveSession(grantedAdSession(click));
    } else {
      saveSession('denied');
    }
    setChoice(granted ? 'granted' : 'denied');
  }

  return <fieldset className="space-y-2" aria-describedby="ad-preference-description">
    <legend className="font-bold text-academy-ink">Mesure des demandes issues de Google Ads</legend>
    <p id="ad-preference-description">Si vous activez cette option, Intégrale Academy garde l’identifiant du clic sur la publicité pendant votre session pour pouvoir le relier à votre demande de formation.</p>
    <p aria-live="polite">La mesure est {choice === 'granted' ? 'activée' : 'désactivée'}.</p>
    <div className="flex flex-wrap gap-2">
      <button type="button" className="rounded-lg border border-slate-400 px-4 py-2 font-semibold" aria-pressed={choice === 'granted'} onClick={() => choose(true)}>Activer</button>
      <button type="button" className="rounded-lg border border-slate-400 px-4 py-2 font-semibold" aria-pressed={choice === 'denied'} onClick={() => choose(false)}>Désactiver</button>
    </div>
  </fieldset>;
}
