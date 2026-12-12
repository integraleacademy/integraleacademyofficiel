'use client';

import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { googleAdLanding } from '@/lib/google-ad-click';
import { adChoice, privateBrowser, setAdChoice, syncAds, watchAdChoice, watchConversions, type Choice } from '@/lib/google-ads-browser';
import { SITE_ORIGIN } from '@/lib/site-urls';
import styles from './AdClickPreference.module.css';

export function ConsentedAdClick() {
  const params = useSearchParams();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function refresh(capture = false) {
      const offer = location.origin === SITE_ORIGIN && window.self === window.top
        && !/^\/(admin|gestion|api|politique-confidentialite)(\/|$)/.test(location.pathname)
        && adChoice() === 'unset' && googleAdLanding(new URLSearchParams(location.search));
      setVisible(offer);
      syncAds(capture);
    }
    refresh(true);
    const stop = watchAdChoice(() => refresh());
    const stopTracking = watchConversions();
    return () => { stop(); stopTracking(); };
  }, [params, pathname]);

  if (!visible) return null;
  return <aside className={styles.banner} aria-labelledby="ia-ad-question" data-audience-ignore>
    <div>
      <h2 id="ia-ad-question">Mesure des publicités Google</h2>
      <p>Acceptez-vous les cookies qui permettent à Google Ads de relier votre visite, vos clics et vos demandes à une publicité ?{' '}
        <a href="/politique-confidentialite#mesure-publicitaire" target="_blank" rel="noopener noreferrer">En savoir plus</a>
      </p>
    </div>
    <div className={styles.actions}>
      <button type="button" onClick={() => setAdChoice(false)}>Refuser</button>
      <button type="button" onClick={() => setAdChoice(true)}>Accepter</button>
    </div>
  </aside>;
}

export function AdClickPreference() {
  const [choice, setChoice] = useState<Choice>('unset');
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    function refresh() { setChoice(adChoice()); setBlocked(privateBrowser()); }
    refresh();
    return watchAdChoice(refresh);
  }, []);

  return <fieldset id="mesure-publicitaire" className="scroll-mt-32 space-y-3" aria-describedby="ad-preference-description" data-audience-ignore>
    <legend className="font-bold text-academy-ink">Mesure des publicités Google</legend>
    <p id="ad-preference-description">Avec votre accord, Intégrale Academy utilise Google Tag Manager et Google Ads pour relier un clic publicitaire à vos visites, clics sur un numéro de téléphone, contacts, consultations de brochures, demandes de formation, RDV téléphoniques et inscriptions. Vous pouvez refuser ou retirer votre accord ici à tout moment. Les formulaires restent accessibles.</p>
    <p>Nous conservons votre choix pendant 180 jours dans le cookie <code>ia_ads_choice_v2</code>. L’identifiant de clic est conservé pendant votre session dans <code>ia_ads_session</code>. Google peut utiliser des cookies de mesure <code>_gcl_*</code>. La personnalisation publicitaire reste désactivée.</p>
    <p>Sur le formulaire de formation, vous pouvez encore choisir d’envoyer votre demande sans mesure. Si vous l’autorisez, un cookie de confirmation à usage unique, valable deux minutes, permet de compter la demande une fois enregistrée. Les réponses et coordonnées saisies dans ce formulaire ne sont pas envoyées à Google Ads.</p>
    <p aria-live="polite">{blocked ? 'Votre navigateur a désactivé la mesure.' : choice === 'granted' ? 'La mesure est activée.' : 'La mesure est désactivée.'}</p>
    {!blocked && <div className={styles.actions}>
      <button type="button" aria-pressed={choice === 'denied'} onClick={() => setAdChoice(false)}>Désactiver</button>
      <button type="button" aria-pressed={choice === 'granted'} onClick={() => setAdChoice(true)}>Activer</button>
    </div>}
  </fieldset>;
}
