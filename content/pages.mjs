export const sources = {
  pac: ['France Rénov’ · La pompe à chaleur', 'https://france-renov.gouv.fr/renovation/chauffage/pompe-chaleur-maison'],
  mpr: ['France Rénov’ · MaPrimeRénov’', 'https://france-renov.gouv.fr/aides/maprimerenov'],
  cee: ['France Rénov’ · Fiche CEE air/eau', 'https://mesaides.france-renov.gouv.fr/aides/cee/BAR-TH-171/Pompe%20%C3%A0%20chaleur%20de%20type%20air%2Feau'],
  quick: ['France Rénov’ · Coup de pouce Chauffage', 'https://mesaides.france-renov.gouv.fr/aides/coup-de-pouce/Pompe%20%C3%A0%20chaleur%20air%2Feau'],
  guide: ['France Rénov’ / Anah · Guide de demande d’aide', 'https://france-renov.gouv.fr/preparer-projet/dossier-demande-aide/guide-geste'],
  ademe: ['ADEME · Optimiser une PAC air/eau', 'https://infos.ademe.fr/energies/2025/comment-maximiser-la-performance-de-votre-pompe-a-chaleur-air-eau/'],
  phone: ['Service Public · Règles de rappel en rénovation énergétique', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F33267'],
};
export const pages = {
  'pompe-a-chaleur-1-euro': ['Pompe à chaleur à 1 euro : est-ce possible ?', 'Un reste à charge de 1 € dépend du devis, des aides effectivement accordées et des frais qui restent à votre charge. Il ne s’agit pas d’un tarif garanti.', [
    ['Comment lire une offre à 1 € ?', 'Demandez un devis détaillé, le montant de chaque aide, les postes exclus et les conditions écrites. Vérifiez qui avance les frais et qui paie si une aide est refusée.'],
    ['À qui ces offres peuvent-elles s’adresser ?', 'Les conditions dépendent du dispositif, des revenus, du logement et des travaux. Le questionnaire sert à préparer une étude de votre dossier.'],
  ], ['mpr','cee','guide'], ['aides-financieres','conditions-eligibilite']],
  'pompe-a-chaleur-air-eau': ['Pompe à chaleur air/eau', 'Une pompe à chaleur air/eau prélève de la chaleur dans l’air extérieur pour chauffer l’eau d’un circuit de radiateurs ou d’un plancher chauffant.', [
    ['Confort et consommation', 'Le rendement dépend du climat, de l’isolation et de la température requise par le circuit. Un réglage de la température de départ adapté au logement aide à optimiser la consommation.'],
  ], ['pac','ademe'], ['remplacement-chaudiere-fioul','remplacement-chaudiere-gaz']],
  'conditions-eligibilite': ['Conditions d’éligibilité', 'L’éligibilité s’apprécie aide par aide. Préparez les caractéristiques de votre logement, la composition de votre foyer et votre revenu fiscal de référence.', [
    ['Quelles conditions de revenus ?', 'Les catégories de ressources de MaPrimeRénov’ tiennent compte de la taille du foyer et de sa localisation. Consultez les barèmes officiels applicables au moment du dépôt. Les règles CEE sont distinctes.'],
    ['Logement et entreprise', 'Les critères d’occupation, d’ancienneté, de travaux et de qualification de l’entreprise varient selon le dispositif. Faites confirmer chaque point avant de vous engager.'],
  ], ['mpr','cee','guide'], ['aides-financieres','questionnaire']],
  'aides-financieres': ['Aides financières pour une pompe à chaleur', 'Selon votre projet, MaPrimeRénov’, les primes CEE et certaines aides locales peuvent contribuer au financement de votre PAC air/eau.', [
    ['Comparer les dispositifs', 'MaPrimeRénov’ relève de l’Anah. Les primes CEE sont proposées par des acteurs du dispositif des certificats d’économies d’énergie. Renseignez-vous auprès de votre collectivité pour les aides locales.'],
    ['Et pour les aides pompe à chaleur en 2027 ?', 'Vérifiez les conditions officielles applicables à votre date de dépôt. Pour calculer votre budget, partez d’un devis détaillé et d’aides dont le montant a été confirmé.'],
  ], ['mpr','cee','guide'], ['maprimerenov','certificats-economies-energie']],
  'maprimerenov': ['MaPrimeRénov’ pour une pompe à chaleur', 'MaPrimeRénov’ peut financer une PAC air/eau selon le parcours choisi, les travaux envisagés et la situation du propriétaire.', [
    ['Préparer les justificatifs', 'Le guide de l’Anah indique les pièces à réunir, dont le devis et les informations sur le logement et le foyer. Consultez-le avant de commencer les travaux.'],
    ['Prévoir le versement', 'Anticipez les acomptes et vérifiez à quel moment la prime pourra être versée. Gardez le devis, la décision d’aide et la facture.'],
  ], ['mpr','guide'], ['certificats-economies-energie','conditions-eligibilite']],
  'certificats-economies-energie': ['Primes CEE pour une pompe à chaleur', 'Les certificats d’économies d’énergie permettent à des fournisseurs d’énergie et à leurs partenaires de proposer des primes pour certains travaux.', [
    ['Fiche CEE BAR-TH-171', 'La fiche BAR-TH-171 décrit les critères applicables à une PAC air/eau. Vérifiez l’équipement, les justificatifs et les conditions de votre offre avant tout engagement.'],
    ['Coup de pouce Chauffage', 'Le remplacement d’une chaudière individuelle au fioul, au gaz ou au charbon par une pompe à chaleur air/eau éligible peut ouvrir droit à une prime bonifiée. Si l’offre prévoit une déduction, la prime figure sur le devis et réduit le montant à payer.'],
    ['Qui peut en bénéficier ?', 'Les propriétaires et les locataires avec l’accord du propriétaire peuvent être éligibles pour un logement achevé depuis plus de deux ans. Le type exact de chaudière, le modèle de pompe à chaleur et les conditions du fournisseur doivent être vérifiés.'],
    ['Quel est le rôle de l’installateur ?', 'L’installateur RGE vérifie la faisabilité de l’installation et indique sur le devis puis sur la facture les caractéristiques des travaux et de l’équipement. L’offre de prime doit être acceptée avant de signer le devis.'],
    ['Comment la prime est-elle calculée ?', 'Le fournisseur valorise les économies d’énergie estimées en kWh cumac. Le calcul tient notamment compte de la surface chauffée, de la zone climatique, de l’équipement et de la bonification applicable. Le montant varie selon l’offre et reste soumis à validation du dossier.'],
    ['Peut-on cumuler avec MaPrimeRénov’ ?', 'Le cumul avec MaPrimeRénov’ par geste est possible si les conditions des deux aides et les plafonds de cumul sont respectés. Aucun montant de prime n’est garanti avant validation.'],
  ], ['cee','quick'], ['remplacement-chaudiere-fioul','remplacement-chaudiere-gaz']],
  'remplacement-chaudiere-fioul': ['Remplacer une chaudière fioul', 'Une PAC air/eau peut reprendre le circuit de chauffage d’une chaudière fioul si les radiateurs peuvent chauffer correctement à une température adaptée.', [
    ['Faire vérifier le circuit', 'Demandez un calcul des déperditions, la température d’eau nécessaire les jours froids et les éventuels travaux sur le réseau.'],
    ['Inclure le devenir de la cuve', 'Demandez qui prend en charge le traitement de la cuve et de la chaudière et si ces postes figurent au devis. Si votre offre prévoit une prime bonifiée déduite du devis, vérifiez le montant indiqué.'],
  ], ['quick','guide','ademe'], ['certificats-economies-energie','pompe-a-chaleur-air-eau']],
  'remplacement-chaudiere-gaz': ['Remplacer une chaudière gaz', 'Une PAC air/eau peut alimenter votre réseau de chauffage à eau. L’étude doit tenir compte de la température des radiateurs et de vos besoins en eau chaude.', [
    ['Identifier votre chaudière', 'Relevez la référence et le type de chaudière avant de demander une étude. Si le remplacement est éligible à une offre bonifiée avec déduction, le devis indique la prime et le montant à payer.'],
    ['Faire chiffrer la transition', 'Clarifiez le devenir du raccordement gaz, la production d’eau chaude sanitaire et la puissance électrique nécessaire.'],
  ], ['quick','ademe'], ['certificats-economies-energie','pompe-a-chaleur-air-eau']],
  'qui-sommes-nous': ['Qui sommes-nous ?', 'Chauffage Info Service oriente les particuliers vers une entreprise partenaire pour les projets de pompe à chaleur air/eau.', [
    ['Le rôle de Chauffage Info Service', 'Chauffage Info Service prépare la qualification des demandes pour une future mise en relation avec une entreprise partenaire.'],
    ['Partenaire et installateur', 'Le partenaire étudie le projet et gère la relation commerciale. L’installateur réalise les travaux et assume les obligations liées à la pose, à la conformité et aux garanties.'],
  ], [], ['contact','politique-confidentialite']],
  contact: ['Contacter Chauffage Info Service', 'Les coordonnées de Chauffage Info Service seront renseignées après validation de l’identité et des canaux de contact.', [
    ['Tester le parcours', 'Le questionnaire de démonstration permet de découvrir les étapes d’une demande de rappel avec un profil fictif.'],
    ['Parler à un conseiller public', 'France Rénov’ propose un accompagnement pour comprendre les aides et préparer votre projet.'],
  ], ['guide'], ['questionnaire','qui-sommes-nous']],
  'mentions-legales': ['Mentions légales', 'Chauffage Info Service exploite cette préproduction et assure la mise en relation avec une entreprise partenaire.', [
    ['Éditeur et hébergement', 'Les coordonnées légales, l’immatriculation, la direction de publication et l’identité de l’hébergeur restent à renseigner avant l’ouverture publique.'],
    ['Photographies', 'Les crédits et les licences des photos intégrées figurent également sous les visuels correspondants.'],
  ], [], ['qui-sommes-nous','politique-confidentialite']],
  'politique-confidentialite': ['Politique de confidentialité', 'Le questionnaire utilise des valeurs de démonstration. Les réponses restent en mémoire dans l’onglet et sont effacées à la fin du parcours ou au rechargement.', [
    ['Traitement dans la préproduction', 'Les champs de contact proposent uniquement des identités fictives. Le site ne transmet aucune réponse à Chauffage Info Service ou à un partenaire.'],
    ['Avant l’activation du rappel', 'L’identité du destinataire, les finalités, les durées de conservation et les modalités d’exercice des droits seront documentées. La demande de rappel devra être explicite et traçable.'],
  ], ['phone'], ['politique-cookies','contact']],
  'politique-cookies': ['Politique de cookies', 'Cette préproduction n’installe aucun cookie de suivi ni balise publicitaire.', [
    ['Attribution de campagne', 'Les paramètres de campagne et la provenance ChatGPT peuvent être conservés dans le lien vers le questionnaire pendant la navigation. Aucun outil d’analyse ne reçoit ces informations.'],
    ['Mesure future', 'Les outils Meta et autres services de mesure pourront être intégrés après préparation des conditions de consentement et de la documentation applicable.'],
  ], [], ['politique-confidentialite']],
};
export const faq = [
  ['Peut-on obtenir une pompe à chaleur à 1 euro ?', 'Un reste à charge très faible peut dépendre du devis et du cumul d’aides accordées. Demandez les conditions par écrit et faites confirmer le reste à payer.'],
  ['Qui peut bénéficier des aides ?', 'Les critères dépendent du dispositif. Pour préparer une étude, réunissez les caractéristiques du logement, votre situation d’occupation et les informations fiscales demandées par le dispositif.'],
  ['Quelles sont les conditions de revenus ?', 'Pour MaPrimeRénov’, consultez la catégorie de ressources officielle correspondant à la composition et à la localisation de votre foyer. Les primes CEE suivent leurs propres règles.'],
  ['Comment vérifier mon éligibilité ?', 'Le questionnaire permet de préparer une première étude. France Rénov’ peut vous aider à identifier les dispositifs applicables. L’organisme concerné confirme chaque aide.'],
  ['Puis-je remplacer ma chaudière fioul ?', 'Une PAC air/eau peut convenir si le réseau de chauffage et les besoins thermiques de la maison le permettent. Faites inclure le devenir de la cuve dans le devis.'],
  ['Quel sera mon reste à charge ?', 'Additionnez les postes de travaux, puis déduisez les aides confirmées et les remises. Vérifiez aussi les frais annexes et le calendrier de versement.'],
  ['Quelles aides examiner ?', 'Commencez par MaPrimeRénov’, les certificats d’économies d’énergie et les éventuelles aides de votre collectivité.'],
  ['Qui contacter pour connaître mes aides ?', 'Un conseiller France Rénov’ peut vous orienter. Dans le futur parcours Chauffage Info Service, l’entreprise partenaire désignée étudiera les demandes de rappel.'],
];
export const categories = ['Pompe à chaleur à 1 euro','Aides financières','Éligibilité','Économies d’énergie','Chauffage','Remplacement de chaudière','Conseils pratiques','Actualités réglementaires','Régions françaises'];
