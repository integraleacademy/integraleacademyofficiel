import type { ReactNode } from 'react';
import type { ManualIllustration } from '@/data/manualIllustrations';
import { PlanningIcon, type PlanningIconName } from './PlanningIcon';
import { TrainingPracticeArtwork, TrainingPracticeCards } from './TrainingPracticeCards';
import { TrainingReferenceSection } from './TrainingReferenceLayout';

export type PracticeExample = { title: string; text: string; illustration: ManualIllustration; focus?: string };

type Props = {
  intro: string;
  examples: readonly PracticeExample[];
  anchor?: string;
  detailLabel?: string;
  children?: ReactNode;
};

const icons: readonly PlanningIconName[] = ['search', 'people', 'briefcase'];

export function TrainingImmersionSection({ intro, examples, anchor, detailLabel, children }: Props) {
  return <div id={anchor} className="scroll-mt-28">
    <TrainingReferenceSection id="pratique" eyebrow="03 — Immersion terrain"
      title="Trois exemples de mises en situation" intro={intro} tone="dark">
      <TrainingPracticeCards columns={3} items={examples.map(({ title, text, illustration, focus }, i) => ({
        title, text, icon: <PlanningIcon name={icons[i]} />,
        visuals: [{ kind: illustration.src, illustration: <TrainingPracticeArtwork illustration={illustration} focus={focus} /> }],
      }))} />
      {children && <details className="mt-6 border-t border-white/20 text-white">
        <summary className="cursor-pointer py-4 font-bold text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-2">{detailLabel}</summary>
        <div className="pb-3">{children}</div>
      </details>}
    </TrainingReferenceSection>
  </div>;
}
