import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { hasDetailedCalendar } from '../src/lib/detailed-calendar-eligibility';
import test from 'node:test';
import { PDFDocument } from 'pdf-lib';
import { ADMISSIONS_URL, professionalTitleApplicationUrl } from '../src/data/admissions';
import { upcomingCoursePages } from '../src/data/upcoming-trainings';
import { btsHighlights } from '../src/data/bts-highlights';
import { scheduledIntakes } from '../src/data/intakes';
import { alternanceSessions } from '../src/data/employer-intakes';
import { alternanceRanges, sessionCalendarPosition } from '../src/lib/planning-calendar';
import { toPublicSession } from '../src/lib/public-session-data';
import { sessionKickoff } from '../src/lib/session-kickoff';
import { sessionCalendar } from '../src/lib/session-calendar';
import { createCalendarPdf } from '../src/lib/session-calendar-pdf';

test('les rentrées du catalogue et les trois promotions sécurité respectent le canal de candidature de chaque formation', () => {
  const admissions = scheduledIntakes.filter(session => session.scheduleKind === 'admissions');
  const september = admissions.filter(session => session.startDate.startsWith('2027-09'));
  const announced = upcomingCoursePages.filter(({ course }) => course.status === 'SEPTEMBRE 2027');
  assert.deepEqual(september.map(s => s.training.pageUrl).sort(), [...btsHighlights.map(bts => bts.slug), ...announced.map(x => x.path)].sort());
  assert.equal(admissions.filter(s => s.training.slug === 'parcoursalternance').length, 3);
  assert.equal(admissions.length, september.length + 3);
  for (const session of admissions) {
    if (session.training.slug === 'parcoursalternance') {
      assert.equal(session.registrationUrl, ADMISSIONS_URL + 'parcoursalternance/candidature?session=' + session.id.replace('parcours-securite-', ''));
      continue;
    }
    const entry = announced.find(x => x.path === session.training.pageUrl);
    const expected = entry?.course.tabLabel === 'FPA' ? professionalTitleApplicationUrl('Formateur professionnel d’adultes (FPA)') : ADMISSIONS_URL;
    assert.equal(session.registrationUrl, expected, session.id);
  }
  assert.equal(new Set(admissions.map(s => s.id)).size, admissions.length);
});

test('les calendriers de sécurité distinguent les rentrées et les examens', () => {
  const january = scheduledIntakes.find(s => s.id === 'parcours-securite-janvier-2027')!;
  const june = scheduledIntakes.find(s => s.id === 'parcours-securite-juin-2027')!;
  const jan = sessionCalendar(toPublicSession(january));
  const jun = sessionCalendar(toPublicSession(june));
  const february = scheduledIntakes.find(s => s.id === 'parcours-securite-fevrier-2027')!;
  const feb = sessionCalendar(toPublicSession(february));
  assert.deepEqual([feb.start, feb.end], ['2027-02-04', '2028-02-04']);
  assert.deepEqual(feb.phases.slice(0, 4).map(p => [p.kind, p.start, p.end]), [
    ['distance', '2027-02-04', '2027-02-15'],
    ['centre', '2027-02-16', '2027-03-10'],
    ['examen', '2027-03-11', '2027-03-11'],
    ['entreprise', '2027-03-12', '2027-06-06'],
  ]);
  assert.deepEqual(feb.phases.slice(4, -1), jan.phases.slice(4, -1));
  assert.equal(feb.phases.at(-1)?.end, feb.end);
  assert.equal(alternanceSessions.find(s => s.id === february.id)?.planningUrl,
    ADMISSIONS_URL + 'parcoursalternance/planning/fevrier-2027.pdf');
  assert.deepEqual([jun.start, jun.end, jun.monthOnly], ['2027-06-07', '2028-06-30', false]);
  assert.ok(jan.phases.some(p => p.kind === 'entreprise' && p.start === '2027-06-21' && p.end === '2027-06-25'));
  assert.deepEqual(jun.phases.filter(p => p.kind === 'examen').map(p => p.start), ['2027-07-12', '2028-04-28', '2028-06-30']);
  assert.deepEqual(jun.phases.filter(p => p.label.startsWith('A3P')).map(p => [p.start,p.end]), [
    ['2027-09-01', '2027-10-13'], ['2028-01-03', '2028-01-14'],
  ]);
  assert.deepEqual(jun.phases.filter(p => p.label === 'Formation SSIAP 1').map(p => [p.start, p.end]),
    [['2028-04-14', '2028-04-27']]);
  assert.ok(jun.phases.some(p => p.kind === 'entreprise' && p.start === '2028-01-15' && p.end === '2028-04-13'));
  assert.ok(jun.phases.some(p => p.kind === 'entreprise' && p.start === '2028-04-29' && p.end === '2028-06-25'));
  assert.ok(sessionCalendarPosition(june, Date.UTC(2027,6,1), Date.UTC(2027,9,1)));
});

test('les calendriers des trois promotions excluent les week-ends des cours et des examens', () => {
  for (const intake of alternanceSessions) {
    const ranges = alternanceRanges(intake.steps, intake.nonTeachingDates);
    const scheduled = new Map<string,string>();
    for (const range of ranges) {
      for (let t = Date.parse(range.from); t <= Date.parse(range.to); t += 86400000) {
        const key = new Date(t).toISOString().slice(0, 10);
        assert.ok(!scheduled.has(key));
        scheduled.set(key, range.kind);
      }
    }
    for (const step of intake.steps) {
      for (let t = Date.parse(step.start); t <= Date.parse(step.end); t += 86400000) {
        const date = new Date(t);
        const key = date.toISOString().slice(0, 10);
        const free = [0,6].includes(date.getUTCDay()) || (intake.nonTeachingDates as string[]).includes(key);
        if (step.kind === 'examen') assert.ok(!free);
        assert.equal(scheduled.get(key), free || step.kind === 'examen' ? undefined : step.kind, key);
      }
    }
    if (intake.key === 'juin-2027') {
      const april = Array.from(scheduled).filter(([date, kind]) => date.startsWith('2028-04-') && kind === 'centre').map(([date]) => date.slice(-2));
      assert.deepEqual(april, ['14', '18', '19', '20', '21', '24', '25', '26', '27']);
      assert.equal(scheduled.get('2028-04-17'), undefined);
      assert.equal(scheduled.get('2028-06-23'), 'entreprise');
      assert.equal(scheduled.get('2028-06-26'), 'centre');
    }
  }
});

test('un mois de rentrée reste sans jour de présence', () => {
  const september = scheduledIntakes.find(session => session.id === 'rentree-2027-bts-mos')!;
  assert.ok(september);
  const bts = sessionCalendar(toPublicSession(september));
  assert.equal(bts.monthOnly, true);
  assert.equal(bts.phases.length, 0);
  assert.match(bts.note, /entreprise/i);
});

test('le calendrier A4 réunit les deux périodes de présentiel et le mois de l’examen sur une page', async () => {
  const model = sessionCalendar(toPublicSession({id:'exemple', title:'DESP Paris', training: { slug: 'desp-initial', name: 'DESP initial' }, startDate:'2027-02-01', endDate:'2027-02-26',
    remoteStartDate:'2027-02-01', remoteEndDate:'2027-02-05', inPersonStartDate:'2027-02-08', inPersonFirstEndDate:'2027-02-12',
    inPersonResumeDate:'2027-02-22', inPersonEndDate:'2027-02-26', examDate:'2027-03-01', location:'Paris'}));
  assert.deepEqual(model.phases.map(phase => phase.kind), ['distance','centre','centre','examen']);
  assert.deepEqual(model.phases.filter(phase => phase.kind === 'centre').map(phase => phase.label), [
    'Au centre de formation · période 1', 'Au centre de formation · période 2',
  ]);
  assert.equal(model.lastMonth, '2027-03-01');
  assert.match(model.address, /Grand Rex/);
  const pdf = await PDFDocument.load(await createCalendarPdf(model));
  assert.equal(pdf.getPageCount(), 1);
  assert.equal(pdf.getTitle(), 'Calendrier détaillé · DESP Paris');
  assert.match(pdf.getSubject() ?? '', /sous réserve de modifications/);
  const { width, height } = pdf.getPage(0).getSize();
  assert.ok(Math.abs(width - 595.28) < 0.1 && Math.abs(height - 841.89) < 0.1);
});

test('les périodes SSIAP entièrement présentielles utilisent le même libellé même sans découpage horaire', () => {
  for (const slug of ['ssiap-1', 'ssiap-3']) {
    const model = sessionCalendar(toPublicSession({
      id: 'session-ssiap', title: 'Session SSIAP', training: { slug }, location: 'Puget-sur-Argens',
      startDate: '2027-02-15', endDate: '2027-02-26', examDate: '2027-03-01',
    }));
    assert.equal(model.phases[0].kind, 'centre');
    assert.equal(model.phases[0].label, 'Au centre de formation');
    assert.equal(model.phases[1].kind, 'examen');
  }
});

test('la réserve de modifications est imprimée sur chaque page d’une session longue', {
  skip: spawnSync('pdftotext', ['-v']).error?.message.includes('ENOENT') && 'pdftotext indisponible',
}, async () => {
  const model = sessionCalendar(toPublicSession({
    id: 'session-longue', title: 'Session APS', training: { slug: 'aps', name: 'APS' },
    startDate: '2027-01-11', endDate: '2027-12-17', examDate: '2027-12-20', location: 'Puget-sur-Argens',
  }));
  const bytes = await createCalendarPdf(model);
  const document = await PDFDocument.load(bytes);
  assert.ok(document.getPageCount() > 1);
  const extracted = spawnSync('pdftotext', ['-enc', 'UTF-8', '-', '-'], { input: Buffer.from(bytes), encoding: 'utf8' });
  assert.equal(extracted.status, 0, extracted.stderr);
  const pages = extracted.stdout.split('\f').filter(page => page.trim());
  assert.equal(pages.length, document.getPageCount());
  for (const page of pages) assert.match(page, /Dates et horaires sous réserve de modifications/);
});

test('seules les formations initiales autorisées ont un calendrier détaillé', () => {
  const visible = (slug: string, title = '') => hasDetailedCalendar({ id: 'session', title, training: { slug } });
  for (const slug of ['aps', 'ssiap-1', 'ssiap-3', 'desp-initial', 'desp-dssp']) assert.ok(visible(slug), slug);
  assert.ok(visible('ssiap-1', 'SSIAP 1 avec SST'));
  for (const slug of ['ssiap-2', 'recyclage-ssiap-1', 'remise-a-niveau-ssiap-3', 'desp-vae', 'a3p-apr', 'vtc', 'bts-mos', 'parcoursalternance']) assert.equal(visible(slug), false, slug);
  for (const session of scheduledIntakes) assert.equal(hasDetailedCalendar(session), false, session.id);
  assert.equal(visible('ssiap-1', 'RAN SSIAP 1'), false);
  assert.equal(visible('desp-dssp', 'Jury VAE'), false);
});

test('le lien ouvre le calendrier dans un nouvel onglet et le serveur autorise la lecture du PDF', () => {
  const link = readFileSync('src/components/SessionCalendarLink.tsx', 'utf8');
  assert.match(link, /<a\s[^>]*\btarget="_blank"/);
  assert.doesNotMatch(link, /<a\s[^>]*\bdownload\b/);
  const route = readFileSync('src/app/api/calendriers/[id]/route.ts', 'utf8');
  assert.match(route, /'Content-Type': 'application\/pdf'/);
  assert.match(route, /'Content-Disposition': `inline; filename=/);
});

test('l’APS de janvier reprend les dates du planning et conserve les consignes utiles', {
  skip: spawnSync('pdftotext', ['-v']).error?.message.includes('ENOENT') && 'pdftotext indisponible',
}, async () => {
  const model = sessionCalendar(toPublicSession({
    id: 'aps-janvier', title: 'APS janvier', training: { slug: 'aps', name: 'APS' }, location: 'Puget-sur-Argens',
    startDate: '2027-01-04', endDate: '2027-02-08', examDate: '2027-02-09',
    remoteStartDate: '2027-01-04', remoteEndDate: '2027-01-13',
    inPersonStartDate: '2027-01-14', inPersonEndDate: '2027-02-08',
    publicNotes: 'E-learning du 04/01/2027 au 14/01/2027 · Présentiel du 15/01/2027 au 08/02/2027. Apporter une pièce d’identité.',
  }));
  const bytes = await createCalendarPdf(model);
  const text = spawnSync('pdftotext', ['-layout', '-enc', 'UTF-8', '-', '-'], { input: Buffer.from(bytes), encoding: 'utf8' });
  assert.equal(text.status, 0, text.stderr);
  assert.match(text.stdout, /Formation à distance\s+Lun\. 4 janv\. au mer\. 13 janv\./);
  assert.match(text.stdout, /Au centre de formation\s+Jeu\. 14 janv\. au lun\. 8 févr\./);
  assert.doesNotMatch(text.stdout, /15\/01\/2027|E-learning du/);
  assert.match(text.stdout, /Apporter une pièce d’identité/);
});

test('la réunion suit le premier jour à Paris et respecte la formule', () => {
  const opening = (slug: string, title = '', startDate = '2027-03-07T23:00:00Z') =>
    sessionKickoff({ id: 'course', title, training: { slug }, startDate });
  assert.equal(opening('aps')?.date, '2027-03-08');
  assert.equal(opening('aps', 'APS en alternance')?.title, 'Réunion de démarrage en présentiel au centre de formation');
  assert.equal(opening('desp-initial')?.title, 'Réunion de démarrage en visioconférence sur Zoom');
  assert.equal(opening('desp-dssp', 'DESP Paris', '2027-05-06T22:00:00Z')?.label, '1er jour · 7 mai 2027');
  assert.equal(opening('aps', 'MAC APS'), null);
  assert.equal(opening('desp-dssp', 'DESP VAE'), null);
  for (const slug of ['a3p-apr', 'ssiap-1', 'ssiap-3', 'vtc', 'desp-vae']) assert.equal(opening(slug), null);
  assert.equal(opening('aps', '', ''), null);
  assert.equal(sessionKickoff({ id: 'month', training: { slug: 'aps' }, startDate: '2027-09-01', datePrecision: 'month' }), null);
});

test('la réunion du premier jour est visible sur le PDF sans décaler les périodes', {
  skip: spawnSync('pdftotext', ['-v']).error?.message.includes('ENOENT') && 'pdftotext indisponible',
}, async () => {
  for (const slug of ['aps', 'desp-dssp']) {
    const model = sessionCalendar(toPublicSession({
      id: 'initial', training: { slug }, startDate: '2027-01-04', endDate: '2027-02-08', examDate: '2027-02-09',
      remoteStartDate: '2027-01-04', remoteEndDate: '2027-01-13', inPersonStartDate: '2027-01-14', inPersonEndDate: '2027-02-08',
    }));
    assert.equal(model.kickoff?.date, model.start);
    assert.deepEqual(model.phases.map(p => p.start), ['2027-01-04', '2027-01-14', '2027-02-09']);
    const bytes = await createCalendarPdf(model);
    assert.equal((await PDFDocument.load(bytes)).getPageCount(), 1);
    const text = spawnSync('pdftotext', ['-layout', '-enc', 'UTF-8', '-', '-'], { input: Buffer.from(bytes), encoding: 'utf8' });
    assert.equal(text.status, 0, text.stderr);
    const flat = text.stdout.replace(/\s+/g, ' ');
    assert.ok(flat.includes('1er jour ' + model.kickoff?.title + ' Lun. 4 janv. 2027'));
    assert.equal(flat.includes('Zoom'), slug === 'desp-dssp');
  }
});
