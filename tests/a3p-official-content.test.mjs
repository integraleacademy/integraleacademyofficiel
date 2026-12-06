import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { tsImport } from 'tsx/esm/api';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const data = read('src/data/a3p.ts');
const component = read('src/components/A3pReferencePage.tsx');
const metadataPage = read('src/app/formations-securite/[slug]/page.tsx');
const { formatTrainingPrice } = await tsImport('../src/lib/training-price.ts', import.meta.url);
const { getSessionSeatAvailability } = await tsImport('../src/lib/session-seat-availability.ts', import.meta.url);
const planning = read('src/app/planning/PlanningClient.tsx');
const programPdf = readFileSync(new URL('../public/documents/programme-a3p.pdf', import.meta.url));

test('le programme officiel contient 9 UV et totalise 328 heures hors examen', () => {
  const uvCodes = [...data.matchAll(/code: '(UV\d)'/g)].map((match) => match[1]);
  const durations = [...data.matchAll(/duration: '(\d+) h'/g)].map((match) => Number(match[1]));

  assert.match(data, /durationHours: '328 heures hors examen'/);
  assert.match(data, /practiceHours: '92 h 50 de pratique'/);
  assert.deepEqual(uvCodes, ['UV1', 'UV2', 'UV3', 'UV4', 'UV5', 'UV6', 'UV7', 'UV8', 'UV9']);
  assert.equal(durations.reduce((total, hours) => total + hours, 0), 328);
  assert.match(component, /41 h de socle de base/);
  assert.match(component, /287 h de spécialité A3P/);
  assert.doesNotMatch(component, /327 heures|15 modules|Dix compétences/);
  assert.doesNotMatch(metadataPage, /327 heures/);
});

test('le PDF consultable dans un nouvel onglet est exactement le programme transmis', () => {
  assert.match(data, /programPdfUrl: '\/documents\/programme-a3p\.pdf'/);
  assert.equal(createHash('sha256').update(programPdf).digest('hex'), '29fcbd897b800edb6f29e4277a396feedc22404fe3df34fb5ea8a22a7fe155e5');
  assert.match(component, /<TrainingProgramDownload href=\{a3pConfig\.programPdfUrl\} course="A3P"/);
  const download = read('src/components/TrainingProgramDownload.tsx');
  assert.match(download, /target="_blank"\s+rel="noopener noreferrer"/);
});

test('les identifiants RNCP, les prérequis étrangers et les statistiques certificateur sont publiés', () => {
  for (const expected of ['RNCP38002', '20 septembre 2028', '344 —', '42812 —', 'K2503 —', 'Bloc unique']) {
    assert.ok(data.includes(expected), `information RNCP manquante : ${expected}`);
  }

  assert.match(data, /au moins cinq ans/);
  assert.match(data, /arrêté du 31 mars 2022/);
  assert.match(data, /year: '2022', certified: '94 certifiés', global: '78 %', targetJob: '43 %', targetJobTwoYears: '—'/);
});

test('les repères officiels A3P reprennent la structure visuelle de la page APS', () => {
  const shared = read('src/components/ApsExperienceSections.tsx');
  const aps = read('src/components/ApsReferencePage.tsx');
  assert.match(component, /<TrainingOfficialReferences course="a3p"/);
  assert.match(aps, /<ApsOfficialReferences/);
  assert.match(shared, /<TrainingOfficialReferences course="aps"/);
  assert.match(component, /intro="Certification, conditions d’exercice et données d’insertion"/);
  assert.match(component, /conditionsLabel="Réalités du métier"/);
  assert.match(component, /qualification="TFP A3P" level=\{a3pConfig.level\}/);
  assert.match(data, /level: 'Niveau 4 \(Bac\)'/);
  assert.match(shared, /Insertion nationale/);
  assert.match(shared, /Métier visé à 2 ans/);
  assert.match(component, /Autres informations de la fiche RNCP/);
  assert.match(data, /targetJobTwoYears: '20 %'/);
  assert.match(data, /Déplacements possibles partout en France et à l’international/);
  assert.doesNotMatch(component, /Insertion à 6 mois publiée sur RNCP38002/);
});

test('les modalités d’examen et leurs trois seuils sont affichés', () => {
  assert.match(component, /QCU contextualisés/);
  assert.match(component, /Note ≥ 12\/20/);
  assert.match(component, /8\/20 ≤ note < 12\/20/);
  assert.match(component, /Note < 8\/20/);
  assert.match(component, /« apte » ou « inapte »/);
  assert.match(component, /mission est préparée et exécutée en conditions réelles/);
});

test('le prix privilégie les centimes cohérents et une place inconnue ne rend pas la session complète', () => {
  const normalizePrice = value => value.replace(/\s/g, ' ');
  assert.equal(normalizePrice(formatTrainingPrice({ priceCents: 425000, priceLabel: '42 €' }, '4 250 € TTC')), '4 250 €');
  assert.equal(normalizePrice(formatTrainingPrice({ priceCents: 42, priceLabel: '42 €' }, '4 250 € TTC')), '4 250 € TTC');
  assert.equal(normalizePrice(formatTrainingPrice(null, '4 250 € TTC')), '4 250 € TTC');
  for (const seatsLeft of [null, undefined, '']) {
    assert.notEqual(getSessionSeatAvailability({ seatsLeft, status: 'OPEN' }, 12).tone, 'full');
  }
  assert.equal(getSessionSeatAvailability({ seatsLeft: 0, status: 'OPEN' }, 12).tone, 'full');
  assert.equal(getSessionSeatAvailability({ seatsLeft: 4, status: 'FULL' }, 12).tone, 'full');
  assert.match(planning, /formatTrainingPrice\(session, fallbackPrices/);
  assert.match(planning, /slug === 'a3p' \|\| slug === 'a3p-apr'\) return '328 h'/);
});
