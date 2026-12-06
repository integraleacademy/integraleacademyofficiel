import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import postcss from 'postcss';

const home = readFileSync('src/app/page.tsx', 'utf8');
const welcome = readFileSync('src/components/LaunchWelcome.tsx', 'utf8');
const sheet = postcss.parse(readFileSync('src/app/HomeHero.module.css', 'utf8'));
const title = '.heroCopy h1 em';

function styles(container, selector) {
  const rule = container.nodes.find(node => node.type === 'rule' && node.selector === selector);
  assert.ok(rule, `Règle manquante pour ${selector}`);
  return Object.fromEntries(rule.nodes.map(decl => [decl.prop, decl.value]));
}

const desktop = styles(sheet, title);
const keyframes = sheet.nodes.find(node => node.name === 'keyframes' && node.params === 'homeHeightZoom');

test('le zoom cible les mots « à la hauteur » du titre de l’accueil', () => {
  assert.match(home, /Votre futur métier mérite une formation <em>à la hauteur<\/em>/);
  assert.match(home, /import heroStyles from '\.\/HomeHero\.module\.css'/);
  assert.match(desktop.animation, /\bhomeHeightZoom\b/);
});

test('la vérification et l’affichage de l’introduction désactivent le zoom jusqu’à la fermeture', () => {
  assert.match(welcome, /data-home-welcome-pending=\{view !== 'ready' \|\| undefined\}/);
  const pending = styles(sheet, '.heroCopy:has([data-home-welcome-pending]) h1 em');
  assert.equal(pending.animation, 'none');
});

test('le zoom se joue une fois, marque une pause au sommet et revient à la taille initiale', () => {
  assert.ok(Number(desktop['--home-height-zoom']) > 1);
  assert.doesNotMatch(desktop.animation, /\binfinite\b/);
  assert.equal(styles(keyframes, '0%').transform, 'scale(1)');
  assert.equal(styles(keyframes, '100%').transform, 'scale(1)');
  const peak = keyframes.nodes.find(rule => rule.nodes.some(decl =>
    decl.prop === 'transform' && decl.value === 'scale(var(--home-height-zoom))'
  ));
  assert.ok(peak && peak.selectors.length >= 2, 'deux étapes doivent garder la même échelle');
});

test('le zoom utilise uniquement la mise à l’échelle, sans déplacement ni changement de mise en page', () => {
  keyframes.walkDecls(decl => {
    if (decl.prop === 'animation-timing-function') return;
    assert.equal(decl.prop, 'transform');
    assert.match(decl.value, /^scale\((?:1|var\(--home-height-zoom\))\)$/);
  });
});

test('le zoom sur mobile reste visible avec une amplitude plus faible', () => {
  const mobile = sheet.nodes.find(node => node.name === 'media' && node.params === '(max-width: 700px)');
  const factor = Number(styles(mobile, title)['--home-height-zoom']);
  assert.ok(factor > 1 && factor < Number(desktop['--home-height-zoom']));
});

test('le réglage de réduction des animations laisse le titre fixe', () => {
  const reduced = sheet.nodes.find(node => node.name === 'media' && node.params === '(prefers-reduced-motion: reduce)');
  const fallback = styles(reduced, title);
  assert.equal(fallback.animation, 'none');
  assert.equal(fallback.transform, 'none');
});
