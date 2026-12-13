import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createRequire } from 'node:module';
import { text } from 'node:stream/consumers';
import React from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import 'tsx/cjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const navigation = read('src/components/TrainingSectionNavigation.tsx');
const navigationStyles = read('src/components/TrainingSectionNavigation.module.css');
const responsive = read('src/components/ResponsiveSectionLinks.tsx');
const responsiveStyles = read('src/components/ResponsiveSectionLinks.module.css');
const btsPage = read('src/components/BtsReferencePage.tsx');

// Rendu serveur hors ligne. Les pages, sections et liens restent les vrais composants.
// Ces doublures remplacent les ressources de Next et les lectures de données externes.
const require = createRequire(import.meta.url);
globalThis.React = React;
require.extensions['.css'] = module => { module.exports = {}; };
require.extensions['.webp'] = module => { module.exports = { src: '/image.webp', width: 800, height: 600 }; };
for (const [file, method] of [
  ['../src/lib/training-data.ts', 'listPublicSessions'],
  ['../src/lib/planning-sessions.ts', 'loadPlanningSessions'],
  ['../src/lib/google-reviews-data.ts', 'listPublicGoogleReviews'],
]) {
  const id = require.resolve(file);
  require.cache[id] = { id, filename: id, loaded: true, exports: { [method]: async () => [] } };
}

const courses = [
  ['A3P', 'TFP A3P', 'green', require('../src/components/A3pReferencePage.tsx').A3pReferencePage],
  ['VTC', 'Chauffeur VTC', 'violet', require('../src/app/vtc/page.tsx').default],
  ['DESP_INIT', 'DESP initial', 'orange', require('../src/app/formations-securite/desp-initial/page.tsx').default],
  ['DESP_VAE', 'DESP en VAE', 'orange', require('../src/app/formations-securite/desp-vae/page.tsx').default],
];

const pages = [];
for (const [code, title, theme, Page] of courses) {
  const { prelude } = await prerenderToNodeStream(React.createElement(Page, { sessions: [] }), {
    onError(error) { throw error; },
  });
  const html = await text(prelude);
  const menu = html.match(/<nav\b[^>]*aria-label="Sommaire de la formation [^"]+"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
  const links = [...html.matchAll(/<a\b([^>]*?)>([\s\S]*?)<\/a>/g)].map(([, attrs, body]) => ({
    attrs, href: attrs.match(/\bhref="([^"]+)"/)?.[1], label: body.replace(/<[^>]+>/g, '').trim(),
  }));
  pages.push({ code, title, theme, html, menu, links });
}

test('le nouveau sommaire reprend le comportement lisible et fixe de la page APS', () => {
  assert.match(navigation, /^'use client';/);
  assert.match(navigation, /IntersectionObserver/);
  assert.match(navigation, /const navStyle = window\.getComputedStyle\(nav\)/);
  assert.match(navigation, /parseFloat\(navStyle\.top\)/);
  assert.match(navigation, /navStyle\.position !== 'sticky'/);
  assert.match(navigationStyles, /max-height: 480px[\s\S]*?\.courseNav \{\s*position: relative/);
  assert.match(navigation, /nav\.offsetHeight \+ 20/);
  assert.match(navigation, /section\.style\.scrollMarginTop = scrollMarginTop/);
  assert.match(navigation, /new ResizeObserver/);
  assert.match(navigation, /alignInitialHash/);
  assert.match(navigation, /activeHref=\{activeHref\} onNavigate=\{setActiveHref\}/);
  assert.match(responsive, /aria-current=\{active \? 'location' : undefined\}/);
  assert.doesNotMatch(navigation, /index|padStart\(2/);
  assert.match(navigationStyles, /\.courseNav\s*\{[^}]*position:\s*sticky;[^}]*top:\s*55px;/s);
  assert.match(navigation, /<ResponsiveSectionLinks items=\{items\} allLinks/);
  assert.match(navigation, /<ResponsiveSectionLinks /);
  assert.doesNotMatch(navigation, /offsetLeft|scroller\.scrollTo/);
  assert.match(responsive, /shortcuts = allLinks \? items : items\.filter\(item => shortcutHrefs\.includes\(item\.href\)\)\.slice\(0, 3\)/);
  assert.match(responsive, /items\.map\(item => link\(item, true\)\)/);
  assert.match(responsiveStyles, /\.shortcuts\s*\{[^}]*white-space:\s*nowrap;/);
  assert.match(responsiveStyles, /\.panel\s*\{[^}]*position:\s*absolute;/);
  assert.match(responsive, /<details\b[\s\S]*<summary\b[^>]*data-section-toggle[\s\S]*data-section-panel[\s\S]*<\/details>/);
  assert.match(responsive, /event.key === 'Escape'/);
  assert.doesNotMatch(navigationStyles, /grid-row:\s*2/);
  assert.match(responsiveStyles, /@media \(max-width: 800px\)[\s\S]*\.shortcuts, \.desktopLabel\s*\{\s*display:\s*none/);
  assert.match(responsiveStyles, /@media \(max-width: 800px\)[\s\S]*\.panel > \[data-shortcut-copy\]\s*\{\s*display:\s*flex/);
  assert.doesNotMatch(navigationStyles, /\.courseNav\s*\{[^}]*display:\s*none;/s);
});

test('A3P, VTC et les deux parcours DESP utilisent le même sommaire thématisé', () => {
  assert.match(read('src/components/TrainingReferenceLayout.module.css'), /\.page\s*\{[^}]*overflow-x:\s*clip/);
  for (const { code, title, theme, html, menu } of pages) {
    assert.ok(html.includes('data-course-theme="' + theme + '"'), code);
    assert.ok(menu.includes('data-theme="' + theme + '"'), code);
    assert.ok(menu.includes('aria-label="Sommaire de la formation ' + title + '"'), code);
    assert.ok(menu.includes('>' + code.split('_')[0] + '<'), code);
    assert.ok(menu.includes('>' + title + '<'), code);
  }
});

test('chaque rubrique des sommaires des formations courtes a une cible unique', () => {
  for (const { code, html, menu } of pages) {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    const sections = new Set([...menu.matchAll(/\shref="#([^"]+)"/g)].map(match => match[1]));
    assert.ok(sections.size >= 8, code + ' doit proposer au moins huit rubriques');
    assert.ok(sections.has('dates-tarifs'), code);
    for (const id of sections) {
      assert.equal(ids.filter(value => value === id).length, 1, code + ' — #' + id);
    }
  }
});

test('les pages BTS utilisent le sommaire de la fiche MOS avec des ancres propres à la spécialité', () => {
  assert.match(btsPage, /<TrainingSectionNavigation mark=\{upperCode\} title=\{shortName\} items=\{navigation\}/);
  for (const id of ['metier', 'alternance', 'formats', 'programme', 'experience', 'admission']) {
    assert.ok(btsPage.includes(`href: '#${id}'`));
    const section = id === 'admission' ? read('src/components/AcademicAdmissionsSection.tsx') : btsPage;
    assert.ok(section.includes(`id="${id}"`));
  }
  assert.ok(btsPage.includes('id={`faq-${code}`}'));
  assert.ok(btsPage.includes('href: `#faq-${code}`'));
  assert.match(btsPage, /registrationHref="#admission"/);
});

function checkRequest(link, code) {
  assert.equal(link.href, '/demande-informations-formations?formation=' + code, link.label);
  const { crmFormDestination } = require('../src/lib/google-ad-click.ts');
  const target = crmFormDestination(new URL(link.href, 'https://integraleacademy.com').searchParams);
  assert.equal(target.origin + target.pathname, 'https://assistance-alw9.onrender.com/demande-informations-formations');
  assert.equal(target.searchParams.get('formation'), code);
}

test('les boutons d’inscription ouvrent le formulaire avec la formation choisie', () => {
  for (const { code, links } of pages) {
    const action = code === 'DESP_VAE' ? 'Démarrer mon dossier VAE' : 'Commencer mon inscription';
    const button = links.find(link => link.label.startsWith(action));
    assert.ok(button, code);
    checkRequest(button, code);
  }
});

test('les demandes DESP VAE conservent le choix VAE, sans session imposée ni détour par le contact général', () => {
  const { links, code } = pages.find(page => page.code === 'DESP_VAE');
  for (const label of ['Recevoir le dossier', 'Démarrer mon dossier VAE', 'Je m’inscris', 'Faire étudier mon parcours',
    'Recevoir la brochure', 'Demander des informations', 'Recevoir les prochaines dates', 'Étudier mon financement', 'Recevoir un devis VAE',
    'Recevoir un devis VAE personnalisé', 'Réserver un RDV téléphonique', 'réservez un RDV en cliquant ici']) {
    const buttons = links.filter(link => link.label.startsWith(label));
    assert.ok(buttons.length, label);
    for (const button of buttons) {
      checkRequest(button, code);
      assert.match(button.attrs, /target="_blank"/);
      assert.match(button.attrs, /rel="noopener noreferrer"/);
    }
  }
  assert.equal(links.filter(link => link.label === 'Recevoir un devis VAE').length, 2);
  assert.equal(links.filter(link => link.label.startsWith('Faire étudier mon parcours')).length, 2);
  assert.ok(!links.some(link => link.href?.startsWith('/contact')));
  assert.ok(links.some(link => link.href === '#eligibilite'));
  assert.ok(links.some(link => link.href === '/despvaeouinitial'));
  assert.ok(links.some(link => link.href?.startsWith('tel:')));
});
