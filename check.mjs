import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import config from './config.mjs';
import './build.mjs';

const htmlFiles = (await readdir('dist', { recursive: true })).filter(file=>file.endsWith('.html'));
const documentRoot = resolve('dist');
const cache = new Map();
for (const file of htmlFiles) cache.set(resolve('dist',file),await readFile('dist/'+file,'utf8'));
for (const [file, html] of cache) {
  assert.equal((html.match(/<h1>/g) || []).length, 1, file);
  assert.match(html, /<link rel="canonical"/);
  assert.match(html, /<meta name="description"/);
  if (!config.indexable) assert.match(html, /content="noindex, nofollow"/);
  for (const [, href] of html.matchAll(/(?:href|src|srcset)="(\/[^"]*|#[^"]+)"/g)) {
    const [path, hash] = href.split('#');
    const target = path ? resolve(documentRoot, '.'+path+(path.endsWith('/')?'index.html':'')) : file;
    assert.ok((await stat(target)).isFile(), href);
    if (hash) assert.ok(cache.get(target)?.includes('id="'+hash+'"'), file+' '+href);
  }
}
assert.ok(htmlFiles.length >= 31);
const quiz = await readFile('public/quiz.js','utf8');
assert.doesNotMatch(quiz, /\b(fetch|XMLHttpRequest|localStorage|sessionStorage|sendBeacon)\b/);
const home = cache.get(resolve('dist/index.html'));
assert.equal((home.match(/<article class="finance-card" data-category=/g) || []).length, 3);
assert.match(home, /id="eligibilite"[\s\S]*id="quiz"/);
const landing = cache.get(resolve('dist/aides-pompe-a-chaleur/index.html'));
assert.match(landing, /class="sticky-mobile"><a[^>]*href="\/#eligibilite"/);
for (const html of cache.values()) {
  assert.match(html, /class="whatsapp"/);
  for (const [, target] of html.matchAll(/<a[^>]+href="([^"]+)"[^>]*>Découvrir mes aides<\/a>/g)) {
    assert.equal(target, '/#eligibilite');
  }
}
if (!config.whatsapp) assert.match(home, /aria-label="WhatsApp, bientôt disponible"[^>]*disabled/);
if (!config.offer.enabled) assert.doesNotMatch(home, /Votre pompe à chaleur à partir de 1 €\*/);
if (!config.offer.fullFundingEnabled) assert.doesNotMatch(home, /financée jusqu’à 100 %\*/);
const robots = await readFile('dist/robots.txt','utf8');
assert.match(robots, config.indexable ? /OAI-SearchBot/ : /Disallow: \//);
const sitemap = await readFile('dist/sitemap.xml','utf8');
assert.doesNotMatch(sitemap, /questionnaire\/|aides-pompe-a-chaleur\/|404\.html/);
console.log(`${htmlFiles.length} pages contrôlées. Liens, ancres, ressources et règles d’indexation vérifiés.`);
