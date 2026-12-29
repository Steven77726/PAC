import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import config from './config.mjs';
import { financingExamples } from './content/financing.mjs';
import { sources, pages, faq, categories } from './content/pages.mjs';

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean = value => value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const configuredUrl = new URL(process.env.CHAUFFAGE_INFO_SITE_URL || config.origin);
const basePath = configuredUrl.pathname.replace(/\/$/, '');
const origin = configuredUrl.origin + basePath;
const date = '2026-11-29';
const dateLabel = value => new Intl.DateTimeFormat('fr-FR', {dateStyle:'long', timeZone:'UTC'}).format(new Date(value));
const author = `Équipe éditoriale ${config.name}`;
const q = '/#eligibilite';
const labels = { questionnaire: 'Questionnaire', blog: 'Conseils et articles', 'questions-frequentes': 'Questions fréquentes', ...Object.fromEntries(Object.entries(pages).map(([key,p])=>[key,p[0]])) };
const internal = (slug, label = labels[slug]) => `<a href="/${slug}/">${escape(label)}</a>`;
const cta = (style = '') => `<a class="btn ${style}" href="${q}">Découvrir mes aides</a>`;
const motto = 'Découvrez les aides pour financer votre nouvelle pompe à chaleur.';
const { enabled: euroEnabled, approvedTerms, fullFundingEnabled, fullFundingTerms } = config.offer;
if ((euroEnabled && !approvedTerms.trim()) || (fullFundingEnabled && !fullFundingTerms.trim())) throw new Error('Renseignez les conditions validées de chaque offre active.');
if (euroEnabled && fullFundingEnabled) throw new Error('Choisissez une seule accroche commerciale.');
if (config.indexable && /^(localhost|127\.0\.0\.1)$/.test(new URL(origin).hostname)) throw new Error('Un domaine public confirmé est requis pour l’indexation.');
const offer = fullFundingEnabled ? 'Votre pompe à chaleur financée jusqu’à 100 %*' : euroEnabled ? 'Votre pompe à chaleur à partir de 1 €*' : motto;
const terms = euroEnabled || fullFundingEnabled ? '*Financement soumis aux conditions de ressources, aux caractéristiques du logement, aux dispositifs d’aides applicables et à la validation définitive du dossier. Le reste à charge varie selon votre situation. ' + (fullFundingEnabled ? fullFundingTerms : approvedTerms) : '';
const assets = {
  normandie: ['Chaumière normande à colombages entourée d’arbres et d’un jardin', 'Normandie', 'Pline', 'https://commons.wikimedia.org/wiki/File:Maison_normande_pr%C3%A8s_du_Val_de_la_Haie_en_descendant_du_plateau_de_Caux_DSC_0037.jpg', '3.0', 1250, 828],
  landes: ['Maison landaise traditionnelle avec façade claire et treille', 'Sud-Ouest', 'Pierre André Leclercq', 'https://commons.wikimedia.org/wiki/File:Maison_landaise_%C3%A0_colombage_avec_treille.jpg', '4.0', 1152, 864],
  vaillant: ['Pompe à chaleur Vaillant aroTHERM plus près d’une façade', 'Installation illustrée', 'Mueller felix', 'https://commons.wikimedia.org/wiki/File:W%C3%A4rmepumpe_Au%C3%9Feneinheit.jpg', '4.0', 1250, 833],
  chaudiere: ['Intérieur d’une chaudière domestique au gaz', 'Chaudière gaz · illustration', 'The RedBurn', 'https://commons.wikimedia.org/wiki/File:Chaudi%C3%A8re_%C3%A0_gaz_Br%C3%B6tje_WGB_28_C_(int%C3%A9rieur).jpg', '4.0', 750, 1000],
  salon: ['Salon avec canapé et éclairage intérieur', 'Intérieur · illustration', 'IFERREIRO', 'https://commons.wikimedia.org/wiki/File:Livingroom.jpg', '3.0', 1000, 676],
  technicien: ['Technicien qui instrumente une unité de pompe à chaleur en laboratoire', 'Essai technique · illustration', 'NIST', 'https://commons.wikimedia.org/wiki/File:Heat_Pump_Air-Conditioning_Unit_(8621831347).jpg', null, 1000, 562],
};
function photo(key, hero = false) {
  const [alt, region, name, source, license, width, height] = assets[key];
  if (!existsSync(`public/images/${key}.jpg`)) return `<figure class="photo"><div class="placeholder">Emplacement provisoire · Photographie ${region}</div></figure>`;
  const formats = ['avif','webp'].filter(ext=>existsSync(`public/images/${key}.${ext}`));
  return `<figure class="photo"><picture>${formats.map(ext=>`<source type="image/${ext}" srcset="/images/${key}.${ext}">`).join('')}<img src="/images/${key}.jpg" width="${width}" height="${height}" alt="${alt}" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture><figcaption>${region} · <a href="${source}">${name}</a> · ${license ? `<a href="https://creativecommons.org/licenses/by-sa/${license}/">CC BY-SA ${license}</a>` : 'Domaine public'} · recadrage à l’affichage</figcaption></figure>`;
}
const wordmark = `<a class="brand" href="/"><span class="mark" aria-hidden="true">${config.logo ? `<img alt="" src="${escape(config.logo)}">` : '⌂'}</span>${escape(config.name)}</a>`;
const socials = [['Facebook',config.facebook],['Instagram',config.instagram]].filter(([,url])=>url).map(([label,url])=>`<a href="${escape(url)}">${label}</a>`).join('');
const whatsappText = 'Bonjour, je souhaiterais obtenir des informations concernant les aides financières pour installer une pompe à chaleur dans ma maison.';
const whatsappIcon = '<img src="/whatsapp.svg" alt="" width="30" height="30">';
const whatsappNumber = config.whatsapp.replace(/\D/g,'');
const whatsappHref = /^[1-9]\d{7,14}$/.test(whatsappNumber) ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}` : '';
const whatsapp = whatsappHref
  ? `<a class="whatsapp" href="${escape(whatsappHref)}" aria-label="Une question ? Écrivez-nous sur WhatsApp." title="Écrivez-nous sur WhatsApp">${whatsappIcon}</a>`
  : `<button class="whatsapp" type="button" aria-label="WhatsApp, bientôt disponible" title="WhatsApp, bientôt disponible" disabled>${whatsappIcon}</button>`;
function whatsappAction(label, button = false) {
  const css = button ? 'btn secondary wa-action' : 'wa-action';
  return whatsappHref
    ? `<a class="${css}" href="${escape(whatsappHref)}">${escape(label)}</a>`
    : `<button class="${css}" type="button" title="WhatsApp indisponible en démonstration" disabled>${escape(label)}</button>`;
}
const askOnWhatsapp = label => `<p class="wa-context">${whatsappAction(label)}</p>`;
const list = slugs => `<ul>${slugs.map(slug=>`<li>${internal(slug)}</li>`).join('')}</ul>`;
const more = slugs => slugs.length ? `<h2>À lire aussi</h2>${list(slugs)}` : '';
const meta = (published = date, updated = date) => `<small class="meta">${escape(author)} · Publié le <time datetime="${published}">${dateLabel(published)}</time> · Mis à jour le <time datetime="${updated}">${dateLabel(updated)}</time></small>`;
const crumb = (title, blog) => `<nav class="crumb ${blog ? 'narrow' : 'wrap'}" aria-label="Fil d’Ariane"><a href="/">Accueil</a> / ${blog ? internal('blog','Blog') + ' / ' : ''}<span aria-current="page">${escape(title)}</span></nav>`;
const footer = home => `<footer class="foot"><div class="wrap"><div class="footgrid"><div>${wordmark}<p>${home ? "Pompes à chaleur air/eau et aides à l’installation." : "Apporteur d’affaires spécialisé dans la pompe à chaleur air/eau."}</p>${socials}</div><div><h2>Votre projet</h2>${list(['pompe-a-chaleur-1-euro','pompe-a-chaleur-air-eau','aides-financieres','questions-frequentes'])}</div><div><h2>Chauffage Info Service</h2>${list(['qui-sommes-nous','contact','mentions-legales','politique-confidentialite','politique-cookies'])}</div></div><div class="footend"><small>© ${date.slice(0,4)} ${escape(config.name)} · Questionnaire de démonstration</small></div></div></footer>`;
const routeMap = new Map();
function add(path, title, description, body, options = {}) {
  const {blog = false, type = 'WebPage', scripts = [], landing = false, noindex = false, image, published, updated} = options;
  const nav = landing ? internal('questions-frequentes','Questions fréquentes') : [internal('pompe-a-chaleur-air-eau','Pompe à chaleur'),internal('aides-financieres','Aides financières'),internal('blog','Nos conseils'),internal('qui-sommes-nous','Qui sommes-nous ?'),socials].join('');
  const url = origin + path;
  const robots = config.indexable && !noindex ? 'index, follow' : 'noindex, nofollow';
  const home = path === '/';
  const breadcrumbs = [{ '@type':'ListItem', position:1, name:'Accueil', item:origin+'/' }];
  if (blog) breadcrumbs.push({'@type':'ListItem', position:2, name:'Blog', item:origin+'/blog/'});
  breadcrumbs.push({'@type':'ListItem',position:breadcrumbs.length+1,name:title,item:url});
  const schema = [
    {'@type':'Organization', '@id':origin+'/#chauffage-info-service', name:config.name, url:origin+'/'},
    {'@type':type, name:title, ...(type === 'Article' ? {headline:title,datePublished:published,dateModified:updated,publisher:{'@id':origin+'/#chauffage-info-service'},author:{'@id':origin+'/#chauffage-info-service'}} : {}), url, description, ...(image ? {image:origin+'/images/'+image+'.jpg'} : {})},
    ...(!home && path !== '/404.html' ? [{'@type':'BreadcrumbList',itemListElement:breadcrumbs}] : []),
  ];
  routeMap.set(path, {robots, html:`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${escape(title)} | ${escape(config.name)}</title><meta name="description" content="${escape(description)}"><meta name="robots" content="${robots}"><link rel="canonical" href="${escape(url)}"><meta property="og:type" content="${type === 'Article' ? 'article' : 'website'}"><meta property="og:locale" content="fr_FR"><meta property="og:site_name" content="${escape(config.name)}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${escape(url)}">${image && existsSync(`public/images/${image}.jpg`) ? `<meta property="og:image" content="${origin}/images/${image}.jpg">` : ''}<meta name="theme-color" content="#123b30"><meta name="referrer" content="same-origin"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':schema}).replace(/</g,'\\u003c')}</script><script src="/attribution.js" defer></script>${scripts.map(src=>`<script src="${src}" defer></script>`).join('')}</head><body${landing ? ' class="meta-landing"' : ''}><a class="skip" href="#contenu">Aller au contenu</a><header class="sitehead"><div class="wrap headrow">${wordmark}<nav class="desktop-nav" aria-label="Navigation principale">${nav}</nav>${cta()}<details class="mobile-nav"><summary>Menu</summary><nav aria-label="Navigation mobile">${nav}<a href="${q}">Découvrir mes aides</a></nav></details></div></header><main id="contenu">${body}</main>${footer(home)}<div class="contact-dock${landing ? ' contact-dock-meta' : ''}">${landing ? `<div class="sticky-mobile">${cta('gold')}</div>` : ''}<div class="whatsapp-widget"><span class="whatsapp-bubble">Un agent peut vous répondre sur WhatsApp.</span>${whatsapp}</div></div></body></html>`});
}
const heading = (title, description, eyebrow = '') => `<div class="section-head">${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}<h2>${title}</h2>${description ? `<p>${description}</p>` : ''}</div>`;
const articleHead = (title, description, credit = '') => `<header class="articlehead narrow"><h1>${escape(title)}</h1><p>${escape(description)}</p>${credit}</header>`;
const accordion = entries => `<div class="accordion">${entries.map(([question,answer])=>`<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div>`;
const card = (icon,title,desc,link = '') => `<div class="card"><span class="tile-icon" aria-hidden="true">${icon}</span><h3>${title}</h3><p>${desc}</p>${link}</div>`;
const band = `<section class="section"><div class="wrap band"><div><h2>Prêt à étudier votre projet ?</h2><p>Découvrez les questions qui aident à préparer l’étude de votre dossier.</p></div>${cta('gold')}</div></section>`;
const trust = '<ul class="trust"><li>Gratuit</li><li>Sans engagement</li><li>Accompagnement personnalisé</li><li>Questionnaire rapide</li></ul>';
const quizMount = `<div id="quiz" class="quiz" data-partner="${escape(config.partner)}"><noscript>Activez JavaScript pour tester le questionnaire de démonstration.</noscript></div>
<template class="quiz-confirmation-contact">${askOnWhatsapp('Vous avez une question ? Échangez avec un conseiller sur WhatsApp.')}</template>`;
const demoNotice = '<p class="demo"><strong>Mode démonstration.</strong> Utilisez un profil fictif. Aucune demande de rappel ne sera envoyée.</p>';
const landingHero = () => `<section class="hero"><div class="wrap hero-grid"><div><span class="eyebrow">Pompe à chaleur air/eau</span><h1>${offer}</h1><p class="intro">Améliorez votre confort thermique et découvrez les aides financières dont vous pourriez bénéficier.</p>${terms ? `<p class="conditions">${escape(terms)}</p>` : '<p class="conditions">Les aides et le reste à charge dépendent du logement, des ressources et de l’étude du dossier.</p>'}${cta('gold')}${trust}</div>${photo('normandie',true)}</div></section>`;
const pathSteps = `<ol class="flow"><li><strong>Vous décrivez votre logement.</strong> Le questionnaire rassemble les informations utiles.</li><li><strong>Le partenaire étudie votre dossier.</strong> Il vérifie le projet et les aides envisageables.</li><li><strong>L’installateur chiffre les travaux.</strong> Vous pouvez examiner le devis, les aides et le reste à charge.</li></ol>`;
const benefits = `<section class="section"><div class="wrap">${heading('Ce qu’une pompe à chaleur change chez vous','La PAC air/eau récupère de la chaleur dehors pour chauffer l’eau qui circule dans votre maison.','Le chauffage air/eau')}<div class="cards">${card('♨','Un confort régulier','Une PAC bien dimensionnée peut maintenir une température stable quand le circuit et les réglages sont adaptés.')}${card('⌂','Un circuit souvent réutilisable','Des radiateurs à eau ou un plancher chauffant peuvent convenir après vérification par l’installateur.')}${card('≈','Une consommation liée au logement','Le climat, l’isolation et la température de l’eau influencent la consommation.',internal('pompe-a-chaleur-air-eau','Comprendre le fonctionnement'))}</div></div></section>`;
function markdown(input) {
  const inline = value => escape(value).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((\/[a-z0-9/-]+\/)\)/g,'<a href="$2">$1</a>');
  return input.trim().split(/\n\s*\n/).map(block => {
    const title = /^(#{2,3}) (.+)$/.exec(block);
    if (title) return `<h${title[1].length} id="${clean(title[2])}">${inline(title[2])}</h${title[1].length}>`;
    if (block.startsWith('- ')) return `<ul>${block.split('\n').map(line=>`<li>${inline(line.slice(2))}</li>`).join('')}</ul>`;
    return `<p>${inline(block.replace(/\n/g,' '))}</p>`;
  }).join('');
}
const articles = [];
for (const file of (await readdir('content/articles')).filter(f=>f.endsWith('.md')).sort()) {
  const raw = await readFile('content/articles/'+file,'utf8');
  const match = /^---\n([\s\S]+?)\n---\n([\s\S]+)$/.exec(raw);
  if (!match) throw new Error('En-tête absent dans '+file);
  const front = Object.fromEntries(match[1].split('\n').map(row=>{const i = row.indexOf(': ');return [row.slice(0,i),row.slice(i+2)];}));
  const article = {...front, key:file.slice(0,-3), body:match[2], refs:front.sources.split(',').map(s=>s.trim())};
  if (!categories.includes(article.category) || !assets[article.image] || !article.refs.every(key=>sources[key])) throw new Error('Métadonnées invalides : '+file);
  articles.push(article);
}
articles.sort((a,b) => b.published.localeCompare(a.published));
const articleLink = a => `<a href="/blog/${a.key}/">${escape(a.title)}</a>`;
const articleCard = (a, level = 3) => `<article class="card"><small>${escape(a.category)}</small><h${level}>${articleLink(a)}</h${level}><p>${escape(a.description)}</p></article>`;
const blogContent = articles.slice(0,3).map(a=>articleCard(a)).join('');
const euro = value => new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(value);
const financeCards = financingExamples.map(({profile, category, area, heating, cost, mpr, cee, other}) => {
  const covered = mpr + cee + other;
  const rate = Math.round(100 * covered / cost);
  const labels = [
    ['MaPrimeRénov’ (prime déjà déduite)', '−' + euro(mpr)],
    ['Prime CEE (hypothèse)', '−' + euro(cee)],
    ['Autres financements', other ? '−' + euro(other) : 'Aucun'],
    ['Total des aides (simulé)', euro(covered)],
  ];
  const rows = labels.map(([label,amount])=>`<tr><th scope="row">${label}</th><td>${amount}</td></tr>`).join('');
  return `<article class="finance-card" data-category="${clean(category)}">
    <span class="finance-category">Catégorie ${category.toLowerCase()}</span>
    <h3>${profile}</h3><p>Maison individuelle · ${area}<br>${heating}</p>
    <table><caption class="sr-only">Budget indicatif · ${profile}</caption>
      <tbody>${rows}</tbody>
      <tfoot><tr><th scope="row">Reste à payer</th><td>${euro(cost-covered)}</td></tr></tfoot>
    </table>
    <div class="finance-coverage"><label>${rate} % de financement simulé <progress max="100" value="${rate}"></progress></label></div>
  </article>`;
}).join('');
const finance = `<section class="section finance-section" id="financement"><div class="wrap">
  ${heading('Quel budget après les aides ?', 'Trois exemples fictifs et non contractuels pour comprendre le passage du devis au reste à payer.')}
  <div class="cards finance-grid">${financeCards}</div>
  <div class="finance-notes"><p>Dans ces exemples, MaPrimeRénov’ est déjà déduite du reste à payer. Les devis et primes CEE sont hypothétiques. Les forfaits MaPrimeRénov’ reflètent le barème 2026 pour une PAC air/eau, sous réserve d’éligibilité. Le cumul, les plafonds et le calendrier de versement sont à vérifier pour chaque dossier. Le montant de CEE dépend de l’offre et de l’opération.</p>
  </div>
  ${cta()}
</div></section>`;
const homeHero = `<section class="hero home-hero">
  <div class="wrap">
    <h1>${offer}</h1>
    <p class="hero-minute">En une minute, faites le premier pas vers un chauffage plus économique.</p>
    ${terms ? `<p class="conditions">${escape(terms)}</p>` : ''}
    <div class="hero-actions">${cta('gold')}${whatsappAction('Une question ? Parlons sur WhatsApp',true)}</div>
    ${trust}
  </div>
  <section class="cee-banner" aria-labelledby="cee-banner-title">
    <div class="wrap cee-banner-inner">
      <div>
        <h2 id="cee-banner-title">Prime CEE bonifiée, fiche BAR-TH-171</h2>
        <p>Remplacement chaudière fioul/gaz : prime déduite directement du devis, sous conditions.</p>
      </div>
      <a class="btn gold" href="${q}">Vérifier mon éligibilité</a>
    </div>
  </section>
  <div class="wrap hero-grid">
    <section class="quiz-embed" id="eligibilite" tabindex="-1" aria-label="Questionnaire d’éligibilité">
      <h2 class="quiz-title">Découvrez les aides pour votre pompe à chaleur</h2>
      <p class="quiz-advisor">Quelques questions suffisent pour préparer l’étude de votre projet.</p>
      <small class="quiz-mode">Questionnaire de démonstration</small>
      ${quizMount}
      ${askOnWhatsapp("Vous préférez poser une question avant de continuer ? Écrivez-nous sur WhatsApp.")}
      <p class="quiz-standalone">${internal('questionnaire','Ouvrir le questionnaire seul')}</p>
    </section>
    ${photo('vaillant',true)}
  </div>
</section>`;
function projectPicture(label, image) {
  if (!image || !/^\/images\/[a-z0-9._-]+$/i.test(image.src) || !existsSync('public'+image.src) || !image.alt?.trim() || !image.credit?.trim()) {
    throw new Error('Chaque photo de chantier doit avoir un fichier local, un texte alternatif et un crédit.');
  }
  return `<figure class="photo"><img src="${escape(image.src)}" alt="${escape(image.alt)}" loading="lazy" decoding="async"><figcaption>${label} · ${escape(image.credit)}</figcaption></figure>`;
}
const projectGallery = config.completedProjects.length ? `<section class="section white"><div class="wrap">
  ${heading('Avant et après les travaux','Exemples de chantiers réalisés par notre partenaire.')}
  ${config.completedProjects.map(project=>`<article class="project-pair"><h3>${escape(project.title)}</h3><div class="gallery">${projectPicture('Avant', project.before)}${projectPicture('Après', project.after)}</div></article>`).join('')}
</div></section>` : '';
const home = `
  ${homeHero}
  <section class="aid-section" aria-labelledby="aid-title"><div class="wrap">
    <div class="aid-heading"><h2 id="aid-title">Les aides qui peuvent réduire votre devis</h2>${internal('aides-financieres','Toutes les aides financières')}</div>
    <div class="aid-grid">
      <article class="aid-card">
        <div class="aid-card-heading"><span class="tile-icon" aria-hidden="true">€</span><h3>MaPrimeRénov’</h3></div>
        <ul><li>Aide publique pour les propriétaires éligibles.</li><li>Montant selon les revenus et les travaux.</li></ul>
        ${internal('maprimerenov','Voir les conditions MaPrimeRénov’')}
      </article>
      <article class="aid-card">
        <div class="aid-card-heading"><span class="tile-icon" aria-hidden="true">+</span><h3>Prime CEE</h3></div>
        <ul><li>Prime proposée par les fournisseurs d’énergie ou leurs partenaires.</li><li>Cumul possible avec MaPrimeRénov’ sous conditions.</li></ul>
        ${internal('certificats-economies-energie','Comprendre la prime CEE')}
      </article>
    </div>
  </div></section>
  ${finance}
  <section class="section white"><div class="wrap split">
    <div>${heading('De votre projet au devis','')}</div>
    ${pathSteps}
  </div></section>
  ${benefits}
  <section class="section white"><div class="wrap">
    ${heading('Le chauffage au quotidien','Photographies d’illustration.')}
    <div class="cards lifestyle-photos">${photo('normandie')}${photo('salon')}${photo('technicien')}</div>
  </div></section>
  ${projectGallery}
  <section class="section sage"><div class="wrap split eligibility-info">
    <div>${heading('Quelles conditions faut-il vérifier ?','Chaque aide a ses propres règles. Le type de chauffage, le logement et les revenus du foyer aident à orienter votre dossier.')}
      <div class="chips">${internal('remplacement-chaudiere-fioul','Chaudière fioul')}${internal('remplacement-chaudiere-gaz','Chaudière gaz')}<span>Autres chauffages</span></div>
      <p>${internal('conditions-eligibilite','Voir les conditions d’éligibilité')}</p><p>${cta()}</p>
    </div>
    ${photo('landes')}
  </div></section>
  <section class="section"><div class="wrap split">
    <div>${heading('Vos questions sur les aides et la PAC','')}${internal('questions-frequentes','Toutes les questions fréquentes')}${askOnWhatsapp('Une question ? Parlons sur WhatsApp.')}</div>
    ${accordion(faq.slice(0,4))}
  </div></section>
  <section class="section white"><div class="wrap">
    ${heading('Les derniers conseils','Des repères pour préparer les travaux et comprendre le financement.','Le journal Chauffage Info Service')}
    <div class="cards">${blogContent}</div><p class="chips">${internal('blog','Voir tous les articles')}</p>
  </div></section>`;
add('/',offer,'Découvrez les aides pour une pompe à chaleur air/eau, comparez trois exemples de financement et testez le questionnaire Chauffage Info Service.',home,{image:'vaillant',scripts:['/quiz.js']});
add('/aides-pompe-a-chaleur/', 'Les aides pour votre pompe à chaleur', 'Découvrez les aides envisageables et essayez le questionnaire de qualification.', `${landingHero()}<section class="section sage"><div class="wrap split">${heading('Vérifiez les conditions de votre projet','Le logement, le chauffage actuel et la situation du foyer permettent de préparer une étude. Le questionnaire est une démonstration gratuite.')}${pathSteps}</div></section>${band}`, {landing:true,noindex:true,image:'normandie'});
for (const [slug,[title,description,sections,resources,related]] of Object.entries(pages)) {
  const detail = slug === 'mentions-legales' && Object.values(config.legal).some(Boolean) ? `<ul>${Object.entries({registration:'Immatriculation',address:'Adresse',publisher:'Direction de publication',host:'Hébergement'}).filter(([key])=>config.legal[key]).map(([key,label])=>`<li>${label} · ${escape(config.legal[key])}</li>`).join('')}</ul>` : '';
  const comparison = slug === 'aides-financieres' ? `<div class="table-scroll"><table><caption>Où vérifier chaque aide</caption><thead><tr><th scope="col">Dispositif</th><th scope="col">Interlocuteur</th></tr></thead><tbody><tr><td>MaPrimeRénov’</td><td>France Rénov’ / Anah</td></tr><tr><td>CEE</td><td>Fournisseur ou partenaire du dispositif</td></tr><tr><td>Aides locales</td><td>Collectivité</td></tr></tbody></table></div>` : '';
  add('/'+slug+'/',title,description,`${crumb(title)}${articleHead(title,description,resources.length ? meta() : '')}<div class="narrow prose">${sections.map(([h,p])=>`<section><h2>${h}</h2><p>${escape(p)}</p></section>`).join('')}${slug === 'remplacement-chaudiere-gaz' ? photo('chaudiere') : ''}${detail}${comparison}${slug === 'contact' ? askOnWhatsapp('Une question ? Parlons sur WhatsApp.') : ''}${more(related)}${cta()}</div>`);
}
add('/questions-frequentes/', 'Questions fréquentes sur la pompe à chaleur', 'Réponses sur les aides, le reste à charge et le remplacement d’une chaudière.', `${crumb('Questions fréquentes')}${articleHead('Questions fréquentes','Les aides, le financement et l’installation d’une pompe à chaleur air/eau.',meta())}<div class="narrow prose">${accordion(faq)}${askOnWhatsapp('Vous souhaitez en savoir plus ? Échangez avec un conseiller sur WhatsApp.')}${cta()}</div>`);
add('/questionnaire/', 'Questionnaire d’éligibilité', 'Testez le parcours Chauffage Info Service avec un profil fictif et découvrez les informations utiles à une étude.', `${crumb('Questionnaire')}<div class="narrow quiz-page"><h1>Vérifier mon éligibilité</h1>${demoNotice}${quizMount}${askOnWhatsapp("Vous préférez poser une question avant de continuer ? Écrivez-nous sur WhatsApp.")}</div>`, {scripts:['/quiz.js'],noindex:true});
const activeCategories = categories.filter(category=>articles.some(a=>a.category === category));
const perPage = 12;
const archivePath = (category, page = 1) => `/blog/categories/${clean(category)}/${page === 1 ? '' : 'page/'+page+'/'}`;
for (const category of activeCategories) {
  const entries = articles.filter(a=>a.category === category);
  const total = Math.ceil(entries.length / perPage);
  for (let page = 1; page <= total; page += 1) {
    const title = total === 1 ? category : `${category} · Page ${page}`;
    const description = `Les articles Chauffage Info Service sur le thème ${category.toLocaleLowerCase('fr')}.`;
    const cards = entries.slice((page - 1) * perPage, page * perPage).map(a=>articleCard(a,2)).join('');
    const pagination = total > 1 ? `<nav class="chips" aria-label="Pagination">${page > 1 ? `<a href="${archivePath(category,page-1)}">Précédent</a>` : ''}<span>Page ${page} sur ${total}</span>${page < total ? `<a href="${archivePath(category,page+1)}">Suivant</a>` : ''}</nav>` : '';
    add(archivePath(category,page), title, description, `${crumb(title,true)}${articleHead(title,description)}<div class="wrap blog-list"><div class="cards">${cards}</div>${pagination}</div>`, {blog:true,type:'CollectionPage'});
  }
}
add('/blog/', 'Le journal Chauffage Info Service', 'Conseils et dossiers sur la pompe à chaleur air/eau, les aides et le remplacement des chaudières.', `${crumb('Blog')}${articleHead('Le journal Chauffage Info Service','Conseils pratiques pour préparer votre projet de chauffage et comprendre les aides.') }<div class="wrap blog-list"><nav class="chips" aria-label="Catégories">${activeCategories.map(c=>`<a href="#${clean(c)}">${escape(c)}</a>`).join('')}</nav>${activeCategories.map(c=>`<section id="${clean(c)}"><h2 class="category">${escape(c)}</h2><div class="cards">${articles.filter(a=>a.category === c).slice(0,3).map(a=>articleCard(a)).join('')}</div><p class="chips"><a href="${archivePath(c)}">Tous les articles · ${escape(c)}</a></p></section>`).join('')}</div>`);
for (const a of articles) {
  const toc = [...a.body.matchAll(/^## (.+)$/gm)].map(([,title])=>`<li><a href="#${clean(title)}">${escape(title)}</a></li>`).join('');
  const related = articles.filter(other=>other !== a).sort((left,right)=>Number(right.category === a.category)-Number(left.category === a.category)).slice(0,3);
  add('/blog/'+a.key+'/',a.title,a.description,`${crumb(a.title,true)}<article>${articleHead(a.title,a.description,meta(a.published,a.updated))}<div class="narrow prose">${photo(a.image)}<nav aria-label="Sommaire"><h2>Sommaire</h2><ol>${toc}</ol></nav>${markdown(a.body)}<h2>Articles associés</h2><ul>${related.map(other=>`<li>${articleLink(other)}</li>`).join('')}</ul>${cta()}</div></article>`, {blog:true,type:'Article',image:a.image,published:a.published,updated:a.updated});
}
for (const region of config.activeRegions) {
  if (!config.regions.includes(region.name) || !region.description || !region.localDetail || !region.source || !region.source.startsWith('https://')) throw new Error('Contenu régional spécifique et source officielle requis.');
  const slug = '/regions/'+clean(region.name)+'/';
  const title = 'Pompe à chaleur air/eau · '+region.name;
  add(slug,title,region.description,`${crumb(title)}${articleHead(title,region.description,meta())}<div class="narrow prose"><h2>Préparer un projet dans la région</h2><p>${escape(region.localDetail)}</p><p><a href="${escape(region.source)}">Consulter la source locale</a></p>${cta()}</div>`);
}
add('/404.html','Page introuvable','Retrouvez l’accueil ou le questionnaire Chauffage Info Service.',`${articleHead('Page introuvable','Le lien a peut-être changé. Retrouvez les informations sur les aides depuis l’accueil.') }<div class="narrow prose"><a class="btn" href="/">Retour à l’accueil</a></div>`,{noindex:true});

await rm('dist',{recursive:true,force:true});
await mkdir('dist');
await cp('public','dist',{recursive:true});
for (const [path,entry] of routeMap) {
  const file = 'dist'+path+(path.endsWith('/') ? 'index.html' : '');
  await mkdir(file.slice(0,file.lastIndexOf('/')),{recursive:true});
  const html = entry.html.replace(/\b(href|src|srcset)="\/(?!\/)/g, (_, attribute) => `${attribute}="${basePath}/`);
  await writeFile(file,html);
}
const crawlable = [...routeMap].filter(([path])=>!['/404.html','/aides-pompe-a-chaleur/','/questionnaire/'].includes(path)).map(([path])=>`<url><loc>${escape(origin+path)}</loc></url>`).join('');
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${crawlable}</urlset>\n`);
await writeFile('dist/robots.txt',config.indexable ? `User-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: Googlebot\nAllow: /\n\nUser-agent: Bingbot\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
console.log(`${routeMap.size} pages générées, dont ${articles.length} articles.`);
