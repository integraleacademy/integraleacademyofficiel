import { bookingTrial } from '@/lib/rdv/link';
import { CallbackLink } from '@/components/CallbackLink';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { HeaderContactAction } from './HeaderContactAction';
import { FooterFundingLink } from './FooterFundingLink';
import { FooterTrainingLinks } from './FooterTrainingLinks';
import { TrainingActionLink } from '@/components/TrainingActionLink';
import { CampusFormationTags } from './CampusFormationTags';
import { PARIS_ADDRESS, PUGET_ADDRESS, PARIS_LANDMARK } from '@/data/locations';
import { premiumFaqThemes } from '@/components/FAQ';
import Link from 'next/link';
import Image from 'next/image';
import { ManualArtwork } from '@/components/ManualArtwork';
import type { ManualIllustration } from '@/data/manualIllustrations';
import { contact } from '@/data/site';
import { MobileHeaderMenu } from '@/components/MobileHeaderMenu';
import { DesktopTrainingDropdown } from '@/components/DesktopTrainingDropdown';
import { navigation } from '@/data/navigation';
import compactHeroStyles from '@/components/CompactHero.module.css';
import headerStyles from '@/components/SiteHeader.module.css';
import footerStyles from '@/components/Footer.module.css';

export type UiAccent = 'gold' | 'blue' | 'green' | 'orange' | 'red' | 'violet';

export const chatGptAgentUrl = 'https://chatgpt.com/g/g-69cb47858f948191b7daabca5892786d-infos-formations-integrale-academy';

const aiChatConversation = {
  intro: 'Bonjour, je peux vous aider à choisir votre formation.',
  user: 'Je veux devenir agent de sécurité.',
  answer: 'Je vous guide sur les prérequis, le CNAPS et les prochaines sessions.',
};

function AIChatPreview(){
  const bubbleBase = 'max-w-[88%] rounded-2xl p-4 text-sm leading-6 shadow-sm sm:text-[0.95rem]';

  return <div className="rounded-[1.25rem] bg-academy-surface p-4 text-academy-gold-text shadow-gold sm:p-5">
    <div className="flex items-center gap-3 border-b border-academy-line pb-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-academy-ink text-xl text-academy-gold" aria-hidden="true">✦</span>
      <div>
        <p className="text-sm font-black">Assistant Intégrale Academy</p>
        <p className="text-xs text-academy-muted">Réponse rapide · orientation formation</p>
      </div>
    </div>
    <div className="ai-chat-preview mt-5 min-h-[19rem] pb-4 sm:min-h-[17rem]" aria-label="Aperçu animé d’une conversation avec l’assistant IA">
      <div className="ai-chat-sequence space-y-3 pb-4">
        <div className={`${bubbleBase} ai-chat-message ai-chat-delay-1 bg-academy-bg text-academy-muted`}>{aiChatConversation.intro}</div>
        <div className={`${bubbleBase} ai-chat-message ai-chat-delay-2 ml-auto bg-academy-ink font-semibold text-white`}>{aiChatConversation.user}</div>
        <div className={`${bubbleBase} ai-chat-message ai-chat-delay-3 bg-academy-gold/25 text-stone-800`}>{aiChatConversation.answer}</div>
      </div>
    </div>
  </div>
}


export function FullWidthBand({eyebrow,title,children,actions,tone='dark'}:{eyebrow?:string;title:React.ReactNode;children:React.ReactNode;actions?:React.ReactNode;tone?:'dark'|'gold'|'light'}){
  const isGold=tone==='gold';
  const isLight=tone==='light';
  const shell=isGold?'bg-gradient-to-r from-academy-gold-soft via-academy-gold to-academy-gold-soft text-academy-gold-text':isLight?'bg-academy-surface text-academy-ink':'bg-academy-elevated text-academy-ink';
  const muted=isGold?'text-academy-gold-text/85':'text-academy-muted';
  const border='border-y border-academy-line';
  return <section className={`relative isolate overflow-hidden px-4 py-12 md:py-16 ${shell} ${border}`}>
    <div className="absolute inset-0 -z-10 opacity-70"><div className="absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-academy-surface/20 blur-3xl"/><div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-academy-gold/30 blur-3xl"/><div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"/></div>
    <div className="page-container grid gap-6 md:grid-cols-[1fr_auto] md:items-center"><div className="max-w-3xl">{eyebrow&&<p className={`text-xs font-black uppercase tracking-[.22em] ${isGold?'text-academy-muted':isLight?'text-academy-gold-strong':'text-academy-gold'}`}>{eyebrow}</p>}<h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">{title}</h2><div className={`mt-4 text-base leading-8 md:text-lg ${muted}`}>{children}</div></div>{actions&&<div className="flex flex-wrap gap-3 md:justify-end">{actions}</div>}</div>
  </section>
}
export function ChatGptAgentBanner(){return <section className="px-4 py-12"><div className="page-container overflow-hidden rounded-[2rem] bg-academy-ink p-1 shadow-soft"><div className="relative overflow-hidden rounded-[1.8rem] bg-[radial-gradient(circle_at_top_left,rgba(244,196,90,.38),transparent_34%),linear-gradient(135deg,#151515,#27364e_58%,#111111)] p-6 text-white md:p-10"><div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-academy-gold/25 blur-3xl"/><div className="absolute bottom-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-academy-gold/70 to-transparent"/><div className="relative grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center"><div><div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-academy-surface/10 px-4 py-2 text-xs font-black uppercase tracking-[.18em] text-academy-gold backdrop-blur"><span className="status-dot"/>Agent IA disponible</div><h2 className="mt-6 max-w-3xl text-3xl font-black tracking-tight md:text-5xl">Une question sur une formation, un financement ou une inscription&nbsp;?</h2><p className="mt-5 max-w-2xl text-base leading-8 text-stone-200 md:text-lg">Notre agent ChatGPT Intégrale Academy vous guide instantanément pour identifier le bon parcours, comprendre les prérequis et préparer votre demande.</p><div className="mt-8 flex flex-wrap gap-3"><a href={chatGptAgentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-academy-gold px-6 py-3 text-sm font-black text-academy-gold-text transition hover:-translate-y-0.5 hover:brightness-95">Discuter avec l’agent IA →</a><Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-academy-surface/10 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-academy-surface/15">Être rappelé</Link></div></div><div className="relative"><div className="absolute -inset-4 rounded-[2rem] bg-academy-gold/10 blur-2xl"/><div className="relative rounded-[1.75rem] border border-white/10 bg-academy-surface/10 p-4 backdrop-blur"><AIChatPreview/></div></div></div></div></div></section>}


export function VerifiedBadge(){
  return <span className="inline-flex items-center gap-1 rounded-full bg-blue-500 px-2.5 py-1 text-[0.68rem] font-black uppercase tracking-[.12em] text-white shadow-[0_8px_22px_rgba(59,130,246,.28)]"><span className="grid h-4 w-4 place-items-center rounded-full bg-white text-[0.65rem] text-blue-600" aria-hidden="true">✓</span>Certifié</span>
}

function SocialIcon({ label }: { label: string }){
  if(label==='Facebook') return <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor"><path d="M21 12a9 9 0 1 0-10.4 8.9v-6.3H8.3V12h2.3v-2c0-2.3 1.4-3.6 3.5-3.6 1 0 2.1.2 2.1.2v2.3H15c-1.2 0-1.6.7-1.6 1.5V12H16l-.4 2.6h-2.2v6.3A9 9 0 0 0 21 12Z"/></svg>;
  if(label==='LinkedIn') return <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor" fillRule="evenodd"><path d="M5 3.5h14A1.5 1.5 0 0 1 20.5 5v14a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Zm2.5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm-1.3 4H9V18H6.2Zm4.4 0h2.6v1.2c.4-.7 1.3-1.4 2.6-1.4 2.7 0 3.2 1.7 3.2 4V18h-2.7v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.2V18h-2.7Z"/></svg>;
  if(label==='Instagram') return <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="16.5" cy="7.5" r="1" fill="currentColor"/></svg>;
  return <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path d="M7 18.4 4.8 19l.6-2.2A7.7 7.7 0 1 1 7 18.4Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9.1 8.4c-.2.3-.6.8-.5 1.6.1 1.5 1.8 3.5 3.7 4.4.9.4 1.5.3 1.9.1l.9-1.1-1.9-.9-.7.8c-1.2-.4-2.2-1.4-2.7-2.6l.8-.8-.9-1.9-.6.4Z" fill="currentColor"/></svg>;
}

export function SocialLinks({ tone = 'dark' }: { tone?: 'dark' | 'light' }){
  const isDark = tone === 'dark';
  const linkClass = isDark ? 'border-white/10 bg-white/5 text-white hover:border-academy-gold/70 hover:bg-academy-gold hover:text-academy-gold-text' : 'border-academy-line bg-white text-academy-ink hover:border-academy-gold hover:bg-academy-gold hover:text-academy-gold-text';
  return <div className="mt-4 flex flex-wrap gap-2" aria-label="Réseaux sociaux officiels">
    {contact.socialLinks.map((social) => <a key={social.href} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`${social.label} Intégrale Academy - ${social.handle}`} title={`${social.label} · ${social.handle}`} className={`grid h-10 w-10 place-items-center rounded-full border text-sm transition hover:-translate-y-0.5 ${linkClass}`}><SocialIcon label={social.label}/></a>)}
  </div>
}

export function Highlight({children,variant='normal',className=''}:{children:React.ReactNode;variant?:'normal'|'large'|'subtle';className?:string}){
  const variants={
    normal:'from-[#F6C64A]/85 to-[#F6C64A]/85 bg-[length:100%_40%] [text-shadow:0_1px_0_rgba(255,255,255,.18)]',
    large:'from-[#F6C64A]/90 to-[#F6C64A]/90 bg-[length:100%_45%] [text-shadow:0_1px_0_rgba(255,255,255,.2)]',
    subtle:'from-[#F6C64A]/55 to-[#F6C64A]/55 bg-[length:100%_35%]',
  } as const;
  return <span className={`relative z-0 inline bg-gradient-to-r bg-left-bottom bg-no-repeat px-[0.08em] [border-radius:0.18em] [box-decoration-break:clone] [-webkit-box-decoration-break:clone] ${variants[variant]} ${className}`}>{children}</span>
}
export function Badge({children,tone='gold'}:{children:React.ReactNode;tone?:UiAccent|'neutral'}){
  const styles: Record<UiAccent|'neutral', string> = {
    gold: 'bg-academy-gold/25 text-stone-900',
    blue: 'bg-blue-50 text-blue-800 ring-1 ring-blue-200',
    green: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200',
    orange: 'bg-orange-50 text-orange-800 ring-1 ring-orange-200',
    red: 'bg-red-50 text-red-800 ring-1 ring-red-200',
    violet: 'bg-violet-50 text-violet-800 ring-1 ring-violet-200',
    neutral: 'border border-academy-line bg-white text-stone-700',
  };
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[tone]}`}>{children}</span>;
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'bts' | Exclude<UiAccent, 'gold'>;

export function Button({href,children,variant='primary',className=''}:{href:string;children:React.ReactNode;variant?:ButtonVariant;className?:string}){
  const styles: Record<ButtonVariant, string> = {
    primary: 'bg-academy-ink text-white hover:bg-black focus:ring-academy-gold/35',
    secondary: 'bg-academy-gold text-academy-ink hover:brightness-95 focus:ring-academy-gold/35',
    ghost: 'bg-white text-academy-ink ring-1 ring-academy-line hover:bg-stone-50 focus:ring-stone-300/55',
    blue: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300/55',
    green: 'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-300/55',
    orange: 'bg-orange-600 text-white hover:bg-orange-700 focus:ring-orange-300/55',
    red: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300/55',
    violet: 'bg-violet-600 text-white hover:bg-violet-700 focus:ring-violet-300/55',
    bts: 'bg-bts-700 text-white hover:bg-bts-800 focus:ring-bts-300/55',
  };
  return <TrainingActionLink className={`inline-flex min-h-11 max-w-full items-center justify-center whitespace-normal rounded-full px-5 py-3 text-center text-sm font-bold leading-tight transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 ${styles[variant]} ${className}`} href={href}>{children}</TrainingActionLink>;
}
export function SectionTitle({eyebrow,title,children}:{eyebrow?:string;title:React.ReactNode;children?:React.ReactNode}){return <div className="mx-auto mb-10 max-w-3xl text-center reveal">{eyebrow&&<Badge>{eyebrow}</Badge>}<h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">{title}</h2>{children&&<p className="mt-4 text-lg text-stone-600">{children}</p>}</div>}

type ArtDirectionWorld = 'security' | 'aps' | 'bts' | 'vtc' | 'financement' | 'contact';

const artDirectionCopy: Record<ArtDirectionWorld, { label: string; title: string; chips: string[]; stats: [string, string][]; glyphs: string[] }> = {
  security: {
    label: 'Parcours sécurité',
    title: 'Pré-requis · centre · financement · inscription',
    chips: ['APS', 'SSIAP', 'SST', 'CNAPS'],
    stats: [['6', 'formations'], ['2', 'centres'], ['CPF', 'selon éligibilité']],
    glyphs: ['◆', '✓', '⬟'],
  },
  aps: {
    label: 'Formation APS',
    title: 'Carte professionnelle CNAPS · métier · examen',
    chips: ['TFP APS', 'CNAPS', '175h', 'Sécurité'],
    stats: [['5', 'semaines'], ['1 700 € TTC', 'tarif 2027'], ['CPF', 'possible']],
    glyphs: ['🛡', '✓', '◆'],
  },
  bts: {
    label: 'Alternance BTS',
    title: 'Diplôme d’État avec accompagnement entreprise',
    chips: ['MOS', 'MCO', 'NDRC', 'CI'],
    stats: [['2 ans', 'alternance'], ['6', 'spécialités'], ['OPCO', 'prise en charge']],
    glyphs: ['◇', '▱', '✦'],
  },
  vtc: {
    label: 'Préparation VTC',
    title: 'Formation, examen et projet chauffeur encadrés',
    chips: ['Examen', 'Carte pro', 'Projet', 'Financement'],
    stats: [['140h', 'parcours'], ['CPF', 'possible'], ['RDV', 'téléphonique']],
    glyphs: ['⌁', '◉', '→'],
  },
  financement: {
    label: 'Solutions financement',
    title: 'CPF · alternance · entreprise · France Travail',
    chips: ['CPF', 'OPCO', 'Alternance', 'Devis'],
    stats: [['6', 'options'], ['OPCO', 'branche'], ['Conseil', 'dossier']],
    glyphs: ['€', '✓', '↗'],
  },
  contact: {
    label: 'Contacter un conseiller formation Intégrale Academy',
    title: 'Une réponse claire pour lancer votre dossier',
    chips: ['Téléphone', 'Email', 'WhatsApp', 'RDV téléphonique'],
    stats: [['04', 'appel'], ['24h', 'rappel'], ['2', 'lieux']],
    glyphs: ['✉', '✓', '●'],
  },
};

export function ArtDirectionVisual({ world, illustration }: { world: ArtDirectionWorld; illustration?: ManualIllustration }) {
  const copy = artDirectionCopy[world];

  return <div className={`${compactHeroStyles.artVisual} relative isolate overflow-hidden rounded-[2rem] bg-academy-ink p-5 text-white shadow-soft ring-1 ring-academy-line reveal`}>
    <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(244,196,90,.35),transparent_34%),linear-gradient(135deg,rgba(17,17,17,.98),rgba(39,54,78,.88)_58%,rgba(17,17,17,.98))]" aria-hidden="true" />
    <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-academy-gold/25 blur-3xl" aria-hidden="true" />
    <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
    <div className={`${compactHeroStyles.artVisualHeader} flex items-center justify-between gap-4 border-b border-white/10 pb-5`}>
      <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[.18em] text-academy-gold">{copy.label}</span>
      <span className="status-dot" aria-hidden="true" />
    </div>
    {illustration && <div className={`${compactHeroStyles.artIllustration} mt-5 overflow-hidden rounded-[1.5rem]`}><ManualArtwork illustration={illustration} priority /></div>}
    <div className={`${compactHeroStyles.artVisualDetails} mt-6 grid gap-5`}>
      <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
        <div className="flex gap-3" aria-hidden="true">{copy.glyphs.map(glyph => <span key={glyph} className="premium-icon bg-white/10 text-academy-gold"><span>{glyph}</span></span>)}</div>
        <h3 className="mt-5 text-2xl font-black leading-tight md:text-3xl">{copy.title}</h3>
        <div className="mt-5 flex flex-wrap gap-2">{copy.chips.map(chip => <span key={chip} className="rounded-full bg-academy-gold/20 px-3 py-1 text-xs font-black text-academy-gold">{chip}</span>)}</div>
      </div>
      <div className="grid grid-cols-3 gap-3">{copy.stats.map(([value, label]) => <div key={`${value}-${label}`} className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur"><b className="block text-xl font-black text-academy-gold">{value}</b><span className="mt-1 block text-[0.7rem] font-bold text-stone-200">{label}</span></div>)}</div>
    </div>
  </div>;
}

export function Hero({badge,title,subtitle,actions,visual,theme='gold',fillViewport=true}:{badge?:string;title:React.ReactNode;subtitle:string;actions?:React.ReactNode;visual?:React.ReactNode;theme?:UiAccent;fillViewport?:boolean}){
  const glows: Record<UiAccent, string> = {
    gold: 'gold-glow',
    blue: 'training-glow-blue',
    green: 'training-glow-green',
    orange: 'training-glow-orange',
    red: 'training-glow-red',
    violet: 'training-glow-violet',
  };
  return <section className={`${compactHeroStyles.hero} relative isolate grid-soft overflow-hidden px-4 py-16 md:py-24 ${glows[theme]}`} data-page-hero={fillViewport || undefined}><div className={`${compactHeroStyles.layout} page-container grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-center`}><div className="reveal">{badge&&<Badge tone={theme}>{badge}</Badge>}<h1 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">{subtitle}</p>{actions&&<div className="mt-8 flex flex-wrap gap-3">{actions}</div>}</div>{visual ?? <div className="relative rounded-[2rem] bg-white/90 p-6 shadow-soft ring-1 ring-academy-line backdrop-blur reveal"><div className="rounded-[1.5rem] bg-academy-bg p-6"><p className="text-sm font-bold text-stone-500">Centres & modalités</p><div className="mt-5 grid gap-3">{contact.locations.map(l=><div key={l.name} className="rounded-2xl bg-white p-4"><b>{l.name}</b><p className="text-sm text-stone-600">{l.address}</p></div>)}</div></div></div>}</div></section>;
}
export const appointmentFormUrl = INFORMATION_REQUEST_URL;

function BrandSigle({ placement }: { placement: 'header' | 'footer' }){
  const size = placement === 'header'
    ? 'h-[var(--site-header-logo-height)] w-[calc(var(--site-header-logo-height)*1.05)] xl:h-[calc(var(--site-header-logo-height)*1.3)] xl:w-[calc(var(--site-header-logo-height)*1.3*1.05)]'
    : 'h-[48px] w-[51px]';
  const imageSizes = '(max-width: 767px) 144px, 192px';

  return <span className={`relative block shrink-0 overflow-hidden ${size}`} aria-hidden="true">
    <Image src="/images/logo.png" alt="" width={5906} height={1772} sizes={placement === 'header' ? `(min-width: 1280px) 234px, ${imageSizes}` : imageSizes} priority={placement === 'header'} className="absolute left-0 top-0 h-full w-auto max-w-none object-contain"/>
  </span>
}

function HeaderContactBar() {
  return (
    <div className={headerStyles.contact} role="group" aria-label="Contacter Intégrale Academy">
      {bookingTrial && <CallbackLink className={headerStyles.callback}>RDV téléphonique gratuit <span aria-hidden="true">→</span></CallbackLink>}
      <a className={headerStyles.phone} href={contact.phoneHref} aria-label={`Appeler le ${contact.phone}`}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z"/>
        </svg>
        {contact.phone}
      </a>
      <span className={headerStyles.hours}>{bookingTrial ? 'Lun. au sam. · 8 h – 20 h' : <>Secrétariat téléphonique · {contact.hours}</>}</span>
      <div className={headerStyles.networks}>
        {contact.socialLinks.map(social => (
          <a key={social.href} href={social.href} data-network={social.label} target="_blank" rel="noopener noreferrer"
            aria-label={`${social.label} · ${social.handle}`} title={`${social.label} · ${social.handle}`}>
            <SocialIcon label={social.label}/>
            <span className={headerStyles.networkLabel}>{social.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="site-header sticky top-0 z-50 border-b border-white/15 bg-[linear-gradient(90deg,#40506a_0%,#344259_48%,#2b384d_100%)] text-white shadow-[0_7px_24px_rgba(17,32,55,.14)]">
      <div className={`page-container ${headerStyles.frame}`}>
        <HeaderContactBar/>
        <Link href="/" aria-label="Retour à l’accueil Intégrale Academy" className={`${headerStyles.brand} group flex min-w-0 w-fit items-center gap-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-academy-gold sm:gap-3`}>
          <BrandSigle placement="header"/>
          <span className="min-w-0 whitespace-nowrap text-[11px] font-black tracking-[.06em] sm:text-[15px] sm:tracking-[.08em] xl:text-[calc(25px*var(--site-desktop-scale))]">
            <span className="text-white">INTÉGRALE</span><span className="ml-1 text-academy-gold sm:ml-1.5">ACADEMY</span>
          </span>
        </Link>
        <div className={`${headerStyles.desktop} hidden xl:flex`}>
          <nav className="flex items-center font-bold" aria-label="Navigation principale">
            {navigation.map(item => 'children' in item
              ? <DesktopTrainingDropdown key={item.label} label={item.label}/>
              : <Link key={item.href} href={item.href} className="rounded-full py-2 text-white/80 transition hover:bg-white/10 hover:text-academy-gold focus:bg-white/10 focus:text-academy-gold">{item.label}</Link>
            )}
            <HeaderContactAction placement="menu" />
          </nav>
          <HeaderContactAction placement="actions" />
        </div>
        <div className="flex items-center gap-3 xl:hidden">{bookingTrial && <CallbackLink className="hidden items-center rounded-full bg-academy-gold px-4 py-2 text-sm font-bold text-academy-ink md:inline-flex">RDV téléphonique</CallbackLink>}<MobileHeaderMenu/></div>
      </div>
    </header>
  );
}
export function Footer(){
  const footerLinks=[
    {title:'Formations',links:[['Agent de sécurité','/formations-securite/aps'],['Sécurité incendie','/formations-securite/ssiap'],['Protection rapprochée','/formations-securite/a3p-apr'],['Dirigeant d’entreprise de sécurité privée','/despvaeouinitial'],['Chauffeur VTC','/vtc'],['BTS en alternance','/bts'],['Bachelors','/#bachelors'],['Mastères','/#masteres'],['Titres professionnels','/#titres-professionnels'],['Parcours sécurité en alternance','/parcoursalternance']]},
    {title:'Financements',links:[['Financer ma formation','/financements'],['Estimer mon reste à charge','/financements#simulateur']]},
    {title:'L’école',links:[['Notre école','/ecole'],['Nos centres','/centres'],['Planning','/planning'],['Entreprises','/entreprises'],['Club Partenaires','/club-partenaires'],['Questions fréquentes','/faq']]},
  ];

  return <footer className={footerStyles.footer} data-site-footer>
    <div className="page-container">
      <div className={footerStyles.main}>
        <div className={footerStyles.identity}>
          <Link href="/" aria-label="Retour à l’accueil Intégrale Academy" className={footerStyles.brand}>
            <BrandSigle placement="footer"/>
            <span className={footerStyles.wordmark}><span>INTÉGRALE</span><span>ACADEMY</span></span>
          </Link>
          <p className={footerStyles.expertise}>Centre de formation agréé Métiers de la sécurité privée, Formations professionnelles et Formations en alternance.</p>
          <SocialLinks tone="dark"/>
        </div>

        <nav className={footerStyles.navigation} aria-label="Navigation du pied de page">
          {footerLinks.map(group=><div className={footerStyles.navGroup} key={group.title}>
            <h2 className={footerStyles.heading}>{group.title}</h2>
            {group.title === 'Formations' ? <FooterTrainingLinks links={group.links} /> :
              <ul>{group.links.map(([label,href])=><li key={href}>{group.title === 'Financements' ? <FooterFundingLink href={href}>{label}</FooterFundingLink> : <Link href={href}>{label}</Link>}</li>)}</ul>}
          </div>)}
        </nav>

        <aside className={footerStyles.contact} aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title" className={footerStyles.heading}>{bookingTrial ? <CallbackLink>Prendre un RDV téléphonique</CallbackLink> : <TrainingActionLink href={INFORMATION_REQUEST_URL}>Parlons de votre projet</TrainingActionLink>}</h2>
          <a href="tel:0422470768" className={footerStyles.phone}>{contact.phone}</a>
          <p className={footerStyles.hours}>{contact.phoneHoursMessage}</p>
          <TrainingActionLink href={INFORMATION_REQUEST_URL} className={footerStyles.contactLink}>Nous contacter <span aria-hidden="true">↗</span></TrainingActionLink>
        </aside>
      </div>

      <section className={footerStyles.credentials} aria-label="Certification, autorisation et financements">
        <div className={`${footerStyles.credential} ${footerStyles.qualityCredential}`}>
          <div className={footerStyles.logoArea}>
            <Image src="/images/certifications/qualiopi.png" alt="Qualiopi — processus certifié, République française" width={633} height={338} className={footerStyles.qualiopiLogo}/>
          </div>
          <div>
            <p className={footerStyles.authorization}>Certificat Qualiopi n°03169 du 21/10/2024</p>
            <p className={footerStyles.certificationText}>La certification qualité a été délivrée au titre de la ou des catégories d’actions suivantes : actions de formation, actions de formation en apprentissage, les actions permettant de faire valider les acquis de l'expérience (VAE)</p>
            <Link href="/ecole#agrements" className={footerStyles.proofLink}>Nos certifications <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className={footerStyles.credential}>
          <div className={footerStyles.logoArea}>
            <Image src="/images/certifications/cnaps.jpg" alt="CNAPS — Conseil national des activités privées de sécurité" width={338} height={215} className={footerStyles.cnapsLogo}/>
          </div>
          <p className={footerStyles.authorization}>FOR-083-2027-02-08-20200755135</p>
          <Link href="/ecole#references" className={footerStyles.proofLink}>Nos agréments et références <span aria-hidden="true">↗</span></Link>
        </div>
        <div className={footerStyles.credential}>
          <div className={footerStyles.fundingLogos}>
            <Link href="/financements#france-travail" aria-label="Financer sa formation avec France Travail"><Image src="/images/financements/france-travail.svg" alt="France Travail" width={386} height={358} className={footerStyles.franceTravailLogo}/></Link>
            <Link href="/financements#entreprise-opco" aria-label="Financement entreprise et OPCO AKTO"><Image src="/images/financements/akto.svg" alt="AKTO" width={179} height={46} className={footerStyles.aktoLogo}/></Link>
          </div>
          <Link href="/financements" className={footerStyles.proofLink}>Les financements <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className={footerStyles.organization} aria-label="Identité et adresses de l’organisme">
        <div className={footerStyles.company}>
          <p><strong>Intégrale Sécurité Formations (SASU)</strong> - <span className={footerStyles.siren}>SIREN 840 899 884</span></p>
          <a href="https://annuaire-entreprises.data.gouv.fr/etablissement/84089988400026" target="_blank" rel="noopener noreferrer" className={footerStyles.verifyCompany}>Vérifier l’entreprise <span aria-hidden="true">↗</span></a>
        </div>
        <ul className={footerStyles.locations}>
          <li><strong>Intégrale Academy Côte d’Azur</strong><br />{PUGET_ADDRESS}</li>
          <li><strong>Intégrale Academy Paris</strong><br />{PARIS_ADDRESS}<br />{PARIS_LANDMARK}</li>
        </ul>
      </section>
      <div className={footerStyles.bottom}>
        <p>Site créé avec ❤️ par Clément VAILLANT</p>
        <nav aria-label="Informations légales"><Link href="/mentions-legales">Mentions légales</Link><Link href="/politique-confidentialite">Confidentialité</Link><Link href="/admin/ia">Administration</Link></nav>
      </div>
    </div>
  </footer>
}
export function Card({children}:{children:React.ReactNode}){return <div className="rounded-3xl bg-academy-surface p-6 shadow-card ring-1 ring-academy-line reveal">{children}</div>}
export function FormationCard({title,desc,href,tags=[],illustration}:{title:string;desc:string;href:string;tags?:string[];illustration?:ManualIllustration}){return <Card>{illustration && <div className="mb-5 overflow-hidden rounded-2xl"><ManualArtwork illustration={illustration} /></div>}<div className="flex flex-wrap gap-2">{tags.map(t=><Badge key={t} tone="neutral">{t}</Badge>)}</div><h3 className="mt-5 text-xl font-black">{title}</h3><p className="mt-3 text-sm leading-6 text-academy-muted">{desc}</p><div className="mt-6 flex flex-wrap gap-2"><Button href={href}>Découvrir</Button><Button href="/contact" variant="ghost">Demander des informations</Button></div></Card>}
export function FeatureCard({title,children}:{title:string;children:React.ReactNode}){return <Card><h3 className="text-lg font-black">{title}</h3><p className="mt-3 text-sm leading-6 text-academy-muted">{children}</p></Card>}
export function StatCard({value,label}:{value:string;label:string}){return <div className="rounded-3xl border border-academy-line bg-academy-surface p-6 text-academy-ink shadow-card dark:border-white/10 dark:bg-academy-ink dark:text-white"><div className="text-3xl font-black text-academy-gold-strong dark:text-academy-gold">{value}</div><p className="mt-2 text-sm font-medium text-academy-muted dark:text-stone-200">{label}</p></div>}
// All FAQ variants use the APS reference component.

export function LocationCard({name,address,detail,tags}:{name:string;address:string;detail:string;tags:string[]}) {
  return <FeatureCard title={name}>
    <CampusFormationTags tags={tags} />
    <a className="underline underline-offset-2" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer">{address}</a>
    <br />{detail}
  </FeatureCard>;
}
export function FinancingCard({title,children,href}:{title:string;children:React.ReactNode;href:string}){return <FeatureCard title={title}>{children}<br/><Link className="mt-4 inline-block font-bold text-academy-gold-strong" href={href}>En savoir plus →</Link></FeatureCard>}
export function ProofBar(){const items=['Qualiopi','CNAPS','ADEF','SSIAP','INRS SST','UAI'];return <section className="border-y border-academy-line bg-academy-surface/70 px-4 py-4"><div className="page-container flex flex-wrap items-center justify-center gap-3 text-xs font-black uppercase tracking-[.18em] text-academy-muted">{items.map(item=><span key={item} className="rounded-full bg-academy-bg px-4 py-2">{item}</span>)}</div></section>}
export function ConversionStrip({theme='gold',requestHref='/contact'}:{theme?:UiAccent;requestHref?:string}){const styles=premiumFaqThemes[theme];const actionVariant:ButtonVariant=theme==='gold'?'primary':theme;const callbackVariant:ButtonVariant=theme==='gold'?'secondary':theme;return <section className="page-container py-8"><div className="grid gap-4 rounded-[2rem] bg-academy-surface p-5 shadow-soft ring-1 ring-academy-line md:grid-cols-3"><div><b className="text-academy-ink">Un doute sur la bonne formation ?</b><p className="mt-1 text-sm text-academy-muted">Un conseiller formation Intégrale Academy vérifie avec vous les prérequis, lieux, dates et financements.</p></div><div className="flex items-center gap-3"><span className={`grid h-11 w-11 place-items-center rounded-2xl font-black ${styles.check}`}>✓</span><p className="text-sm font-semibold text-academy-muted">Réponse orientée inscription, sans engagement.</p></div><div className="flex flex-wrap items-center justify-start gap-2 md:justify-end"><Button href={requestHref} variant={actionVariant}>Demander des informations</Button><Button href="tel:0422470768" variant={callbackVariant}>Être rappelé</Button></div></div></section>}

const splitFeatures = [
  {
    eyebrow: 'Planning & missions',
    title: 'Planning Drag & Drop ultra-rapide',
    desc: 'Créez vos sessions, convocations et créneaux de présence en quelques secondes. Le parcours candidat reste lisible, du premier contact à l’entrée en formation.',
    bullets: ['Vue calendrier claire avec temps forts', 'Alertes sur les pièces ou présences manquantes', 'Convocation par SMS/Email en un clic'],
    visual: 'calendar',
  },
  {
    eyebrow: 'Facturation',
    title: 'Financement et suivi automatisés',
    desc: 'Transformez les demandes candidat en étapes concrètes : financement pressenti, devis, dossier administratif et relance par votre conseiller formation Intégrale Academy.',
    bullets: ['CPF, alternance, entreprise ou France Travail', 'Résumé du budget et statut du dossier', 'Suivi des règlements et documents intégré'],
    visual: 'billing',
  },
];

const packCards = [
  {
    title: 'Créer mon projet formation',
    subtitle: 'Lancez votre parcours de A à Z',
    theme: 'violet',
    steps: ['Projet', 'Financement', 'Dossier', 'RDV téléphonique'],
  },
  {
    title: 'Accéder au financement',
    subtitle: 'Financez votre formation via CPF, alternance ou OPCO',
    theme: 'blue',
    steps: ['CPF', 'Programme', 'Devis', 'Validation'],
  },
  {
    title: 'Réussir mon inscription',
    subtitle: 'Suivez les pièces, dates et convocations',
    theme: 'olive',
    steps: ['Pièces', 'Dates', 'Examen', 'Assistance'],
  },
];

function BrowserFrame({children}:{children:React.ReactNode}){
  return <div className="rounded-[1.8rem] border border-slate-200 bg-academy-surface p-6 shadow-[0_28px_70px_rgba(15,23,42,.08)]">
    <div className="mb-7 flex items-center justify-between border-b border-slate-100 pb-5">
      <span className="rounded-lg bg-academy-gold-soft px-3 py-2 text-sm font-black text-orange-600">IA</span>
      <span className="h-2 w-28 rounded-full bg-slate-100"/>
      <span className="h-9 w-9 rounded-full bg-slate-100"/>
    </div>
    {children}
  </div>
}

function CalendarMockup(){
  const active=[2,7,11,14,19];
  return <BrowserFrame>
    <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-black text-slate-400">{['L','M','M','J','V','S','D'].map(d=><span key={d}>{d}</span>)}</div>
    <div className="mt-3 grid grid-cols-7 gap-2">{Array.from({length:21}).map((_,i)=><div key={i} className={`grid aspect-square rounded-lg border ${active.includes(i)?'border-blue-200 bg-blue-100 shadow-inner':'border-slate-100 bg-academy-surface'}`}><span className={`m-auto h-2 w-2 rounded-full ${active.includes(i)?'bg-blue-500':'bg-transparent'}`}/></div>)}</div>
    <div className="mt-4 flex items-center gap-3 rounded-xl border border-orange-200 bg-orange-50 p-3 text-xs font-bold text-orange-800"><span className="grid h-8 w-8 place-items-center rounded-lg bg-academy-gold-soft text-orange-500">△</span>Attention : dossier incomplet avant convocation.</div>
  </BrowserFrame>
}

function BillingMockup(){
  return <BrowserFrame>
    <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-100">
      <div className="flex h-36 items-end justify-around gap-4">
        {[44,74,55,96,32].map((height,i)=><span key={height} className={`w-9 rounded-t-md ${i===2?'bg-orange-500':i===3?'bg-orange-400':i===4?'bg-slate-200':'bg-orange-300/70'}`} style={{height:`${height}%`}}/>)}</div>
    </div>
    <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-100 px-5 py-4"><b>Total estimé</b><span className="text-2xl font-black text-orange-600">1 970€</span></div>
  </BrowserFrame>
}

function PhoneAlertMockup(){
  return <BrowserFrame>
    <div className="mx-auto w-44 rounded-[1.45rem] border-[7px] border-slate-900 bg-academy-surface shadow-xl">
      <div className="rounded-t-[1rem] bg-orange-500 px-4 py-3 text-center text-xs font-black text-white">Intégrale Agent</div>
      <div className="space-y-3 p-3">
        <div className="rounded-xl border border-green-200 bg-green-50 p-3 text-xs font-black text-green-800">✓ Dossier OK</div>
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs font-black text-blue-800">▣ Formation en cours</div>
      </div>
    </div>
    <div className="mt-5 flex items-center gap-3 rounded-2xl border-l-4 border-red-500 bg-red-50 p-4"><span className="grid h-9 w-9 place-items-center rounded-full bg-red-500 text-white">!</span><div><b className="text-red-900">ALERTE ROUGE</b><p className="text-xs text-red-600">Relance dossier en cours...</p></div></div>
  </BrowserFrame>
}

function FeatureSplitCard({feature}:{feature:typeof splitFeatures[number]}){
  return <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-academy-surface shadow-[0_30px_90px_rgba(15,23,42,.08)]">
    <div className="grid lg:grid-cols-[1.05fr_.95fr]">
      <div className="p-8 md:p-12">
        <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[.28em] text-orange-700"><span className="h-px w-8 bg-orange-500"/>{feature.eyebrow}</p>
        <h3 className="mt-7 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">{feature.title}</h3>
        <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600">{feature.desc}</p>
        <ul className="mt-8 space-y-5 text-lg font-medium text-slate-700">{feature.bullets.map(bullet=><li key={bullet} className="flex gap-4"><span className="font-black text-orange-500">✓</span><span>{bullet}</span></li>)}</ul>
        <div className="mt-12 border-t border-slate-100 pt-7 flex items-center justify-between text-sm font-black text-orange-700"><span className="flex gap-2 text-slate-300"><i className="h-2.5 w-2.5 rounded-full bg-slate-200"/><i className="h-2.5 w-2.5 rounded-full bg-slate-200"/><i className="h-2.5 w-11 rounded-full bg-slate-900"/></span><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-orange-500"/>En lecture</span></div>
      </div>
      <div className="grid place-items-center border-t border-slate-100 bg-gradient-to-br from-white to-slate-50 p-8 lg:border-l lg:border-t-0">{feature.visual==='calendar'?<CalendarMockup/>:<BillingMockup/>}</div>
    </div>
  </article>
}

function PackPreview({pack}:{pack:typeof packCards[number]}){
  const color=pack.theme==='violet'?'bg-violet-400 text-white':pack.theme==='blue'?'bg-blue-800 text-white':'bg-yellow-600 text-white';
  return <article className="rounded-[2rem] bg-[#fff5cf] p-8 shadow-[0_24px_70px_rgba(120,90,20,.12)]">
    <div className="mx-auto max-w-[22rem] rounded-3xl bg-academy-surface shadow-[0_18px_35px_rgba(17,17,17,.12)]">
      <div className={`flex items-center justify-between rounded-t-3xl px-5 py-4 ${color}`}><b>{pack.theme==='blue'?'EDOF':pack.theme==='olive'?'Croissance':'Mon OF'}</b><span className="h-3 w-3 rounded-full bg-green-300"/></div>
      <div className="p-4">
        {pack.theme==='blue'?<div className="rounded-xl bg-blue-100 p-4 text-blue-900"><b>CPF</b><p className="mt-2 text-2xl font-black">1970€</p><p className="text-xs font-black text-green-700">✓ Financé</p></div>:pack.theme==='olive'?<div className="rounded-xl bg-academy-gold-soft p-4"><svg viewBox="0 0 220 70" className="h-24 w-full"><path d="M5 52 C45 45 78 38 115 30 S175 18 215 12" fill="none" stroke="#8a7d00" strokeWidth="5"/><circle cx="45" cy="44" r="5" fill="white" stroke="#8a7d00" strokeWidth="4"/><circle cx="115" cy="30" r="5" fill="white" stroke="#8a7d00" strokeWidth="4"/><circle cx="180" cy="18" r="5" fill="white" stroke="#8a7d00" strokeWidth="4"/></svg></div>:<div className="rounded-xl bg-violet-50 p-4 text-center"><div className="mx-auto h-24 max-w-48 rounded-lg bg-violet-100 p-3 text-violet-400">🏛️<div className="mt-2 text-4xl">✓</div></div></div>}
        <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[10px] font-black">{pack.steps.map((step,i)=><span key={step}><i className="mx-auto mb-1 grid h-6 w-6 place-items-center rounded-full bg-academy-gold text-academy-gold-text">{i+1}</i>{step}</span>)}</div>
      </div>
    </div>
    <div className="relative mx-auto -mt-1 max-w-[24rem] rounded-2xl bg-academy-surface px-5 py-4 text-center shadow-[0_14px_30px_rgba(17,17,17,.12)]"><span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-academy-gold-soft px-4 py-1 text-xs font-black uppercase tracking-[.18em] text-academy-gold-strong">Pack</span><h3 className="mt-1 text-xl font-black text-academy-ink">{pack.title}</h3></div>
    <p className="mt-7 text-lg font-medium text-academy-gold-strong"><span className="mr-3">✓</span>{pack.subtitle}</p>
  </article>
}

export function VisualJourneyShowcase(){return <section className="page-container space-y-10 py-14">
  <div className="rounded-[2rem] border border-slate-200 bg-academy-surface p-4 shadow-[0_25px_90px_rgba(15,23,42,.06)] md:p-8">
    <div className="mb-8 flex items-center gap-6"><span className="rounded-full border border-slate-200 bg-academy-surface px-6 py-3 text-sm font-black uppercase tracking-[.08em] text-academy-gold-strong">Packs</span><span className="h-px flex-1 bg-slate-200"/><span className="text-sm text-slate-500">3 parcours</span></div>
    <div className="grid gap-8 lg:grid-cols-3">{packCards.map(pack=><PackPreview key={pack.title} pack={pack}/>)}</div>
  </div>
  {splitFeatures.map(feature=><FeatureSplitCard key={feature.title} feature={feature}/>) }
  <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-academy-surface shadow-[0_30px_90px_rgba(15,23,42,.08)]">
    <div className="grid lg:grid-cols-[1.05fr_.95fr]">
      <div className="p-8 md:p-12"><p className="flex items-center gap-3 text-xs font-black uppercase tracking-[.28em] text-orange-700"><span className="h-px w-8 bg-orange-500"/>App agent</p><h3 className="mt-7 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Application candidat avec alertes</h3><p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600">Les candidats visualisent leurs étapes depuis leur téléphone : dossier, formation, documents et messages importants.</p><ul className="mt-8 space-y-5 text-lg font-medium text-slate-700"><li className="flex gap-4"><span className="font-black text-orange-500">✓</span>Prise en charge et documents en autonomie</li><li className="flex gap-4"><span className="font-black text-orange-500">✓</span>Relance visible en cas d’élément manquant</li><li className="flex gap-4"><span className="font-black text-orange-500">✓</span>Formation et convocation centralisées</li></ul></div>
      <div className="grid place-items-center border-t border-slate-100 bg-gradient-to-br from-white to-slate-50 p-8 lg:border-l lg:border-t-0"><PhoneAlertMockup/></div>
    </div>
  </article>
</section>}
