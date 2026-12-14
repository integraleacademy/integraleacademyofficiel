import type { ReactNode } from 'react';
import type { ManualIllustration } from '@/data/manualIllustrations';

import { TrainingReferenceMissions } from '@/components/TrainingReferenceLayout';

export type TrainingMissionCard = {
  number?: string;
  title: string;
  description: string;
  illustration: ManualIllustration;
  featured?: boolean;
  body?: ReactNode;
  imagePosition?: string;
  landscapeFocus?: string;
};

export function TrainingMissionCards({ items, label }: { items: readonly TrainingMissionCard[]; label?: string }) {
  return <TrainingReferenceMissions items={items} label={label} />;
}
