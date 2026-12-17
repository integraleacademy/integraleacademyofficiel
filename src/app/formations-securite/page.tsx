import Image from 'next/image';
import { espAd } from '@/data/esp-ad';
import { RNCP_REVIEW_STATUS } from '@/data/certification-status';
import { TrainingReferenceCampus } from '@/components/TrainingReferenceLayout';
import { createPageMetadata } from '@/lib/seo';
import { VisualSection } from '@/components/visuals';
import {
  ArtDirectionVisual,
  Button,
  ChatGptAgentBanner,
  FormationCard,
  Hero,
  Highlight,
  SectionTitle,
} from '@/components/ui';
import { formations } from '@/data/site';

export const metadata = createPageMetadata('/formations-securite');

export default function Page() {
  const items = formations
    .filter((formation) => formation.category === 'security' && formation.slug !== '/dirigeant')
    .map((formation) =>
      formation.slug === '/formations-securite/ssiap-1'
        ? {
            ...formation,
            slug: '/formations-securite/ssiap',
            title: 'SSIAP – Sécurité incendie',
            short: 'SSIAP 1, SSIAP 2, SSIAP 3, recyclages et remise à niveau : accédez au parcours adapté à votre fonction.',
            duration: 'De 14 à 216 heures selon le parcours',
          }
        : formation,
    );

  return (
    <>
      <Hero
        badge="Sécurité privée"
        title={<>Formations sécurité : <Highlight>formation certifiante</Highlight> et métier reconnu</>}
        subtitle="APS, SSIAP 1, SSIAP 2, SSIAP 3, maintien des acquis, SST, A3P et DESP : des parcours clairs, réglementaires et orientés inscription."
        visual={<ArtDirectionVisual world="security" />}
      />
      <ChatGptAgentBanner />
      <VisualSection tone="security">
        <section className="page-container py-12">
          <SectionTitle title={<>Choisissez votre parcours sécurité et votre <Highlight variant="subtle">inscription</Highlight></>} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <FormationCard
              title="Parcours sécurité en alternance"
              desc="Prépare l’APS, l’A3P et le SSIAP 1 en un an, entre l’école et ton entreprise."
              href="/parcoursalternance"
              tags={['1 an en apprentissage', 'Puget-sur-Argens']}
            />
            {items.map((formation) => (
              <FormationCard
                key={formation.slug}
                title={formation.title}
                desc={formation.short}
                href={formation.slug}
                tags={[formation.duration, formation.locations]}
              />
            ))}
          </div>
          <aside className="mt-8 flex flex-wrap items-center gap-6 rounded-3xl border border-academy-line bg-academy-surface p-6 sm:flex-nowrap" aria-labelledby="esp-ad-project">
            <Image src={espAd.logo} width={100} height={100} alt="Logo du projet ESP-AD" className="rounded-2xl" />
            <div className="grow">
              <p className="text-sm font-bold text-academy-gold-strong">Projet de certification · Niveau 4 visé</p>
              <h2 id="esp-ad-project" className="mt-2 text-xl font-black">{espAd.acronym} – {espAd.title}</h2>
              <p className="mt-2 text-sm leading-6 text-academy-muted">{RNCP_REVIEW_STATUS}</p>
            </div>
            <Button href={espAd.path}>Découvrir le projet</Button>
          </aside>
        </section>
      </VisualSection>
      <TrainingReferenceCampus compact />
    </>
  );
}