import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { courseBrochures } from '../src/data/course-brochures';
import { professionalPresentationDossiers } from '../src/data/presentation-dossiers';

test('chaque fiche reprend la couverture de Dossiers FC et conserve sa demande de brochure', () => {
  const coursesByDossier: Record<string, string[]> = {
    a3p: ['a3p-apr'],
    aps: ['aps'],
    'ssiap-1': ['ssiap-1'],
    'ssiap-3': ['ssiap-3'],
    'desp-initial': ['dirigeant', 'vaedirigeant', 'despvaeouinitial'],
    vtc: ['vtc'],
  };

  for (const { id, image } of professionalPresentationDossiers) {
    assert.ok(existsSync(`public${image}`), image);
    for (const course of coursesByDossier[id]) {
      const card = courseBrochures[course];
      assert.ok(card, course);
      assert.equal(card.cover, image, course);
      assert.equal(card.file, undefined, course);
      assert.equal(card.referenceUrl, undefined, course);
    }
  }
});
