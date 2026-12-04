import { DespChoiceReferencePage } from '@/components/DespChoiceReferencePage';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata('/despvaeouinitial');

export default function DespPage() {
  return <DespChoiceReferencePage />;
}
