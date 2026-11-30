const root = document.querySelector('#quiz');
const partner = root.dataset.partner;
const headingTag = root.closest('.quiz-embed') ? 'h3' : 'h2';
const steps = [
  ['⌂', 'Êtes-vous propriétaire ?', ['Propriétaire occupant', 'Propriétaire bailleur', 'Locataire']],
  ['▤', 'Dans quel type de logement habitez-vous ?', ['Maison individuelle', 'Appartement']],
  ['♨', 'Quel est votre chauffage actuel ?', ['Fioul', 'Gaz', 'Électricité', 'Bois', 'Charbon', 'Pompe à chaleur existante', 'Autre']],
  ['◎', 'Votre logement et votre foyer'],
  ['☎', 'Votre demande d’accompagnement'],
];
const assurances = [
  'Votre demande est gratuite et sans engagement.',
  'Vous restez libre de donner suite ou non à votre projet.',
  'Notre rôle est de vous orienter vers un accompagnement adapté à votre situation.',
  'Aucun paiement ne vous sera demandé pour remplir ce questionnaire.',
];
const householdFields = [
  ['postcode', 'Code postal fictif', ['14000', '33000', '59000', '75000', '31000']],
  ['area', 'Superficie du logement', ['Moins de 70 m²', '70 à 100 m²', '100 à 150 m²', 'Plus de 150 m²']],
  ['people', 'Personnes dans le foyer', ['1 personne', '2 personnes', '3 personnes', '4 personnes', '5 personnes ou plus']],
  ['income', 'Revenu fiscal de référence approximatif', ['Moins de 20 000 €', '20 000 à moins de 30 000 €', '30 000 à moins de 45 000 €', '45 000 € ou plus']],
];
const profiles = [
  ['Camille', 'Exemple', '00 00 00 00 00', 'camille@example.invalid'],
  ['Sacha', 'Démo', '00 00 00 00 01', 'sacha@example.invalid'],
];
let step = 0;
let answers = [];
let household = {};
let profile = 0;
let email = false;
let consent = false;

function selectOptions(choices, selected) {
  return choices.map((label, index) => `<option value="${index}" ${String(index) === selected ? 'selected' : ''}>${label}</option>`).join('');
}

function render(focus = true) {
  const finished = step === steps.length;
  const contact = step === steps.length - 1;
  const [icon, title, choices] = steps[step] ?? ['', 'Votre simulation est terminée'];
  const simple = choices ? `<fieldset aria-labelledby="quiz-heading"><div class="answers">${choices.map((label,index) => `<label class="choice"><input type="radio" name="answer" value="${index}" ${answers[step] === String(index) ? 'checked' : ''} required><span>${label}</span></label>`).join('')}</div></fieldset>` : '';
  const details = step === 3 ? `<p>Choisissez des valeurs fictives. Les tranches proposées sont indicatives.</p><div class="contact-fields">${householdFields.map(([key,label,values]) => `<label class="field">${label}<select name="${key}" required><option value="">Choisir</option>${selectOptions([...values,'Je ne sais pas'], household[key])}</select></label>`).join('')}</div>` : '';
  const contacts = contact ? `
    <p>Ces coordonnées serviraient à vous rappeler au sujet de votre projet. Choisissez un profil fictif pour tester cette étape.</p>
    <p id="recipient"></p>
    <label class="field">Profil fictif <select id="profile">${selectOptions(profiles.map(([first,last]) => first+' '+last),String(profile))}</select></label>
    <div class="contact-fields">${['Prénom','Nom','Téléphone','E-mail (facultatif)'].map((label,index) => `<label class="field">${label}<input readonly value="${index === 3 && !email ? '' : profiles[profile][index]}"></label>`).join('')}</div>
    <label class="check"><input id="email" type="checkbox" ${email ? 'checked' : ''}> Inclure l’adresse e-mail fictive</label>
    <label class="check"><input id="consent" type="checkbox" ${consent ? 'checked' : ''} required><span id="consent-label"></span></label>` : '';
  root.innerHTML = `
    <div class="quiz-progress"><span>${finished ? 'Parcours terminé' : `Étape ${step + 1} sur ${steps.length}`}</span><progress aria-label="Progression du questionnaire" max="${steps.length}" value="${Math.min(step + 1,steps.length)}"></progress></div>
    ${icon ? `<div class="quiz-icon" aria-hidden="true">${icon}</div>` : ''}
    <${headingTag} id="quiz-heading" tabindex="-1">${title}</${headingTag}>
    ${finished ? '<p>Aucune demande n’a été envoyée. Vos réponses ont été effacées. Cette simulation ne confirme aucune aide ni aucun reste à charge.</p><button class="btn" id="restart">Recommencer</button>' : `<form>${simple}${details}${contacts}<div class="quiz-actions">${step ? '<button class="btn secondary" type="button" id="back">Précédent</button>' : ''}<button class="btn" type="submit">${contact ? 'Être contacté pour connaître mes aides' : 'Continuer'}</button></div>${assurances[step] ? `<p class="quiz-reassurance">${assurances[step]}</p>` : ''}</form>`}`;
  if (focus) {
    root.querySelector('#quiz-heading').focus({preventScroll:true});
    if (root.getBoundingClientRect().top < 0) root.scrollIntoView({block:'start'});
  }
  if (finished) {
    root.append(root.parentElement.querySelector('.quiz-confirmation-contact').content.cloneNode(true));
    root.querySelector('#restart').onclick = () => { step = 0; render(); };
    return;
  }
  const form = root.querySelector('form');
  if (contact) {
    root.querySelector('#recipient').textContent = partner ? 'Entreprise partenaire : '+partner+'. Aucun transfert pendant la démonstration.' : 'Entreprise partenaire à confirmer. Aucun rappel pendant la démonstration.';
    root.querySelector('#consent-label').textContent = partner
      ? 'Dans cette simulation, je demande à être rappelé par '+partner+' au sujet des aides pour mon projet.'
      : 'Dans cette simulation, je demande un rappel au sujet des aides pour mon projet.';
  }
  form.onchange = ({target}) => {
    if (target.name === 'answer') {
      answers[step] = target.value;
      advance();
    } else if (target.name) {
      household[target.name] = target.value;
    } else if (target.id === 'consent') {
      consent = target.checked;
    } else if (target.id === 'profile' || target.id === 'email') {
      if (target.id === 'profile') profile = Number(target.value);
      else email = target.checked;
      render(false);
      root.querySelector('#'+target.id).focus();
    }
  };
  const back = root.querySelector('#back');
  if (back) back.onclick = () => { step -= 1; render(); };
  form.onsubmit = event => { event.preventDefault(); advance(); };
}

function advance() {
  step += 1;
  if (step === steps.length) {
    answers = [];
    household = {};
    profile = 0;
    email = false;
    consent = false;
  }
  render();
}
render(false);
