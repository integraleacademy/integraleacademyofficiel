// Run with node --import tsx --test tests/brochures-fc.test.ts
import assert from 'node:assert/strict';
import test from 'node:test';
import { decodePDFRawStream, PDFArray, PDFDocument, PDFRawStream } from 'pdf-lib';
import { calendarRows, calendarYears, codes, formattedRow, monthList, type Session } from '../src/lib/brochures-fc/calendar';
import { renderBrochure } from '../src/lib/brochures-fc/render';
import { getVtcPlanningSessions } from '../src/lib/planning-data';

const now = new Date('2026-12-14T11:00:00Z');
const training = (slug: string) => ({ slug, isActive: true });
const june: Session = {
  training: training('a3p-apr'), location: 'Puget-sur-Argens', status: 'OPEN',
  startDate: '2027-06-07', endDate: '2027-08-10', examDate: '2027-08-11',
};
const october = { ...june, startDate: '2027-10-14', endDate: '2027-12-13', examDate: '2027-12-14' };

test('add, reschedule, withdraw and expire public A3P sessions in Paris time', () => {
  const rows = calendarRows('a3p', [october, { ...june, status: 'FULL' }, { ...june, status: 'HIDDEN' },
    { ...june, location: 'Aurillac' }, { ...june, training: { ...training('a3p'), isActive: false } }], now);
  assert.deepEqual(rows.map(row => formattedRow('a3p', row, calendarYears(rows))), [
    ['Juin', '7 juin', '10 août', '11 août'], ['Octobre', '14 octobre', '13 décembre', '14 décembre'],
  ]);
  assert.equal(monthList(rows), 'Juin et octobre');
  const moved = calendarRows('a3p', [{ ...october, examDate: '2027-12-15' }], now);
  assert.equal(moved[0].exam, '2027-12-15');
  assert.equal(monthList(moved), 'Octobre');
  assert.equal(calendarRows('a3p', [june], new Date('2027-06-07T21:59Z')).length, 1);
  assert.equal(calendarRows('a3p', [june], new Date('2027-06-07T22:00Z')).length, 0);
});

test('SSIAP 1 formula dates stay together, separately from refreshers and other exams', () => {
  const withSst = { ...june, training: training('ssiap-1'), title: 'SSIAP 1 avec SST' };
  const without = { ...withSst, title: 'SSIAP 1 sans SST', startDate: '2027-06-09' };
  const rows = calendarRows('ssiap-1', [without, withSst, { ...without, examDate: '2027-08-12' },
    { ...withSst, title: 'Recyclage SSIAP 1' }, { ...withSst, training: training('ssiap-3'), title: 'SSIAP 3' }], now);
  assert.equal(rows.length, 2);
  assert.deepEqual(formattedRow('ssiap-1', rows[0], '2027'),
    ['Juin', '07/06/2027', '09/06/2027', '10/08/2027', '11/08/2027']);
  assert.equal(rows[1].withSst, '');
  assert.equal(calendarRows('ssiap-1', [withSst, without], new Date('2027-06-08'))[0].withSst, '');
});

test('DESP initial and APS retain campus, teaching periods, splits and exam', () => {
  const paris = { ...june, training: training('desp-dssp'), location: 'Paris',
    remoteStartDate: '2027-06-07', remoteEndDate: '2027-07-14',
    inPersonStartDate: '2027-07-15', inPersonFirstEndDate: '2027-07-26',
    inPersonResumeDate: '2027-08-02', inPersonEndDate: '2027-08-10' };
  const rows = calendarRows('desp', [paris, { ...paris, title: 'DESP VAE' }, { ...paris, training: training('desp-vae') }], now);
  assert.equal(rows.length, 1);
  assert.deepEqual(formattedRow('desp', rows[0], '2027'), ['Paris', '07/06 – 14/07', '15/07 – 26/07\n02/08 – 10/08', '11/08']);
  const [aps] = calendarRows('aps', [{ ...june, training: training('aps') }], now);
  assert.match(formattedRow('aps', aps, '2027')[2], /07\/06 au 10\/08/);
});

test('VTC observes noon in Paris and never guesses a new CMA filing deadline', () => {
  const publicRows = calendarRows('vtc', getVtcPlanningSessions(now), now);
  assert.equal(publicRows.find(r => r.start === '2027-07-20')?.practicalDeadline, '2027-08-07');
  assert.equal(publicRows.find(r => r.start === '2027-12-07')?.exam, '2028-01-03');
  const managed = { training: training('vtc'), startDate: '2027-01-08', endDate: '2027-01-26', examDate: '2027-02-22' };
  const before = new Date('2027-01-08T10:59Z'), cutoff = new Date('2027-01-08T11:00Z');
  const [row] = calendarRows('vtc', getVtcPlanningSessions(before, [managed]), before);
  assert.equal(row.practicalDeadline, '2027-02-05');
  assert.equal(calendarRows('vtc', [managed], cutoff).length, 0);
  const [newDate] = calendarRows('vtc', [{ ...managed, examDate: '2027-02-23' }], now);
  assert.equal(formattedRow('vtc', newDate, '2027')[3], 'À confirmer');
});

function pageTextStreams(doc: PDFDocument, index: number) {
  const streams = doc.getPage(index).node.Contents();
  const objects = streams instanceof PDFArray ? streams.asArray() : [streams];
  return objects.map(object => {
    const raw = doc.context.lookup(object);
    assert.ok(raw instanceof PDFRawStream);
    return Buffer.from(decodePDFRawStream(raw).decode()).toString('latin1');
  }).join('\n');
}

test('all six source PDFs still match the layout and produce a valid empty calendar', async () => {
  for (const code of codes) {
    const doc = await PDFDocument.load(await renderBrochure(code, [], '2026-12-14'));
    assert.equal(doc.getPageCount(), 7);
    assert.ok(doc.getPage(3).node.Annots()!.size() > 0);
    if (code === 'a3p') {
      assert.doesNotMatch(pageTextStreams(doc, 3), /\(8 juin\)|\(5 octobre\)/);
      assert.match(pageTextStreams(doc, 0), /\(0 session\)/);
    }
  }
});

test('additional sessions are paginated and cover totals span years', async () => {
  const list = Array.from({ length: 10 }, (_, i) => ({ ...june, startDate: '2027-06-' + (10 + i) }));
  const rows = calendarRows('a3p', [...list, { ...june, startDate: '2028-01-04', endDate: '2028-03-01', examDate: '2028-03-02' }], now);
  const doc = await PDFDocument.load(await renderBrochure('a3p', rows, '2026-12-14'));
  assert.equal(doc.getPageCount(), 8);
  assert.match(pageTextStreams(doc, 0), /\(11 sessions\)/);
  assert.match(pageTextStreams(doc, 3), /CALENDRIER 2027-2028/);
  assert.equal(monthList(rows), 'Juin 2027 · Janvier 2028');
});
