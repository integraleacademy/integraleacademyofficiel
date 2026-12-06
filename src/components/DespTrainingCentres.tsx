import Link from 'next/link';
import { SchoolCampusCover } from '@/app/ecole/SchoolGallery';
import { TrainingCampusVisit } from './TrainingCampusVisit';
import styles from './ApsFacilitiesSections.module.css';

export function DespTrainingCentres({ id }: { id: string }) {
  return (
    <TrainingCampusVisit id={id} heading={<>
      <div>
        <p className={styles.eyebrow}>Vos deux centres de formation</p>
        <h2 id={`${id}-title`}>Bienvenue chez<br /><em>Intégrale Academy</em></h2>
      </div>
      <p>Pour vos deux semaines en présentiel, choisissez la session qui vous convient à Paris ou sur la Côte d’Azur. Découvrez les salles où vous travaillerez avec votre groupe.</p>
    </>} footer={<>
      <Link href="#dates-tarifs">Voir les dates à Paris et sur la Côte d’Azur</Link>
      <Link href="/ecole#equipe">Rencontrer l’équipe</Link>
    </>}>
      <div className="grid gap-5 min-[701px]:grid-cols-2">
        <SchoolCampusCover campus="paris" title="Paris" description="Dans le 2ᵉ arrondissement, à 50 mètres du Grand Rex, votre groupe se retrouve autour d’une grande table face à l’écran de présentation." />
        <SchoolCampusCover campus="puget" title="Côte d’Azur · Puget-sur-Argens" description="Dans le Var, notre école dispose de quatre salles sur 400 m², avec un espace détente et un stationnement gratuit à proximité de l’A8." />
      </div>
    </TrainingCampusVisit>
  );
}
