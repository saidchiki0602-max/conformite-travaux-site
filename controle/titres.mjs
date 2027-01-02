// Contrôle des grands titres (H1). Usage : node controle/titres.mjs dist
// Même fichier sur tous les sites du groupe : ne pas le modifier pour un seul site.
// Règle (Méthode SaaS · Site et architecture, étape 3) : sur une page intérieure, le H1 est le mot-clé seul,
// et la phrase du dessous dit ce que le client obtient. Un titre tordu pour faire passer un autre contrôle est une faute.
// Bloque (code 1) toute page nouvelle, ou tout H1 modifié, dont le grand titre :
//   - porte une suite après le mot-clé (deux-points, exclamation, point-virgule, tiret, ou une question suivie d'autre chose) ;
//     une recherche qui est elle-même une question peut finir par « ? » ;
//   - dépasse 8 mots ou 60 caractères ;
//   - n'a pas de phrase dessous (60 caractères au moins).
// Les pages déjà en ligne le jour où le contrôle a été posé gardent leur H1 : elles sont dans controle/titres-connus.json
// (page → H1 de ce jour-là) et ne sont que signalées. On ne touche pas au H1 d'une page déjà référencée.
// Si un de ces H1 change, la page doit passer la règle. « --noter » réécrit cette liste : à ne lancer qu'à la pose du contrôle.
import fs from 'node:fs';
import path from 'node:path';
const conf = fs.existsSync('controle/reglages.json') ? JSON.parse(fs.readFileSync('controle/reglages.json', 'utf8')) : {};
const args = process.argv.slice(2), noter = args.includes('--noter');
const dir = args.find((a) => !a.startsWith('--')) || conf.dossier || 'dist';
const F = 'controle/titres-connus.json';
const connus = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : {};
const dec = (s) => s.replace(/&#39;|&#x27;|&apos;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&nbsp;|\u00a0|\u202f/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = (h) => dec(h.replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const exclus = new Set(['audit', 'node_modules', '.git', '.github', 'controle', 'scripts', 'dist-preview', ...(conf.dossiersExclus || [])]);
const parcours = (d, b = '') => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (exclus.has(e.name) ? [] : parcours(path.join(d, e.name), b + e.name + '/')) : e.name.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(e.name) ? [b + e.name] : []);
const legales = new Set(['404', 'mentions-legales', 'confidentialite', ...(conf.pagesLegales || [])]);
const errs = [], toleres = [], aNoter = {}; let vues = 0;
for (const f of parcours(dir).sort()) {
  const h = fs.readFileSync(path.join(dir, f), 'utf8');
  if (/http-equiv="refresh"/.test(h) || /<meta name="robots" content="[^"]*noindex/.test(h)) continue;
  const p = f.replace(/\/?index\.html$/, '').replace(/\.html$/, '') || 'index';
  if (p === 'index' || legales.has(p)) continue; // accueil : H1 = mot-clé, puis « qui » et ce qu'on obtient (autre règle)
  const m = h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/); if (!m) continue; // l'absence de H1 est déjà bloquée par controle/fichiers.mjs
  vues++;
  const h1 = txt(m[1]), suite = h.slice(m.index + m[0].length, m.index + m[0].length + 2500);
  const dessous = txt((suite.match(/<p\b[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
  const mots = h1.split(/\s+/).filter(Boolean).length, fautes = [];
  if (/[:!;]| [-–—] |\?(?!\s*$)/.test(h1)) fautes.push('porte une suite après le mot-clé (deux-points, question, tiret) : la suite va dans la phrase du dessous');
  if (mots > 8 || h1.length > 60) fautes.push(`trop long (${mots} mots, ${h1.length} caractères ; 8 mots et 60 caractères au plus)`);
  if (dessous.length < 60) fautes.push('pas de phrase sous le grand titre (60 caractères au moins) pour dire ce que le client obtient');
  if (!fautes.length) continue;
  aNoter[p] = h1;
  if (!noter && connus[p] === h1) toleres.push(p); else errs.push(`${p} : grand titre « ${h1} » ${fautes.join(' ; ')}`);
}
if (noter) { fs.writeFileSync(F, JSON.stringify(aNoter, null, 1) + '\n'); console.log(`${Object.keys(aNoter).length} page(s) déjà en ligne notée(s) dans ${F} sur ${vues} relues.`); process.exit(0); }
console.log(`Grands titres : ${vues} pages relues (accueil et pages légales à part).`);
if (toleres.length) console.log(` • ${toleres.length} page(s) déjà en ligne avant le contrôle gardent leur grand titre (liste : ${F}).`);
if (errs.length) { console.log('\nBLOQUANT :'); for (const e of errs) console.log(' ✗ ' + e); console.log('\nMéthode, étape 3 : le H1 d’une page intérieure est le mot-clé seul. Ne pas tordre le titre pour faire passer un contrôle.'); process.exit(1); }
console.log('Rien de bloquant.');
