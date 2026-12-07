/* Maquette /coaching : tout est fictif et vit dans la page. Rien n'est envoyé. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ico = {
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3z"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z"/></svg>',
    stop: '<svg viewBox="0 0 24 24"><path d="M7 7h10v10H7z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24"><path d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z"/></svg>',
    cam: '<svg viewBox="0 0 24 24"><path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>',
    dumb: '<svg viewBox="0 0 24 24"><path d="M20.57 14.86 22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/></svg>',
    plate: '<svg viewBox="0 0 24 24"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>',
    photo: '<svg viewBox="0 0 24 24"><path d="M9 4 7.2 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.2L15 4zm3 13a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M14.5 2.5A9.5 9.5 0 1 0 21.5 17 8 8 0 0 1 14.5 2.5z"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="m16 6 2.3 2.3-4.9 4.9-4-4L2 16.6 3.4 18l6-6 4 4 6.3-6.3L22 12V6z"/></svg>',
  };
  const fig = '<svg viewBox="0 0 100 140" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><g class="mv"><circle cx="50" cy="22" r="11" fill="#fff" stroke="none"/><path d="M50 36v42M50 46 30 66M50 46l20 20M50 78l-16 32M50 78l16 32"/></g><path d="M18 132h64" stroke-opacity=".35"/></svg>';

  /* ---------- Données fictives ---------- */
  const TODAY = 'lundi 7 décembre';
  const people = [
    { id: 'camille', name: 'Camille', age: 31, job: 'Infirmière, Bruxelles', col: '#8C7B6B', week: 7, phase: 'Répéter', plan: 3, done: 3, last: 'Hier, 19 h',
      quote: 'Première traction sans élastique. Je crie encore.', feel: [['Kiffé', 'ok'], ['Aucune douleur', '']], win: 'Première traction stricte',
      sig: { tone: 'sable', t: 'Nuits courtes : 5\u00a0h\u00a053 en moyenne', d: 'Gardes de nuit cette semaine. 3 nuits sous 5\u00a0h\u00a030.' },
      msg: 'Hey Camille, je vois que les gardes te prennent tes nuits. Cette semaine, 2 séances suffisent. Une sieste de 20 min après la garde, c’est une victoire.',
      mc: 8, ml: 'Dernière il y a 3 h', ph: { k: 'ok', v: 'À jour', d: 'Prochain point dans 1 semaine' }, sl: [6.0, 5.2, 7.5, 5.0, 6.1, 5.4, 6.0] },
    { id: 'thomas', name: 'Thomas', age: 34, job: 'Chef de projet, Lyon', col: '#6B7A63', week: 3, phase: 'Découvrir', plan: 3, done: 2, last: 'Vendredi, 12 h',
      quote: 'Le tempo lent, ça brûle. Mais je sens enfin mes dorsaux.', feel: [['Ça va', ''], ['Aucune douleur', '']], win: null, sig: null,
      mc: 11, ml: 'Dernière aujourd’hui', ph: { k: 'ok', v: 'À jour', d: 'Prochain point dans 2 semaines' }, sl: [7.0, 6.5, 6.8, 7.2, 6.4, 7.0, null] },
    { id: 'julien', name: 'Julien', age: 38, job: 'Commercial, Lille', col: '#A88458', week: 5, phase: 'Répéter', plan: 3, done: 1, last: 'Il y a 8 jours',
      quote: 'Grosse semaine au boulot, je reprends lundi.', feel: [['Dur aujourd’hui', 'sable']], win: null,
      sig: { tone: 'sable', t: 'Pas de nouvelles depuis 8 jours', d: '1 séance sur les 14 derniers jours.' },
      msg: 'Hey Julien ! Ça fait une semaine, comment tu vas ? Dis-moi juste où tu en es, on adapte la semaine ensemble. Même 2 séances, c’est top.',
      mc: 0, ml: 'Dernière il y a 8 jours', ph: { k: 'low', v: 'En retard de 8 jours', d: 'Point de la semaine 4 en attente' }, sl: [null, null, null, null, null, null, null] },
    { id: 'karim', name: 'Karim', age: 29, job: 'Développeur, Paris', col: '#6F7F8C', week: 9, phase: 'Progresser', plan: 3, done: 3, last: 'Hier, 7 h',
      quote: 'L’épaule tire en bas des pompes. Le reste, nickel.', feel: [['Kiffé', 'ok'], ['Épaule 6 sur 10', 'brume']], win: null,
      sig: { tone: 'brume', t: 'Gêne à l’épaule droite, 6 sur 10', d: 'Signalée après les pompes, 2 séances de suite.' },
      msg: 'Hey Karim, j’ai vu pour l’épaule. On remplace les pompes par des pompes sur poignées cette semaine. Tu peux me filmer 3 rotations externes ?',
      mc: 6, ml: 'Dernière il y a 1 h', ph: { k: 'ok', v: 'À jour', d: '' }, sl: [7.5, 8.0, 7.2, 7.8, 7.6, 7.4, 7.9] },
    { id: 'lea', name: 'Léa', age: 41, job: 'Architecte, Genève', col: '#8A7FA3', week: 2, phase: 'Découvrir', plan: 2, done: 2, last: 'Hier, 20 h', isNew: true,
      quote: 'Je découvre le squat. Je ne sais pas si je descends assez bas.', feel: [['Kiffé', 'ok'], ['Aucune douleur', '']], win: null, sig: null,
      mc: 4, ml: 'Dernière hier, 20 h', ph: { k: 'ok', v: 'Photos de départ faites', d: 'Prochain point en semaine 4' }, sl: [7.0, 7.4, 6.6, 7.2, 7.5, 7.1, 6.9] },
  ];
  const byId = Object.fromEntries(people.map((p) => [p.id, p]));

  const queue = [
    { id: 'v1', who: 'camille', ex: 'Traction stricte', set: 'Série 1 sur 3', tempo: 'Tempo 3-3', when: 'Il y a 2 h', dur: '0:38', isNew: true,
      note: 'Ma première sans élastique !!', ctx: [['La semaine dernière', 'élastique vert, 3 × 5'], ['Aujourd’hui', 'sans élastique, 3 × 2']],
      hist: [['Semaine 3', 'Élastique violet · 3 × 5', .45], ['Semaine 5', 'Élastique vert · 3 × 5', .7]], now: ['Semaine 7', 'Sans élastique · 3 × 2'] },
    { id: 'v2', who: 'karim', ex: 'Pompes', set: 'Série 2 sur 3', tempo: 'Tempo 4-4', when: 'Il y a 5 h', dur: '0:51', isNew: true,
      note: 'L’épaule tire en bas du mouvement.', ctx: [['Douleur signalée', 'épaule droite, 6 sur 10'], ['Séance d’avant', 'épaule 5 sur 10']],
      hist: [['Semaine 5', '3 × 12 · aucune gêne', 1], ['Semaine 8', '3 × 14 · gêne 5 sur 10', .8]], now: ['Semaine 9', '3 × 14 · gêne 6 sur 10'], amp: .65 },
    { id: 'v3', who: 'lea', ex: 'Squat gobelet', set: 'Série 3 sur 3', tempo: 'Tempo 4-4', when: 'Hier, 20 h', dur: '0:44',
      note: 'Je descends assez bas ?', ctx: [['Charge', 'kettlebell 8 kg'], ['Semaine', '2 sur 12']],
      hist: [['Semaine 1', 'Poids du corps · 3 × 10', .5]], now: ['Semaine 2', 'Kettlebell 8 kg · 3 × 10'], amp: .75 },
  ];
  const answered = [];

  /* Assiettes : pas de calories, on regarde couleurs, fibres, fait maison */
  const FOOD = { g: '#7FA05A', dg: '#4F7A3A', b: '#E5CF9A', br: '#A8784A', s: '#E8957A', o: '#E39A4B', r: '#C9563F', y: '#E9C84F', w: '#F4EFE3', a: '#B5C96A' };
  const PL = {
    pesto: [['b', 40, 45, 18, 12, 20], ['b', 58, 52, 17, 11, -15], ['b', 47, 62, 16, 10, 10], ['g', 55, 40, 4, 4, 0], ['g', 38, 57, 3, 3, 0], ['y', 61, 63, 5, 3, 0]],
    tray: [['o', 50, 50, 27, 21, 0], ['r', 42, 44, 8, 6, 10], ['w', 58, 58, 9, 6, 0], ['br', 52, 39, 6, 4, 0]],
    bowl: [['s', 38, 40, 12, 9, -20], ['w', 61, 40, 12, 10, 0], ['g', 62, 62, 10, 8, 0], ['dg', 41, 62, 9, 7, 0], ['a', 50, 51, 6, 5, 0]],
    roti: [['br', 42, 40, 13, 10, -10], ['o', 62, 45, 10, 9, 0], ['g', 50, 64, 15, 6, 10], ['dg', 37, 60, 4, 4, 0]],
    burger: [['br', 47, 46, 17, 14, 0], ['y', 47, 40, 15, 6, 0], ['o', 68, 60, 10, 4, 30], ['o', 63, 68, 10, 4, -20], ['o', 71, 52, 9, 3, 10]],
    lentilles: [['br', 44, 48, 16, 13, 0], ['o', 62, 44, 8, 5, 20], ['o', 61, 56, 8, 5, -20], ['w', 50, 65, 8, 7, 0], ['y', 50, 65, 4, 4, 0]],
    omelette: [['y', 45, 46, 18, 14, 10], ['dg', 62, 58, 10, 8, 0], ['br', 38, 65, 9, 6, -10]],
  };
  const plate = (k) => `<svg viewBox="0 0 100 100" class="plate"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#E3DDD1"/><circle cx="50" cy="50" r="37" fill="none" stroke="#EFEAE0"/>${PL[k].map(([c, x, y, rx, ry, r]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${FOOD[c]}" transform="rotate(${r} ${x} ${y})"/>`).join('')}</svg>`;
  const meals = [
    { id: 'm1', who: 'karim', meal: 'Déjeuner', desc: 'Pâtes au pesto', when: 'Il y a 1 h', pl: 'pesto' },
    { id: 'm2', who: 'camille', meal: 'Déjeuner', desc: 'Plat préparé du supermarché', when: 'Il y a 3 h', pl: 'tray' },
    { id: 'm3', who: 'lea', meal: 'Dîner', desc: 'Saumon, riz complet, brocolis, avocat', when: 'Hier, 20 h', pl: 'bowl' },
  ];
  const thomasMeals = [
    { id: 'tm1', who: 'thomas', meal: 'Dîner', day: 'Dimanche', desc: 'Poulet rôti, patates douces, haricots verts', pl: 'roti', reply: 'Parfait. 3 couleurs, tout est fait maison.' },
    { id: 'tm2', who: 'thomas', meal: 'Déjeuner', day: 'Samedi', desc: 'Burger maison et frites', pl: 'burger', reply: 'Top le fait maison. Pour le pain, un pain au levain de boulangerie ?' },
    { id: 'tm3', who: 'thomas', meal: 'Déjeuner', day: 'Vendredi', desc: 'Bowl lentilles, carottes, œuf', pl: 'lentilles', reply: 'Les lentilles, c’est plein de fibres. Continue.' },
  ];
  const MW = { camille: ['tray', 'pesto', 'tray', 'bowl'], thomas: ['roti', 'burger', 'lentilles', 'omelette'], karim: ['pesto', 'roti', 'bowl'], lea: ['bowl', 'lentilles', 'roti'] };
  const MWS = { camille: '8 photos · 3 plats préparés, gardes de nuit', thomas: '11 photos · 9 faits maison', karim: '6 photos · surtout des pâtes le midi', lea: '4 photos · tout fait maison' };
  const mealSent = {};
  let thomasWeek = null;
  const MEAL_TIPS = ['Belle assiette', 'Plus de légumes', 'Moins de transformé', 'Plus de fibres', 'Plus de protéines', 'Varie les couleurs'];

  /* Point du mois : 3 photos, le poids, 5 mesures. Toutes les 4 semaines. */
  const MES = [['Poids', 'kg'], ['Tour de taille', 'cm'], ['Hanches', 'cm'], ['Poitrine', 'cm'], ['Bras', 'cm'], ['Cuisse', 'cm']];
  const body = (pose, k = 1) => {
    const f = '#CFC5B6';
    const shape = pose === 'Profil'
      ? `<circle cx="40" cy="16" r="9" fill="${f}"/><path d="M33 30 Q40 27 47 30 Q${49 + 6 * k} 58 47 82 L45 116 L36 116 L34 82 Q31 56 33 30 Z" fill="${f}"/><path d="M40 33 L41 70" stroke="${f}" stroke-width="7" stroke-linecap="round"/>`
      : `<circle cx="40" cy="16" r="9" fill="${f}"/><path d="M22 32 Q40 26 58 32 L${40 + 12 * k} 66 L${40 + 14 * k} 82 L50 116 L43 116 L40 90 L37 116 L30 116 L${40 - 14 * k} 82 L${40 - 12 * k} 66 Z" fill="${f}"/><path d="M22 33 L17 72 M58 33 L63 72" stroke="${f}" stroke-width="6" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 80 120" class="body">${shape}</svg>`;
  };
  const num = (x) => String(x).replace('.', ',');
  const delta = (a, b) => { const d = Math.round((b - a) * 10) / 10; return d === 0 ? '=' : (d > 0 ? '+' : '−') + num(Math.abs(d)); };
  const points = [
    { id: 'p1', who: 'karim', w: 'Semaine 9', when: 'Ce matin', from: { w: 'Semaine 1', m: [74.0, 80, 94, 96, 32, 55] }, to: { m: [76.2, 80, 94.5, 100, 34.5, 57] }, k: [1, 1.04],
      note: 'Je me trouve plus large des épaules, non ?' },
  ];
  const thomasStart = { w: 'Semaine 1', date: 'lundi 16 novembre', m: [82.4, 92, 101, 103, 34, 58] };
  let thomasPoint = null;

  /* Bibliothèque : la base libre de droits + les vidéos de Livio */
  const LIB = [
    ['Traction stricte', 'Tirer', 1], ['Traction australienne', 'Tirer', 1], ['Rowing haltère', 'Tirer', 0],
    ['Pompes', 'Pousser', 1], ['Dips', 'Pousser', 1], ['Développé militaire', 'Pousser', 0],
    ['Squat gobelet', 'Jambes', 1], ['Fente bulgare', 'Jambes', 0], ['Pistol squat assisté', 'Jambes', 0],
    ['Soulevé de terre roumain', 'Charnière', 1], ['Hip thrust', 'Charnière', 0],
    ['Planche', 'Gainage', 1], ['Hollow body', 'Gainage', 1], ['Dead bug', 'Gainage', 0],
    ['Pigeon', 'Mobilité', 1], ['Suspension passive', 'Mobilité', 1], ['Chat-vache', 'Mobilité', 0], ['Rotation thoracique', 'Mobilité', 0], ['Pompes sur poignées', 'Pousser', 0], ['Rotation externe à l’élastique', 'Mobilité', 0],
  ].map(([n, f, v], i) => ({ id: 'e' + i, n, f, v: !!v }));
  const FAM = ['Tirer', 'Pousser', 'Jambes', 'Charnière', 'Gainage', 'Mobilité'];
  const CUES = {
    'Traction stricte': ['Épaules basses avant de tirer.', 'Poitrine vers la barre, coudes vers les hanches.', '3 secondes pour descendre, bras tendus en bas.'],
    'Pompes': ['Mains sous les épaules, doigts écartés.', 'Coudes à 45°, la poitrine touche presque le sol.', 'Serre les fessiers du début à la fin.'],
    'Squat gobelet': ['Kettlebell collée à la poitrine.', 'Genoux dans l’axe des pieds.', 'Descends tant que ton dos reste droit.'],
  };
  /* École : ce que Livio transmet, une leçon courte par semaine */
  const SCHOOL = [
    { id: 'warm', t: 'Bien démarrer une séance', d: 'Le warm-up et la mobilité', L: [
      ['Pourquoi 8 minutes d’échauffement', '3 min', ['Ton corps passe du bureau à l’effort.', 'Moins de blessures, plus de force dès la 1re série.', '8 minutes suffisent.'], 'Montrer des muscle-ups mais pas savoir faire un squat, ça va pas.'],
      ['Mon warm-up en 6 mouvements', '5 min', ['Cercles d’épaules, chat-vache, fente avec rotation.', 'Squat profond tenu, suspension, gainage.', 'Toujours le même : tu n’as plus à réfléchir.'], ''],
      ['La mobilité, ton assurance pour durer', '4 min', ['6 minutes en fin de séance.', 'Hanches, épaules, colonne.', 'Le bonus du samedi, si tu as envie.'], 'Tes jambes font partie de ton corps.'],
    ] },
    { id: 'train', t: 'Mes principes d’entraînement', d: 'Ce qui fait 80 % du résultat', L: [
      ['La surcharge progressive', '4 min', ['+1 répétition ou +2 kg, semaine après semaine.', 'Tu notes, tu compares, tu progresses.', 'Petit pas, mais chaque semaine.'], 'Quand tu progresses, c’est toujours plus fun.'],
      ['La tension avant la charge', '3 min', ['Sentir le muscle avant d’ajouter du poids.', 'Mieux tenir sa traction, mieux gainer.', 'La charge vient ensuite, toute seule.'], ''],
      ['Le tempo lent', '3 min', ['4 secondes pour monter, 4 pour descendre.', 'Le muscle travaille plus longtemps.', 'Impossible de tricher.'], 'Quand tu fais du lent, il y a plus de bullshit.'],
      ['3 séances, proches de l’échec', '4 min', ['3 séances full body par semaine.', 'Les 2 dernières répétitions sont dures.', 'Les bonus, c’est pour le plaisir.'], ''],
    ] },
    { id: 'philo', t: 'Ma philosophie', d: 'Simple, fun, pour la vie', L: [
      ['Simple bat optimisé', '4 min', ['Les 5 mouvements de base font le travail.', 'Le reste, c’est du détail.', 'Ce qui est optimisé n’est pas forcément bon.'], 'Si c’était simple et fun, ce serait comment ?'],
      ['Manger comme nos arrière-grands-parents', '5 min', ['Des produits bruts, qui viennent de la nature.', 'Des couleurs et des fibres dans l’assiette.', 'Écoute ta faim. Zéro calcul.'], 'Je compte pas les calories, je me prends pas la tête et j’ai un bon physique.'],
      ['Lâcher prise, low cortisol', '4 min', ['Dormir, marcher dehors, voir le soleil.', 'Une séance ratée ne casse rien.', 'Le calme fait aussi progresser.'], ''],
      ['Une habitude pour 20 ans', '3 min', ['Tu construis une routine que tu aimes.', 'À la fin, tu sais faire seul.', 'Ta relation au sport t’appartient.'], 'Si tu peux pas le tenir toute ta vie, commence pas.'],
    ] },
  ];
  const seen = { 'warm-0': 5, 'warm-1': 5, 'warm-2': 4, 'train-0': 4, 'train-1': 3, 'train-2': 2, 'train-3': 1, 'philo-0': 4, 'philo-1': 3, 'philo-2': 1, 'philo-3': 0 };
  const tSeen = new Set(['warm-0', 'warm-1', 'warm-2', 'train-0']); // ce que Thomas a déjà vu
  const WEEK_LESSON = ['train', 1]; // la leçon de la semaine 3 pour Thomas

  const ERRS2 = {};
  const errsOf = (n) => { if (ERRS2[n]) return ERRS2[n]; const b = session.blocks.find((x) => x.t === n && x.errs); return b ? b.errs : ['Aller trop vite : on perd la tension.', 'Perdre le gainage en fin de série.', 'Réduire l’amplitude pour faire plus de répétitions.']; };
  const cuesOf = (n) => CUES[n] || ['Contrôle la descente, 3 secondes.', 'Garde le gainage du début à la fin.', 'Amplitude complète, sans élan.'];

  // Retour de Livio que Thomas voit sur son écran
  let lastWord = { txt: 'Sur ta traction australienne de vendredi : gainage parfait. Cette semaine, on garde 4 secondes à la descente.', dur: '0:24', fresh: false };

  /* ---------- Séance du jour de Thomas ---------- */
  const session = {
    name: 'Séance A', sub: 'Full body · 50 min',
    blocks: [
      { kind: 'warm', t: 'Échauffement et mobilité', d: '8 min', moves: [['Cercles d’épaules', '30 s'], ['Chat-vache', '8 fois'], ['Fente avec rotation', '5 par côté'], ['Squat profond tenu', '45 s']] },
      { kind: 'ex', t: 'Traction australienne', d: '3 × 8 · tempo 4-4', last: '3 × 7', goal: '+1 répétition par série', reps: 8,
        cues: ['Poitrine vers la barre, coudes près du corps.', '4 secondes pour monter, 4 pour descendre.', 'Corps gainé, une seule ligne des talons à la tête.'],
        errs: ['Les hanches tombent : le corps casse en deux.', 'Le menton cherche la barre, au lieu de la poitrine.', 'La descente se fait d’un coup, sans contrôle.'],
        alt: ['Pieds plus près de la barre', 'Pieds surélevés'] },
      { kind: 'ex', t: 'Pompes', d: '3 × 10 · tempo 3-3', last: '3 × 9', goal: '+1 répétition par série', reps: 10,
        cues: ['Mains sous les épaules, doigts écartés.', 'Coudes à 45°, la poitrine touche presque le sol.', 'Serre les fessiers du début à la fin.'],
        errs: ['Coudes écartés à 90° : les épaules trinquent.', 'Le bassin s’affaisse vers le sol.', 'Demi-amplitude : la poitrine reste à 20 cm du sol.'],
        alt: ['Mains sur un banc', 'Pieds surélevés'] },
      { kind: 'ex', t: 'Squat gobelet', d: '3 × 10 · tempo 4-4 · 14 kg', last: '3 × 10 à 12 kg', goal: '+2 kg', reps: 10,
        cues: ['Kettlebell collée à la poitrine.', 'Genoux dans l’axe des pieds.', 'Descends tant que ton dos reste droit.'],
        errs: ['Les genoux rentrent vers l’intérieur.', 'Les talons décollent du sol.', 'Le dos s’arrondit en bas du mouvement.'],
        alt: ['Squat sur une box', 'Pause de 2 s en bas'] },
      { kind: 'ex', t: 'Soulevé de terre roumain', d: '3 × 10 · tempo 3-3 · 2 × 8 kg', first: true, reps: 10,
        cues: ['Hanches vers l’arrière, genoux légèrement fléchis.', 'Haltères le long des cuisses.', 'Arrête-toi quand l’arrière des cuisses tire.'],
        errs: ['Le dos s’arrondit pour aller plus bas.', 'Les genoux plient trop : ça devient un squat.', 'Les haltères s’éloignent des jambes.'],
        alt: ['Bâton sur le dos', 'Une jambe'] },
      { kind: 'mob', t: 'Mobilité de fin', d: '6 min', moves: [['Pigeon', '1 min par côté'], ['Suspension passive', '3 × 20 s'], ['Respiration au sol', '1 min']] },
    ],
  };
  const st = { open: 0, done: {}, sets: {}, filmed: {}, feel: null, pain: null, zone: null, word: '', seanceDone: false, sleep: null, demo: null, seen: {}, up: {} };

  /* ---------- Outils ---------- */
  const toast = (t) => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.k); toast.k = setTimeout(() => el.classList.remove('on'), 2600); };
  const waves = (n = 26) => Array.from({ length: n }, (_, i) => `<i style="height:${25 + ((i * 37) % 60)}%;animation-delay:${(i % 7) * 0.09}s"></i>`).join('');
  const dots = (p) => Array.from({ length: p.plan }, (_, i) => `<i class="${i < p.done ? 'on' : ''}"></i>`).join('');

  /* Suivi : 4 signaux par coaché, sur 7 jours. ok = ça roule, mid = à surveiller, low = à relancer */
  const avg = (a) => { const v = a.filter((x) => x != null); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };
  const hm = (h) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)}\u00a0h\u00a0${String(m % 60).padStart(2, '0')}`; };
  function track(p) {
    const pt = points.find((x) => x.who === p.id), a = avg(p.sl), miss = p.sl.filter((x) => x == null).length;
    return [
      { l: 'Séances', i: ico.dumb, k: p.done >= p.plan ? 'ok' : p.done >= p.plan - 1 ? 'mid' : 'low', v: `${p.done} sur ${p.plan}`, d: 'en 7 jours', dots: true },
      { l: 'Assiettes', i: ico.plate, k: p.mc >= 5 ? 'ok' : p.mc >= 2 ? 'mid' : 'low', v: `${p.mc} photo${p.mc > 1 ? 's' : ''} en 7 jours`, d: p.ml },
      pt ? { l: 'Photos progrès', i: ico.photo, k: 'ok', v: 'Point du mois envoyé', d: pt.when } : { l: 'Photos progrès', i: ico.photo, ...p.ph },
      { l: 'Sommeil', i: ico.moon, k: a == null || miss > 3 ? 'low' : a >= 7 ? 'ok' : a >= 6 ? 'mid' : 'low', v: a == null ? 'Pas de réponse depuis 8 jours' : `${hm(a)} en moyenne`, d: a == null ? '' : miss ? `${7 - miss} nuits notées sur 7` : '7 nuits notées', bars: p.sl },
    ];
  }
  const kLbl = { ok: 'ça roule', mid: 'à surveiller', low: 'à relancer' };
  const trkMini = (p) => track(p).map((x) => `<i class="${x.k}" title="${x.l} : ${x.v}, ${kLbl[x.k]}">${x.i}</i>`).join('');
  const nights = (a) => `<span class="nights">${a.map((h) => `<i class="${h == null ? 'nil' : h < 6 ? 'low' : h < 7 ? 'mid' : ''}" style="height:${h == null ? 4 : Math.round((Math.min(h, 9) / 9) * 22)}px"></i>`).join('')}</span>`;
  const trkFull = (p) => `<div class="trk2">${track(p).map((x) => `<div class="tk ${x.k}"><i>${x.i}</i><span class="tkl">${x.l}</span>
      <span class="tkv">${x.dots ? `<span class="dots">${dots(p)}</span>` : x.bars ? nights(x.bars) : ''}<span><b>${x.v}</b>${x.d ? `<small>${esc(x.d)}</small>` : ''}</span></span></div>`).join('')}</div>`;

  /* ---------- Vue Livio : une liste « À faire », 5 lignes coachés ---------- */
  let ltab = 'today', libFam = 'Tout', libQ = '', fTab = 'msg', cTab = 'lib', openId = null;
  const PRIO = [];
  const MIN = { msg: 2, news: 2, video: 3, point: 5, meals: 4 };
  const todoIco = { news: ico.wa, video: '', point: '', meal: '' };
  function todos() {
    const L = [];
    people.filter((p) => convos[p.id].unread).forEach((p) => L.push({ type: 'msg', id: 'c-' + p.id, p }));
    people.filter((p) => p.sig && !p.newsDone && !convos[p.id].unread).forEach((p) => L.push({ type: 'news', id: 'n-' + p.id, p }));
    queue.forEach((v) => L.push({ type: 'video', id: v.id, v, p: byId[v.who] }));
    points.filter((x) => !x.done).forEach((x) => L.push({ type: 'point', id: x.id, x, p: byId[x.who] }));
    if (Object.keys(MW).some((id) => !mealSent[id])) L.push({ type: 'meals', id: 'meals' });
    // L'ordre des coachés est fixé le matin : la liste ne saute pas quand Livio avance
    const who = (t) => (t.p ? t.p.id : '~');
    L.map(who).forEach((k) => { if (!PRIO.includes(k)) PRIO.push(k); });
    PRIO.sort((x, y) => (x === '~') - (y === '~'));
    return PRIO.flatMap((k) => L.filter((t) => who(t) === k));
  }
  function renderCoach() {
    if (ltab === 'people' && fTab === 'msg') convos[progP].unread = false;
    $('#coach').innerHTML = `<div class="wrap">
      <div class="lrow"><nav class="lnav"><button data-lt="today" class="${ltab === 'today' ? 'on' : ''}">Aujourd’hui${todos().length ? ` <span class="nb">${todos().length}</span>` : ''}</button><button data-lt="people" class="${ltab === 'people' ? 'on' : ''}">Coachés</button><button data-lt="content" class="${ltab === 'content' ? 'on' : ''}">Contenus</button></nav><button class="recg" id="recg"><i></i>Enregistrer une vidéo</button></div>
      ${({ today: coachToday, people: coachPeople, content: coachContent })[ltab]()}</div>`;
    $$('#coach [data-lt]').forEach((b) => (b.onclick = () => { ltab = b.dataset.lt; renderCoach(); scrollTo(0, 0); }));
    $('#recg').onclick = () => pickStudio();
    $$('#coach [data-goprog]').forEach((b) => (b.onclick = () => { progP = b.dataset.goprog; progS = 0; progPh = null; progMenu = -1; ltab = 'people'; fTab = 'prog'; renderCoach(); scrollTo(0, 0); }));
    $$('#coach [data-gomsg]').forEach((b) => (b.onclick = () => { progP = b.dataset.gomsg; ltab = 'people'; fTab = 'msg'; renderCoach(); scrollTo(0, 0); }));
    ({ today: bindCoach, people: bindPeople, content: bindContent })[ltab]();
  }
  function coachToday() {
    const L = todos(), watch = people.filter((p) => p.sig).length;
    const head = (t) => {
      const p = t.p;
      if (t.type === 'news') return [`<span class="ti news">${ico.wa}</span>`, `Prendre des nouvelles de ${p.name}`, p.sig.t];
      if (t.type === 'video') return [`<span class="ti vid"></span>`, `${p.name} · ${t.v.ex}`, `Vidéo · ${t.v.when} · « ${t.v.note} »`];
      if (t.type === 'point') return [`<span class="ti pt">${body('Face', t.x.k[1])}</span>`, `${p.name} · Point du mois`, `${t.x.w} · 3 photos, poids, 5 mesures`];
      if (t.type === 'msg') { const c = convos[p.id], m = [...c.m].reverse().find((x) => x.f === 'c'); return [`<span class="ti news">${ico.wa}</span>`, `Répondre à ${p.name}`, m.v ? `Vocal · ${m.v} · ${m.at}` : `« ${m.x} »`]; }
      return [`<span class="ti ml">${plate('bowl')}</span>`, 'Les assiettes de la semaine', `${Object.keys(MW).filter((id) => !mealSent[id]).length} coachés · 1 mot chacun`];
    };
    if (!L.some((t) => t.id === openId)) openId = L.length ? L[0].id : null;
    const mins = L.reduce((n, t) => n + MIN[t.type], 0), nd = answered.length;
    const gid = (t) => (t.p ? t.p.id : '~');
    const rows = L.map((t, n) => { const [i, a, b] = head(t), g = gid(t), grp = L.filter((x) => gid(x) === g);
      return (!n || gid(L[n - 1]) !== g ? `<p class="tdg">${t.p ? `<span class="av xs" style="background:${t.p.col}">${t.p.name[0]}</span>${t.p.name}` : 'Pour tous'}<small>${grp.length} chose${grp.length > 1 ? 's' : ''} · ${grp.reduce((m, x) => m + MIN[x.type], 0)} min</small></p>` : '') + `<article class="td t-${t.type}${t.id === openId ? ' open' : ''}" data-id="${t.id}">
      <button class="th">${i}<span class="tt"><b>${esc(a)}</b><small>${esc(b)}</small></span><span class="mn">${MIN[t.type]} min</span>${ico.chev}</button><div class="tb2">${todoBody(t)}</div></article>`; }).join('');
    const roster = [...people].sort((x, y) => !!y.sig - !!x.sig).map((p) => `<div class="pr" data-p="${p.id}">
      <button class="prh"><span class="av sm" style="background:${p.col}">${p.name[0]}</span><span class="tt"><b>${p.name}</b><small class="trkm">${trkMini(p)}<span>Semaine ${p.week}${p.isNew ? ' · nouvelle' : ''}</span></small></span>
        <span class="st ${p.sig ? p.sig.tone : 'ok'}">${p.sig ? 'À regarder' : 'Tout va bien'}</span></button>
      <div class="prb">${trkFull(p)}
        <p class="quote">« ${esc(p.quote)} »</p>
        <div class="feel">${p.feel.map(([t, c]) => `<span class="chip ${c}">${esc(t)}</span>`).join('')}${p.win ? `<span class="chip win">★ ${esc(p.win)}</span>` : ''}</div>
        ${p.sig ? `<div class="sig ${p.sig.tone}"><b>${esc(p.sig.t)}</b>${esc(p.sig.d)}</div>` : `<p class="muted sm">Dernière nouvelle : ${esc(p.last.toLowerCase())}.</p>`}
        <div class="acts prq"><button class="btn sm" data-goprog="${p.id}">Son programme</button><button class="btn sm" data-gomsg="${p.id}">Lui écrire</button></div>
      </div></div>`).join('');
    return `<section class="hello"><h1>Bonjour Livio.</h1>
        <p>${L.length ? `<b>${L.length} choses · ≈ ${mins} min.</b> Commence par le haut : la suivante s’ouvre toute seule.` : '<b>Tout est fait.</b> Profite.'}</p>
        <div class="dayp"><i style="width:${Math.round((nd / (nd + L.length || 1)) * 100)}%"></i></div><small class="dayl">${nd} faite${nd > 1 ? 's' : ''} sur ${nd + L.length}</small></section>
      <div class="grid">
        <section><div class="h2"><h2>À faire</h2><span>Une chose à la fois.</span></div>
          <div class="todo">${rows || '<div class="empty"><b>Tout est fait.</b>Les prochaines demandes arrivent ici.</div>'}</div>
          ${answered.length ? `<details class="done-d"><summary>Fait aujourd’hui · ${answered.length}</summary><ul class="done-list">${answered.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}</section>
        <aside><div class="h2"><h2>Tes coachés</h2><span>${watch ? watch + ' à regarder' : 'Tout va bien'}</span></div><div class="roster2">${roster}</div>
          <p class="legend"><span><i class="ok">${ico.dumb}</i>Séances</span><span><i class="ok">${ico.plate}</i>Assiettes</span><span><i class="ok">${ico.photo}</i>Photos</span><span><i class="ok">${ico.moon}</i>Sommeil</span></p>
          <p class="legend k"><span><i class="ok"></i>Ça roule</span><span><i class="mid"></i>À surveiller</span><span><i class="low"></i>À relancer</span></p></aside>
      </div>`;
  }
  function todoBody(t) {
    const p = t.p;
    if (t.type === 'news') return `<p class="muted">${esc(p.sig.d)}</p><p class="quote">« ${esc(p.quote)} »</p>
      <textarea class="nmsg">${esc(p.msg)}</textarea>
      <div class="acts"><button class="btn dark wa2" data-write="${p.id}">${ico.wa}Écrire depuis l’appli</button><button class="btn" data-news="${p.id}">C’est fait</button></div>
      <button class="lnk" data-goprog="${p.id}">Adapter son programme</button>`;
    if (t.type === 'video') { const v = t.v; return `
      <div class="player"><div class="ov"><span>${p.name} · ${esc(v.ex)}</span><span>${v.dur}</span></div>
        <div class="fig">${fig}</div><span class="tempo">${esc(v.tempo)}</span><div class="tl"><i></i></div></div>
      <div class="ctx">${v.ctx.map(([a, b]) => `<span>${esc(a)} : <b>${esc(b)}</b></span>`).join('')}</div>
      <button class="btn dark wide cmpbtn" data-cmp="${v.id}">Faire mon retour vidéo</button>
      <details class="vocal"><summary>Ou répondre en vocal</summary><div class="reply">
        <div class="rec"><button class="mic" aria-label="Enregistrer une note vocale">${ico.mic}</button><div class="wave">${waves()}</div><span class="t">0:00</span></div>
        <div class="quick"><button>Belle exécution</button><button>Ralentis la descente</button><button>Gaine plus fort</button><button>On monte la charge</button></div>
        <textarea placeholder="Ou écris ton retour à ${p.name}…"></textarea>
        <button class="btn dark send">Envoyer à ${p.name}</button></div></details>`; }
    if (t.type === 'point') { const x = t.x; return `<p class="quote">« ${esc(x.note)} »</p>
      <div class="kd">${[0, 1, 4].map((i) => `<div><small>${MES[i][0]}</small><b>${delta(x.from.m[i], x.to.m[i])} ${MES[i][1]}</b><span>depuis la ${x.from.w.toLowerCase()}</span></div>`).join('')}</div>
      <button class="btn dark wide" data-point="${x.id}">Ouvrir le point de ${p.name}</button>`; }
    if (t.type === 'msg') { const c = convos[p.id], m = [...c.m].reverse().find((x) => x.f === 'c');
      return `${p.sig ? `<div class="sig ${p.sig.tone}"><b>${esc(p.sig.t)}</b>${esc(p.sig.d)}</div>` : ''}
      <p class="lastm"><small>${m.v ? `Vocal · ${m.v} · transcrit` : 'Message'} · ${esc(m.at)}</small>« ${esc(m.x)} »</p>
      <textarea class="nmsg" placeholder="Ta réponse à ${p.name}…">${esc(msgDraft[p.id] ?? (p.msg || ''))}</textarea>
      <div class="acts"><button class="btn dark wa2" data-reply="${p.id}">${ico.wa}Envoyer sur WhatsApp</button><button class="btn" data-gomsg="${p.id}">Toute la conversation</button></div>
      ${p.sig ? `<button class="lnk" data-goprog="${p.id}">Adapter son programme</button>` : ''}`; }
    return `${Object.keys(MW).map((id) => { const x = byId[id]; return mealSent[id] ? `<p class="mw sent">${ico.check}${x.name} · envoyé</p>` : `<div class="mw" data-mw="${id}">
        <div class="mwh"><span class="av sm" style="background:${x.col}">${x.name[0]}</span><span class="tt"><b>${x.name}</b><small>${esc(MWS[id])}</small></span></div>
        <div class="mwp">${MW[id].map((k) => plate(k)).join('')}</div>
        <div class="quick tips">${['Belle semaine', 'Plus de légumes', 'Moins de transformé', 'Plus de fibres'].map((y) => `<button>${y}</button>`).join('')}</div>
        <div class="mwr"><input class="mwt" placeholder="Un mot sur sa semaine…"><button class="btn dark" data-mws="${id}">Envoyer</button></div></div>`; }).join('')}
      <p class="muted sm">Julien : aucune photo cette semaine. Vous en parlez quand il revient.</p>`;
  }
  function bindCoach() {
    const one = (sel, head) => $$(sel).forEach((el) => ($(head, el).onclick = () => { const was = el.classList.contains('open'); $$(sel + '.open').forEach((o) => o.classList.remove('open')); if (!was) el.classList.add('open'); }));
    one('.td', '.th');
    $$('.pr .prh').forEach((h) => (h.onclick = () => { progP = h.parentNode.dataset.p; fTab = 'suivi'; ltab = 'people'; renderCoach(); scrollTo(0, 0); }));
    $$('.td .th').forEach((h) => h.addEventListener('click', () => (openId = h.parentNode.classList.contains('open') ? h.parentNode.dataset.id : null)));
    const done = (el, msg, fn) => { el.classList.add('gone'); setTimeout(() => { fn(); answered.unshift(msg); openId = null; renderCoach(); }, 350); };
    $$('[data-reply]').forEach((b) => (b.onclick = () => {
      const p = byId[b.dataset.reply], x = $('.nmsg', b.closest('.td')).value.trim();
      if (!x) { toast('Écris un mot à ' + p.name + '.'); return; }
      done(b.closest('.td'), `Réponse à ${p.name}`, () => { convos[p.id].m.push({ f: 'l', x, at: 'À l’instant' }); convos[p.id].unread = false; p.newsDone = true; msgDraft[p.id] = ''; });
      toast(`Envoyé sur WhatsApp à ${p.name}.`);
    }));
    $$('.td.t-meals .mw[data-mw]').forEach((el) => {
      $$('.tips button', el).forEach((b) => (b.onclick = () => b.classList.toggle('on')));
      $('[data-mws]', el).onclick = () => {
        const id = el.dataset.mw, txt = [...$$('.tips button.on', el).map((b) => b.textContent), $('.mwt', el).value.trim()].filter(Boolean).join('. ');
        if (!txt) { toast('Choisis un conseil ou écris un mot.'); return; }
        mealSent[id] = txt + '.'; if (id === 'thomas') thomasWeek = mealSent[id];
        toast(`Retour sur la semaine envoyé à ${byId[id].name}.`);
        if (Object.keys(MW).every((k) => mealSent[k])) done(el.closest('.td'), 'Assiettes de la semaine', () => {}); else renderCoach();
      };
    });
    $$('.td.t-video').forEach((el) => {
      const v = queue.find((x) => x.id === el.dataset.id);
      const rec = $('.rec', el), mic = $('.mic', el), t = $('.t', el), ta = $('.reply textarea', el);
      let s = 0, k = null;
      mic.onclick = () => {
        if (k) { clearInterval(k); k = null; rec.classList.remove('on'); rec.classList.add('ready'); mic.classList.remove('on'); mic.innerHTML = ico.mic; return; }
        s = 0; rec.classList.remove('ready'); rec.classList.add('on'); mic.classList.add('on'); mic.innerHTML = ico.stop;
        k = setInterval(() => { s++; t.textContent = `0:${String(s).padStart(2, '0')}`; }, 1000);
      };
      $$('.quick button', el).forEach((b) => (b.onclick = () => { ta.value = (ta.value ? ta.value.trim() + ' ' : '') + b.textContent + '.'; ta.focus(); }));
      $('.send', el).onclick = () => {
        if (k) mic.click();
        if (!s && !ta.value.trim()) { toast('Enregistre une note vocale ou écris un mot.'); return; }
        const p = byId[v.who];
        if (p.id === 'thomas') lastWord = { txt: ta.value.trim() || 'Note vocale de Livio sur ta vidéo.', dur: `0:${String(Math.max(s, 8)).padStart(2, '0')}`, fresh: true };
        done(el, `Vocal à ${p.name} · ${v.ex}`, () => queue.splice(queue.indexOf(v), 1)); toast(`Retour envoyé à ${p.name}.`);
      };
    });
    $$('[data-write]').forEach((b) => (b.onclick = () => { const id = b.dataset.write; msgDraft[id] = $('.nmsg', b.closest('.td')).value; progP = id; ltab = 'people'; fTab = 'msg'; renderCoach(); scrollTo(0, 0); }));
    $$('[data-news]').forEach((b) => (b.onclick = () => { const p = byId[b.dataset.news]; done(b.closest('.td'), `Nouvelles prises · ${p.name}`, () => (p.newsDone = true)); }));
    $$('[data-cmp]').forEach((b) => (b.onclick = () => openCompare(queue.find((x) => x.id === b.dataset.cmp))));
    $$('[data-point]').forEach((b) => (b.onclick = () => openPoint(points.find((x) => x.id === b.dataset.point))));
  }

  /* ---------- Bibliothèque ---------- */
  /* Messages : les conversations WhatsApp, rangées dans l'appli. Les vocaux arrivent transcrits. */
  const convos = {
    camille: { open: '22 h', unread: true, m: [
      { f: 'c', x: 'Garde de nuit encore ce soir. Je saute la séance de demain ?', at: 'Hier, 18 h 40' },
      { f: 'l', x: 'Oui, saute-la et dors. On la décale à vendredi.', at: 'Hier, 19 h 02' },
      { f: 'c', v: '0:42', x: 'Première traction sans élastique ! Je l’ai filmée, elle est dans l’appli. Je crie encore.', at: 'Il y a 2 h' }] },
    karim: { open: '19 h', unread: true, m: [
      { f: 'l', x: 'Envoie-moi une série de pompes, je regarde l’épaule.', at: 'Lundi, 9 h' },
      { f: 'c', x: 'C’est dans l’appli. L’épaule tire en bas du mouvement.', at: 'Il y a 5 h' }] },
    lea: { open: '3 h', unread: true, m: [
      { f: 'c', v: '0:31', x: 'Je découvre le squat, j’adore. Par contre je me demande si je descends assez bas. Tu me diras ?', at: 'Hier, 20 h 05' }] },
    thomas: { open: null, since: '3 jours', m: [
      { f: 'l', v: '0:24', x: 'Sur ta traction australienne de vendredi : gainage parfait. Cette semaine, on garde 4 secondes à la descente.', at: 'Vendredi, 11 h 50' },
      { f: 'c', x: 'Merci ! Je garde 4 secondes.', at: 'Vendredi, 12 h 10' }] },
    julien: { open: null, since: '8 jours', m: [
      { f: 'c', x: 'Grosse semaine au boulot, je reprends lundi.', at: 'Il y a 8 jours' },
      { f: 'l', x: 'Ça marche. Même 2 séances, c’est top.', at: 'Il y a 8 jours' }] },
  };
  let msgP = 'camille';
  const msgDraft = {};
  function coachMsg() {
    msgP = progP;
    const list = ['camille', 'karim', 'lea', 'thomas', 'julien'].map((id) => { const p = byId[id], c = convos[id], last = c.m[c.m.length - 1];
      return `<button class="cv ${id === msgP ? 'on' : ''}" data-cv="${id}"><span class="av sm" style="background:${p.col}">${p.name[0]}</span>
        <span class="tt"><b>${p.name}</b><small>${last.f === 'l' ? 'Toi : ' : ''}${last.v ? 'Note vocale · ' + last.v : esc(last.x)}</small></span>
        <span class="cvt">${esc(last.at)}${c.unread ? '<i></i>' : ''}</span></button>`; }).join('');
    const p = byId[msgP], c = convos[msgP];
    const bub = c.m.map((m) => `<div class="bub ${m.f}${m.tpl ? ' tpl' : ''}${m.wait ? ' wait' : ''}">${m.tpl ? '<small>Message modèle · ≈ 0,03 €</small>' : ''}
      ${m.vid ? `<div class="vth"><span class="play">${ico.play}</span><span>Retour vidéo · ${m.vid}</span></div><p>${esc(m.x)}</p>` : m.v ? `<div class="vn"><span class="play">${ico.play}</span><span class="wave">${waves(18)}</span><span>${m.v}</span></div><p class="tr"><small>Transcription</small>${esc(m.x)}</p>` : `<p>${esc(m.x)}</p>`}
      <time>${m.wait ? 'Part dès sa réponse' : esc(m.at)}</time></div>`).join('');
    const win = c.open ? `<p class="win ok"><i></i>Fenêtre ouverte encore ${c.open}. Tu écris librement, c’est gratuit.</p>`
      : `<p class="win"><i></i>Dernier message de ${p.name} il y a ${c.since}. Un message modèle part d’abord, ≈ 0,03 €. Dès qu’il répond, ton mot part tout seul.</p>`;
    return `<div class="msg one">
        <section class="th2"><header><span class="av sm" style="background:${p.col}">${p.name[0]}</span><span class="tt"><b>${p.name}</b><small>WhatsApp · Semaine ${p.week}</small></span></header>
          <div class="bbs" id="bbs">${bub}</div>${win}
          <div class="cmp2"><textarea id="mtx" rows="2" placeholder="Écris à ${p.name}…">${esc(msgDraft[msgP] || '')}</textarea>
            <button class="tb3" id="mvid" title="Retour vidéo" aria-label="Retour vidéo">${ico.cam}</button><button class="mic" id="mmic" aria-label="Note vocale">${ico.mic}</button><button class="btn dark" id="msend">Envoyer</button></div></section></div>`;
  }
  function bindMsg() {
    const bbs = $('#bbs'); bbs.scrollTop = bbs.scrollHeight;
    $$('[data-cv]').forEach((b) => (b.onclick = () => { msgDraft[msgP] = $('#mtx').value; msgP = b.dataset.cv; renderCoach(); }));
    const send = (m) => {
      const c = convos[msgP], n = byId[msgP].name;
      if (!c.open) { if (!c.m.some((x) => x.tpl)) c.m.push({ f: 'l', tpl: true, x: `Hey ${n}, Livio t’a laissé un message. Réponds ici pour le lire.`, at: 'À l’instant' }); m.wait = true; }
      c.m.push(m); msgDraft[msgP] = ''; renderCoach();
      toast(c.open ? `Envoyé sur WhatsApp à ${n}.` : `Message modèle envoyé. Ton mot part dès que ${n} répond.`);
    };
    $('#msend').onclick = () => { const x = $('#mtx').value.trim(); if (!x) { toast('Écris un mot ou enregistre un vocal.'); return; } send({ f: 'l', x, at: 'À l’instant' }); };
    $('#mvid').onclick = () => openStudio(msgP);
    let k = null, s = 0; const mic = $('#mmic');
    mic.onclick = () => {
      if (k) { clearInterval(k); k = null; send({ f: 'l', v: `0:${String(Math.max(s, 3)).padStart(2, '0')}`, x: 'Transcription en cours…', at: 'À l’instant' }); return; }
      s = 0; mic.classList.add('on'); mic.innerHTML = ico.stop; k = setInterval(() => s++, 1000); toast('Tu enregistres. Appuie à nouveau pour envoyer.');
    };
  }

  /* Programmes : 1 coaché = 1 programme de 12 semaines. Livio ajuste quand il veut,
     à partir de la semaine qu'il choisit. Une séance = échauffement, exercices
     (seuls ou en superset), mobilité de fin. */
  const PHN = ['Découvrir', 'Répéter', 'Progresser'];
  const ph3 = (reps, tempo, load) => [0, 1, 2].map(() => ({ reps, tempo, load }));
  const row = (n, sets, reps, tempo, load, rest = '90 s', x = {}) => ({ n, sets, ph: ph3(reps, tempo, load), rest, note: '', link: false, links: [], ...x });
  const seance = (k, name, rows) => ({ k, name, rows, warm: 'Mon warm-up en 6 mouvements · 8 min', mob: 'Pigeon, suspension passive, respiration · 6 min' });
  const baseProg = () => ({ weeks: 12, rule: 0, S: [
    seance('A', 'Tirer, pousser, squat', [row('Traction australienne', 3, '8 à 10', '4-4', 'Poids du corps'), row('Pompes', 3, '10 à 12', '3-3', 'Poids du corps'), row('Squat gobelet', 3, '10 à 12', '4-4', '14 kg', '2 min'), row('Soulevé de terre roumain', 3, '10 à 12', '3-3', '2 × 8 kg', '2 min', { links: ['Leçon · La tension avant la charge'] })]),
    seance('B', 'Rowing, dips, fente', [row('Rowing haltère', 3, '10 à 12', '3-3', '12 kg', '90 s', { link: true }), row('Dips', 3, '6 à 8', '3-3', 'Poids du corps'), row('Fente bulgare', 3, '8 à 10', '3-3', 'Poids du corps', '90 s', { note: 'Pied arrière sur une chaise, pas plus haut.' }), row('Planche', 3, '30 s', '·', 'Poids du corps', '60 s')]),
    seance('C', 'Force : traction et charnière', [row('Traction stricte', 3, '4 à 6', '3-3', 'Élastique', '2 min'), row('Développé militaire', 3, '8 à 10', '3-3', '2 × 10 kg'), row('Hip thrust', 3, '10 à 12', '2-2', '20 kg'), row('Hollow body', 3, '20 s', '·', 'Poids du corps', '60 s')]),
  ] });
  // Chaque coaché part de la même trame, puis Livio l'a déjà personnalisée
  const PG = Object.fromEntries(people.map((p) => [p.id, baseProg()]));
  PG.camille.S[2].rows[0] = row('Traction stricte', 3, '2 à 3', '3-3', 'Sans élastique', '2 min', { note: 'Ta 1re sans élastique : on garde 2 répétitions propres.' });
  PG.karim.S[0].rows[1] = row('Pompes sur poignées', 3, '10 à 12', '4-4', 'Poids du corps', '90 s', { note: 'Épaule : tu t’arrêtes si la gêne dépasse 3 sur 10.' });
  PG.karim.S[0].rows.push(row('Rotation externe à l’élastique', 2, '15', '2-2', 'Élastique léger', '45 s'));
  PG.julien.S.forEach((s) => s.rows.forEach((r) => (r.sets = 2)));
  PG.julien.S[0].rows[0].note = 'Semaine de reprise : 2 séries, on retrouve le rythme.';
  Object.assign(PG.thomas.S[0].rows[3], { note: 'Ta 1re fois : 2 haltères de 8 kg, pas plus. On apprend le geste.' });
  PG.karim.S[0].rows[2].up = '+2 kg';
  PG.camille.S[1].rows[0].up = '+1 répétition par série';
  PG.lea.S.pop();
  PG.lea.S[0].rows[2] = row('Squat gobelet', 3, '10', '4-4', 'Kettlebell 8 kg', '2 min', { note: 'Descends jusqu’à ce que tes cuisses soient parallèles au sol.' });
  PG.lea.rule = 1;
  const EQ = { camille: 'Salle de sport, gardes de nuit', thomas: 'Maison : barre de traction, 2 haltères de 8 kg', julien: 'Maison : élastiques, haltères de 12 kg', karim: 'Salle de sport', lea: 'Maison : kettlebell de 8 kg, une chaise' };
  const RULES = [
    ['Double progression', 'Quand toutes les séries touchent le haut de la fourchette, l’appli propose la charge au-dessus.'],
    ['Répétitions seulement', '+1 répétition par série chaque semaine, même charge.'],
    ['Tempo plus lent', 'Même charge, 1 seconde de plus à la descente.'],
  ];
  // Qui a déjà fait quoi : sert à repérer les exercices nouveaux pour un coaché
  const ALL5 = ['camille', 'thomas', 'julien', 'karim', 'lea'];
  const DONE_BY = {
    'Traction australienne': ALL5, Pompes: ALL5, 'Squat gobelet': ALL5, 'Soulevé de terre roumain': ['camille', 'julien', 'karim'],
    'Rowing haltère': ALL5, Dips: ['camille', 'thomas', 'julien', 'karim'], 'Fente bulgare': ALL5, Planche: ALL5,
    'Traction stricte': ['camille', 'karim'], 'Développé militaire': ALL5, 'Hip thrust': ALL5, 'Hollow body': ALL5,
  };
  let progP = 'karim', progS = 0, progPh = null, progMenu = -1;
  const isNewFor = (n, pid) => !(DONE_BY[n] || []).includes(pid);
  function rowHtml(r, i, rows, pid) {
    const e = LIB.find((x) => x.n === r.n), v = r.ph[0];
    const menu = progMenu === i ? `<div class="pmenu">
        <button data-act="edit">Modifier l’exercice</button><button data-act="video">${e && e.v ? 'Remplacer ma vidéo' : 'Ajouter ma vidéo'}</button>
        ${i < rows.length - 1 ? `<button data-act="link">${r.link ? 'Délier du suivant' : 'Lier au suivant (superset)'}</button>` : ''}
        <button data-act="lnk">Ajouter un lien</button><button data-act="note">${r.note ? 'Modifier la note' : 'Ajouter une note'}</button>
        <button data-act="swap">Remplacer l’exercice</button><button data-act="dup">Dupliquer</button><button data-act="rm" class="dng">Retirer de la séance</button></div>` : '';
    return `<div class="prow" data-r="${i}"><span class="ord">${i + 1}</span>
      <span class="tt"><b>${esc(r.n)}</b><small>${e ? e.f : 'Hors bibliothèque'}${e && e.v ? ' · ta vidéo' : ` · <button class="lnk tofilm" data-film="${esc(r.n)}">ta vidéo manque · la filmer</button>`}${isNewFor(r.n, pid) ? ' · <em class="nwx">nouveau : démo d’office</em>' : ''}${r.up ? ` · <em class="upx">${byId[pid].name} a validé ${esc(r.up)} pour la prochaine fois</em>` : ''}</small></span>
      <span class="pm"><button data-mv="-1" aria-label="Monter">↑</button><button data-mv="1" aria-label="Descendre">↓</button><button data-menu aria-label="Plus d’actions">⋯</button></span>${menu}
      <span class="pf"><label>Séries<input data-k="sets" value="${r.sets}" inputmode="numeric"></label><label>Répétitions<input data-p="reps" value="${esc(v.reps)}"></label><label>Tempo<input data-p="tempo" value="${esc(v.tempo)}"></label><label>Charge<input data-p="load" value="${esc(v.load)}"></label><label>Repos<input data-k="rest" value="${esc(r.rest)}"></label></span>
      ${r.note || r.noteOpen ? `<label class="pnote">Note pour ${byId[pid].name}<input data-k="note" value="${esc(r.note)}" placeholder="Ex. Pied arrière sur une chaise."></label>` : ''}
      ${r.links.length ? `<span class="plinks">${r.links.map((l, j) => `<span class="plk">${ico.play}${esc(l)}<button data-unlink="${j}" aria-label="Retirer le lien">×</button></span>`).join('')}</span>` : ''}</div>`;
  }
  function coachProg() {
    const p = byId[progP], pr = PG[progP];
    if (!pr.S[progS]) progS = 0;
    if (progPh == null || progPh < p.week) progPh = p.week; // semaine à partir de laquelle Livio modifie
    const s = pr.S[progS], rows = s.rows;
    // Regroupe les exercices liés en superset
    let body = '', i = 0;
    while (i < rows.length) {
      if (rows[i].link && i < rows.length - 1) {
        let j = i; const grp = [];
        while (j < rows.length && (j === i || rows[j - 1].link)) { grp.push(rowHtml(rows[j], j, rows, progP)); j++; }
        body += `<div class="sset"><span class="ssl">Superset · enchaîne sans pause, puis repos</span>${grp.join('')}</div>`; i = j;
      } else { body += rowHtml(rows[i], i, rows, progP); i++; }
    }
    return `
      <div class="card pgh"><div class="pgt"><div><span class="lbl">Programme de ${p.name}</span><b>Semaine ${p.week} sur ${pr.weeks} · ${pr.S.length} séances par semaine</b></div>
          <button class="btn sm" id="pgCopy">Reprendre d’un autre coaché</button></div>
        <div class="wk12">${Array.from({ length: pr.weeks }, (_, k) => k + 1).map((w) => `<button data-wk="${w}" class="${w < p.week ? 'past' : ''}${w === p.week ? ' now' : ''}${w === progPh ? ' on' : ''}" ${w < p.week ? 'disabled' : ''} aria-label="Semaine ${w}">${w}</button>`).join('')}<button id="addW" class="addw" aria-label="Ajouter 4 semaines">+4</button></div>
        <p class="wkl">${progPh === p.week ? `Tes changements comptent <b>dès cette semaine</b>.` : `Tes changements comptent <b>à partir de la semaine ${progPh}</b>. Avant, rien ne bouge.`}</p>
        <div class="rulel"><span class="lbl">Progression</span><div class="quick rules">${RULES.map(([t], k) => `<button data-rule="${k}" class="${pr.rule === k ? 'on' : ''}">${t}</button>`).join('')}</div></div>
        <p class="muted sm">${RULES[pr.rule][1]}</p></div>
      <div class="pgx">
        <nav class="lnav sm">${pr.S.map((x, k) => `<button data-ps="${k}" class="${k === progS ? 'on' : ''}">Séance ${x.k}</button>`).join('')}<button id="addS" aria-label="Ajouter une séance">+</button></nav>
        <div class="sname"><input id="sName" value="${esc(s.name)}" aria-label="Nom de la séance"><button class="lnk" id="rmS">Supprimer la séance</button></div>
        <button class="pbl" data-blk="warm"><b>Échauffement</b><span>${esc(s.warm)}</span><em>Modifier</em></button>
        <div class="prows">${body || '<p class="muted sm">Séance vide. Ajoute ton premier exercice.</p>'}</div>
        <div class="addbar"><button class="addrow" id="addRow">+ Ajouter un exercice</button><button class="addrow" id="newEx">+ Créer un exercice</button></div>
        <button class="pbl" data-blk="mob"><b>Mobilité de fin</b><span>${esc(s.mob)}</span><em>Modifier</em></button>
        <button class="btn dark" id="pgSave">Enregistrer pour ${p.name}</button>
      </div>`;
  }
  function pickEx(title, cb) {
    const { el, close } = modal(`<header class="cmp-h"><div><small>${esc(title)}</small><b>Choisis un exercice</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="exq"><input id="exQ" type="search" placeholder="Chercher dans ta bibliothèque"><button class="btn sm dark" id="exCreate">+ Créer un exercice</button></div>
      <div class="exlist">${FAM.map((fm) => `<div><span class="lbl">${fm}</span>${LIB.filter((x) => x.f === fm).map((x) => `<button data-add="${x.id}" data-n="${esc(x.n.toLowerCase())}"><b>${esc(x.n)}</b><small>${x.v ? 'ta vidéo' : 'vidéo à filmer'}</small></button>`).join('')}</div>`).join('')}</div>`);
    $('#exQ', el).oninput = (e) => { const q = e.target.value.toLowerCase(); $$('[data-add]', el).forEach((b) => (b.hidden = !b.dataset.n.includes(q))); };
    $$('[data-add]', el).forEach((b) => (b.onclick = () => { close(); cb(LIB.find((x) => x.id === b.dataset.add)); }));
    $('#exCreate', el).onclick = () => { close(); setTimeout(() => openAdd(null, cb), 320); };
  }
  const libOrNew = (n) => LIB.find((x) => x.n === n) || (() => { const e = { id: 'e' + Date.now(), n, f: 'Mobilité', v: false }; LIB.push(e); return e; })();
  function bindProg() {
    const p = byId[progP], pr = PG[progP], s = pr.S[progS], rows = s.rows;
    $('#sName').oninput = (e) => (s.name = e.target.value);
    $$('[data-ps]').forEach((b) => (b.onclick = () => { progS = +b.dataset.ps; progMenu = -1; renderCoach(); }));
    $$('[data-wk]').forEach((b) => (b.onclick = () => { progPh = +b.dataset.wk; renderCoach(); }));
    $('#addW').onclick = () => { pr.weeks += 4; renderCoach(); toast(`Le programme de ${p.name} passe à ${pr.weeks} semaines.`); };
    $('#addS').onclick = () => { pr.S.push(seance(String.fromCharCode(65 + pr.S.length), 'Nouvelle séance', [])); p.plan = pr.S.length; progS = pr.S.length - 1; renderCoach(); toast(`${p.name} passe à ${pr.S.length} séances par semaine.`); };
    $('#rmS').onclick = () => { if (pr.S.length < 2) { toast('Garde au moins 1 séance.'); return; } pr.S.splice(progS, 1); pr.S.forEach((x, k) => (x.k = String.fromCharCode(65 + k))); p.plan = pr.S.length; progS = 0; renderCoach(); toast(`Séance supprimée. ${p.name} passe à ${pr.S.length} séances par semaine.`); };
    $$('.prow').forEach((el) => {
      const i = +el.dataset.r, r = rows[i];
      $$('input[data-k]', el).forEach((inp) => (inp.oninput = () => (r[inp.dataset.k] = inp.value)));
      $$('input[data-p]', el).forEach((inp) => (inp.oninput = () => (r.ph[0][inp.dataset.p] = inp.value)));
      $$('[data-mv]', el).forEach((b) => (b.onclick = () => { const j = i + +b.dataset.mv; if (j < 0 || j >= rows.length) return; [rows[i], rows[j]] = [rows[j], rows[i]]; progMenu = -1; renderCoach(); }));
      $('[data-menu]', el).onclick = () => { progMenu = progMenu === i ? -1 : i; renderCoach(); };
      $$('[data-unlink]', el).forEach((b) => (b.onclick = () => { r.links.splice(+b.dataset.unlink, 1); renderCoach(); }));
      $$('[data-act]', el).forEach((b) => (b.onclick = () => {
        const a = b.dataset.act; progMenu = -1;
        if (a === 'edit' || a === 'video') { openAdd(libOrNew(r.n), (x) => { r.n = x.n; renderCoach(); }); renderCoach(); return; }
        if (a === 'link') toast(r.link ? 'Superset défait.' : `${r.n} et l’exercice suivant forment un superset.`), (r.link = !r.link);
        if (a === 'note') r.noteOpen = true;
        if (a === 'dup') rows.splice(i + 1, 0, { ...JSON.parse(JSON.stringify(r)), link: false });
        if (a === 'rm') { rows.splice(i, 1); toast(`${r.n} retiré de la séance.`); }
        if (a === 'swap') { renderCoach(); pickEx(`Remplacer ${r.n}`, (x) => { r.n = x.n; renderCoach(); toast(`${x.n} remplace l’exercice. Séries et charges gardées.`); }); return; }
        if (a === 'lnk') { renderCoach(); openLink(r); return; }
        renderCoach();
        if (a === 'note') { const n = $(`.prow[data-r="${i}"] .pnote input`); if (n) n.focus(); }
      }));
    });
    const add = (x) => { rows.push(row(x.n, 3, '8 à 10', '3-3', 'À définir')); renderCoach(); toast(`${x.n} ajouté à la séance ${s.k} de ${p.name}.`); };
    $('#addRow').onclick = () => pickEx(`Séance ${s.k} · ${p.name}`, add);
    $('#newEx').onclick = () => openAdd(null, add);
    $$('[data-blk]').forEach((b) => (b.onclick = () => openBlock(s, b.dataset.blk)));
    $$('[data-rule]').forEach((b) => (b.onclick = () => { pr.rule = +b.dataset.rule; renderCoach(); }));
    $$('.prow [data-film]').forEach((b) => (b.onclick = () => openAdd(libOrNew(b.dataset.film), () => renderCoach())));
    $('#pgCopy').onclick = openCopy;
    $$('#coach [data-ft]').forEach((b) => (b.onclick = () => { fTab = b.dataset.ft; renderCoach(); }));
    $('#pgSave').onclick = () => toast(progPh === p.week ? `Enregistré. ${p.name} voit le changement à sa prochaine séance.` : `Enregistré. ${p.name} l’aura en semaine ${progPh}.`);
  }
  function openCopy() {
    const p = byId[progP];
    const { el, close } = modal(`<header class="cmp-h"><div><small>Programme de ${p.name}</small><b>Reprendre d’un autre coaché</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="addf"><div class="stp"><span>1</span><div><b>De qui</b><div class="fams sm">${people.filter((x) => x.id !== progP).map((x) => `<button data-cf="${x.id}">${x.name}</button>`).join('')}</div></div></div>
        <div class="stp"><span>2</span><div><b>Quoi</b><div class="fams sm" id="cpW"><button data-cw="all" class="on">Tout le programme</button></div></div></div>
        <p class="muted sm">Tu ajustes ensuite pour ${p.name}. Ses notes et ses charges actuelles sont remplacées.</p>
        <button class="btn dark wide" id="cpSave">Reprendre</button></div>`);
    let from = null, what = 'all';
    const bindW = () => $$('[data-cw]', el).forEach((b) => (b.onclick = () => { what = b.dataset.cw; $$('[data-cw]', el).forEach((x) => x.classList.toggle('on', x === b)); }));
    $$('[data-cf]', el).forEach((b) => (b.onclick = () => {
      from = b.dataset.cf; what = 'all'; $$('[data-cf]', el).forEach((x) => x.classList.toggle('on', x === b));
      $('#cpW', el).innerHTML = `<button data-cw="all" class="on">Tout le programme</button>${PG[from].S.map((x, k) => `<button data-cw="${k}">Séance ${x.k} seulement</button>`).join('')}`; bindW();
    }));
    bindW();
    $('#cpSave', el).onclick = () => {
      if (!from) { toast('Choisis un coaché.'); return; }
      const src = JSON.parse(JSON.stringify(PG[from]));
      if (what === 'all') { PG[progP] = src; byId[progP].plan = src.S.length; progS = 0; }
      else { const sc = src.S[+what]; sc.k = PG[progP].S[progS].k; PG[progP].S[progS] = sc; }
      close(); renderCoach(); toast(`Repris de ${byId[from].name}. Ajuste pour ${p.name}.`);
    };
  }
  function openLink(r) {
    const les = SCHOOL.flatMap((m) => m.L.map((l) => l[0]));
    const { el, close } = modal(`<header class="cmp-h"><div><small>${esc(r.n)}</small><b>Ajouter un lien</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="addf"><div class="stp"><span>1</span><div><b>Une leçon de ton école</b><div class="fams sm">${les.map((l, k) => `<button data-les="${k}">${esc(l)}</button>`).join('')}</div></div></div>
        <div class="stp"><span>2</span><div><b>Ou un lien web</b><input id="lkU" placeholder="https://…"><input id="lkT" placeholder="Titre affiché au coaché"></div></div>
        <button class="btn dark wide" id="lkSave">Ajouter le lien</button></div>`);
    let pick = null;
    $$('[data-les]', el).forEach((b) => (b.onclick = () => { pick = les[+b.dataset.les]; $$('[data-les]', el).forEach((x) => x.classList.toggle('on', x === b)); }));
    $('#lkSave', el).onclick = () => {
      const u = $('#lkU', el).value.trim(), t = $('#lkT', el).value.trim();
      const l = pick ? 'Leçon · ' + pick : u ? (t || u) : null;
      if (!l) { toast('Choisis une leçon ou colle un lien.'); return; }
      r.links.push(l); close(); renderCoach(); toast('Lien ajouté. Le coaché le voit sous l’exercice.');
    };
  }
  function openBlock(s, k) {
    const moves = k === 'warm' ? session.blocks[0].moves : session.blocks[session.blocks.length - 1].moves;
    const { el, close } = modal(`<header class="cmp-h"><div><small>Séance ${s.k} · ${byId[progP].name}</small><b>${k === 'warm' ? 'Échauffement' : 'Mobilité de fin'}</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="addf"><div class="mvl">${moves.map(([a, c]) => `<div class="mv2"><input value="${esc(a)}"><input value="${esc(c)}"><button aria-label="Retirer">×</button></div>`).join('')}</div>
        <button class="lnk" id="mvAdd">+ Ajouter un mouvement</button>
        <label class="pnote">Durée totale<input id="mvD" value="${k === 'warm' ? '8 min' : '6 min'}"></label>
        <button class="btn dark wide" id="mvSave">Enregistrer</button></div>`);
    const bindX = () => $$('.mv2 button', el).forEach((b) => (b.onclick = () => b.parentNode.remove()));
    bindX();
    $('#mvAdd', el).onclick = () => { $('.mvl', el).insertAdjacentHTML('beforeend', '<div class="mv2"><input placeholder="Mouvement"><input placeholder="Durée ou répétitions"><button aria-label="Retirer">×</button></div>'); bindX(); };
    $('#mvSave', el).onclick = () => {
      const names = $$('.mv2', el).map((d) => $('input', d).value.trim()).filter(Boolean);
      s[k] = `${names.slice(0, 3).join(', ')}${names.length > 3 ? '…' : ''} · ${$('#mvD', el).value}`; close(); renderCoach();
    };
  }

  function coachPeople() {
    const p = byId[progP], pr = PG[progP], c = convos[progP];
    const ups = pr.S.flatMap((x) => x.rows.filter((r) => r.up).map((r) => [x.k, r]));
    const body = fTab === 'msg' ? coachMsg() : fTab === 'prog' ? coachProg() : `<div class="sv1">
        <section><h3>Ses 7 derniers jours</h3>${trkFull(p)}</section>
        <section><h3>Ce que ${p.name} dit</h3><p class="quote">« ${esc(p.quote)} »</p><div class="feel">${p.feel.map(([t, k]) => `<span class="chip ${k}">${esc(t)}</span>`).join('')}${p.win ? `<span class="chip win">★ ${esc(p.win)}</span>` : ''}</div></section>
        <section><h3>Ses assiettes de la semaine</h3>${MW[p.id] ? `<div class="mwp">${MW[p.id].map((k) => plate(k)).join('')}</div><p class="muted sm">${esc(MWS[p.id])}${mealSent[p.id] ? ` · ton retour : « ${esc(mealSent[p.id])} »` : ''}</p>` : '<p class="muted sm">Aucune photo cette semaine.</p>'}</section>
        <section><h3>En bref</h3><dl class="kv">
          <dt>Progressions validées</dt><dd>${ups.length ? ups.map(([k, r]) => `${esc(r.n)} : ${esc(r.up)} la prochaine fois`).join('<br>') : 'Aucune cette semaine'}</dd>
          <dt>Point du mois</dt><dd>${esc(p.ph.v)}${p.ph.d ? ' · ' + esc(p.ph.d) : ''}</dd>
          <dt>Matériel</dt><dd>${esc(EQ[p.id])}</dd></dl></section>
      </div>`;
    return `<nav class="pps">${people.map((x) => `<button data-pp="${x.id}" class="${x.id === progP ? 'on' : ''}"><i class="av sm" style="background:${x.col}">${x.name[0]}</i><span><b>${x.name}</b><small>Semaine ${x.week} sur 12</small></span>${x.sig || convos[x.id].unread ? '<em class="dot"></em>' : ''}</button>`).join('')}</nav>
      <div class="fh"><span class="av" style="background:${p.col}">${p.name[0]}</span><div class="tt"><h1>${p.name}</h1><small>${p.age} ans · ${esc(p.job)} · Semaine ${p.week} sur 12 · ${pr.S.length} séances par semaine</small></div>
        ${p.sig ? `<div class="sig ${p.sig.tone}"><b>${esc(p.sig.t)}</b>${esc(p.sig.d)}</div>` : ''}</div>
      <nav class="lnav sm ftab"><button data-ft="msg" class="${fTab === 'msg' ? 'on' : ''}">Échanges${c.unread ? ' <span class="nb">1</span>' : ''}</button><button data-ft="prog" class="${fTab === 'prog' ? 'on' : ''}">Programme</button><button data-ft="suivi" class="${fTab === 'suivi' ? 'on' : ''}">Suivi</button></nav>
      ${body}`;
  }
  function bindPeople() {
    $$('[data-pp]').forEach((b) => (b.onclick = () => { if (fTab === 'msg' && $('#mtx')) msgDraft[progP] = $('#mtx').value; progP = b.dataset.pp; progS = 0; progPh = null; progMenu = -1; renderCoach(); }));
    $$('#coach [data-ft]').forEach((b) => (b.onclick = () => { fTab = b.dataset.ft; renderCoach(); }));
    ({ msg: bindMsg, prog: bindProg, suivi: () => {} })[fTab]();
  }
  function coachContent() {
    return `<nav class="lnav sm ctab"><button data-ct="lib" class="${cTab === 'lib' ? 'on' : ''}">Bibliothèque</button><button data-ct="school" class="${cTab === 'school' ? 'on' : ''}">École</button></nav>
      ${cTab === 'lib' ? coachLib() : coachSchool()}`;
  }
  function bindContent() {
    $$('[data-ct]').forEach((b) => (b.onclick = () => { cTab = b.dataset.ct; renderCoach(); }));
    (cTab === 'lib' ? bindLib : bindSchool)();
  }
  function coachLib() {
    const nv = LIB.filter((e) => e.v).length;
    const list = LIB.filter((e) => (libFam === 'Tout' || e.f === libFam) && e.n.toLowerCase().includes(libQ.toLowerCase()));
    return `<section class="hello"><h1>Bibliothèque.</h1>
        <p>Plus de 800 exercices de départ, issus d’une base libre de droits. <b>${nv} ont déjà ta vidéo.</b> Les autres attendent la tienne.</p></section>
      <div class="libbar"><input id="libQ" type="search" placeholder="Chercher un exercice" value="${esc(libQ)}">
        <div class="fams">${['Tout', ...FAM].map((f) => `<button class="${f === libFam ? 'on' : ''}" data-fam="${f}">${f}</button>`).join('')}</div>
        <button class="btn dark" id="addEx">+ Ajouter un exercice</button></div>
      <div class="lib">${list.map((e) => `<button class="ex ${e.v ? '' : 'free'} ${e.isNew ? 'fresh' : ''}" data-ex="${e.id}">
        <span class="exv">${fig}${e.v ? '' : '<em>Photo de la base</em>'}</span>
        <b>${esc(e.n)}</b><small>${e.f}</small><span class="badge">${e.isNew ? 'Nouveau · ta vidéo' : e.v ? 'Ta vidéo' : 'À filmer'}</span></button>`).join('') || '<div class="empty"><b>Rien trouvé.</b>Ajoute-le en 1 minute.</div>'}</div>`;
  }
  function bindLib() {
    const q = $('#libQ'); q.oninput = () => { libQ = q.value; renderCoach(); const n = $('#libQ'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
    $$('[data-fam]').forEach((b) => (b.onclick = () => { libFam = b.dataset.fam; renderCoach(); }));
    $$('[data-ex]').forEach((b) => (b.onclick = () => openEx(LIB.find((e) => e.id === b.dataset.ex))));
    $('#addEx').onclick = () => openAdd();
  }
  function modal(html, cls = '') {
    const el = document.createElement('div'); el.className = 'cmp-ov'; el.id = 'mOv';
    el.innerHTML = `<div class="cmp m2 ${cls}">${html}</div>`; document.body.appendChild(el); document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => el.classList.add('on'));
    const close = () => { el.classList.remove('on'); document.body.style.overflow = ''; removeEventListener('keydown', esck); setTimeout(() => el.remove(), 300); };
    const esck = (e) => e.key === 'Escape' && close(); addEventListener('keydown', esck);
    el.onclick = (e) => e.target === el && close(); $$('.x', el).forEach((b) => (b.onclick = close));
    return { el, close };
  }
  function openEx(e) {
    const others = LIB.filter((x) => x.f === e.f && x.id !== e.id).map((x) => x.n);
    const { el, close } = modal(`<header class="cmp-h"><div><small>${e.f}</small><b>${esc(e.n)}</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="exd"><div class="pv ${e.v ? 'lv' : ''}"><div class="fig" data-a="1">${fig}</div><div class="ov"><span>${e.v ? 'Ta vidéo · 0:35' : 'Photo de la base libre'}</span></div></div>
        <div><span class="lbl">Les 3 consignes</span><ul class="cues">${cuesOf(e.n).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
          <span class="lbl">Les erreurs fréquentes</span><ul class="errs">${errsOf(e.n).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
          <span class="lbl">Alternatives</span><p class="alt">Plus facile : <b>${esc(others[0] || '·')}</b><br>Plus dur : <b>${esc(others[1] || '·')}</b></p>
          ${e.v ? `<p class="muted sm">Dans le programme de ${people.filter((p) => PG[p.id].S.some((x) => x.rows.some((r) => r.n === e.n))).length} coachés. Ils voient ta vidéo pendant la séance.</p><button class="btn wide" id="editEx">Modifier l’exercice</button>`
            : '<p class="muted sm">Texte et photo viennent de la base libre. Ta vidéo les remplacera.</p><button class="btn dark wide" id="filmEx">Filmer ma démo</button>'}
          <button class="btn wide" id="showEx" style="margin-top:8px">Montrer à un coaché en vidéo</button></div></div>`);
    const f = $('#filmEx', el) || $('#editEx', el); f.onclick = () => { close(); setTimeout(() => openAdd(e), 320); };
    $('#showEx', el).onclick = () => { close(); setTimeout(() => pickStudio('lib', { ex: e.id }), 320); };
  }
  function openAdd(base, cb) {
    const opts = LIB.map((x) => `<option>${esc(x.n)}</option>`).join('');
    const { el, close } = modal(`<header class="cmp-h"><div><small>Bibliothèque</small><b>${base ? (base.v ? 'Modifier · ' : 'Ta démo · ') + esc(base.n) : 'Créer un exercice'}</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="addf">
        <div class="stp"><span>1</span><div><b>Ta vidéo</b><p class="muted sm">30 secondes, de profil, au tempo que tu demandes.</p>
          <div class="acts"><button class="btn up" data-up="film">${ico.cam}${base && base.v ? 'Refilmer' : 'Filmer'}</button><button class="btn up" data-up="file">Importer une vidéo</button></div><div class="upz ${base && base.v ? 'on ok' : ''}"><i style="${base && base.v ? 'width:100%' : ''}"></i><span>${base && base.v ? 'Ta vidéo actuelle · 0:35' : ''}</span></div></div></div>
        <div class="stp"><span>2</span><div><b>Le nom et la famille</b><input id="exN" value="${base ? esc(base.n) : ''}" placeholder="Ex. Traction en pronation">
          <div class="fams sm">${FAM.map((f) => `<button class="${base && base.f === f ? 'on' : ''}" data-af="${f}">${f}</button>`).join('')}</div></div></div>
        <div class="stp"><span>3</span><div><b>Tes 3 consignes</b>${[0, 1, 2].map((i) => `<input class="cu" placeholder="Consigne ${i + 1}" value="${base ? esc(cuesOf(base.n)[i]) : ''}">`).join('')}</div></div>
        <div class="stp"><span>4</span><div><b>Les 3 erreurs fréquentes</b>${[0, 1, 2].map((i) => `<input class="cu" placeholder="Erreur ${i + 1}" value="${base ? esc(errsOf(base.n)[i]) : ''}">`).join('')}</div></div>
        <div class="stp"><span>5</span><div><b>Les alternatives</b><label>Plus facile<select>${opts}</select></label><label>Plus dur<select>${opts}</select></label></div></div>
        <button class="btn dark wide" id="saveEx">${base && base.v ? 'Enregistrer les changements' : 'Enregistrer dans la bibliothèque'}</button></div>`);
    let fam = base ? base.f : null, vid = !!(base && base.v);
    $$('[data-af]', el).forEach((b) => (b.onclick = () => { fam = b.dataset.af; $$('[data-af]', el).forEach((x) => x.classList.toggle('on', x === b)); }));
    $$('[data-up]', el).forEach((b) => (b.onclick = () => {
      const z = $('.upz', el); z.classList.add('on'); $('span', z).textContent = 'Envoi…'; requestAnimationFrame(() => ($('i', z).style.width = '100%'));
      setTimeout(() => { vid = true; $('span', z).textContent = 'Vidéo prête · 0:32'; z.classList.add('ok'); }, 1500);
    }));
    $('#saveEx', el).onclick = () => {
      const n = $('#exN', el).value.trim();
      if (!n || !fam) { toast('Donne un nom et une famille.'); return; }
      if (!vid) { toast('Ajoute ta vidéo d’abord.'); return; }
      const cu = $$('.cu', el).map((x) => x.value.trim());
      const was = base && base.v, e = base || { id: 'e' + Date.now() };
      Object.assign(e, { n, f: fam, v: true, isNew: true }); if (!base) LIB.unshift(e);
      CUES[n] = cu.slice(0, 3).map((x, i) => x || cuesOf(n)[i]); ERRS2[n] = cu.slice(3, 6).map((x, i) => x || errsOf(n)[i]);
      libFam = 'Tout'; libQ = ''; close();
      if (cb) cb(e); else renderCoach();
      toast(was ? `${n} est à jour pour tous tes coachés.` : `${n} est dans ta bibliothèque.`);
    };
  }

  function coachSchool() {
    return `<section class="hello"><h1>École.</h1>
        <p>Ce que tu transmets, une fois pour toutes. Chaque coaché reçoit <b>1 leçon courte par semaine</b>, au bon moment de son programme.</p></section>
      ${SCHOOL.map((m) => `<section class="mod"><div class="h2"><h2>${esc(m.t)}</h2><span>${esc(m.d)}</span></div>
        <div class="lessons">${m.L.map(([t, d], i) => { const n = seen[m.id + '-' + i]; return `<div class="les"><span class="lv-ico">${ico.play}</span><span class="tt"><b>${esc(t)}</b><small>Vidéo · ${d}</small></span>
          <span class="seen"><span class="dots">${people.map((_, j) => `<i class="${j < n ? 'on' : ''}"></i>`).join('')}</span>${n} sur 5 l’ont vue</span></div>`; }).join('')}
          <button class="addles" data-addles="${m.id}">+ Ajouter une leçon</button></div></section>`).join('')}`;
  }
  function bindSchool() {
    $$('[data-addles]').forEach((b) => (b.onclick = () => {
      const m = SCHOOL.find((x) => x.id === b.dataset.addles);
      const { el, close } = modal(`<header class="cmp-h"><div><small>${esc(m.t)}</small><b>Nouvelle leçon</b></div><button class="x" aria-label="Fermer">×</button></header>
        <div class="addf"><div class="stp"><span>1</span><div><b>Ta vidéo</b><p class="muted sm">2 à 5 minutes, face caméra. Comme un message à tes coachés.</p>
          <div class="acts"><button class="btn up" data-up>${ico.cam}Filmer</button><button class="btn up" data-up>Importer</button></div><div class="upz"><i></i><span></span></div></div></div>
        <div class="stp"><span>2</span><div><b>Le titre</b><input id="lt" placeholder="Ex. Pourquoi je dis non aux compléments"></div></div>
        <div class="stp"><span>3</span><div><b>Les 3 choses à retenir</b>${[1, 2, 3].map((i) => `<input placeholder="À retenir ${i}">`).join('')}</div></div>
        <div class="stp"><span>4</span><div><b>Quand l’envoyer</b><div class="fams sm"><button class="on">Semaine 1</button><button>Semaine 4</button><button>Semaine 8</button><button>Tout de suite</button></div></div></div>
        <button class="btn dark wide" id="saveL">Ajouter à l’école</button></div>`);
      $$('.fams button', el).forEach((x) => (x.onclick = () => $$('.fams button', el).forEach((y) => y.classList.toggle('on', y === x))));
      $$('[data-up]', el).forEach((x) => (x.onclick = () => { const z = $('.upz', el); z.classList.add('on'); requestAnimationFrame(() => ($('i', z).style.width = '100%')); $('span', z).textContent = 'Envoi…'; setTimeout(() => { z.classList.add('ok'); $('span', z).textContent = 'Vidéo prête · 3:12'; }, 1500); }));
      $('#saveL', el).onclick = () => { const t = $('#lt', el).value.trim(); if (!t) { toast('Donne un titre à ta leçon.'); return; } m.L.push([t, '3 min', ['', '', ''], '']); seen[m.id + '-' + (m.L.length - 1)] = 0; close(); renderCoach(); toast('Leçon ajoutée à l’école.'); };
    }));
  }

  /* ---------- Point du mois, côté Livio ---------- */
  function openPoint(x) {
    const p = byId[x.who]; let pose = 'Face';
    const { el, close } = modal(`<header class="cmp-h"><div><small>Point du mois · ${x.w}</small><b>${p.name}</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="cmp-b"><section>
        <div class="poses">${['Face', 'Profil', 'Dos'].map((q) => `<button class="${q === pose ? 'on' : ''}" data-pose="${q}">${q}</button>`).join('')}</div>
        <div class="pair ph2" id="phs"></div>
        <table class="mes"><tr><th></th><th>${x.from.w}</th><th>${x.w}</th><th>Écart</th></tr>
          ${MES.map(([l, u], i) => `<tr><td>${l}</td><td>${num(x.from.m[i])} ${u}</td><td>${num(x.to.m[i])} ${u}</td><td class="dl">${delta(x.from.m[i], x.to.m[i])}</td></tr>`).join('')}</table>
      </section>
      <aside class="side" id="pside"><h3>Ton retour</h3><p class="hint">${p.name} : « ${esc(x.note)} »</p>
        <div class="quick tips">${['Belle évolution', 'C’est du muscle', 'Le miroir parle', 'On garde le cap'].map((t) => `<button>${t}</button>`).join('')}</div>
        <textarea id="ptxt">${x.who === 'karim' ? '+2,2 kg et un tour de taille identique : c’est du muscle. Les bras +2,5 cm. Oui, tu es plus large des épaules.' : ''}</textarea>
        <button class="btn dark wide" id="psend">Envoyer à ${p.name}</button></aside></div>`, 'pt');
    const draw = () => { $('#phs', el).innerHTML = [[x.from.w, x.k[0]], [x.w, x.k[1]]].map(([w, k], i) => `<div class="photo ${i ? 'now' : ''}">${body(pose, k)}<span>${w}</span></div>`).join(''); };
    draw();
    $$('[data-pose]', el).forEach((b) => (b.onclick = () => { pose = b.dataset.pose; $$('[data-pose]', el).forEach((y) => y.classList.toggle('on', y === b)); draw(); }));
    $$('.tips button', el).forEach((b) => (b.onclick = () => { const t = $('#ptxt', el); t.value = (t.value ? t.value.trim() + ' ' : '') + b.textContent + '.'; }));
    $('#psend', el).onclick = () => {
      const msg = `Hey ${p.name} ! J’ai regardé ton point du mois, mon retour est dans l’appli : https://liviohans.com/c/${p.id}-point`;
      $('#pside', el).innerHTML = `<div class="okc">${ico.check}</div><h3>C’est dans l’appli de ${p.name}.</h3>
        <div class="wa-prev"><small>Message WhatsApp prêt</small><p>${esc(msg)}</p></div>
        <a class="btn dark wide wa2" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ico.wa}Prévenir ${p.name} sur WhatsApp</a>
        <button class="lnk x" style="margin-top:12px">Fermer</button>`;
      x.done = true; answered.unshift(`Point du mois · ${p.name}`);
      $$('.x', el).forEach((b) => (b.onclick = () => { close(); renderCoach(); }));
      if (x.who === 'thomas') thomasPoint.reply = $('#ptxt', el) ? '' : 'Livio a regardé ton point.';
    };
  }

  /* ---------- Vue coaché ---------- */
  let screen = 'today';
  const SCREENS = () => ({ today: cToday, session: cSession, feedback: cFeedback, fin: cFin, meals: cMeals, progress: cProgress, point: cPoint, learn: cLearn, lesson: cLesson, demo: cDemo });
  const TABS = [['today', 'Aujourd’hui', '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>'], ['meals', 'Assiettes', '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.5"/>'],
    ['progress', 'Progrès', '<path d="M4 18h3v-6H4zm6.5 0h3V8h-3zM17 18h3V4h-3z"/>'], ['learn', 'Apprendre', '<path d="M12 4 2 9l10 5 8-4v6h2V9zM6 13v4l6 3 6-3v-4l-6 3z"/>']];
  const tabbar = () => TABS.map(([k, l, svg]) => `<button class="${screen === k ? 'on' : ''}" data-go="${k}"><svg viewBox="0 0 24 24">${svg}</svg>${l}</button>`).join('');
  function renderClient() {
    const body = SCREENS()[screen]();
    const tabs = TABS.some(([k]) => k === screen);
    $('#client').innerHTML = `<div class="stagec">
      <div class="aside-note"><h2>Ce que voit Thomas sur son téléphone.</h2>
        <p>4 onglets, une seule chose à faire à la fois.</p>
        <ul><li><b>Aujourd’hui</b> : la séance, le dernier mot de Livio.</li><li><b>Assiettes</b> : une photo, Livio répond.</li><li><b>Progrès</b> : le point du mois, photos, poids, mesures.</li><li><b>Apprendre</b> : l’école de Livio, 1 leçon par semaine.</li></ul></div>
      <div class="phone ${tabs ? 'has-tabs' : ''}"><div class="notch"></div><div class="scr slide" id="scr">${body}</div>${tabs ? `<nav class="tabs">${tabbar()}</nav>` : ''}</div></div>`;
    bindClient();
  }

  function cToday() {
    const days = [['L', 's', 'A'], ['M', 'r'], ['M', 's', 'B'], ['J', 'r'], ['V', 's', 'C'], ['S', 'b', '+'], ['D', 'r']];
    const week = days.map(([d, k, l], i) => `<div class="day ${i === 0 ? 'today' : ''}">${d}<i class="${k}${i === 0 && st.seanceDone ? ' done' : ''}">${k === 'r' ? '' : l}</i></div>`).join('');
    const sess = st.seanceDone
      ? `<div class="card sess"><span class="lbl">Aujourd’hui</span><h2>Séance A faite.</h2><p class="muted">Prochaine séance mercredi : Séance B. Samedi, une séance bonus de mobilité, si tu as envie.</p></div>`
      : `<div class="card sess"><span class="lbl">Aujourd’hui</span><h2>${session.name}</h2>
          <div class="blocks"><div>Échauffement et mobilité <span>8 min</span></div><div>4 exercices de base <span>35 min</span></div><div>Mobilité de fin <span>6 min</span></div></div>
          <button class="btn dark wide" data-go="session">Commencer la séance</button></div>`;
    const SL = [['Moins de 6 h', 5.5], ['6 à 7 h', 6.5], ['7 à 8 h', 7.5], ['Plus de 8 h', 8.5]];
    const night = st.sleep ? `<div class="card nuit ok"><span class="lbl">Ta nuit</span><p>${st.sleep}, c’est noté. Belle journée.</p></div>`
      : `<div class="card nuit"><span class="lbl">Ta nuit, en 1 appui</span><div class="nuitb">${SL.map(([t, h]) => `<button data-sl="${h}">${t}</button>`).join('')}</div>
        <p class="muted sm">Livio regarde ta moyenne sur la semaine, jamais une nuit seule.</p></div>`;
    return `<div class="c-hi"><small>Semaine 3 sur 12</small><h1>Salut Thomas.</h1></div>
      ${night}
      <div class="week">${week}</div>
      ${sess}
      ${lastWord.video ? `<div class="card"><span class="lbl">Nouveau · Le retour vidéo de Livio</span>
        <div class="lvvid"><div class="mini"><span>${esc(lastWord.video.a)}</span>${fig}</div><div class="mini"><span>${esc(lastWord.video.b)}</span>${fig}</div>
          <img src="/livio/img/livio.jpg" alt=""><em>${ico.play}</em><small>${lastWord.dur}</small></div>
        <p class="lv-txt">« ${esc(lastWord.txt)} »</p></div>` : ''}
      <div class="card" ${lastWord.video ? 'hidden' : ''}><span class="lbl">${lastWord.fresh ? 'Nouveau · ' : ''}Le dernier mot de Livio</span>
        <div class="voice"><img src="/livio/img/livio.jpg" alt=""><button class="play" aria-label="Écouter">${ico.play}</button><div class="wave">${waves(22)}</div><span class="t">${lastWord.dur}</span></div>
        <p class="lv-txt">« ${esc(lastWord.txt)} »</p></div>
      ${(() => { const [mid, li] = WEEK_LESSON, m = SCHOOL.find((x) => x.id === mid), l = m.L[li]; const k = mid + '-' + li;
        return tSeen.has(k) ? '' : `<button class="card lesw" data-lesson="${k}"><span class="lbl">La leçon de la semaine</span><span class="lesrow"><span class="lv-ico">${ico.play}</span><span class="tt"><b>${esc(l[0])}</b><small>${esc(m.t)} · ${l[1]}</small></span></span></button>`; })()}`;
  }

  function cMeals() {
    return `<div class="c-hi"><small>Pas de calories, pas de pesée</small><h1>Tes assiettes.</h1></div>
      <p class="muted intro2">Une photo par repas, si tu veux. Le dimanche, Livio te fait un retour sur ta semaine : les couleurs, les fibres, le fait maison.</p>
      <div class="card wk"><span class="lbl">Le retour de Livio sur ta semaine</span><p class="lvr"><img src="/livio/img/livio.jpg" alt="">${esc(thomasWeek || 'Belle semaine : 9 repas sur 11 faits maison. Pour la suivante, un légume de plus le midi.')}</p><small class="muted">${thomasWeek ? 'À l’instant' : 'Dimanche dernier'}</small></div>
      <button class="btn dark wide" id="snap">${ico.cam}Prendre mon assiette en photo</button>
      <div class="meals">${thomasMeals.map((m) => `<div class="meal">${plate(m.pl)}<div><small>${esc(m.day)} · ${esc(m.meal)}</small><b>${esc(m.desc)}</b>
        </div></div>`).join('')}</div>`;
  }

  function cProgress() {
    const last = thomasPoint || null, pose = st.pose || 'Face';
    const ph = [[thomasStart.w, 1], last ? ['Aujourd’hui', 0.95] : null].map((x, i) => x ? `<div class="photo ${i ? 'now' : ''}">${body(pose, x[1])}<span>${x[0]}</span></div>` : `<div class="photo empty2"><span>Semaine 5</span><p>Ton prochain point</p></div>`).join('');
    return `<div class="c-hi"><small>Semaine 3 sur 12</small><h1>Tes progrès.</h1></div>
      <div class="card"><span class="lbl">Le point du mois</span>
        ${last ? '<p><b>Envoyé à Livio aujourd’hui.</b> Il te répond sous 48 h.</p>' : `<p><b>Prochain : lundi 14 décembre.</b> 3 photos, ton poids et 5 mesures. 5 minutes.</p><button class="btn dark wide" data-go="point" style="margin-top:12px">Le faire maintenant</button>`}</div>
      <div class="card"><span class="lbl">Dans le miroir</span>
        <div class="poses sm">${['Face', 'Profil', 'Dos'].map((q) => `<button class="${q === pose ? 'on' : ''}" data-cpose="${q}">${q}</button>`).join('')}</div>
        <div class="pair ph2">${ph}</div></div>
      <div class="card"><span class="lbl">Tes mesures</span>
        <table class="mes sm"><tr><th></th><th>Départ</th>${last ? '<th>Auj.</th><th>Écart</th>' : ''}</tr>
          ${MES.map(([l, u], i) => `<tr><td>${l}</td><td>${num(thomasStart.m[i])} ${u}</td>${last ? `<td>${num(last.m[i])}</td><td class="dl">${delta(thomasStart.m[i], last.m[i])}</td>` : ''}</tr>`).join('')}</table>
        <p class="muted sm" style="margin-top:10px">Le poids bouge avec l’eau et le muscle. Regarde surtout le tour de taille et le miroir.</p></div>
      <div class="card"><span class="lbl">Ta force · traction australienne</span>
        <div class="prog">${[['S1', 6, 50], ['S2', 7, 70], ['S3', 8, 95]].map(([w, r, h]) => `<div><i style="height:${h * 0.42}px"></i>${w} · ${r}</div>`).join('')}</div>
        <p class="muted sm">3 × 6 en semaine 1, 3 × 8 aujourd’hui. Même tempo, 4 secondes.</p></div>`;
  }

  function cPoint() {
    const shots = st.shots || {}, def = [81.6, 90, 100, 103.5, 34.5, 58];
    return `<div class="top2"><button class="back" data-go="progress" aria-label="Retour">${ico.back}</button><div><b>Point du mois</b><small>5 minutes · le matin, à jeun, c’est l’idéal</small></div></div>
      <div class="card"><span class="lbl">3 photos · même endroit, même lumière</span>
        <div class="shots">${['Face', 'Profil', 'Dos'].map((q) => `<button class="shot ${shots[q] ? 'ok' : ''}" data-shot="${q}">${shots[q] ? body(q, 0.95) : ico.cam}<span>${q}</span></button>`).join('')}</div></div>
      <div class="card"><span class="lbl">Ton poids et 5 mesures</span>
        <div class="minputs">${MES.map(([l, u], i) => `<label>${l}<span><input inputmode="decimal" value="${num(def[i])}" data-m="${i}"> ${u}</span><small>départ ${num(thomasStart.m[i])}</small></label>`).join('')}</div></div>
      <button class="btn dark wide" id="sendPt">Envoyer à Livio</button>`;
  }

  function cLearn() {
    return `<div class="c-hi"><small>L’école de Livio</small><h1>Apprendre.</h1></div>
      ${SCHOOL.map((m) => `<div class="card"><span class="lbl">${esc(m.t)}</span>
        ${m.L.map(([t, d], i) => { const k = m.id + '-' + i, w = k === WEEK_LESSON.join('-'); return `<button class="lesrow ${tSeen.has(k) ? 'seen' : ''} ${w ? 'wk' : ''}" data-lesson="${k}"><span class="lv-ico">${tSeen.has(k) ? ico.check : ico.play}</span><span class="tt"><b>${esc(t)}</b><small>${w ? 'Cette semaine · ' : ''}${d}</small></span></button>`; }).join('')}</div>`).join('')}`;
  }

  function cLesson() {
    const [mid, i] = st.lesson.split('-'), m = SCHOOL.find((x) => x.id === mid), [t, d, pts, q] = m.L[+i];
    return `<div class="top2"><button class="back" data-go="learn" aria-label="Retour">${ico.back}</button><div><b>${esc(m.t)}</b><small>Vidéo · ${d}</small></div></div>
      <button class="lesvid"><img src="/livio/img/livio.jpg" alt=""><em>${ico.play}</em><span>${d}</span></button>
      <h2 class="lesh">${esc(t)}</h2>
      ${q ? `<p class="lv-txt">« ${esc(q)} »</p>` : ''}
      <div class="card"><span class="lbl">À retenir</span><ul class="cues">${pts.filter(Boolean).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <button class="btn dark wide" id="lesDone">${tSeen.has(st.lesson) ? 'Déjà vue' : 'C’est vu'}</button>`;
  }

  function cSession() {
    const n = session.blocks.length, nd = Object.keys(st.done).length;
    const blocks = session.blocks.map((b, i) => {
      const open = st.open === i ? ' open' : '', done = st.done[i] ? ' done' : '';
      let inner = '';
      if (b.kind === 'ex') {
        const lock = b.first && !st.seen[i], pr = PG.thomas.S[0].rows.find((r) => r.n === b.t);
        const sets = [0, 1, 2].map((s) => `<button class="set ${st.sets[i + '-' + s] ? 'on' : ''}${lock ? ' lock' : ''}" ${lock ? `data-demo="${i}"` : `data-set="${i}-${s}"`}><b>${b.reps}</b>série ${s + 1}</button>`).join('');
        inner = (b.first
          ? `<div class="first1"><b>Première fois pour toi.</b> Charge légère : aujourd’hui, on apprend le geste.</div>
            <button class="demo big ${st.seen[i] ? 'seen' : ''}" data-demo="${i}"><span>${st.seen[i] ? 'Démo vue · revoir' : 'À regarder avant ta 1re série · 0:35'}</span><div class="fig">${fig}</div></button>`
          : `<div class="goal">${ico.up}La dernière fois : ${esc(b.last)}. Objectif : ${esc(b.goal)}.</div>
            <button class="demo" data-demo="${i}"><span>Démo de Livio · 0:35</span><div class="fig">${fig}</div></button>`) + `
          ${pr && pr.note ? `<p class="cnote"><b>Livio :</b> ${esc(pr.note)}</p>` : ''}
          <ul class="cues">${b.cues.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
          <button class="lnk errl" data-demo="${i}">Les 3 erreurs fréquentes</button>
          ${pr && pr.links.length ? `<div class="plinks cl">${pr.links.map((l) => `<button class="plk" data-go="learn">${ico.play}${esc(l)}</button>`).join('')}</div>` : ''}
          <p class="alt">Trop dur : <b>${esc(b.alt[0])}</b>. Trop facile : <b>${esc(b.alt[1])}</b>.</p>
          <div class="sets">${sets}</div>
          ${st.done[i] && b.goal ? (st.up[i] == null ? `<div class="upq"><b>3 séries réussies.</b> La prochaine fois : ${esc(b.goal)} ?<div class="acts"><button class="btn dark" data-upq="${i}-y">Oui, on monte</button><button class="btn" data-upq="${i}-n">Je garde</button></div></div>`
            : `<div class="upq ok">${st.up[i] === 'y' ? `C’est noté : ${esc(b.goal)} la prochaine fois. Livio est prévenu.` : 'Tu gardes. On réessaie la prochaine fois.'}</div>`) : ''}
          <button class="film ${st.filmed[i] ? 'sent' : ''}" data-film="${i}"><i></i>${st.filmed[i] ? ico.check + '<span>Vidéo envoyée à Livio</span>' : ico.cam + '<span>Filmer une série pour Livio</span>'}</button>`;
      } else {
        inner = `<div class="mlist">${b.moves.map(([a, c]) => `<div>${esc(a)}<span>${esc(c)}</span></div>`).join('')}</div>
          <button class="okb" data-ok="${i}">${st.done[i] ? 'Fait' : 'C’est fait'}</button>`;
      }
      return `<div class="blk${open}${done}" data-b="${i}"><button class="bh"><span class="n">${st.done[i] ? '✓' : i + 1}</span><span><b>${esc(b.t)}${b.first ? '<em class="newp">Nouveau</em>' : ''}</b><small>${esc(b.d)}</small></span>${ico.chev}</button><div class="bb">${inner}</div></div>`;
    }).join('');
    return `<div class="top2"><button class="back" data-go="today" aria-label="Retour">${ico.back}</button><div><b>${session.name}</b><small>${session.sub} · ${nd} sur ${n} blocs</small></div></div>
      <div class="pbar"><i style="width:${(nd / n) * 100}%"></i></div>
      ${blocks}
      <button class="btn dark wide" data-go="feedback" style="margin-top:6px">Terminer la séance</button>`;
  }

  function cDemo() {
    const i = st.demo, b = session.blocks[i];
    return `<div class="top2"><button class="back" data-go="session" aria-label="Retour">${ico.back}</button><div><b>${esc(b.t)}</b><small>Démo de Livio · 0:35</small></div></div>
      <div class="dplay"><div class="fig">${fig}</div><span class="dl1">Livio · ${esc(b.d.split(' · ').slice(1, 2).join('') || 'tempo lent')}</span><i class="dbar"></i></div>
      <div class="card"><span class="lbl">Les 3 clés d’exécution</span><ul class="cues">${b.cues.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
      <div class="card"><span class="lbl">Les erreurs fréquentes</span><ul class="errs">${b.errs.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        <p class="muted sm">Un doute ? Filme ta 1re série, Livio regarde.</p></div>
      <p class="alt">Trop dur : <b>${esc(b.alt[0])}</b>. Trop facile : <b>${esc(b.alt[1])}</b>.</p>
      <button class="btn dark wide" id="demoOk">${b.first ? 'J’ai compris, je commence' : 'Retour à la séance'}</button>`;
  }

  function cFeedback() {
    const pick = (key, opts) => opts.map((o) => `<button class="${st[key] === o ? 'on' : ''}" data-pick="${key}">${o}</button>`).join('');
    return `<div class="top2"><button class="back" data-go="session" aria-label="Retour">${ico.back}</button><div><b>Séance A</b><small>20 secondes, et c’est envoyé</small></div></div>
      <div class="fb"><h2>Comment c’était ?</h2><p class="muted">Ton ressenti aide Livio à ajuster la semaine.</p>
        <div class="q"><b>Le plaisir</b><div class="pick">${pick('feel', ['Kiffé', 'Ça va', 'Dur aujourd’hui'])}</div></div>
        <div class="q"><b>Une douleur ?</b><div class="pick">${pick('pain', ['Rien', 'Une gêne', 'Ça fait mal'])}</div>
          <div class="pick zones ${st.pain && st.pain !== 'Rien' ? 'on' : ''}">${pick('zone', ['Épaule', 'Coude', 'Dos', 'Hanche', 'Genou', 'Autre'])}</div></div>
        <div class="q"><b>Un mot pour Livio</b><textarea id="word" placeholder="Ce que tu as senti, une question…">${esc(st.word)}</textarea></div>
        <button class="btn dark wide" id="sendFb" style="margin-top:20px">Envoyer à Livio</button></div>`;
  }

  function cFin() {
    const filmed = Object.keys(st.filmed).length;
    return `<div class="fin"><div class="ok">${ico.check}</div><h2>Merci Thomas.</h2>
      <p>Séance A faite. 3 séances sur 3 en 7 jours.${filmed ? ' Livio regarde ta vidéo dans les 24 h.' : ''}</p>
      <button class="btn" data-go="today">Retour à aujourd’hui</button></div>`;
  }

  function go(s) { screen = s; renderClient(); }

  function bindClient() {
    $$('#client [data-go]').forEach((b) => (b.onclick = () => go(b.dataset.go)));
    const play = $('#client .play');
    if (play) play.onclick = () => {
      const v = play.closest('.voice'), on = v.classList.toggle('playing');
      play.innerHTML = on ? ico.pause : ico.play;
      clearTimeout(play.k); if (on) play.k = setTimeout(() => { v.classList.remove('playing'); play.innerHTML = ico.play; }, 4000);
    };
    $$('#client .bh').forEach((b) => (b.onclick = () => { const i = +b.parentNode.dataset.b; st.open = st.open === i ? -1 : i; const k = session.blocks[i]; if (st.open === i && k.first && !st.seen[i]) { st.demo = i; go('demo'); return; } keep(); }));
    $$('#client [data-set]').forEach((b) => (b.onclick = () => {
      st.sets[b.dataset.set] = !st.sets[b.dataset.set];
      const i = b.dataset.set.split('-')[0];
      const all = [0, 1, 2].every((s) => st.sets[i + '-' + s]);
      if (all) { st.done[i] = true; if (!(session.blocks[i].goal && st.up[i] == null)) st.open = nextOpen(+i); } else delete st.done[i];
      keep();
    }));
    $$('#client [data-upq]').forEach((b) => (b.onclick = () => {
      const [i, a] = b.dataset.upq.split('-'), k = session.blocks[+i]; st.up[i] = a;
      const r = PG.thomas.S[0].rows.find((x) => x.n === k.t); if (r) r.up = a === 'y' ? k.goal : null;
      st.open = nextOpen(+i); keep(); toast(a === 'y' ? 'Noté. Livio le voit dans ton programme.' : 'Tu gardes la même charge.');
    }));
    $$('#client [data-ok]').forEach((b) => (b.onclick = () => { const i = +b.dataset.ok; st.done[i] = true; st.open = nextOpen(i); keep(); }));
    $$('#client [data-demo]').forEach((b) => (b.onclick = () => { st.demo = +b.dataset.demo; go('demo'); }));
    const dok = $('#demoOk'); if (dok) dok.onclick = () => { st.seen[st.demo] = true; go('session'); };
    $$('#client [data-film]').forEach((b) => (b.onclick = () => {
      const i = +b.dataset.film; if (st.filmed[i] || b.classList.contains('busy')) return;
      b.classList.add('busy'); $('span', b).textContent = 'Envoi de la vidéo…'; requestAnimationFrame(() => ($('i', b).style.width = '100%'));
      setTimeout(() => {
        st.filmed[i] = true; const ex = session.blocks[i];
        queue.unshift({ id: 'vt' + i, who: 'thomas', ex: ex.t, set: 'Série 2 sur 3', tempo: ex.d.split('·')[1].trim().replace('tempo', 'Tempo'), when: 'À l’instant', dur: '0:46', isNew: true,
          note: 'Je pense que je triche sur la fin de la descente.', ctx: [['La dernière fois', ex.last], ['Objectif du jour', ex.goal]],
          hist: [['Semaine 1', 'Premiers essais', .5], ['Semaine 2', ex.last, .75]], now: ['Semaine 3', ex.d.split('·')[0].trim() + ' · aujourd’hui'], amp: .85 });
        keep(); toast('Vidéo envoyée. Elle arrive chez Livio.');
      }, 1700);
    }));
    $$('#client [data-pick]').forEach((b) => (b.onclick = () => { const k = b.dataset.pick; st.word = ($('#word') || {}).value || st.word; st[k] = st[k] === b.textContent ? null : b.textContent; keep(); }));
    $$('#client [data-lesson]').forEach((b) => (b.onclick = () => { st.lesson = b.dataset.lesson; go('lesson'); }));
    const ld = $('#lesDone'); if (ld) ld.onclick = () => { if (!tSeen.has(st.lesson)) { tSeen.add(st.lesson); seen[st.lesson] = (seen[st.lesson] || 0) + 1; toast('Leçon vue. Livio le voit aussi.'); } go('learn'); };
    $$('#client [data-cpose]').forEach((b) => (b.onclick = () => { st.pose = b.dataset.cpose; keep(); }));
    $$('#client [data-shot]').forEach((b) => (b.onclick = () => { st.shots = st.shots || {}; st.shots[b.dataset.shot] = true; keep(); }));
    const sp = $('#sendPt'); if (sp) sp.onclick = () => {
      if (Object.keys(st.shots || {}).length < 3) { toast('Il manque des photos.'); return; }
      const m = $$('#client [data-m]').map((x) => parseFloat(x.value.replace(',', '.')) || 0);
      thomasPoint = { m };
      points.unshift({ id: 'pt', who: 'thomas', w: 'Semaine 3', when: 'À l’instant', from: { w: 'Semaine 1', m: thomasStart.m }, to: { m }, k: [1, 0.95], note: 'Je sens que ça bouge au niveau du ventre.' });
      go('progress'); toast('Point envoyé à Livio.');
    };
    $$('[data-sl]').forEach((b) => (b.onclick = () => { byId.thomas.sl[6] = +b.dataset.sl; st.sleep = b.textContent; keep(); }));
    const snap = $('#snap'); if (snap) snap.onclick = () => {
      if (thomasMeals[0].id === 'tm0') { toast('Ton assiette est déjà chez Livio.'); return; }
      const m = { id: 'tm0', who: 'thomas', meal: 'Déjeuner', day: 'Aujourd’hui', when: 'À l’instant', desc: 'Omelette, épinards, pain complet', pl: 'omelette' };
      thomasMeals.unshift(m); meals.unshift(m); byId.thomas.mc++; byId.thomas.ml = 'Dernière à l’instant'; keep(); toast('Photo ajoutée à ta semaine.');
    };
    const send = $('#sendFb');
    if (send) send.onclick = () => {
      st.word = $('#word').value.trim();
      if (!st.feel) { toast('Dis juste à Livio si tu as kiffé.'); return; }
      st.seanceDone = true;
      const t = byId.thomas; t.done = 3; t.last = 'À l’instant';
      t.quote = st.word || (st.feel === 'Kiffé' ? 'Séance A faite, j’ai kiffé.' : 'Séance A faite.');
      t.feel = [[st.feel, st.feel === 'Kiffé' ? 'ok' : st.feel === 'Ça va' ? '' : 'sable'], st.pain && st.pain !== 'Rien' ? [`${st.zone || 'Gêne'} · ${st.pain.toLowerCase()}`, 'brume'] : ['Aucune douleur', '']];
      if (st.pain === 'Ça fait mal') {
        t.sig = { tone: 'brume', t: `Douleur signalée${st.zone ? ' : ' + st.zone.toLowerCase() : ''}`, d: 'Après la Séance A d’aujourd’hui.' };
        t.msg = 'Hey Thomas, j’ai vu ton retour. Tu peux me dire où ça tire exactement, et sur quel exercice ?';
      }
      go('fin');
    };
  }
  function nextOpen(i) { for (let j = i + 1; j < session.blocks.length; j++) if (!st.done[j]) return j; return -1; }
  function keep() { const y = $('#scr').scrollTop; const body = SCREENS()[screen](); const s = $('#scr'); s.classList.remove('slide'); s.innerHTML = body; s.scrollTop = y; bindClient(); }

  /* ---------- Comparer : façon logiciel de montage ---------- */
  const cmp = { v: null, clips: [], A: 0, B: 0, t: 0, play: true, speed: 1, raf: 0, last: 0, rec: null, recS: 0, stage: 'edit' };
  const DUR = 16; // 2 répétitions lentes
  const fmt = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
  const shortLink = (p) => `liviohans.com/c/${p.id}-${Math.random().toString(36).slice(2, 6)}`;

  /* Studio : Livio filme seulement la « zone filmée ».
     Elle montre ce que le destinataire a le droit de voir : ses vidéos, la bibliothèque, l'école.
     Le tableau de bord, le suivi et les autres coachés restent hors champ. */
  const SRC = { vid: 'Ses vidéos', lib: 'Bibliothèque', school: 'École' };
  const VIDS = Object.fromEntries(queue.map((v) => [v.who, v]));
  Object.assign(VIDS, {
    thomas: { id: 'vt', who: 'thomas', ex: 'Traction australienne', tempo: 'Tempo 4-4', note: 'Merci ! Je garde 4 secondes.', hist: [['Semaine 1', 'Pieds au sol · 3 × 8', 0.6]], now: ['Semaine 3', 'Pieds surélevés · 3 × 8'] },
    julien: { id: 'vj', who: 'julien', ex: 'Squat gobelet', tempo: 'Tempo 3-3', note: 'Grosse semaine au boulot, je reprends lundi.', hist: [['Semaine 2', 'Kettlebell 12 kg · 3 × 10', 0.8]], now: ['Semaine 4', 'Kettlebell 16 kg · 3 × 8'] },
  });
  const EXTRA = {
    camille: [['Squat gobelet', 'Semaine 6', 'Kettlebell 12 kg · 3 × 10'], ['Squat gobelet', 'Semaine 4', 'Kettlebell 10 kg · 3 × 10'], ['Pompes', 'Semaine 6', 'Poids du corps · 3 × 12']],
    karim: [['Squat gobelet', 'Semaine 8', 'Kettlebell 20 kg · 3 × 10'], ['Traction stricte', 'Semaine 7', 'Lestée 5 kg · 3 × 5']],
    lea: [['Traction australienne', 'Semaine 1', 'Pieds au sol · 3 × 8']],
    thomas: [['Pompes', 'Semaine 2', 'Poids du corps · 3 × 10']],
    julien: [['Pompes', 'Semaine 3', 'Poids du corps · 3 × 12']],
  };
  const UNSORTED = { camille: [['Samedi', '0:18']], karim: [['Dimanche', '0:25'], ['Jeudi', '0:12']] };
  const VDB = {};
  function vdbOf(pid) {
    if (VDB[pid]) return VDB[pid];
    const v = vidOf(pid), L = [];
    if (v) {
      L.push({ id: pid + '-now', ex: v.ex, w: v.now[0], d: v.now[1], a: v.amp || 1, now: true });
      v.hist.forEach(([w, d, a], i) => L.push({ id: pid + '-h' + i, ex: v.ex, w, d, a }));
    }
    (EXTRA[pid] || []).forEach(([ex, w, d], i) => L.push({ id: pid + '-x' + i, ex, w, d, a: 1 }));
    (UNSORTED[pid] || []).forEach(([at, dur], i) => L.push({ id: pid + '-u' + i, ex: null, w: 'Reçue sur WhatsApp', d: `${at} · ${dur}`, a: 1, wa: true }));
    return (VDB[pid] = L);
  }
  const wkN = (w) => +(String(w).match(/\d+/) || [0])[0];
  const clipsFor = (pid, ex) => [...vdbOf(pid).filter((c) => c.ex === ex).sort((a, b) => wkN(b.w) - wkN(a.w)), { id: 'demo:' + ex, ex, w: 'Ta démo', d: ex, a: 1, demo: true }];
  const clipById = (pid, id) => (String(id).startsWith('demo:') ? { id, ex: id.slice(5), w: 'Ta démo', d: id.slice(5), a: 1, demo: true } : vdbOf(pid).find((c) => c.id === id));
  const vidOf = (pid) => queue.find((x) => x.who === pid) || VIDS[pid];
  const toName = () => (cmp.who === 'all' ? 'tes 5 coachés' : byId[cmp.who].name);

  function pickStudio(src, sel) {
    const { el, close } = modal(`<header class="cmp-h"><div><small>Studio</small><b>Pour qui ?</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="pickto">${people.map((p) => `<button data-to="${p.id}"><span class="av sm" style="background:${p.col}">${p.name[0]}</span>${p.name}</button>`).join('')}
        <button data-to="all"><span class="av sm allc">5</span>Tous, en envois séparés</button></div>
      <p class="hint pk-h">Le studio montre seulement ce que cette personne peut voir : ses vidéos, ta bibliothèque, ton école.</p>`, 'pk');
    $$('[data-to]', el).forEach((b) => (b.onclick = () => { close(); setTimeout(() => openStudio(b.dataset.to, src, null, sel), 320); }));
  }
  function openStudio(pid, src, v, sel) {
    const all = pid === 'all';
    v = v || (all ? null : vidOf(pid));
    const tab = all ? (src === 'lib' ? 'lib' : 'school') : src || 'vid';
    Object.assign(cmp, { who: pid, v, t: 0, play: true, speed: 1, stage: 'edit', recS: 0, rec: null, shown: new Set(), tab, q: '', fam: 'Tout', side: null,
      vex: v ? v.ex : null });
    cmp.main = sel && sel.ex ? { k: 'ex', id: sel.ex } : sel && sel.les ? { k: 'les', id: sel.les }
      : tab === 'vid' && v ? { k: 'vid', id: pid + '-now' } : tab === 'lib' ? { k: 'ex', id: (LIB.find((e) => e.v) || LIB[0]).id } : { k: 'les', id: WEEK_LESSON.join('-') };
    cmp.shown.add(cmp.main.k);
    const name = all ? 'tes 5 coachés' : byId[pid].name;
    const el = document.createElement('div'); el.className = 'cmp-ov'; el.id = 'cmpOv';
    el.innerHTML = `<div class="cmp s2">
      <header class="cmp-h"><div><small>Retour vidéo · pour ${name}</small><b>${v && tab === 'vid' ? `${byId[pid].name} · ${esc(v.ex)}` : 'Ton message vidéo'}</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="s2-b">
        <section class="s2-m">
          <div class="s2-z"><i></i>Ce cadre est ce que ${all ? 'verront tes coachés' : 'verra ' + name}. Le reste de ton écran n’est jamais filmé.</div>
          <div class="stage s2-stage" id="stage"><div id="stIn"></div><div class="cam"><img src="/livio/img/livio.jpg" alt=""><span><i></i><b id="recT">0:00</b></span></div></div>
          <div class="s2-bar" id="side"></div>
        </section>
        <aside class="s2-l"><span class="lbl">À montrer</span>
          <nav class="srcs s2-tabs">${all ? '' : '<button data-tab="vid">Ses vidéos</button>'}<button data-tab="lib">Exercices</button><button data-tab="school">Leçons</button></nav>
          <div id="s2List"></div></aside>
      </div></div>`;
    document.body.appendChild(el); document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => el.classList.add('on'));
    $('.x', el).onclick = closeCompare;
    $$('[data-tab]', el).forEach((b) => (b.onclick = () => { cmp.tab = b.dataset.tab; renderList(); }));
    renderList(); renderStage(); renderSide();
    cmp.last = performance.now(); cmp.raf = requestAnimationFrame(loop);
    addEventListener('keydown', keys);
  }
  const openCompare = (v) => openStudio(v.who, 'vid', v);
  const same = (a, b) => a && b && a.k === b.k && a.id === b.id;
  const th = (lv) => `<span class="s2-th ${lv ? 'lv' : ''}">${fig}</span>`;
  function renderList() {
    const L = $('#s2List'); if (!L) return;
    $$('#cmpOv [data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === cmp.tab));
    const it = (k, id, lv, t, d, beside) => { const on = same(cmp.main, { k, id }) || same(cmp.side, { k, id });
      return `<div class="s2-c ${on ? 'on' : ''}"><button class="s2-show" data-show="${k}:${id}">${th(lv)}<span class="tt"><b>${esc(t)}</b><small>${esc(d)}</small></span></button>${beside ? `<button class="s2-side" data-beside="${k}:${id}">À côté</button>` : ''}</div>`; };
    if (cmp.tab === 'vid') {
      const v = cmp.v, n = byId[cmp.who].name, db = vdbOf(cmp.who);
      const exs = [...new Set(db.filter((c) => c.ex).map((c) => c.ex))], wa = db.filter((c) => !c.ex);
      if (!cmp.vex) cmp.vex = exs[0] || (wa.length ? '~' : null);
      L.innerHTML = `${v ? `<p class="s2-note">${n} : « ${esc(v.note)} »</p>` : ''}
        <label class="s2-exsel"><span>Exercice</span><select id="s2Ex">${exs.map((e) => `<option value="${esc(e)}" ${e === cmp.vex ? 'selected' : ''}>${esc(e)} · ${db.filter((c) => c.ex === e).length} vidéo${db.filter((c) => c.ex === e).length > 1 ? 's' : ''}</option>`).join('')}
          ${wa.length ? `<option value="~" ${cmp.vex === '~' ? 'selected' : ''}>À ranger · ${wa.length} reçue${wa.length > 1 ? 's' : ''} sur WhatsApp</option>` : ''}</select></label>
        ${cmp.vex === '~' ? wa.map((c) => `<div class="s2-c s2-wa"><button class="s2-show" data-show="vid:${c.id}">${th(false)}<span class="tt"><b>${esc(c.w)}</b><small>${esc(c.d)}</small></span></button>
            <select data-sort="${c.id}" aria-label="Ranger dans"><option value="">Ranger dans…</option>${LIB.map((e) => `<option>${esc(e.n)}</option>`).join('')}</select></div>`).join('')
            + '<p class="muted sm">Filmée hors de l’appli, la vidéo arrive sans exercice. Choisis-le une fois, elle est rangée pour de bon.</p>'
          : clipsFor(cmp.who, cmp.vex).map((c) => it('vid', c.id, c.demo, c.demo ? 'Ta démo' : c.now ? `Aujourd’hui · ${c.w}` : c.w, c.demo ? 'Ta vidéo de démonstration' : c.d, true)).join('')
            + '<p class="muted sm">Clique pour montrer. « À côté » pour comparer 2 vidéos.</p>'}`;
      $('#s2Ex').onchange = (e) => { cmp.vex = e.target.value; renderList(); };
      $$('[data-sort]', L).forEach((sl) => (sl.onchange = () => { const c = db.find((x) => x.id === sl.dataset.sort); if (!sl.value) return; c.ex = sl.value; c.w = 'Reçue sur WhatsApp'; toast(`Vidéo rangée dans ${sl.value}.`); if (!db.some((x) => !x.ex)) cmp.vex = sl.value; renderList(); renderStage(); }));
    } else if (cmp.tab === 'lib') {
      const q = cmp.q.toLowerCase(), list = LIB.filter((e) => (cmp.fam === 'Tout' || e.f === cmp.fam) && e.n.toLowerCase().includes(q));
      L.innerHTML = `<input id="s2Q" type="search" placeholder="Chercher un exercice" value="${esc(cmp.q)}">
        <div class="fams sm s2-fams">${['Tout', ...FAM].map((f) => `<button data-fam="${f}" class="${f === cmp.fam ? 'on' : ''}">${f}</button>`).join('')}</div>
        ${list.map((e) => it('ex', e.id, e.v, e.n, e.f + (e.v ? ' · ta vidéo' : ' · photo de la base'), true)).join('') || '<p class="muted sm">Rien trouvé.</p>'}`;
      const q2 = $('#s2Q'); q2.oninput = () => { cmp.q = q2.value; renderList(); const n = $('#s2Q'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
      $$('[data-fam]', L).forEach((b) => (b.onclick = () => { cmp.fam = b.dataset.fam; renderList(); }));
    } else {
      L.innerHTML = SCHOOL.map((m) => `<span class="s2-mod">${esc(m.t)}</span>${m.L.map((l, i) => it('les', `${m.id}-${i}`, true, l[0], `Leçon · ${l[1]}`, false)).join('')}`).join('');
    }
    const parse = (s) => { const i = s.indexOf(':'); return { k: s.slice(0, i), id: s.slice(i + 1) }; };
    $$('[data-show]', L).forEach((b) => (b.onclick = () => { cmp.main = parse(b.dataset.show); if (same(cmp.main, cmp.side)) cmp.side = null; cmp.shown.add(cmp.main.k); renderStage(); renderList(); }));
    $$('[data-beside]', L).forEach((b) => (b.onclick = () => { const x = parse(b.dataset.beside); if (same(x, cmp.main)) return; cmp.side = same(x, cmp.side) ? null : x; if (cmp.side) cmp.shown.add(x.k); renderStage(); renderList(); }));
  }
  function itemHtml(x, rm) {
    const n = cmp.who === 'all' ? '' : byId[cmp.who].name;
    if (x.k === 'vid') { const c = clipById(cmp.who, x.id);
      return `<div class="s2-pan"><div class="pv ${c.demo ? 'lv' : ''}"><div class="fig" data-a="${c.a}">${fig}</div><div class="ov"><span>${c.demo ? 'Ta démo' : `${n} · ${esc(c.ex || 'à ranger')}`}</span></div><span class="tg ${c.now ? 'now' : ''}">${c.demo ? 'Livio' : c.now ? 'Aujourd’hui' : esc(c.w)}</span><span class="cap2">${esc(c.demo ? c.ex : c.d)}</span></div>${rm}</div>`; }
    let pvl, t, sub, cues;
    if (x.k === 'ex') { const e = LIB.find((y) => y.id === x.id); pvl = e.v; t = e.n; sub = e.v ? 'Ta démo' : 'Photo de la base'; cues = cuesOf(e.n); }
    else { const [mid, li] = x.id.split('-'), m = SCHOOL.find((y) => y.id === mid), l = m.L[+li]; pvl = true; t = l[0]; sub = `Leçon · ${l[1]}`; cues = l[2]; }
    return `<div class="s2-pan"><div class="pv ${pvl ? 'lv' : ''}"><div class="fig" data-a="1">${fig}</div><div class="ov"><span>${esc(sub)}</span></div></div>
      <div class="s2-cap"><b>${esc(t)}</b><ul class="cues">${cues.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>${rm}</div>`;
  }
  function renderStage() {
    const el = $('#stIn'); if (!el) return;
    const two = !!cmp.side, vids = cmp.main.k === 'vid' || (cmp.side && cmp.side.k === 'vid');
    el.innerHTML = `<div class="s2-pair ${two ? 'two' : ''}">${itemHtml(cmp.main, '')}${two ? itemHtml(cmp.side, '<button class="s2-rm" id="s2Rm">Retirer</button>') : ''}</div>
      ${vids ? `<div class="tr">
        <button class="tb" id="tPlay" aria-label="Lecture">${cmp.play ? ico.pause : ico.play}</button>
        <div class="scrub" id="scrub"><i id="scrubI"></i></div><span class="tc" id="tc">0:00</span>
        <div class="spd"><button data-s=".5" class="${cmp.speed === 0.5 ? 'on' : ''}">Ralenti</button><button data-s="1" class="${cmp.speed === 1 ? 'on' : ''}">Normal</button></div></div>` : ''}`;
    const rm = $('#s2Rm'); if (rm) rm.onclick = () => { cmp.side = null; renderStage(); renderList(); };
    if (vids) {
      $('#tPlay').onclick = () => { cmp.play = !cmp.play; $('#tPlay').innerHTML = cmp.play ? ico.pause : ico.play; };
      $$('.spd button', el).forEach((b) => (b.onclick = () => { cmp.speed = +b.dataset.s; $$('.spd button', el).forEach((x) => x.classList.toggle('on', x === b)); }));
      const sc = $('#scrub'); const seek = (e) => { const r = sc.getBoundingClientRect(); cmp.t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * DUR; draw(); };
      sc.onpointerdown = (e) => { cmp.play = false; $('#tPlay').innerHTML = ico.play; seek(e); sc.onpointermove = seek; sc.setPointerCapture(e.pointerId); };
      sc.onpointerup = () => (sc.onpointermove = null);
    }
    draw();
  }
  function closeCompare() {
    const el = $('#cmpOv'); if (!el) return;
    cancelAnimationFrame(cmp.raf); clearInterval(cmp.rec); cmp.rec = null; removeEventListener('keydown', keys);
    el.classList.remove('on'); document.body.style.overflow = ''; setTimeout(() => el.remove(), 300);
  }
  function keys(e) {
    if (e.target.matches('textarea, input')) return;
    if (e.key === 'Escape') closeCompare();
    else if (e.key === ' ' && $('#tPlay')) { e.preventDefault(); $('#tPlay').click(); }
  }
  function draw() {
    const ph = (cmp.t / DUR) * Math.PI * 4;
    $$('#stage .fig').forEach((f) => { const a = +f.dataset.a; $('.mv', f).style.transform = `translateY(${(1 - Math.cos(ph)) * 9 * a}%)`; });
    const si = $('#scrubI'); if (si) { si.style.width = (cmp.t / DUR) * 100 + '%'; $('#tc').textContent = fmt(cmp.t); }
  }
  function loop(now) {
    const dt = (now - cmp.last) / 1000; cmp.last = now;
    if (cmp.play) { cmp.t = (cmp.t + dt * cmp.speed) % DUR; draw(); }
    cmp.raf = requestAnimationFrame(loop);
  }
  function label(x) { if (!x) return null; if (x.k === 'vid') { const c = clipById(cmp.who, x.id); return c.demo ? 'Livio' : 'Toi · ' + c.w; } return x.k === 'ex' ? LIB.find((e) => e.id === x.id).n : 'Leçon'; }
  const targets = () => (cmp.who === 'all' ? people.map((p) => p.id) : [cmp.who]);
  function renderSide() {
    const n = toName(), all = cmp.who === 'all', st = $('#stage');
    if (cmp.stage === 'sent') {
      const closed = targets().filter((id) => !convos[id].open).map((id) => byId[id].name);
      const nx = queue.find((x) => x !== cmp.v);
      $('#side').innerHTML = `<div class="s2-sent"><span class="okc">${ico.check}</span><div><b>Envoyé à ${n}.</b><small>Dans ${all ? 'leur' : 'son'} appli et sur WhatsApp, depuis ton numéro.${closed.length ? ` ${closed.join(', ')} : la vidéo part dès sa réponse au message modèle.` : ''}</small></div>
        ${nx && cmp.shown.has('vid') ? `<button class="btn dark" id="s2Next">Suivant : ${byId[nx.who].name} · ${esc(nx.ex)} →</button>` : ''}<button class="btn" id="cmpDone">Fermer</button></div>`;
      $('#cmpDone').onclick = () => finish();
      const nb = $('#s2Next'); if (nb) nb.onclick = () => { finish(); setTimeout(() => { const x = queue.find((q) => q.id === nx.id); if (x) openCompare(x); }, 340); };
      return;
    }
    if (cmp.stage === 'ready') {
      $('#side').innerHTML = `<div class="s2-ready"><div class="prev"><img src="/livio/img/livio.jpg" alt=""><span>Ton retour · ${fmt(cmp.recS)}</span><button class="lnk" id="redo">Refaire</button></div>
        <input id="cmpTxt" placeholder="Un mot sous la vidéo, si tu veux"><button class="btn dark" id="cmpSend">Envoyer à ${n}</button></div>`;
      $('#redo').onclick = () => { cmp.stage = 'edit'; renderSide(); };
      $('#cmpSend').onclick = () => {
        const txt = $('#cmpTxt').value.trim() || (cmp.shown.has('vid') ? (cmp.who === 'camille' ? 'Regarde la semaine 5 à côté : même tension, sans élastique. Énorme.' : 'Regarde la différence avec la semaine d’avant, et ma démo à côté.') : 'Je t’ai ajouté ça. Regarde quand tu as 5 minutes.');
        if (cmp.who === 'thomas' && cmp.shown.has('vid')) lastWord = { txt, dur: fmt(cmp.recS), fresh: true, video: { a: label(cmp.main), b: label(cmp.side) || label(cmp.main) } };
        targets().forEach((id) => convos[id].m.push({ f: 'l', vid: fmt(cmp.recS), x: txt, at: 'À l’instant' }));
        cmp.stage = 'sent'; renderSide();
      };
      return;
    }
    const on = !!cmp.rec;
    $('#side').innerHTML = `<div class="s2-rec"><button class="recbtn ${on ? 'on' : ''}" id="recBtn"><i></i>${on ? `Arrêter · <span id="recT2">${fmt(cmp.recS)}</span>` : 'Enregistrer mon retour'}</button>
      <p class="hint">${on ? 'Tu peux changer ce qui est à l’écran en parlant.' : 'Ta caméra et ta voix, sur ce cadre. Change ce qui est à l’écran avec « À montrer ».'}</p></div>`;
    $('#recBtn').onclick = () => {
      if (cmp.rec) { clearInterval(cmp.rec); cmp.rec = null; st.classList.remove('recording'); cmp.stage = 'ready'; renderSide(); return; }
      cmp.recS = 0; cmp.shown = new Set([cmp.main.k, ...(cmp.side ? [cmp.side.k] : [])]); st.classList.add('recording'); $('#recT').textContent = '0:00';
      cmp.rec = setInterval(() => { cmp.recS++; $('#recT').textContent = fmt(cmp.recS); const t2 = $('#recT2'); if (t2) t2.textContent = fmt(cmp.recS); }, 1000);
      renderSide();
    };
  }
  function finish() {
    if (!$('#cmpOv')) return;
    const v = cmp.v, n = toName(); closeCompare();
    const i = v && cmp.shown.has('vid') ? queue.indexOf(v) : -1;
    if (i > -1) { queue.splice(i, 1); answered.unshift(`${n} · ${v.ex} · retour vidéo`); } else answered.unshift(`Vidéo à ${n}`);
    openId = null; renderCoach(); toast(`Retour vidéo envoyé à ${n}.`);
  }

  /* ---------- Fonctionnement : le workflow documenté ---------- */
  function renderDoc() {
    const LANES = { c: 'Le coaché', a: 'L’appli', l: 'Livio' };
    const steps = [
      ['c', 'Ouvre sa séance du jour'],
      ['c', 'Filme une série depuis son exercice'],
      ['c', 'Dit comment il s’est senti'],
      ['a', 'Range la vidéo : exercice, semaine, charge'],
      ['a', 'L’ajoute dans « À faire » de Livio'],
      ['l', 'Compare 2 vidéos côte à côte'],
      ['l', 'Enregistre son retour : zone filmée, caméra, voix'],
      ['a', 'Envoie le retour sur WhatsApp, depuis le numéro de Livio'],
      ['c', 'Regarde le retour et répond sur WhatsApp, même en vocal'],
      ['a', 'Range la réponse dans sa fiche, avec la transcription'],
      ['l', 'Lit et répond depuis l’appli'],
    ];
    const pre = [
      ['Livio', 'Passer son numéro sur WhatsApp Business', 'Gratuit. Il garde ses conversations.'],
      ['Livio', 'Créer un compte Meta Business', 'Gratuit. Il sert à brancher WhatsApp à l’appli.'],
      ['Nous', 'Brancher WhatsApp à l’appli', 'Vérifier que la France permet d’utiliser le même numéro sur le téléphone et dans l’appli.'],
      ['Livio', 'Filmer ses 15 exercices clés', 'Ceux de ses séances A, B et C. 40 secondes chacun.'],
      ['Livio', 'Filmer les 11 leçons de l’école', '3 à 5 minutes chacune. 3 leçons suffisent pour démarrer.'],
      ['Livio', 'Mettre le programme de chaque coaché', 'Dans la fiche du coaché : 1 programme par personne, repris d’un autre puis ajusté.'],
      ['Nous', 'Ouvrir les comptes techniques', 'Vidéos, base de données, hébergement. 6 à 26 € par mois pour 5 coachés.'],
      ['Nous', 'Recueillir l’accord des coachés', 'Photos, poids, messages et vocaux. Données hébergées en Europe.'],
    ];
    $('#doc').innerHTML = `<div class="wrap doc">
      <section class="hello"><h1>Comment ça marche.</h1>
        <p>Un seul outil. Le coaché s’entraîne, l’appli range, Livio répond. WhatsApp reste le fil de discussion.</p></section>
      <h2 class="dh">Le trajet d’une vidéo</h2>
      <div class="sw">
        <div class="sw-h">${Object.entries(LANES).map(([k, t]) => `<span class="${k}">${t}</span>`).join('')}</div>
        <ol>${steps.map(([k, t], i) => `<li class="${k}"><em>${LANES[k]}</em><i>${i + 1}</i><b>${t}</b></li>`).join('')}</ol>
      </div>
      <p class="swn">Filmée depuis l’appli, la vidéo connaît son exercice. Reçue sur WhatsApp, elle arrive « à ranger » : Livio choisit l’exercice en 1 clic.</p>
      <h2 class="dh">La 1re fois d’un coaché</h2>
      <div class="vs first">
        <div class="card"><span class="lbl">L’appli explique</span><b>Chaque exercice nouveau arrive avec tout.</b>
          <ul class="cues"><li>La démo de Livio, d’office avant la 1re série</li><li>Les 3 consignes d’exécution</li><li>Les 3 erreurs fréquentes</li><li>La note de Livio sous l’exercice</li></ul></div>
        <div class="card"><span class="lbl">Livio donne l’envie</span><b>Plus besoin de longs retours pour tout expliquer.</b>
          <p>Son 1er message dit juste : trop content, ça fait plaisir, on va bien s’amuser ensemble.</p>
          <p class="quote">« Bienvenue Léa ! Trop content de t’avoir avec nous. Retiens juste une chose : on se prend pas la tête. Le reste, on l’ajuste ensemble. »</p>
          <p class="muted sm">Les retours précis viennent ensuite, au fil des vidéos.</p></div>
      </div>
      <h2 class="dh">Ce que ça coûte</h2>
      <div class="card cost"><span class="lbl">5 coachés · par mois</span>
        <ul>${[
          ['L’appli', 'Les pages que Livio et les coachés ouvrent', '0 €'],
          ['La base de données', 'Comptes, programmes, messages, photos', '0 à 20 €'],
          ['Les vidéos', 'Stockage et lecture, en Europe', '≈ 5 €'],
          ['WhatsApp', 'Messages reçus et réponses sous 24 h : gratuits', '≈ 0 €'],
          ['Les vocaux en texte', 'Environ 3 h de vocaux par mois', '≈ 1 €'],
        ].map(([t, d, p]) => `<li><span><b>${t}</b><small>${d}</small></span><em>${p}</em></li>`).join('')}
          <li class="tot"><span><b>Total</b><small>Soit 1 à 5 € par coaché</small></span><em>6 à 26 €</em></li></ul>
        <p class="muted sm">À 50 coachés : environ 85 € par mois. Le prix monte avec les vidéos, le reste bouge peu.</p></div>
      <h2 class="dh">Pour lancer l’outil</h2>
      <ul class="pre">${pre.map(([w, t, d]) => `<li><span class="by ${w === 'Livio' ? 'l' : 'n'}">${w}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ul>
      <div class="card base"><span class="lbl">La bibliothèque d’exercices</span><b>On part d’une base libre : free-exercise-db.</b>
        <p>800 exercices, textes libres de droits. On traduit les noms et les consignes en français. Les images de cette base ont des droits flous : Livio les remplace par ses vidéos, en commençant par ses 15 exercices clés.</p></div>
    </div>`;
  }

  /* ---------- Bascule entre les vues ---------- */
  const sw = $('#switch'), pill = $('i', sw);
  const HASH = { coach: '#', client: '#coache', doc: '#fonctionnement' };
  function setPill() { const b = $('button.on', sw); pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft - 3}px)`; }
  $$('button', sw).forEach((b) => (b.onclick = () => {
    $$('button', sw).forEach((x) => x.classList.toggle('on', x === b)); setPill();
    $$('.view').forEach((v) => v.classList.toggle('on', v.id === b.dataset.v));
    ({ coach: renderCoach, client: renderClient, doc: renderDoc })[b.dataset.v]();
    scrollTo(0, 0); history.replaceState(null, '', HASH[b.dataset.v]);
  }));
  addEventListener('resize', setPill);
  document.fonts && document.fonts.ready.then(setPill);

  renderCoach(); renderClient(); renderDoc(); setPill();
  const start = Object.keys(HASH).find((k) => HASH[k] === location.hash && k !== 'coach');
  if (start) $(`[data-v="${start}"]`, sw).click();
})();
