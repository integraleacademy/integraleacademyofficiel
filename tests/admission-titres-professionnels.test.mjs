import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('le BTS MOS et les titres utilisent la même rubrique de candidature', () => {
  const bts = read('src/components/BtsReferencePage.tsx');
  const coursePage = read('src/components/AnnouncedCoursePage.tsx');
  const titles = read('src/components/ProfessionalTitleAdmission.tsx');
  const section = read('src/components/AcademicAdmissionsSection.tsx');
  assert.match(bts, /<AcademicAdmissionsSection /);
  assert.match(titles, /<AcademicAdmissionsSection audience="title"/);
  assert.match(titles, /professionalTitleApplicationUrl\(name\)/);
  assert.match(coursePage, /professionalTitleApplicationUrl\(name\)/);
  assert.match(coursePage, /<AcademicAdmissionMobileActions [^>]+applicationUrl=\{action.href\}/);
  assert.match(section, /actionLabel = 'Je candidate'/);
  assert.match(section, /<Apply href=\{applicationUrl\}>\{actionLabel\}<\/Apply>/);
  assert.match(section, /<BtsAdmissionChoices [\s\S]*<AcademicAdmissionSteps [\s\S]*<Disclosure [\s\S]*\{preparation\}[\s\S]*\{contact\}/);
});

test('les titres emploient au centre de formation sur les fiches, dans le PDF et dans la FAQ', () => {
  for (const file of [
    'src/components/ProfessionalTitleSections.tsx',
    'src/app/api/programmes/titres-professionnels/[slug]/route.ts',
    'src/data/faq/etudes.ts',
  ]) {
    const copy = read(file);
    assert.match(copy, /au centre de formation/i, file);
    assert.doesNotMatch(copy, /\ben\s+centre\b/i, file);
  }
});
