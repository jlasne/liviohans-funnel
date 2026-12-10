/* Maquette /coaching : tout est fictif et vit dans la page. Rien n'est envoyé. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ico = {
    chat: '<svg viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M3 20.5 21 12 3 3.5v6.6l12.5 1.9L3 13.9z"/></svg>',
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
    copy: '<svg viewBox="0 0 24 24"><path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11z"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="m16 6 2.3 2.3-4.9 4.9-4-4L2 16.6 3.4 18l6-6 4 4 6.3-6.3L22 12V6z"/></svg>',
  };
  const fig = '<svg viewBox="0 0 100 140" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><g class="mv"><circle cx="50" cy="22" r="11" fill="#fff" stroke="none"/><path d="M50 36v42M50 46 30 66M50 46l20 20M50 78l-16 32M50 78l16 32"/></g><path d="M18 132h64" stroke-opacity=".35"/></svg>';

  /* ---------- Données fictives ---------- */
  const TODAY = 'lundi 7 décembre';
  const people = [
    { id: 'camille', name: 'Camille', age: 31, job: 'Infirmière, Bruxelles', col: '#8C7B6B', week: 7, phase: 'Répéter', plan: 3, done: 3, last: 'Hier, 19 h',
      quote: 'Première traction sans élastique. Je crie encore.', feel: [['Kiffé', 'ok'], ['Aucune douleur', ''], ['Rowing : senti dans les bras', 'sable']], win: 'Première traction stricte',
      sig: { tone: 'sable', tag: 'Sommeil', t: 'Nuits courtes : 5\u00a0h\u00a053 en moyenne', d: 'Gardes de nuit cette semaine. 3 nuits sous 5\u00a0h\u00a030.' },
      msg: 'Hey Camille, je vois que les gardes te prennent tes nuits. Cette semaine, 2 séances suffisent. Une sieste de 20 min après la garde, c’est une victoire.',
      mc: 8, ml: 'Dernière il y a 3 h', ph: { k: 'ok', v: 'À jour', d: 'Prochain point dans 1 semaine' }, sl: [6.0, 5.2, 7.5, 5.0, 6.1, 5.4, 6.0] },
    { id: 'thomas', name: 'Thomas', age: 34, job: 'Chef de projet, Lyon', col: '#6B7A63', week: 3, phase: 'Découvrir', plan: 3, done: 2, last: 'Vendredi, 12 h',
      quote: 'Le tempo lent, ça brûle. Mais je sens enfin mes dorsaux.', feel: [['Ça va', ''], ['Aucune douleur', '']], win: null, sig: null,
      mc: 11, ml: 'Dernière aujourd’hui', ph: { k: 'ok', v: 'À jour', d: 'Prochain point dans 2 semaines' }, sl: [7.0, 6.5, 6.8, 7.2, 6.4, 7.0, null] },
    { id: 'julien', name: 'Julien', age: 38, job: 'Commercial, Lille', col: '#A88458', week: 5, phase: 'Répéter', plan: 3, done: 1, last: 'Il y a 8 jours',
      quote: 'Grosse semaine au boulot, je reprends lundi.', feel: [['Dur aujourd’hui', 'sable']], win: null,
      sig: { tone: 'sable', tag: 'Silence', t: 'Pas de nouvelles depuis 8 jours', d: '1 séance sur les 14 derniers jours.' },
      msg: 'Hey Julien ! Ça fait une semaine, comment tu vas ? Dis-moi juste où tu en es, on adapte la semaine ensemble. Même 2 séances, c’est top.',
      mc: 0, ml: 'Dernière il y a 8 jours', ph: { k: 'low', v: 'En retard de 8 jours', d: 'Point de la semaine 4 en attente' }, sl: [null, null, null, null, null, null, null] },
    { id: 'karim', name: 'Karim', age: 29, job: 'Développeur, Paris', col: '#6F7F8C', week: 9, phase: 'Progresser', plan: 3, done: 3, last: 'Hier, 7 h',
      quote: 'L’épaule tire en bas des pompes. Le reste, nickel.', feel: [['Kiffé', 'ok'], ['Épaule 6 sur 10', 'brume']], win: null,
      sig: { tone: 'brume', tag: 'Douleur', lnk: 'v2', t: 'Gêne à l’épaule droite, 6 sur 10', d: 'Signalée après les pompes, 2 séances de suite.' },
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
    ['Pike push-up', 'Pousser', 1], ['Développé couché', 'Pousser', 0], ['Tirage vertical à la poulie', 'Tirer', 0], ['Pelican curl aux anneaux', 'Bras', 0], ['Curl incliné sur banc', 'Bras', 0],
  ].map(([n, f, v], i) => ({ id: 'e' + i, n, f, v: !!v }));
  const FAM = ['Tirer', 'Pousser', 'Jambes', 'Charnière', 'Gainage', 'Bras', 'Mobilité'];
  const CUES = {
    'Pike push-up': ['Hanches hautes, en V inversé.', 'La tête descend devant tes mains.', 'Coudes vers l’arrière, pas sur les côtés.'],
    'Traction australienne': ['Corps gainé, une planche du talon à la tête.', 'Coudes vers les hanches.', 'La poitrine touche la barre.'],
    'Pelican curl aux anneaux': ['Bras tendus derrière toi, paumes vers l’avant.', 'Plie les coudes sans bouger les épaules.', 'Descends en 3 secondes, le biceps s’étire.'],
    'Curl incliné sur banc': ['Banc à 60°, coudes derrière le buste.', 'Monte sans avancer les coudes.', 'Descends en 3 secondes, bras tendus en bas.'],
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
    { id: 'life', t: 'Ta vie, tes priorités', d: 'Déplacements et choix de saison', L: [
      ['Choisir sa priorité de la saison', '4 min', ['Ton mode de vie compte autant que ton programme.', 'Gardes, enfants, voyages : choisis ce qui passe en premier ces 3 mois.', 'Un objectif tenu bat un gros objectif abandonné.'], 'Tu peux tout avoir, mais pas tout en même temps.'],
      ['En déplacement : maintenir', '5 min', ['Hôtel sans salle : 20 min au poids du corps, 3 fois.', '8 000 pas par jour et 7 h de sommeil.', '1 assiette sur 2 avec protéines et légumes.'], 'En déplacement, on maintient. On progresse au retour.'],
    ] },
  ];
  const seen = { 'life-0': 0, 'life-1': 0, 'warm-0': 5, 'warm-1': 5, 'warm-2': 4, 'train-0': 4, 'train-1': 3, 'train-2': 2, 'train-3': 1, 'philo-0': 4, 'philo-1': 3, 'philo-2': 1, 'philo-3': 0 };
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
  // Le muscle que l'exercice doit faire travailler : le coaché dit s'il l'a senti là
  const MUS = { 'Traction australienne': 'le dos', 'Traction stricte': 'le dos', 'Pompes': 'les pectoraux', 'Pike push-up': 'les épaules', 'Squat gobelet': 'les cuisses',
    'Soulevé de terre roumain': 'l’arrière des cuisses', 'Fente bulgare': 'les fessiers', 'Développé militaire': 'les épaules' };
  const WHERE = ['Les bras', 'Les épaules', 'Le bas du dos', 'Les genoux', 'Autre'];
  // Le mini questionnaire d'après séance, tel que Livio le lit avant sa review
  const FB = { camille: { d: 'mar. 8 déc.', s: 'Séance B', feel: 'Kiffé', diff: 'Juste bien', pain: 'Rien', zone: null,
    mus: { 'Traction australienne': 'Les bras', 'Traction stricte': 'Oui', 'Pike push-up': 'Oui', 'Fente bulgare': 'Oui' }, word: 'Première traction sans élastique ! Je crie encore.' } };
  const musOff = (f) => Object.entries(f.mus).filter(([, v]) => v !== 'Oui');
  const st = { open: 0, done: {}, sets: {}, filmed: {}, feel: null, pain: null, zone: null, word: '', diff: null, mus: {}, seanceDone: false, sleep: null, demo: null, seen: {}, up: {} };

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
  const MIN = { review: 12, msg: 2, news: 2, video: 3, point: 5, meals: 4, pay: 1, test: 8, build: 10, late: 1, end: 2 };
  const todoIco = { news: ico.chat, video: '', point: '', meal: '' };
  function todos() {
    const L = [];
    arrList().forEach((a) => {
      const s = a.steps;
      if (!s.paid && (a.payClaimed || a.payAge >= 2)) L.push({ type: 'pay', id: 'pay-' + a.id, p: a });
      if (s.paid && s.quiz && !s.testSent) L.push({ type: 'test', id: 'test-' + a.id, p: a });
      if (s.testBack && !s.prog) L.push({ type: 'build', id: 'build-' + a.id, p: a });
      if (a.late >= 3 && !a.nudged && Object.keys(a.A.photos).length < 3) L.push({ type: 'late', id: 'late-' + a.id, p: a });
    });
    people.filter((p) => qOf(p.id)).forEach((p) => L.push({ type: 'msg', id: 'c-' + p.id, p }));
    // Un signal déjà couvert par une vidéo (l'épaule de Karim) reste dans la carte vidéo
    people.filter((p) => p.sig && !p.newsDone && !qOf(p.id) && !(p.sig.lnk && queue.some((v) => v.id === p.sig.lnk))).forEach((p) => L.push({ type: 'news', id: 'n-' + p.id, p }));
    Object.keys(REV).filter((id) => !REV[id].sent).forEach((id) => L.push({ type: 'review', id: 'rev-' + id, p: byId[id] }));
    queue.filter((v) => !REV[v.who]).forEach((v) => L.push({ type: 'video', id: v.id, v, p: byId[v.who] }));
    points.filter((x) => !x.done).forEach((x) => L.push({ type: 'point', id: x.id, x, p: byId[x.who] }));
    if (!endKarim) L.push({ type: 'end', id: 'end-karim', p: byId.karim });
    if (Object.keys(MW).some((id) => !mealSent[id])) L.push({ type: 'meals', id: 'meals' });
    // L'ordre des coachés est fixé le matin : la liste ne saute pas quand Livio avance
    const who = (t) => (t.p ? t.p.id : '~');
    L.map(who).forEach((k) => { if (!PRIO.includes(k)) PRIO.push(k); });
    PRIO.sort((x, y) => (x === '~') - (y === '~'));
    return PRIO.flatMap((k) => L.filter((t) => who(t) === k));
  }
  function renderCoach() {
    if (ltab === 'people' && fTab === 'msg' && convos[progP]) { convos[progP].unread = false; convos[progP].m.forEach((m) => (m.seen = true)); }
    $('#coach').innerHTML = `<div class="wrap">
      <div class="lrow"><nav class="lnav"><button data-lt="today" class="${ltab === 'today' ? 'on' : ''}">Aujourd’hui${todos().length ? ` <span class="nb">${todos().length}</span>` : ''}</button><button data-lt="people" class="${ltab === 'people' ? 'on' : ''}">Coachés</button><button data-lt="content" class="${ltab === 'content' ? 'on' : ''}">Contenus</button></nav><button data-auto="m" class="recg" id="recg"><i></i>Bibliothèque pour Loom</button></div>
      ${({ today: coachToday, people: coachPeople, content: coachContent })[ltab]()}</div>`;
    $$('#coach [data-lt]').forEach((b) => (b.onclick = () => { ltab = b.dataset.lt; renderCoach(); scrollTo(0, 0); }));
    $('#recg').onclick = () => pickStudio();
    $$('#coach [data-goprog]').forEach((b) => (b.onclick = () => { progP = b.dataset.goprog; progS = 0; progPh = null; progMenu = -1; ltab = 'people'; fTab = 'prog'; renderCoach(); scrollTo(0, 0); }));
    $$('#coach [data-gomsg]').forEach((b) => (b.onclick = () => { progP = b.dataset.gomsg; ltab = 'people'; fTab = 'msg'; renderCoach(); scrollTo(0, 0); }));
    $$('#coach [data-goarr]').forEach((b) => (b.onclick = () => { progP = b.dataset.goarr; ltab = 'people'; renderCoach(); scrollTo(0, 0); }));
    $$('#coach [data-rev]').forEach((b) => (b.onclick = () => { if (!REV[b.dataset.rev].conf) { toast('Confirme d’abord l’exercice de la vidéo reçue dans Messages.'); return; } openReview(b.dataset.rev); }));
    $$('#coach [data-rvconf]').forEach((b) => (b.onclick = () => { REV[b.dataset.rvconf].conf = true; toast('Exercice confirmé.'); renderCoach(); }));
    $$('#coach [data-rvconfs]').forEach((b) => (b.onclick = () => { const pid = b.dataset.rvconfs, r = REV[pid], x = r.inbox[+b.dataset.i];
      const sx = PG[pid].S.find((z) => 'Séance ' + z.k === r.seance) || PG[pid].S[0];
      const row = (n) => `<button class="bkr" data-pk="${esc(n)}"><span class="tt"><b>${esc(n)}</b></span>${ico.chev}</button>`;
      const md = modal(`<h3>C’est quel exercice ?</h3><p class="muted sm">Les exercices de sa ${r.seance}</p>
        <div class="pkl">${sx.rows.map((z) => row(z.n)).join('')}</div>
        <input id="pkQ" type="search" placeholder="Ou cherche dans la bibliothèque…" autocomplete="off"><div class="pkl" id="pkL"></div>`, 'pkm');
      const pick = (n) => { const m = r.mods.find((y) => y.ex === x[1]);
        if (m) { Object.assign(m, { ex: n, title: n, vid: [n, x[2]], sug: [['ex', n]] }); delete m.clips; } x[1] = n; r.conf = true; md.close(); toast(`Rangée dans ${n}.`); renderCoach(); };
      const wire = () => $$('[data-pk]', md.el).forEach((k) => (k.onclick = () => pick(k.dataset.pk)));
      $('#pkQ', md.el).oninput = (e) => { const k = e.target.value.trim().toLowerCase(); $('#pkL', md.el).innerHTML = k ? LIB.filter((z) => z.n.toLowerCase().includes(k)).slice(0, 8).map((z) => row(z.n)).join('') || '<p class="muted sm">Aucun exercice à ce nom.</p>' : ''; wire(); };
      wire(); }));
    $$('#coach [data-gotodo]').forEach((b) => (b.onclick = () => { const id = b.dataset.gotodo; ltab = 'today'; openId = id; renderCoach(); setTimeout(() => { const el = $(`.td[data-id="${id}"]`); if (el) el.scrollIntoView({ block: 'center' }); }, 60); }));
    $$('#coach [data-newarr]').forEach((b) => (b.onclick = () => openNew()));
    $$('#coach [data-gpt]').forEach((b) => (b.onclick = () => openGpt(b.dataset.gpt)));
    $$('#coach [data-contract]').forEach((b) => (b.onclick = () => openContract(b.dataset.contract)));
    $$('#coach [data-paid]').forEach((b) => (b.onclick = () => {
      const a = ARR[b.dataset.paid], el = b.closest('.td'), f = () => { a.steps.paid = '7 déc.'; answered.unshift(`Paiement reçu · ${a.name}`); };
      toast(`Paiement noté. ${a.name} passe à l’étape suivante.`);
      if (el) { el.classList.add('gone'); setTimeout(() => { f(); openId = null; renderCoach(); }, 350); } else { f(); renderCoach(); }
    }));
    ({ today: bindCoach, people: bindPeople, content: bindContent })[ltab]();
  }
  function coachToday() {
    const L = todos(), watch = people.filter((p) => p.sig).length;
    const head = (t) => {
      const p = t.p;
      if (t.type === 'pay') return ['<span class="ti eur">€</span>', `Paiement de ${p.name} : reçu ?`, p.payClaimed ? `${p.name} dit avoir payé · ${p.price} à vérifier dans Revolut` : `Lien Revolut envoyé le ${p.steps.payLink} · ${p.price} attendus`];
      if (t.type === 'test') return [`<span class="ti arr">${ico.dumb}</span>`, `Préparer la séance test de ${p.name}`, 'Paiement et questionnaire reçus · séance proposée, à ajuster'];
      if (t.type === 'build') return [`<span class="ti arr">${ico.dumb}</span>`, `Construire le programme de ${p.name}`, 'Son retour sur la séance test est arrivé'];
      if (t.type === 'late') return [`<span class="ti ph">${ico.photo}</span>`, `${p.name} · photos de départ en retard`, `Demandées le ${p.photosAsked} · ${p.late} jours de retard`];
      if (t.type === 'end') return [`<span class="ti arr">${ico.check}</span>`, `${p.name} · fin de l’accompagnement dans 27 jours`, 'Le dimanche 3 janvier · propose-lui la suite'];
      if (t.type === 'review') { const r = REV[p.id], c = (k) => r.inbox.filter((x) => x[0] === k).length; return [`<span class="ti vid"></span>`, `${p.name} · review de la ${r.seance}`, `${c('vid')} vidéos, ${c('voc')} vocal, ${r.inbox.find((x) => x[0] === 'meal')[2]} de repas · ${r.mods.length} modules proposés`, 'Review']; }
      if (t.type === 'news') return [`<span class="ti news">${ico.chat}</span>`, `Prendre des nouvelles de ${p.name}`, p.sig.t, p.sig.tag];
      if (t.type === 'video') return [`<span class="ti vid"></span>`, `${p.name} · ${t.v.ex}`, `${t.v.when} · ${t.v.note ? `« ${t.v.note} »` : t.v.set}`, 'Retour vidéo'];
      if (t.type === 'point') return [`<span class="ti pt">${body('Face', t.x.k[1])}</span>`, `${p.name} · Point du mois`, `${t.x.w} · 3 photos, poids, 5 mesures`];
      if (t.type === 'msg') { const m = qOf(p.id); return [`<span class="ti news">${ico.chat}</span>`, `Répondre à ${p.name}`, m.v ? `Vocal · ${m.v} · ${m.at}` : `« ${m.x} »`, 'Question']; }
      return [`<span class="ti ml">${plate('bowl')}</span>`, 'Les assiettes de la semaine', `${Object.keys(MW).filter((id) => !mealSent[id]).length} coaché${Object.keys(MW).filter((id) => !mealSent[id]).length > 1 ? 's' : ''} · 1 mot chacun`];
    };
    if (!L.some((t) => t.id === openId)) openId = L.length ? L[0].id : null;
    const mins = L.reduce((n, t) => n + MIN[t.type], 0), nd = answered.length;
    const gid = (t) => (t.p ? t.p.id : '~');
    const rows = L.map((t, n) => { const [i, a, b, lu] = head(t), g = gid(t), grp = L.filter((x) => gid(x) === g);
      return (!n || gid(L[n - 1]) !== g ? `<p class="tdg">${t.p ? `<span class="av xs" style="background:${t.p.col}">${t.p.name[0]}</span>${t.p.name}${ARR[t.p.id] ? '<em class="arrt">Arrivée</em>' : ''}` : 'Pour tous'}<small>${grp.length} chose${grp.length > 1 ? 's' : ''} · ${grp.reduce((m, x) => m + MIN[x.type], 0)} min</small></p>` : '') + `<article class="td t-${t.type}${t.id === openId ? ' open' : ''}" data-id="${t.id}">
      <button class="th">${i}<span class="tt"><b>${esc(a)}</b><small>${lu ? `<em class="lu">${lu}</em>` : ''}${esc(b)}</small></span><span class="mn">${MIN[t.type]} min</span>${ico.chev}</button><div class="tb2">${todoBody(t)}</div></article>`; }).join('');
    const roster = [...people].sort((x, y) => !!y.sig - !!x.sig).map((p) => `<div class="pr" data-p="${p.id}">
      <button class="prh"><span class="av sm" style="background:${p.col}">${p.name[0]}</span><span class="tt"><b>${p.name}</b><small class="trkm">${trkMini(p)}<span>Semaine ${p.week}${p.isNew ? ' · nouvelle' : ''}</span></small></span>
        ${((n) => (n ? `<span class="st todo">${n} à faire</span>` : `<span class="st ${p.sig ? p.sig.tone : 'ok'}">${p.sig ? 'À regarder' : 'Tout va bien'}</span>`))(L.filter((t) => t.p && t.p.id === p.id).length)}</button>
      <div class="prb">${trkFull(p)}
        <p class="quote">« ${esc(p.quote)} »</p>
        <div class="feel">${p.feel.map(([t, c]) => `<span class="chip ${c}">${esc(t)}</span>`).join('')}${p.win ? `<span class="chip win">★ ${esc(p.win)}</span>` : ''}</div>
        ${p.sig ? `<div class="sig ${p.sig.tone}"><b>${esc(p.sig.t)}</b>${esc(p.sig.d)}</div>` : `<p class="muted sm">Dernière nouvelle : ${esc(p.last.toLowerCase())}.</p>`}
        <div class="acts prq"><button class="btn sm" data-goprog="${p.id}">Son programme</button><button class="btn sm" data-gomsg="${p.id}">Lui écrire</button></div>
      </div></div>`).join('');
    return `<section class="hello"><h1>Bonjour Livio.</h1>
        <p>${L.length ? `<b>${L.length} chose${L.length > 1 ? 's' : ''} · ≈ ${mins} min.</b> Commence par le haut : la suivante s’ouvre toute seule.` : '<b>Tout est fait.</b> Profite.'}</p>
        <div class="dayp"><i style="width:${Math.round((nd / (nd + L.length || 1)) * 100)}%"></i></div><small class="dayl">${nd} faite${nd > 1 ? 's' : ''} sur ${nd + L.length}</small></section>
      <div class="grid">
        <section><div class="h2"><h2>À faire</h2><span>Une chose à la fois.</span></div>
          <div class="todo">${rows || '<div class="empty"><b>Tout est fait.</b>Les prochaines demandes arrivent ici.</div>'}</div>
          ${fyiList().length ? `<details class="fyi" data-auto="c"><summary><b>Lu pour toi · ${fyiList().length} message${fyiList().length > 1 ? 's' : ''} sans question</b><small>Rangés dans leur fiche et dans le résumé ChatGPT</small></summary>
            <ul>${fyiList().map(({ p, m }) => `<li><span class="av xs" style="background:${p.col}">${p.name[0]}</span><span class="tt"><b>${p.name} <em class="lu">${m.fyi}</em></b><small>« ${esc(m.x)} » · ${esc(m.at)}</small></span><button class="btn sm" data-gomsg="${p.id}">Répondre</button></li>`).join('')}</ul></details>` : ''}
          ${answered.length ? `<details class="done-d"><summary>Fait aujourd’hui · ${answered.length}</summary><ul class="done-list">${answered.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}</section>
        <aside>${arrBlock()}${revBlock()}<div class="h2"><h2>Tes coachés</h2><span>${watch ? watch + ' à regarder' : 'Tout va bien'}</span></div><div class="roster2">${roster}</div>
          <p class="legend"><span><i class="ok">${ico.dumb}</i>Séances</span><span><i class="ok">${ico.plate}</i>Assiettes</span><span><i class="ok">${ico.photo}</i>Photos</span><span><i class="ok">${ico.moon}</i>Sommeil</span></p>
          <p class="legend k"><span><i class="ok"></i>Ça roule</span><span><i class="mid"></i>À surveiller</span><span><i class="low"></i>À relancer</span></p></aside>
      </div>`;
  }
  function todoBody(t) {
    const p = t.p;
    if (t.type === 'pay') return `${stepper(p)}<p class="muted sm" data-auto="m">${p.payClaimed ? `${p.name} a appuyé sur « C’est fait, j’ai payé ». ` : ''}Compte Revolut perso : regarde ton appli Revolut. Avec un compte Business, cette case se cochera toute seule.</p>
      <div class="acts" style="margin-top:10px"><button class="btn dark" data-paid="${p.id}">${ico.check}Oui, ${p.price} reçus</button><button class="btn" data-goarr="${p.id}">Voir sa fiche</button></div>
      ${p.payNudged ? '<p class="muted sm" style="margin-top:10px">Message envoyé aujourd’hui.</p>' : `<details class="vocal"><summary>Pas encore reçu ? Lui écrire</summary><div class="reply"><textarea class="nmsg">Hey ${p.name} ! Petit point paiement : ton paiement t’attend dans l’appli, étape 2. Dis-moi si quelque chose bloque.</textarea><button class="btn dark wa2" data-nudge="${t.id}">${ico.send}Envoyer</button></div></details>`}`;
    if (t.type === 'test') { const A = p.A, pn = painOf(A); return `<dl class="kv"><dt>Objectif</dt><dd>${esc(goalTxt(A))}</dd><dt>Matériel</dt><dd>${esc(eqTxt(A))}</dd>${pn ? `<dt>À surveiller</dt><dd class="warn">${esc(pn)}</dd>` : ''}</dl>
      <button class="btn dark wide" data-goarr="${p.id}" style="margin-top:10px">Ouvrir sa séance test</button>`; }
    if (t.type === 'build') return `${backHtml(p)}<button class="btn dark wide" data-goarr="${p.id}">Ouvrir sa fiche</button>`;
    if (t.type === 'late') return `<p class="muted sm">Photos demandées le ${p.photosAsked}, avec son questionnaire. ${p.name} reçoit seulement les rappels que tu envoies.</p>
      <textarea class="nmsg">Hey ${p.name} ! Petit rappel pour tes 3 photos de départ : 2 minutes, dans l’appli. Dans 12 semaines, tu seras contente de les avoir.</textarea>
      <div class="acts"><button class="btn dark wa2" data-nudge="${t.id}">${ico.send}Envoyer</button><button class="btn" data-skip="${t.id}">Je laisse passer</button></div>`;
    if (t.type === 'end') return `<p class="muted sm">12 semaines, du ${CT.karim[0]} au ${CT.karim[1]}. Payé le ${CT.karim[2]}</p>
      <textarea class="nmsg">Hey Karim ! On arrive au bout de tes 12 semaines le 3 janvier. Quel chemin depuis octobre. On se cale 15 minutes cette semaine pour parler de la suite ?</textarea>
      <div class="acts"><button class="btn dark wa2" data-nudge="${t.id}">${ico.send}Envoyer</button><button class="btn" data-contract="karim">Voir son contrat</button></div>`;
    if (t.type === 'news') return `<p class="muted">${esc(p.sig.d)}</p><p class="quote">« ${esc(p.quote)} »</p>
      <textarea class="nmsg">${esc(p.msg)}</textarea>
      <div class="acts"><button class="btn dark wa2" data-write="${p.id}">${ico.chat}Lui écrire</button><button class="btn" data-news="${p.id}">C’est fait</button></div>
      <button class="lnk" data-goprog="${p.id}">Adapter son programme</button>`;
    if (t.type === 'review') { const r = REV[p.id], ico2 = (k) => (k === 'vid' ? ico.play : k === 'voc' ? ico.mic : ico.plate);
      return `<ul class="rvinb">${r.inbox.map((x, i) => x[0] === 'vid' && x[4] === 'wa' && !r.conf
        ? `<li class="cf" data-auto="c"><span class="rvk vid">${ico.play}</span><span class="tt"><b>${esc(x[1])} ?</b><small>Reçue dans Messages · « ${esc(x[3])} »</small></span>
            <button class="btn sm dark" data-rvconf="${p.id}">C’est ça</button><button class="btn sm" data-rvconfs="${p.id}" data-i="${i}">Autre exercice</button></li>`
        : `<li data-auto="a"><span class="rvk ${x[0]}">${ico2(x[0])}</span><span class="tt"><b>${esc(x[1])}</b><small>${x[4] === 'wa' ? 'Messages' : 'Séance'} · ${esc(x[2])} · « ${esc(x[3])} »</small></span></li>`).join('')}</ul>
      <button class="btn dark wide" data-rev="${p.id}">Préparer la review · ${r.mods.length} modules</button>`; }
    if (t.type === 'video') { const v = t.v, lm = lnkOf(v); return `
      ${lm ? `<p class="lastm" data-auto="a"><small>Son message · ${lm.v ? `vocal ${lm.v}, transcrit` : 'texte'} · ${esc(lm.at)}</small>« ${esc(lm.x)} »</p>` : ''}
      <div class="player"><div class="ov"><span>${p.name} · ${esc(v.ex)}</span><span>${v.dur}</span></div>
        <div class="fig">${fig}</div><span class="tempo">${esc(v.tempo)}</span><div class="tl"><i></i></div></div>
      <div class="ctx">${v.ctx.map(([a, b]) => `<span>${esc(a)} : <b>${esc(b)}</b></span>`).join('')}</div>
      ${FB[v.who] && FB[v.who].d === 'aujourd’hui' ? `<div class="vfb"><small>Son questionnaire · ${esc(FB[v.who].s)}</small><div class="feel">${p.feel.map(([a, c]) => `<span class="chip ${c}">${esc(a)}</span>`).join('')}</div>${FB[v.who].gal ? `<small>+ ${FB[v.who].gal} vidéos de sa galerie, rangées sous chaque exercice</small>` : ''}</div>` : ''}
      <button class="btn dark wide cmpbtn" data-cmp="${v.id}">Faire mon retour vidéo</button>
      <details class="vocal"><summary>Ou répondre en vocal</summary><div class="reply">
        <div class="rec"><button class="mic" aria-label="Enregistrer une note vocale">${ico.mic}</button><div class="wave">${waves()}</div><span class="t">0:00</span></div>
        <div class="quick"><button>Belle exécution</button><button>Ralentis la descente</button><button>Gaine plus fort</button><button>On monte la charge</button></div>
        <textarea placeholder="Ou écris ton retour à ${p.name}…"></textarea>
        <button class="btn dark send">Envoyer à ${p.name}</button></div></details>`; }
    if (t.type === 'point') { const x = t.x; return `<p class="quote">« ${esc(x.note)} »</p>
      <div class="kd">${[0, 1, 4].map((i) => `<div><small>${MES[i][0]}</small><b>${delta(x.from.m[i], x.to.m[i]) === '=' ? 'stable' : delta(x.from.m[i], x.to.m[i]) + ' ' + MES[i][1]}</b><span>depuis la ${x.from.w.toLowerCase()}</span></div>`).join('')}</div>
      <button class="btn dark wide" data-point="${x.id}">Ouvrir le point de ${p.name}</button>`; }
    if (t.type === 'msg') { const m = qOf(p.id);
      return `${p.sig ? `<div class="sig ${p.sig.tone}"><b>${esc(p.sig.t)}</b>${esc(p.sig.d)}</div>` : ''}
      <p class="lastm" data-auto="a"><small>${m.v ? `Vocal · ${m.v} · transcrit` : 'Message'} · ${esc(m.at)}</small>« ${esc(m.x)} »</p>
      ${m.sum ? `<p class="aisum"><b>Compris :</b> ${esc(m.sum)}</p>` : ''}
      ${p.msg && msgDraft[p.id] == null ? '<p class="muted sm">Réponse préparée depuis son programme. Relis, modifie, envoie.</p>' : ''}
      <textarea class="nmsg" placeholder="Ta réponse à ${p.name}…">${esc(msgDraft[p.id] ?? (p.msg || ''))}</textarea>
      <div class="acts"><button class="btn dark wa2" data-reply="${p.id}">${ico.send}Envoyer</button><button class="btn" data-gomsg="${p.id}">Toute la conversation</button></div>
      ${p.sig || (m && m.prog) ? `<button class="lnk" data-goprog="${p.id}">Adapter son programme</button>` : ''}
      <p class="muted sm">Tu réponds depuis ton téléphone ? La carte se ferme toute seule.</p>`; }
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
      toast(`Envoyé à ${p.name}. Notif WhatsApp partie.`);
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
        done(el, `Vocal à ${p.name} · ${v.ex}`, () => { queue.splice(queue.indexOf(v), 1); if (p.sig && p.sig.lnk === v.id) p.newsDone = true; }); toast(`Retour envoyé à ${p.name}.`);
      };
    });
    $$('[data-write]').forEach((b) => (b.onclick = () => { const id = b.dataset.write; msgDraft[id] = $('.nmsg', b.closest('.td')).value; progP = id; ltab = 'people'; fTab = 'msg'; renderCoach(); scrollTo(0, 0); }));
    $$('[data-news]').forEach((b) => (b.onclick = () => { const p = byId[b.dataset.news]; done(b.closest('.td'), `Nouvelles prises · ${p.name}`, () => (p.newsDone = true)); }));
    $$('[data-nudge]').forEach((b) => (b.onclick = () => {
      const id = b.dataset.nudge, el = b.closest('.td'), x = $('.nmsg', el).value.trim(), k = id.split('-')[0], pid = id.slice(k.length + 1), w = ARR[pid] || byId[pid];
      if (!x) { toast('Écris un mot à ' + w.name + '.'); return; }
      toast(`Envoyé à ${w.name}. Notif WhatsApp partie.`);
      if (k === 'pay') { w.payNudged = true; renderCoach(); return; }
      if (convos[pid]) convos[pid].m.push({ f: 'l', x, at: 'À l’instant' });
      done(el, k === 'late' ? `Rappel photos · ${w.name}` : `Fin d’accompagnement · ${w.name}`, () => { if (k === 'late') w.nudged = true; else endKarim = true; });
    }));
    $$('[data-skip]').forEach((b) => (b.onclick = () => { const w = ARR[b.dataset.skip.slice(5)]; done(b.closest('.td'), `Photos de ${w.name} : plus tard`, () => (w.nudged = true)); }));
    $$('[data-cmp]').forEach((b) => (b.onclick = () => openCompare(queue.find((x) => x.id === b.dataset.cmp))));
    $$('[data-point]').forEach((b) => (b.onclick = () => openPoint(points.find((x) => x.id === b.dataset.point))));
  }

  /* ---------- Bibliothèque ---------- */
  /* Messages : la seule messagerie, dans l'appli. Les vocaux arrivent transcrits. WhatsApp sert seulement aux notifications. */
  const convos = {
    camille: { open: '22 h', unread: true, m: [
      { f: 'c', x: 'Garde de nuit encore ce soir. Je saute la séance de demain ?', at: 'Hier, 18 h 40' },
      { f: 'l', x: 'Oui, saute-la et dors. On la décale à vendredi.', at: 'Hier, 19 h 02' },
      { f: 'c', x: 'Séance faite ce matin avant la garde. Courte, mais faite.', at: 'Ce matin, 7 h 10', fyi: 'Séance faite' },
      { f: 'c', v: '0:42', x: 'Première traction sans élastique ! Je l’ai filmée, elle est dans l’appli. Je crie encore.', at: 'Il y a 2 h', lnk: 'v1' }] },
    karim: { open: '19 h', unread: true, m: [
      { f: 'l', x: 'Envoie-moi une série de pompes, je regarde l’épaule.', at: 'Lundi, 9 h' },
      { f: 'c', x: 'C’est dans l’appli. L’épaule tire en bas du mouvement.', at: 'Il y a 5 h', lnk: 'v2' }] },
    lea: { open: '3 h', unread: true, m: [
      { f: 'c', v: '0:31', x: 'Je découvre le squat, j’adore. Par contre je me demande si je descends assez bas. Tu me diras ?', at: 'Hier, 20 h 05', lnk: 'v3' },
      { f: 'c', x: 'Mardi j’ai seulement 40 min au lieu d’1 h. Je coupe quoi ?', at: 'Il y a 40 min', sum: 'Séance de mardi en 40 min au lieu d’1 h', prog: true }] },
    thomas: { open: null, since: '3 jours', m: [
      { f: 'l', v: '0:24', x: 'Sur ta traction australienne de vendredi : gainage parfait. Cette semaine, on garde 4 secondes à la descente.', at: 'Vendredi, 11 h 50' },
      { f: 'c', x: 'Merci ! Je garde 4 secondes.', at: 'Vendredi, 12 h 10', fyi: 'Merci' }] },
    julien: { open: null, since: '8 jours', m: [
      { f: 'c', x: 'Grosse semaine au boulot, je reprends lundi.', at: 'Il y a 8 jours' },
      { f: 'l', x: 'Ça marche. Même 2 séances, c’est top.', at: 'Il y a 8 jours' }] },
  };
  let msgP = 'camille';
  // Les messages du coaché reçus depuis la dernière réponse de Livio
  const newIn = (id) => { const L = [], m = convos[id].m; for (let i = m.length - 1; i >= 0 && m[i].f === 'c'; i--) L.unshift(m[i]); return L; };
  // Une question = un message qui n'est ni lié à une vidéo, ni « pour info »
  const qOf = (id) => (convos[id].unread ? [...newIn(id)].reverse().find((m) => !m.lnk && !m.fyi) : null);
  const lnkOf = (v) => (convos[v.who] ? convos[v.who].m.find((m) => m.lnk === v.id) : null);
  const fyiList = () => people.flatMap((p) => convos[p.id].m.filter((m) => m.fyi && !m.seen).map((m) => ({ p, m })));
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
    const win = `<p class="win ok"><i></i>${p.name} reçoit une notification WhatsApp : « Livio t’a répondu ». Il lit dans l’appli.</p>`;
    return `<div class="msg one">
        <section class="th2"><header><span class="av sm" style="background:${p.col}">${p.name[0]}</span><span class="tt"><b>${p.name}</b><small>Semaine ${p.week} sur 12 · dans l’appli</small></span></header>
          <div class="bbs" id="bbs">${bub}</div>${win}
          <div class="cmp2"><textarea id="mtx" rows="2" placeholder="Écris à ${p.name}…">${esc(msgDraft[msgP] || '')}</textarea>
            <button class="tb3" id="mvid" title="Retour vidéo" aria-label="Retour vidéo">${ico.cam}</button><button class="mic" id="mmic" aria-label="Note vocale">${ico.mic}</button><button class="btn dark" id="msend">Envoyer</button></div></section></div>`;
  }
  function bindMsg() {
    const bbs = $('#bbs'); bbs.scrollTop = bbs.scrollHeight;
    $$('[data-cv]').forEach((b) => (b.onclick = () => { msgDraft[msgP] = $('#mtx').value; msgP = b.dataset.cv; renderCoach(); }));
    const send = (m) => {
      const c = convos[msgP], n = byId[msgP].name;
      c.m.push(m); msgDraft[msgP] = ''; renderCoach();
      toast(`Envoyé à ${n}. Notif WhatsApp partie.`);
    };
    $('#msend').onclick = () => { const x = $('#mtx').value.trim(); if (!x) { toast('Écris un mot ou enregistre un vocal.'); return; } send({ f: 'l', x, at: 'À l’instant' }); };
    $('#mvid').onclick = () => openLib(msgP);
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
  PG.camille.S[1] = seance('B', 'Tirer, pousser en V', [row('Traction australienne', 3, '8 à 10', '4-4', 'Poids du corps'), row('Traction stricte', 3, '2', '3-3', 'Sans élastique', '2 min'),
    row('Pike push-up', 3, '6 à 8', '3-3', 'Poids du corps'), row('Fente bulgare', 3, '8 à 10', '3-3', '2 × 8 kg')]);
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

  const ppsNav = () => `<nav class="pps"><button data-trf class="ptrf ${trfOn ? 'on' : ''}">${ico.photo}Transformations</button>${people.map((x) => `<button data-pp="${x.id}" class="${x.id === progP ? 'on' : ''}"><i class="av sm" style="background:${x.col}">${x.name[0]}</i><span><b>${x.name}</b><small>Semaine ${x.week} sur 12</small></span>${x.sig || convos[x.id].unread ? '<em class="dot"></em>' : ''}</button>`).join('')}
    <span class="ppsep">Arrivées</span>${arrList().map((x) => `<button data-pp="${x.id}" class="arrb ${x.id === progP ? 'on' : ''}"><i class="av sm" style="background:${x.col}">${x.name[0]}</i><span><b>${x.name}</b><small>Arrivée · ${nDone(x)} sur 5</small></span>${todos().some((t) => t.p && t.p.id === x.id) ? '<em class="dot"></em>' : ''}</button>`).join('')}<button class="pnew" data-newarr>+ Nouveau coaché</button></nav>`;

  /* ---------- Photos : la transformation en un coup d'œil ---------- */
  // 1 série de photos toutes les 4 semaines. null = pas encore reçue.
  const PHK = { camille: [1.18, 0.9], thomas: [1.12], julien: [1.08, null], karim: [1.14, 1.04, 0.96], lea: [1.06] };
  const PHW = { camille: [61.8, 60.4], thomas: [82.4], julien: [88.0, null], karim: [74.0, 75.1, 76.2], lea: [67.5] };
  const PHT = { camille: [75, 70], thomas: [92], julien: [98, null], karim: [84, 82, 81], lea: [84] };
  const PHD = ['Départ', 'Semaine 4', 'Semaine 8', 'Semaine 12'];
  let trfOn = false, phA = 'Face', phX = 50;
  const phLast = (id) => { const K = PHK[id]; let j = 0; K.forEach((k, i) => { if (k != null) j = i; }); return j; };
  const sgn = (x, u) => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(Math.round(x * 10) / 10).toString().replace('.', ',')} ${u}`;
  function photosTab(p) {
    const K = PHK[p.id], W = PHW[p.id], T = PHT[p.id], j = phLast(p.id), nxt = 4 * K.length;
    const cmpr = j ? `<div class="card trf" data-auto="a"><div class="trfh"><span class="lbl">Avant / après</span><div class="pick sm">${['Face', 'Profil', 'Dos'].map((a) => `<button data-pha="${a}" class="${phA === a ? 'on' : ''}">${a}</button>`).join('')}</div></div>
        <div class="cmpr" id="cmpr"><div class="cmpa">${body(phA, K[0])}<em>${PHD[0]}</em></div><div class="cmpb" style="clip-path:inset(0 0 0 ${phX}%)">${body(phA, K[j])}<em>${PHD[j]}</em></div><i class="cmpl" style="left:${phX}%"></i>
          <input type="range" id="phX" min="0" max="100" value="${phX}" aria-label="Glisser pour comparer"></div>
        <div class="trn"><div><b>${sgn(W[j] - W[0], 'kg')}</b><small>poids</small></div><div><b>${sgn(T[j] - T[0], 'cm')}</b><small>tour de taille</small></div><div><b>${j * 4}</b><small>semaines</small></div></div>
        <button class="btn wide" id="phShare">Créer l’image avant/après</button></div>`
      : `<div class="card"><span class="lbl">Avant / après</span><p>1re comparaison en semaine 4. Les photos de départ sont prêtes.</p></div>`;
    return `<div class="phw">${cmpr}
      <div class="card"><span class="lbl">Toutes ses photos</span>
        <div class="frz" style="grid-template-columns:54px repeat(${K.length},minmax(0,1fr))"><span></span>${K.map((k, i) => `<b>${PHD[i]}<small>${W[i] != null ? String(W[i]).replace('.', ',') + ' kg' : 'En retard'}</small></b>`).join('')}
          ${['Face', 'Profil', 'Dos'].map((a) => `<span class="frl">${a}</span>${K.map((k) => (k == null ? '<div class="frc miss">Pas reçue</div>' : `<div class="frc">${body(a, k)}</div>`)).join('')}`).join('')}</div>
        <p class="muted sm">Prochaines photos : semaine ${nxt <= 12 ? nxt : 12}.</p></div></div>`;
  }
  function bindPhotos() {
    $$('#coach [data-pha]').forEach((b) => (b.onclick = () => { phA = b.dataset.pha; renderCoach(); }));
    const r = $('#phX'); if (r) r.oninput = () => { phX = +r.value; $('#cmpr .cmpb').style.clipPath = `inset(0 0 0 ${phX}%)`; $('#cmpr .cmpl').style.left = phX + '%'; };
    const sh = $('#phShare'); if (sh) sh.onclick = () => { const p = byId[progP], K = PHK[p.id], j = phLast(p.id);
      const { el } = modal(`<header class="cmp-h"><div><small>Avant / après</small><b>${p.name} · ${j * 4} semaines</b></div><button class="x" aria-label="Fermer">×</button></header>
        <div class="shr"><div class="shi"><div>${body(phA, K[0])}<small>${PHD[0]}</small></div><div>${body(phA, K[j])}<small>${PHD[j]}</small></div><p>Coaching Livio · ${sgn(PHW[p.id][j] - PHW[p.id][0], 'kg')} · ${sgn(PHT[p.id][j] - PHT[p.id][0], 'cm')} de taille</p></div>
          <p class="okline">${ico.check}${p.name} a accepté le partage de ses photos dans son contrat.</p>
          <div class="acts"><button class="btn dark" id="shDl">Télécharger l’image</button></div></div>`, 'shm');
      $('#shDl', el).onclick = () => toast('Image prête : 1080 × 1350, pour Instagram.'); };
  }
  function trfAll() {
    return `<section class="trfa"><h2>Transformations</h2><p class="muted">Départ et dernières photos de face. Clique pour le détail.</p>
      <div class="trg">${people.map((p) => { const K = PHK[p.id], j = phLast(p.id);
        return `<button class="trc" data-trp="${p.id}"><div class="trba"><div>${body('Face', K[0])}<small>Départ</small></div><div>${j ? body('Face', K[j]) : '<span class="trm">Semaine 4</span>'}<small>${j ? PHD[j] : 'À venir'}</small></div></div>
          <b>${p.name}</b><small>${j ? `${sgn(PHW[p.id][j] - PHW[p.id][0], 'kg')} · ${sgn(PHT[p.id][j] - PHT[p.id][0], 'cm')} de taille` : K[1] === null ? 'Photos du mois en retard' : '1re comparaison en semaine 4'}</small></button>`; }).join('')}</div></section>`;
  }
  // Ce qui attend Livio pour cette personne, en haut de sa fiche
  const TL = { review: (t) => `Préparer sa review de la ${REV[t.p.id].seance}`, msg: () => 'Répondre à son message', news: (t) => `Prendre de ses nouvelles · ${t.p.sig.t}`,
    video: (t) => `Retour vidéo · ${t.v.ex}`, point: () => 'Ouvrir son point du mois', end: () => 'Proposer la suite de l’accompagnement' };
  function todoBand(p) {
    const L = todos().filter((t) => t.p && t.p.id === p.id && TL[t.type]);
    return L.length ? `<div class="tband"><b>À faire pour ${p.name} · ${L.length}</b>${L.map((t) => `<button data-gotodo="${t.id}"><span>${esc(TL[t.type](t))}</span><small>${MIN[t.type]} min</small>${ico.chev}</button>`).join('')}</div>` : '';
  }
  function coachPeople() {
    if (trfOn) return ppsNav() + trfAll();
    if (ARR[progP]) return ppsNav() + arrFiche(ARR[progP]);
    const p = byId[progP], pr = PG[progP], c = convos[progP];
    const ups = pr.S.flatMap((x) => x.rows.filter((r) => r.up).map((r) => [x.k, r]));
    const body = fTab === 'msg' ? coachMsg() : fTab === 'prog' ? coachProg() : fTab === 'photos' ? photosTab(p) : `<div class="sv1">
        <section><h3>Ses 7 derniers jours</h3>${trkFull(p)}</section>
        <section><h3>Ce que ${p.name} dit</h3><p class="quote">« ${esc(p.quote)} »</p><div class="feel">${p.feel.map(([t, k]) => `<span class="chip ${k}">${esc(t)}</span>`).join('')}${p.win ? `<span class="chip win">★ ${esc(p.win)}</span>` : ''}</div></section>
        <section><h3>Ses assiettes de la semaine</h3>${MW[p.id] ? `<div class="mwp">${MW[p.id].map((k) => plate(k)).join('')}</div><p class="muted sm">${esc(MWS[p.id])}${mealSent[p.id] ? ` · ton retour : « ${esc(mealSent[p.id])} »` : ''}</p>` : '<p class="muted sm">Aucune photo cette semaine.</p>'}</section>
        <section><h3>En bref</h3><dl class="kv">
          <dt>Progressions validées</dt><dd>${ups.length ? ups.map(([k, r]) => `${esc(r.n)} : ${esc(r.up)} la prochaine fois`).join('<br>') : 'Aucune cette semaine'}</dd>
          <dt>Point du mois</dt><dd>${esc(p.ph.v)}${p.ph.d ? ' · ' + esc(p.ph.d) : ''}</dd>
          <dt>Matériel</dt><dd>${esc(EQ[p.id])}</dd>
          <dt>Accompagnement</dt><dd>12 semaines, du ${CT[p.id][0]} au ${CT[p.id][1]} · payé le ${CT[p.id][2]} · <button class="lnk" data-contract="${p.id}">Voir le contrat</button></dd></dl></section>
      </div>`;
    return `${ppsNav()}
      <div class="fh"><span class="av" style="background:${p.col}">${p.name[0]}</span><div class="tt"><h1>${p.name}</h1><small>${p.age} ans · ${esc(p.job)} · Semaine ${p.week} sur 12 · ${pr.S.length} séances par semaine</small></div>
        <button data-auto="m" class="btn sm gptb" data-gpt="${p.id}">${ico.copy}Copier pour ChatGPT</button>
        ${p.sig ? `<div class="sig ${p.sig.tone}"><b>${esc(p.sig.t)}</b>${esc(p.sig.d)}</div>` : ''}</div>
      ${todoBand(p)}
      <nav class="lnav sm ftab"><button data-ft="msg" class="${fTab === 'msg' ? 'on' : ''}">Échanges${c.unread ? ' <span class="nb">1</span>' : ''}</button><button data-ft="prog" class="${fTab === 'prog' ? 'on' : ''}">Programme</button><button data-ft="suivi" class="${fTab === 'suivi' ? 'on' : ''}">Suivi</button><button data-ft="photos" class="${fTab === 'photos' ? 'on' : ''}">Photos</button></nav>
      ${body}`;
  }
  function bindPeople() {
    $$('#coach [data-trf]').forEach((b) => (b.onclick = () => { trfOn = true; renderCoach(); }));
    $$('#coach [data-trp]').forEach((b) => (b.onclick = () => { trfOn = false; progP = b.dataset.trp; fTab = 'photos'; renderCoach(); scrollTo(0, 0); }));
    $$('[data-pp]').forEach((b) => (b.onclick = () => { trfOn = false; if (fTab === 'msg' && $('#mtx')) msgDraft[progP] = $('#mtx').value; progP = b.dataset.pp; progS = 0; progPh = null; progMenu = -1; renderCoach(); }));
    $$('#coach [data-ft]').forEach((b) => (b.onclick = () => { fTab = b.dataset.ft; renderCoach(); }));
    if (trfOn) return;
    if (ARR[progP]) { bindArr(); return; }
    ({ msg: bindMsg, prog: bindProg, suivi: () => {}, photos: bindPhotos })[fTab]();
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
          ${twinHtml(e.n, 'data-twin')}
          <span class="lbl">Alternatives</span><p class="alt">Plus facile : <b>${esc(others[0] || '·')}</b><br>Plus dur : <b>${esc(others[1] || '·')}</b></p>
          ${e.v ? `<p class="muted sm">Dans le programme de ${people.filter((p) => PG[p.id].S.some((x) => x.rows.some((r) => r.n === e.n))).length} coachés. Ils voient ta vidéo pendant la séance.</p><button class="btn wide" id="editEx">Modifier l’exercice</button>`
            : '<p class="muted sm">Texte et photo viennent de la base libre. Ta vidéo les remplacera.</p><button class="btn dark wide" id="filmEx">Filmer ma démo</button>'}
          <button class="btn wide" id="showEx" style="margin-top:8px">Montrer à un coaché en vidéo</button></div></div>`);
    const f = $('#filmEx', el) || $('#editEx', el); f.onclick = () => { close(); setTimeout(() => openAdd(e), 320); };
    $('#showEx', el).onclick = () => { close(); setTimeout(() => pickStudio('lib', { ex: e.id }), 320); };
    $$('[data-twin]', el).forEach((b) => (b.onclick = () => { const x = LIB.find((y) => y.n === b.dataset.twin); if (!x || x.id === e.id) return; close(); setTimeout(() => openEx(x), 320); }));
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
      const said = $('#ptxt', el).value.trim();
      const msg = `Livio a regardé ton point du mois. Ouvre l’appli pour lire son retour.`;
      $('#pside', el).innerHTML = `<div class="okc">${ico.check}</div><h3>C’est dans l’appli de ${p.name}.</h3>
        <div class="wa-prev"><small>Notification WhatsApp, envoyée toute seule</small><p>${esc(msg)}</p></div>
        <button class="lnk x" style="margin-top:12px">Fermer</button>`;
      x.done = true; answered.unshift(`Point du mois · ${p.name}`);
      $$('.x', el).forEach((b) => (b.onclick = () => { close(); renderCoach(); }));
      if (x.who === 'thomas') thomasPoint.reply = said || ($('#ptxt', el) ? '' : 'Livio a regardé ton point.');
    };
  }

  /* ---------- Arrivées : contrat, paiement, questionnaire, séance test, programme ----------
     Après le closing, Livio envoie 1 seul lien. Le coaché accepte, paie, répond.
     L'appli range tout et propose une séance test. Livio ajuste et envoie. */
  const EQUIP = [
    ['Barres et suspensions', ['Barre de traction', 'Anneaux', 'Barres parallèles', 'Parallettes', 'Espalier', 'Sangles TRX', 'Barre basse']],
    ['Poids libres', ['Haltères fixes', 'Haltères réglables', 'Barre et disques', 'Barre EZ', 'Kettlebells', 'Ceinture de lest', 'Gilet lesté', 'Sac de sable', 'Médecine ball', 'Slam ball', 'Poids de cheville']],
    ['Bancs et racks', ['Banc plat', 'Banc inclinable', 'Rack à squat', 'Banc à lombaires', 'GHD', 'Banc nordic', 'Box de saut', 'Landmine']],
    ['Machines', ['Poulie', 'Presse à cuisses', 'Hack squat', 'Smith machine', 'Leg extension', 'Leg curl', 'Tirage vertical', 'Chaise à abdos']],
    ['Petit matériel', ['Élastiques', 'Mini-bandes', 'Swiss ball', 'Balle à serrer', 'Rouleau de massage', 'Roue abdominale', 'Corde à sauter', 'Step', 'Tapis', 'Bâton']],
    ['Cardio', ['Rameur', 'Vélo', 'Tapis de course', 'Assault bike', 'SkiErg']],
  ];
  const GYM = ['Barre de traction', 'Barres parallèles', 'Haltères fixes', 'Barre et disques', 'Barre EZ', 'Kettlebells', 'Médecine ball', 'Banc plat', 'Banc inclinable', 'Rack à squat', 'Banc à lombaires', 'Box de saut',
    'Poulie', 'Presse à cuisses', 'Smith machine', 'Leg extension', 'Leg curl', 'Tirage vertical', 'Chaise à abdos', 'Élastiques', 'Swiss ball', 'Rouleau de massage', 'Tapis', 'Rameur', 'Vélo', 'Tapis de course'];
  const LIEUX = ['Salle', 'Maison', 'Extérieur'];
  const MOVES = ['Squat', 'Soulevé de terre', 'Tractions', 'Fentes', 'Dips', 'Pompes'];
  const DEFR = { Squat: 10, 'Soulevé de terre': 8, Tractions: 4, Fentes: 10, Dips: 5, Pompes: 8 };
  const LVL = ['Jamais', 'Je débute', 'À l’aise'];
  const GOALS = ['Réussir un mouvement', 'Gagner en force', 'Prendre du muscle', 'Perdre du gras', 'Avoir plus d’énergie', 'Bouger sans douleur'];
  const ZONES = ['Épaules', 'Bras', 'Pectoraux', 'Dos', 'Abdos', 'Fessiers', 'Cuisses', 'Mollets'];
  const LIKES = ['Tractions', 'Pompes', 'Dips', 'Squat', 'Fentes', 'Gainage', 'Course', 'Burpees', 'Sauts', 'Mobilité'];
  const PAINZ = ['Épaule', 'Coude', 'Poignet', 'Dos', 'Hanche', 'Genou', 'Cheville', 'Autre'];
  const OSTEPS = [['contract', 'Contrat'], ['paid', 'Paiement'], ['quiz', 'Questionnaire'], ['test', 'Séance test'], ['prog', 'Programme']];
  const VTX = {
    call: 'En vrai, je veux surtout retrouver de la force et ne plus avoir mal au dos au travail.',
    pain: 'Le bas du dos tire quand je reste assise longtemps. Mon kiné m’a dit de bouger plus, pas de contre-indication.',
    first: 'L’entraînement, parce que c’est ce qui me motive le plus.',
    more: 'Je suis un peu stressée de reprendre, ça fait 2 ans. Mais super motivée.',
  };
  const newA = () => ({ call: '', callOk: '', callFix: '', goals: [], zones: {}, since: '', mv: {}, days: '', dur: '', where: [], eq: {}, eqOther: '', pain: '', painZ: [], painTxt: '', likes: {},
    meals: '', bk: '', fast: '', hunger: '', diet: [], bed: '', wake: '', rest: '', first: '', voice: {}, voiceTx: {}, photos: {}, photosLater: false, more: '' });
  const ARR = {
    nora: { id: 'nora', name: 'Nora', age: 27, job: 'Graphiste, Nantes', col: '#9A7A6E', plan: '12 semaines · 3 séances par semaine', price: '390 €', start: 'lundi 14 décembre', end: 'dimanche 7 mars',
      steps: { linkSent: '2 déc.', contract: '2 déc.', payLink: '2 déc.', paid: '3 déc.', quiz: '4 déc.', testSent: null, testBack: null, prog: null }, quizAt: 5, photosAsked: '4 déc.', late: 3,
      back: { feel: 'Kiffé', liked: 'Les tractions à l’élastique', less: 'Le squat sur box, un peu facile', diff: 'Juste bien', word: 'Le roumain au kettlebell, je sens enfin mes ischios. Le genou a tenu.' },
      A: Object.assign(newA(), {
        call: 'Faire ta première traction stricte d’ici 12 semaines. Te sentir forte et à l’aise dans ton corps.', callOk: 'C’est ça',
        goals: ['Réussir un mouvement', 'Gagner en force', 'Avoir plus d’énergie'], zones: { Dos: 'dev', Épaules: 'dev', Fessiers: 'dev', Mollets: 'keep' }, since: 'Moins de 6 mois',
        mv: { Squat: { lv: 'Je débute', reps: 10, w: 'Charge', kg: '12' }, 'Soulevé de terre': { lv: 'Jamais' }, Tractions: { lv: 'Je débute', reps: 4, w: 'Élastique' },
          Fentes: { lv: 'À l’aise', reps: 10, w: 'Poids du corps' }, Dips: { lv: 'Jamais' }, Pompes: { lv: 'Je débute', reps: 6, w: 'Poids du corps' } },
        days: '3', dur: '1 h', where: ['Maison', 'Extérieur'], eq: { Maison: ['Barre de traction', 'Élastiques', 'Kettlebells', 'Tapis'], Extérieur: ['Barres parallèles', 'Barre basse'] }, eqOther: 'Kettlebell de 12 kg',
        pain: 'Oui', painZ: ['Genou'], painTxt: 'Genou gauche, gêne légère en descendant les escaliers.', likes: { Tractions: 'like', Gainage: 'like', Course: 'no', Burpees: 'no' },
        meals: '3', bk: 'Parfois', fast: 'Non', hunger: 'Forte par moments', diet: ['Rien de particulier'], bed: 'Minuit', wake: '7 h', rest: 'Bof', first: 'L’entraînement',
        voice: { more: '0:38' }, voiceTx: { more: 'Je travaille toute la journée sur écran, j’ai souvent le haut du dos raide le soir.' } }) },
    sofia: { id: 'sofia', name: 'Sofia', age: 33, job: 'Juriste, Bordeaux', col: '#7E8A6F', plan: '12 semaines · 3 séances par semaine', price: '390 €', start: 'lundi 21 décembre', end: 'dimanche 14 mars',
      steps: { linkSent: '5 déc.', contract: '5 déc.', payLink: '5 déc.', paid: null, quiz: null, testSent: null, testBack: null, prog: null }, quizAt: 0, payClaimed: false, payAge: 2,
      notes: `Résumé Fathom · Appel de closing · samedi 5 décembre, 11 h
Participants : Livio, Sofia

Sofia, 33 ans, juriste à Bordeaux. A arrêté le sport il y a 2 ans.
Objectif : retrouver de la force et réussir 10 pompes d’affilée.
Douleur : bas du dos qui tire au travail, rien de grave selon son kiné.
Disponibilités : 3 séances par semaine.
Salle : elle s’inscrit dans la salle à côté de son bureau.
Accord : accompagnement 12 semaines, 390 €, démarrage lundi 21 décembre.`,
      back: { feel: 'Kiffé', liked: 'Les pompes, j’en ai fait 6 !', less: 'Le gainage, dur', diff: 'Juste bien', word: 'Le dos va bien, je n’ai rien senti.' },
      A: Object.assign(newA(), { call: 'Retrouver de la force après 2 ans sans sport. Réussir 10 pompes d’affilée.', goals: ['Gagner en force', 'Réussir un mouvement'],
        pain: 'Oui', painZ: ['Dos'], painTxt: 'Bas du dos qui tire au travail, rien de grave selon son kiné.', days: '3', where: ['Salle'], pre: ['goals', 'pain', 'days', 'where'] }) },
  };
  const arrList = () => Object.values(ARR);
  // Contrats des coachés en cours : début, fin, payé le
  const CT = { camille: ['26 oct.', '17 janv.', '26 oct.'], thomas: ['23 nov.', '14 févr.', '22 nov.'], julien: ['9 nov.', '31 janv.', '8 nov.'], karim: ['12 oct.', '3 janv.', '11 oct.'], lea: ['30 nov.', '21 févr.', '28 nov.'] };
  const gptLast = { camille: 'jeudi 3 décembre', thomas: 'vendredi 4 décembre', julien: 'lundi 30 novembre', karim: 'mercredi 2 décembre', lea: 'samedi 5 décembre', nora: 'jeudi 3 décembre' };
  let endKarim = false;

  const isDone = (a) => ({ contract: !!a.steps.contract, paid: !!a.steps.paid, quiz: !!a.steps.quiz, test: !!a.steps.testBack, prog: !!a.steps.prog });
  const nDone = (a) => Object.values(isDone(a)).filter(Boolean).length;
  function stepSub(a) {
    const s = a.steps;
    return {
      contract: s.contract ? `Accepté le ${s.contract}` : s.linkSent ? `Lien envoyé le ${s.linkSent}` : 'Lien à envoyer',
      paid: s.paid ? `Reçu le ${s.paid}` : a.payClaimed ? 'Payé selon elle · à vérifier' : s.payLink ? `Lien envoyé le ${s.payLink}` : 'Dans le lien',
      quiz: s.quiz ? `Rempli le ${s.quiz}` : a.quizAt ? `En cours · étape ${a.quizAt} sur 5` : 'Pas commencé',
      test: s.testBack ? `Faite le ${s.testBack}` : s.testSent ? `Envoyée le ${s.testSent}` : s.paid && s.quiz ? 'À préparer' : 'Après paiement et questionnaire',
      prog: s.prog ? `Créé le ${s.prog}` : 'Après la séance test',
    };
  }
  function arrNow(a) {
    const s = a.steps;
    if (!s.linkSent) return 'Lien à envoyer';
    if (!s.contract) return 'Contrat à accepter';
    if (!s.paid) return a.payClaimed ? 'Paiement à vérifier' : 'Paiement attendu';
    if (!s.quiz) return a.quizAt ? `Questionnaire · étape ${a.quizAt} sur 5` : 'Questionnaire pas commencé';
    if (!s.testSent) return 'Séance test à préparer';
    if (!s.testBack) return 'Séance test envoyée';
    if (!s.prog) return 'Programme à construire';
    return `Prête · démarre le ${a.start}`;
  }
  const arrBlock = () => `<div class="h2"><h2>Arrivées</h2><span>${arrList().filter((a) => !a.steps.prog).length} en cours</span></div>
    <div class="roster2 arrl">${arrList().map((a) => `<button class="arow" data-goarr="${a.id}"><span class="av sm" style="background:${a.col}">${a.name[0]}</span><span class="tt"><b>${a.name}</b><small>${esc(arrNow(a))}</small></span>${odots(a)}</button>`).join('')}
      <button data-auto="m" class="arow newa" data-newarr><span class="av sm plus">+</span><span class="tt"><b>Nouveau coaché</b><small>Après un closing : colle les notes Fathom</small></span></button></div>`;
  const stepper = (a) => { const d = isDone(a), sub = stepSub(a), cur = OSTEPS.findIndex(([k]) => !d[k]);
    return `<ol class="onb">${OSTEPS.map(([k, t], i) => `<li class="${d[k] ? 'ok' : i === cur ? 'cur' : ''}"><i>${d[k] ? ico.check : i + 1}</i><b>${t}</b><small>${esc(sub[k])}</small></li>`).join('')}</ol>`; };
  const odots = (a) => { const d = isDone(a); return `<span class="odots">${OSTEPS.map(([k]) => `<i class="${d[k] ? 'on' : ''}"></i>`).join('')}</span>`; };

  // Textes courts tirés des réponses
  const has = (A, x) => Object.values(A.eq).some((l) => l.includes(x));
  const goalTxt = (A) => A.goals.length ? A.goals.join(' · ') : 'Pas répondu';
  const eqTxt = (A) => { const all = [...new Set(Object.values(A.eq).flat())]; return all.length ? `${A.where.join(' et ')} : ${all.slice(0, 5).join(', ')}${all.length > 5 ? ` et ${all.length - 5} autres` : ''}` : 'Pas répondu'; };
  const painOf = (A) => A.pain === 'Oui' ? `${A.painZ.join(', ') || 'Douleur'}${A.painTxt ? ' · ' + A.painTxt : ''}` : '';
  const mvTxt = (x) => !x.lv ? '·' : x.lv === 'Jamais' ? 'Jamais pratiqué' : `${x.lv} · ${x.reps || '?'} rép. · ${x.w === 'Charge' ? (x.kg ? x.kg + ' kg' : 'avec charge') : (x.w || 'Poids du corps').toLowerCase()}${x.pain ? ' · gêne' : ''}`;

  // La séance test proposée : son matériel, son niveau, ses douleurs
  function genTest(a) {
    const A = a.A, lv = (m) => (A.mv[m] || {}).lv || 'Jamais', rp = (m) => (A.mv[m] || {}).reps || DEFR[m], pz = A.pain === 'Oui' ? A.painZ : [];
    const kb = has(A, 'Kettlebells') ? 'au kettlebell' : has(A, 'Haltères fixes') || has(A, 'Haltères réglables') ? 'aux haltères' : null;
    const R = [];
    if (has(A, 'Barre de traction') || has(A, 'Anneaux')) {
      if (lv('Tractions') === 'À l’aise') R.push(['Traction stricte', `3 × ${Math.max(2, rp('Tractions') - 2)}`, `Tractions à l’aise : ${rp('Tractions')} rép., on garde de la marge`]);
      else if (has(A, 'Élastiques')) R.push(['Traction à l’élastique', `3 × ${Math.max(4, rp('Tractions'))}`, 'Tractions en débutant : l’élastique donne l’amplitude complète']);
      else R.push(['Traction négative', '3 × 3', 'Sans élastique : on travaille la descente, 5 secondes']);
    } else if (has(A, 'Barre basse') || has(A, 'Sangles TRX')) R.push(['Traction australienne', '3 × 8', 'Pas de barre haute : on tire sous la barre basse']);
    else if (kb) R.push([`Rowing ${kb}`, '3 × 10', 'Pas de barre : on tire avec la charge']);
    else R.push(['Tirage à l’élastique', '3 × 12', 'Peu de matériel : l’élastique suffit pour démarrer']);
    if (pz.includes('Genou')) R.push(['Squat sur box', '3 × 10', 'Genou signalé : profondeur contrôlée par la box']);
    else if (has(A, 'Rack à squat') && has(A, 'Barre et disques') && lv('Squat') === 'À l’aise') R.push(['Squat à la barre', '3 × 8', 'Squat à l’aise et un rack : on charge la barre']);
    else if (kb) R.push([`Squat gobelet ${kb}`, '3 × 10', has(A, 'Rack à squat') ? 'On apprend le geste avant la barre' : 'Pas de rack : gobelet, simple et sûr']);
    else R.push(['Squat au poids du corps', '3 × 12', 'Sans charge : tempo lent, 4 secondes']);
    if (pz.includes('Dos')) R.push(['Pont fessier', '3 × 12', 'Dos signalé : on commence au sol']);
    else if (has(A, 'Barre et disques') && lv('Soulevé de terre') !== 'Jamais') R.push(['Soulevé de terre roumain à la barre', '3 × 8', 'Déjà pratiqué : on reprend à la barre']);
    else if (kb) R.push([`Soulevé de terre roumain ${kb}`, '3 × 10', lv('Soulevé de terre') === 'Jamais' ? '1re fois : on apprend la charnière, charge légère' : 'Charnière avec son matériel']);
    else R.push(['Pont fessier', '3 × 12', 'Sans charge : on apprend à pousser avec les hanches']);
    if (pz.includes('Épaule') || pz.includes('Coude')) R.push(['Pompes mains surélevées', '3 × 8', 'Épaule ou coude signalé : angle plus doux']);
    else if ((has(A, 'Barres parallèles') || has(A, 'Anneaux')) && lv('Dips') === 'À l’aise') R.push(['Dips', `3 × ${Math.max(3, rp('Dips') - 2)}`, 'Dips à l’aise et des barres : on garde de la marge']);
    else if (lv('Pompes') === 'Jamais') R.push(['Pompes mains surélevées', '3 × 8', '1re fois : mains sur un banc ou une chaise']);
    else R.push(['Pompes', `3 × ${Math.max(4, rp('Pompes') - 1)}`, `Pompes : ${rp('Pompes')} rép. aujourd’hui, on garde 1 de marge`]);
    R.push(lv('Tractions') === 'À l’aise' && lv('Pompes') === 'À l’aise' ? ['Hollow body', '3 × 25 s', 'Bon niveau : gainage plus exigeant'] : ['Planche', '3 × 30 s', 'Gainage de base']);
    if (Object.values(A.voiceTx).some((t) => /dos/i.test(t)) && !pz.includes('Dos')) R.push(['Rotation thoracique', '2 × 8 par côté', 'Haut du dos raide le soir : dit dans son vocal']);
    return R.map(([n, sr, why]) => ({ n, sr, why }));
  }

  function briefHtml(a) {
    const A = a.A, s = a.steps, nr = '<span class="nr">Pas répondu</span>';
    const notesD = a.notes ? `<details class="fnotes"><summary>Notes Fathom complètes</summary><pre class="gpt">${esc(a.notes)}</pre></details>` : '';
    if (!s.quiz) return `<section class="card ob-brief"><div class="obh"><span class="lbl">Ce qu’il faut savoir sur ${a.name}</span><small class="muted">Pré-rempli depuis l’appel</small></div>
      <p class="muted sm" style="margin-bottom:10px">Le questionnaire complète le reste.${a.quizAt ? ` ${a.name} en est à l’étape ${a.quizAt} sur 5.` : ''}</p>
      ${A.pain === 'Oui' ? `<div class="sig brume"><b>À surveiller : ${esc(A.painZ.join(', ') || 'une douleur')}</b>${esc(A.painTxt || '')}</div>` : ''}
      <dl class="kv"><dt>Ce qu’on s’est dit</dt><dd>« ${esc(A.call)} »</dd>
        ${A.goals.length ? `<dt>Objectifs</dt><dd>${A.goals.map(esc).join(' · ')}</dd>` : ''}
        ${A.days || A.dur ? `<dt>Cadre</dt><dd>${A.days ? A.days + ' jours par semaine' : ''}${A.days && A.dur ? ' · ' : ''}${A.dur || ''}</dd>` : ''}
        ${A.since ? `<dt>S’entraîne depuis</dt><dd>${esc(A.since)}</dd>` : ''}
        ${A.where.length ? `<dt>Matériel évoqué</dt><dd>${A.where.map((l) => `${l} : ${(A.eq[l] || []).join(', ') || 'à préciser'}`).join('<br>')}</dd>` : ''}</dl>${notesD}</section>`;
    const zd = ZONES.filter((z) => A.zones[z] === 'dev'), zk = ZONES.filter((z) => A.zones[z] === 'keep');
    const like = LIKES.filter((k) => A.likes[k] === 'like'), no = LIKES.filter((k) => A.likes[k] === 'no');
    const daily = [A.meals && `${A.meals} repas`, A.bk && `petit-déj : ${A.bk.toLowerCase()}`, A.fast && A.fast !== 'Non' && A.fast.toLowerCase().replace('oui', 'saute des repas'), A.hunger && `faim : ${A.hunger.toLowerCase()}`,
      A.diet.filter((x) => x !== 'Rien de particulier').join(', ')].filter(Boolean).join(' · ');
    const sleep = A.bed || A.wake ? `Coucher ${A.bed || '?'}, lever ${A.wake || '?'}${A.rest ? `, au réveil : ${A.rest.toLowerCase()}` : ''}` : '';
    const lvRows = MOVES.map((m) => { const x = A.mv[m] || {}; return `<tr><td>${m}</td><td><span class="lvb ${x.lv === 'À l’aise' ? 'hi' : x.lv === 'Je débute' ? 'mid' : ''}">${x.lv || '·'}</span></td><td>${x.lv && x.lv !== 'Jamais' ? esc(mvTxt(x).split(' · ').slice(1).join(' · ')) : ''}</td></tr>`; }).join('');
    const eq = A.where.length ? A.where.map((l) => `<div class="eql"><small>${l}</small><div>${(A.eq[l] || []).map((x) => `<span class="chip">${esc(x)}</span>`).join('') || nr}</div></div>`).join('') : nr;
    const vocals = Object.keys(A.voiceTx).map((k) => `<p class="lastm" data-auto="a"><small>Son vocal · ${A.voice[k]} · transcrit</small>« ${esc(A.voiceTx[k])} »</p>`).join('');
    const nph = Object.keys(A.photos).length;
    return `<section class="card ob-brief"><div class="obh"><span class="lbl">Ce qu’il faut savoir sur ${a.name}</span><small class="muted">Questionnaire du ${s.quiz}</small></div>
      ${A.pain === 'Oui' ? `<div class="sig brume"><b>À surveiller : ${esc(A.painZ.join(', ') || 'une douleur')}</b>${esc(A.painTxt || 'Sans précision.')}</div>` : ''}
      <dl class="kv">
        <dt>Ce qu’on s’est dit</dt><dd>« ${esc(A.call)} » ${A.callOk === 'C’est ça' ? '<span class="chip ok">confirmé</span>' : A.callOk === 'Je corrige' ? `<br>Corrigé : « ${esc(A.callFix || A.voiceTx.call || '')} »` : ''}</dd>
        <dt>Objectifs</dt><dd>${A.goals.length ? `<b>1. ${esc(A.goals[0])}</b>${A.goals.slice(1).map((g, i) => `<br>${i + 2}. ${esc(g)}`).join('')}` : nr}</dd>
        <dt>Zones</dt><dd>${zd.length ? 'À développer : ' + zd.join(', ') : ''}${zd.length && zk.length ? '<br>' : ''}${zk.length ? 'À maintenir : ' + zk.join(', ') : ''}${zd.length || zk.length ? '' : 'Aucune préférence'}</dd>
        <dt>Cadre</dt><dd>${A.days ? `${A.days} jours par semaine` : nr}${A.dur ? ' · ' + A.dur : ''}${A.since ? `<br>S’entraîne depuis : ${A.since.toLowerCase()}` : ''}</dd>
        <dt>Aime · évite</dt><dd>${like.length ? '♥ ' + like.join(', ') : '·'}${no.length ? `<br>✕ ${no.join(', ')}` : ''}</dd>
        <dt>Quotidien</dt><dd>${daily || nr}${sleep ? `<br>${sleep}` : ''}</dd>
        <dt>Commencer par</dt><dd><b>${esc(A.first || '·')}</b></dd>
        <dt>Photos de départ</dt><dd>${nph >= 3 ? 'Faites' : A.photosLater || a.photosAsked ? `<span class="warn">À faire</span>${a.late ? ` · ${a.late} jours de retard` : ''}` : nr}</dd>
      </dl>
      <span class="lbl sub2">Son niveau</span><table class="lvt">${lvRows}</table>
      <span class="lbl sub2">Son matériel</span>${eq}${A.eqOther ? `<p class="muted sm">Autre : ${esc(A.eqOther)}</p>` : ''}
      ${vocals ? `<span class="lbl sub2">Ses vocaux</span>${vocals}` : ''}${A.more ? `<p class="lastm" data-auto="a"><small>Son mot</small>« ${esc(A.more)} »</p>` : ''}${notesD}</section>`;
  }

  function testHtml(a) {
    const s = a.steps;
    if (!s.paid || !s.quiz) return `<section class="card ob-test"><span class="lbl">Séance test</span><p class="muted sm">Proposée ici dès que le paiement et le questionnaire sont là. Elle part de son matériel, son niveau et ses douleurs.</p></section>`;
    if (!a.test) a.test = genTest(a);
    const edit = !s.testSent;
    return `<section class="card ob-test"><div class="obh"><span class="lbl">Séance test · full body · ≈ 45 min</span>${edit ? '<small class="muted">Proposée, à ajuster</small>' : `<small class="muted">Envoyée le ${s.testSent}</small>`}</div>
      <p class="tl0">Échauffement · 8 min</p>
      <ol class="tl2">${a.test.map((r, i) => `<li><span class="tt"><b>${esc(r.n)}</b><small>${esc(r.why)}</small></span><em>${esc(r.sr)}</em>
        ${edit ? `<span class="tla"><button class="lnk" data-tsw="${i}">Changer</button><button class="lnk" data-trm="${i}">Retirer</button></span>` : ''}</li>`).join('')}</ol>
      <p class="tl0">Mobilité de fin · 6 min</p>
      ${edit ? `<div class="acts"><button class="btn sm" id="tAdd">+ Ajouter un exercice</button><button class="btn sm ${a.lvRec ? 'rec' : ''}" id="tVoc">${a.lvRec ? ico.stop + 'Appuie pour arrêter' : a.lvVoice ? ico.check + `Ton vocal · ${a.lvVoice}` : ico.mic + `Un vocal pour ${a.name}`}</button></div>` : ''}
      <p class="muted sm">Chaque exercice nouveau arrive avec ta démo, tes consignes et les erreurs fréquentes.</p></section>`;
  }

  const contractCard = (a) => `<section class="card ob-ct"><span class="lbl">Contrat</span>
      <dl class="kv"><dt>Formule</dt><dd>${a.plan}</dd><dt>Prix</dt><dd>${a.price} · Revolut${a.steps.paid ? ` · payé le ${a.steps.paid}` : ' · <span class="warn">en attente</span>'}</dd>
        <dt>Début</dt><dd>${a.start}</dd><dt>Fin</dt><dd>${a.end} · alerte 30 jours avant</dd></dl>
      <div class="acts"><button class="btn sm" data-contract="${a.id}">Voir le contrat</button><button class="btn sm" data-ctrep>Remplacer le fichier</button></div>
      <p class="muted sm">Rédigé par ChatGPT à partir des notes Fathom du closing. ${a.steps.contract ? `Accepté par ${a.name} le ${a.steps.contract}` : 'En attente de son accord'}</p></section>`;

  const backHtml = (a) => { const r = a.back; return `<div class="back2"><span class="chip ok">${esc(r.feel)}</span><dl class="kv"><dt>A aimé</dt><dd>${esc(r.liked)}</dd><dt>Moins aimé</dt><dd>${esc(r.less)}</dd><dt>Difficulté</dt><dd>${esc(r.diff)}</dd></dl><p class="quote">« ${esc(r.word)} »</p></div>`; };

  function arrFiche(a) {
    const s = a.steps;
    let next;
    if (!s.linkSent) next = `<b>Envoie son lien à ${a.name}.</b><p>1 message WhatsApp : son contrat, le paiement Revolut et son questionnaire déjà pré-rempli.</p>
      <div class="acts"><button class="btn dark wa2" id="sendLink">${ico.wa}Envoyer le lien sur WhatsApp</button></div>`;
    else if (!s.contract) next = `<b>Lien envoyé le ${s.linkSent}</b><p>${a.name} accepte son contrat, paie et remplit son questionnaire. Tu reçois une alerte à chaque étape.</p>`;
    else if (!s.paid) next = `<b>Vérifie ton Revolut : ${a.price} attendus.</b><p>${a.payClaimed ? `${a.name} a appuyé sur « C’est fait, j’ai payé ».` : `Lien envoyé le ${s.payLink}`} Compte perso : tu coches à la main. Avec Revolut Business, la case se cochera toute seule.</p>
      <div class="acts"><button class="btn dark" data-paid="${a.id}">${ico.check}Oui, ${a.price} reçus</button></div>`;
    else if (!s.quiz) next = `<b>${a.name} remplit son questionnaire.</b><p>${a.quizAt ? `Étape ${a.quizAt} sur 5.` : 'Pas encore commencé.'} Tu reçois une alerte dès qu’elle l’envoie.</p>`;
    else if (!s.testSent) next = `<b>Ajuste sa séance test, puis envoie-la.</b><p>Proposée à partir de son matériel, de son niveau et de ses douleurs. Change ce que tu veux.</p>
      <div class="acts"><button class="btn dark" id="sendTest">Envoyer la séance test à ${a.name}</button></div>`;
    else if (!s.testBack) next = `<b>Séance test envoyée le ${s.testSent}</b><p>Tu reçois une alerte quand ${a.name} l’a faite, avec son retour.</p><button class="lnk" id="simBack">Simuler son retour (maquette)</button>`;
    else if (!s.prog) next = `<b>Son retour est arrivé. Construis son programme.</b>${backHtml(a)}
      <div class="acts"><button class="btn dark" id="mkProg">Créer son programme à partir de la séance test</button></div>`;
    else next = `<b>Tout est prêt.</b><p>Programme créé : 3 séances par semaine, sur 12 semaines. ${a.name} démarre le ${a.start} et rejoint « Tes coachés » ce jour-là.</p>`;
    return `<div class="fh"><span class="av" style="background:${a.col}">${a.name[0]}</span><div class="tt"><h1>${a.name}</h1><small>${a.age} ans · ${esc(a.job)} · Arrivée · ${nDone(a)} étapes sur 5</small></div>
        <button data-auto="m" class="btn sm gptb" data-gpt="${a.id}">${ico.copy}Copier pour ChatGPT</button></div>
      ${stepper(a)}
      <div class="card nexta"><span class="lbl">Ta prochaine action</span>${next}</div>
      <div class="arrg"><div>${briefHtml(a)}</div><div>${testHtml(a)}${contractCard(a)}</div></div>`;
  }

  function bindArr() {
    const a = ARR[progP];
    const on = (id, f) => { const b = $('#' + id); if (b) b.onclick = f; };
    on('sendLink', () => { a.steps.linkSent = a.steps.payLink = '7 déc.'; answered.unshift(`Lien envoyé · ${a.name}`); renderCoach(); toast(`Lien envoyé sur WhatsApp à ${a.name}.`); });
    on('sendTest', () => { a.steps.testSent = '7 déc.'; answered.unshift(`Séance test envoyée · ${a.name}`); renderCoach(); toast(`Séance test envoyée à ${a.name}. Elle la retrouve dans son appli.`); });
    on('simBack', () => { a.steps.testBack = '7 déc.'; renderCoach(); toast(`${a.name} a fait sa séance test. Son retour est arrivé.`); });
    on('mkProg', () => { a.steps.prog = '7 déc.'; answered.unshift(`Programme créé · ${a.name}`); renderCoach(); toast('Programme créé : 3 séances, à partir de la séance test.'); });
    on('tAdd', () => pickEx(`Séance test de ${a.name}`, (e) => { a.test.push({ n: e.n, sr: '3 × 10', why: 'Ajouté par toi' }); renderCoach(); }));
    on('tVoc', () => {
      if (a.lvRec) { clearInterval(a.lvRec); a.lvRec = null; a.lvVoice = `0:${String(Math.max(a.lvS, 6)).padStart(2, '0')}`; renderCoach(); toast(`Vocal ajouté à la séance test de ${a.name}.`); return; }
      a.lvS = 0; a.lvRec = setInterval(() => a.lvS++, 1000); renderCoach();
    });
    $$('[data-tsw]').forEach((b) => (b.onclick = () => { const i = +b.dataset.tsw; pickEx(`Remplacer : ${a.test[i].n}`, (e) => { a.test[i] = { n: e.n, sr: a.test[i].sr, why: 'Choisi par toi' }; renderCoach(); }); }));
    $$('[data-trm]').forEach((b) => (b.onclick = () => { a.test.splice(+b.dataset.trm, 1); renderCoach(); }));
    $$('[data-ctrep]').forEach((b) => (b.onclick = () => toast('Choisis le PDF du contrat (maquette).')));
  }

  // Le dossier pour ChatGPT : ce qui est nouveau depuis la dernière copie
  function gptText(id) {
    const a = ARR[id];
    if (a) {
      const A = a.A, L = [`${a.name}, ${a.age} ans, ${a.job}. Nouvelle coachée.`, `Contrat : ${a.plan}, ${a.price}, du ${a.start} au ${a.end}. Paiement : ${a.steps.paid ? 'reçu le ' + a.steps.paid : 'en attente'}.`, `Ce qu’on s’est dit au closing : ${A.call}`];
      if (a.steps.quiz) {
        L.push(`Objectifs : ${goalTxt(A)}.`, `Zones à développer : ${ZONES.filter((z) => A.zones[z] === 'dev').join(', ') || 'aucune'}. À maintenir : ${ZONES.filter((z) => A.zones[z] === 'keep').join(', ') || 'aucune'}.`,
          `Cadre : ${A.days || '?'} jours par semaine, ${A.dur || '?'}. S’entraîne depuis : ${A.since || '?'}.`, 'Niveau :', ...MOVES.map((m) => `- ${m} : ${mvTxt(A.mv[m] || {})}`),
          `Matériel : ${A.where.map((l) => `${l} (${(A.eq[l] || []).join(', ') || 'rien coché'})`).join(' ; ')}${A.eqOther ? '. Autre : ' + A.eqOther : ''}.`,
          `Douleur : ${painOf(A) || 'aucune'}.`, `Aime : ${LIKES.filter((k) => A.likes[k] === 'like').join(', ') || '?'}. Évite : ${LIKES.filter((k) => A.likes[k] === 'no').join(', ') || '?'}.`,
          `Quotidien : ${A.meals || '?'} repas, petit-déj ${A.bk || '?'}, jeûne ${A.fast || '?'}, faim ${A.hunger || '?'}. Sommeil : coucher ${A.bed || '?'}, lever ${A.wake || '?'}, réveil ${A.rest || '?'}.`,
          `Veut commencer par : ${A.first || '?'}.`, ...Object.keys(A.voiceTx).map((k) => `Son vocal (transcrit) : ${A.voiceTx[k]}`));
        if (a.test) L.push('Séance test :', ...a.test.map((r) => `- ${r.n}, ${r.sr} (${r.why})`));
        if (a.steps.testBack) L.push(`Retour sur la séance test : ${a.back.feel}. Aimé : ${a.back.liked}. Moins aimé : ${a.back.less}. ${a.back.word}`);
      } else L.push(`Questionnaire : ${a.quizAt ? 'en cours, étape ' + a.quizAt + ' sur 5' : 'pas commencé'}.`);
      if (a.notes) L.push('Notes Fathom du closing :', a.notes);
      return L.join('\n');
    }
    const p = byId[id], t = track(p), c = convos[id], pr = PG[id];
    return [`${p.name}, ${p.age} ans, ${p.job}. Semaine ${p.week} sur 12. Contrat jusqu’au ${CT[id][1]}.`,
      `Depuis le ${gptLast[id]} :`, ...t.map((x) => `- ${x.l} : ${x.v}${x.d ? ' (' + x.d + ')' : ''}`),
      p.sig ? `- À regarder : ${p.sig.t}. ${p.sig.d}` : '', `- Ressenti : ${p.feel.map((f) => f[0]).join(', ')}. Dernier mot : « ${p.quote} »`,
      'Derniers messages :', ...c.m.slice(-3).map((m) => `- ${m.f === 'c' ? p.name : 'Livio'} (${m.at})${m.v ? ', vocal transcrit' : ''} : ${m.x}`),
      `Vidéos reçues : ${queue.filter((v) => v.who === id).map((v) => `${v.ex}, ${v.when.toLowerCase()} : « ${v.note} »`).join(' ; ') || 'aucune nouvelle'}.`,
      `Assiettes : ${MWS[id] || 'aucune photo cette semaine'}.`, 'Son programme :', ...pr.S.map((x) => `- Séance ${x.k} : ${x.rows.map((r) => r.n).join(', ')}`)].filter(Boolean).join('\n');
  }
  function openGpt(id) {
    const w = ARR[id] || byId[id], last = gptLast[id];
    const { el, close } = modal(`<header class="cmp-h"><div><small>Pour ChatGPT</small><b>Le dossier de ${w.name}</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="gptw"><p class="muted sm">${last ? `Ce qui est nouveau depuis ta dernière copie, le ${last}.` : 'Tout son dossier, pour démarrer son chat.'} Colle-le dans le chat de ${w.name} sur ChatGPT.</p>
        <pre class="gpt">${esc(gptText(id))}</pre>
        <div class="acts"><button class="btn dark" id="gptCopy">${ico.copy}Copier le texte</button></div>
        <p class="muted sm">Plus tard : ChatGPT lira ce dossier tout seul, toujours à jour.</p></div>`, 'gptm');
    $('#gptCopy', el).onclick = () => {
      try { navigator.clipboard.writeText(gptText(id)).catch(() => {}); } catch (e) { /* maquette */ }
      gptLast[id] = 'aujourd’hui'; close(); toast(`Copié. Colle-le dans le chat de ${w.name} sur ChatGPT.`);
    };
  }
  function openContract(id) {
    const a = ARR[id], n = (a || byId[id]).name;
    const c = a ? { plan: a.plan, price: a.price, start: a.start, end: a.end, ok: a.steps.contract } : { plan: '12 semaines · 3 séances par semaine', price: '390 €', start: CT[id][0], end: CT[id][1], ok: CT[id][0] };
    const { el } = modal(`<header class="cmp-h"><div><small>Contrat · PDF</small><b>Accompagnement de ${n}</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="ctdoc"><p>Entre <b>Livio</b>, coach, et <b>${n}</b>.</p>
        <dl class="kv"><dt>Formule</dt><dd>${c.plan}</dd><dt>Durée</dt><dd>Du ${c.start} au ${c.end}</dd><dt>Prix</dt><dd>${c.price}, payé en une fois par Revolut</dd>
          <dt>Comprend</dt><dd>Programme sur mesure, retours vidéo, messages dans l’appli, point du mois</dd><dt>Accepté le</dt><dd>${c.ok}</dd></dl>
        <p class="muted sm">Rédigé par ChatGPT à partir des notes Fathom du closing, sur le modèle de Livio.</p>
        <div class="acts"><button class="btn dark" id="ctDl">Télécharger le PDF</button></div></div>`, 'ctm');
    $('#ctDl', el).onclick = () => toast('Le PDF se télécharge (maquette).');
  }

  /* ---------- Nouveau coaché : après le closing, Livio colle les notes Fathom ----------
     L'appli lit les notes et pré-remplit la fiche et le questionnaire. Le coaché confirme au lieu de réécrire. */
  const FATHOM_EX = `Résumé Fathom · Appel de closing · lundi 7 décembre, 18 h 30
Participants : Livio, Inès

Inès, 29 ans, infirmière à Lyon. Muscu en salle depuis 1 an, surtout sur machines.
Objectif : réussir ses premières tractions et prendre du muscle sur le haut du corps.
Douleur : poignet droit, gêne sur les pompes depuis l’été.
Disponibilités : 3 séances par semaine, 1 h, horaires décalés à cause des gardes.
Salle : rack, haltères, poulies, barre de traction. Elle a aussi des élastiques à la maison.
Accord : accompagnement 12 semaines, 390 €, démarrage lundi 14 décembre.
Prochaines étapes : Livio envoie le contrat, le lien de paiement et le questionnaire.`;
  const EQK = [[/rack/i, 'Rack à squat'], [/halt[eè]re/i, 'Haltères fixes'], [/poulie/i, 'Poulie'], [/barre de traction|barre fixe/i, 'Barre de traction'], [/anneau/i, 'Anneaux'], [/kettlebell/i, 'Kettlebells'],
    [/[ée]lastique/i, 'Élastiques'], [/\bbanc\b/i, 'Banc plat'], [/parall[eè]le/i, 'Barres parallèles'], [/trx|sangle/i, 'Sangles TRX'], [/swiss ?ball|gros ballon/i, 'Swiss ball'], [/rameur/i, 'Rameur'],
    [/disques|barre olympique/i, 'Barre et disques'], [/presse/i, 'Presse à cuisses'], [/tapis de course/i, 'Tapis de course']];
  const GKW = [[/traction|muscle-up|handstand|dips|pompes? d.affil/i, 'Réussir un mouvement'], [/muscle|masse/i, 'Prendre du muscle'], [/force|plus fort/i, 'Gagner en force'],
    [/perdre|gras|s[eè]che|mincir/i, 'Perdre du gras'], [/[ée]nergie|en forme/i, 'Avoir plus d’énergie'], [/sans douleur|soulager|mal au dos/i, 'Bouger sans douleur']];
  const PZK = { Épaule: /[ée]paule/i, Coude: /coude/i, Poignet: /poignet/i, Dos: /\bdos\b|lombaire/i, Hanche: /hanche/i, Genou: /genou/i, Cheville: /cheville/i };
  const cap = (x) => (x ? x[0].toUpperCase() + x.slice(1) : x);
  // Maquette : quelques règles simples. En vrai, une IA lit les notes.
  function parseNotes(t) {
    const line = (re) => { const l = t.split('\n').find((x) => re.test(x)); return l ? l.replace(/^[^:]*:\s*/, '').trim() : ''; };
    const m = (re, i = 1) => { const r = t.match(re); return r ? r[i].trim() : ''; };
    const obj = line(/^\s*objectif/i), pain = line(/^\s*(douleur|blessure)/i), eq = {}, where = [];
    t.split(/[.\n]/).forEach((s) => {
      const l = /maison|chez (elle|lui|moi)/i.test(s) ? 'Maison' : /parc|ext[ée]rieur|dehors/i.test(s) ? 'Extérieur' : /salle/i.test(s) ? 'Salle' : null;
      if (!l) return;
      if (!where.includes(l)) where.push(l);
      EQK.forEach(([re, n]) => { if (re.test(s)) (eq[l] = eq[l] || []).includes(n) || eq[l].push(n); });
    });
    const sinceT = m(/depuis\s+(\d+\s*(?:ans?|mois))/i), sinceN = parseInt(sinceT, 10) || 0;
    const h = t.replace(/^Résumé.*$/m, '').match(/\b(\d)\s*h(?:\s*(\d{2}))?\b/); // l'heure de l'appel, en en-tête, n'est pas une durée
    return {
      name: m(/Participants\s*:\s*Livio,\s*([^\s,\n]+)/i) || m(/^\s*([A-ZÉ][a-zéèëï-]+),\s*\d{2}\s*ans/m),
      age: m(/(\d{2})\s*ans/), job: cap(m(/\d{2}\s*ans,\s*([^.\n]+)/)), phone: '',
      call: cap(obj) || t.trim().slice(0, 160), goals: GKW.filter(([re]) => re.test(obj || t)).map(([, g]) => g).slice(0, 3),
      pain: pain ? 'Oui' : '', painZ: Object.keys(PZK).filter((k) => PZK[k].test(pain)), painTxt: cap(pain),
      days: m(/(\d)\s*(?:s[ée]ances?|fois|jours?)\s*par semaine/i), dur: h ? `${h[1]} h${h[2] ? ' ' + h[2] : ''}` : '',
      since: !sinceT ? '' : /mois/.test(sinceT) ? (sinceN < 6 ? 'Moins de 6 mois' : '6 mois à 2 ans') : sinceN >= 2 ? 'Plus de 2 ans' : '6 mois à 2 ans',
      where, eq, weeks: m(/(\d+)\s*semaines/) || '12', price: m(/(\d[\d\s]*)\s*€/) ? m(/(\d[\d\s]*)\s*€/) + ' €' : '', start: m(/(?:d[ée]marrage|d[ée]but|commence)\s+(?:le\s+)?([^.,\n]+)/i),
    };
  }
  let NOTES0 = null;
  const COLS = ['#8E7A9C', '#7A8E8A', '#A0785F', '#6F7F8C', '#8C7B6B'];
  function openNew() {
    let step = 'paste', notes = NOTES0 || FATHOM_EX, F = null, ctFile = null;
    const { el, close } = modal(`<header class="cmp-h"><div><small>Après le closing</small><b>Nouveau coaché</b></div><button class="x" aria-label="Fermer">×</button></header><div class="nwb"></div>`, 'nwm');
    const B = $('.nwb', el);
    const steps = () => `<ol class="nwst">${['Les notes', 'Vérifier', 'Envoyer'].map((t, i) => `<li class="${['paste', 'check', 'send'].indexOf(step) >= i ? 'on' : ''}"><i>${i + 1}</i>${t}</li>`).join('')}</ol>`;
    const fromF = (k) => (F.src || []).includes(k), fill = (k) => (fromF(k) ? ' fill' : ''); // vert = vient de Fathom, pas ce que Livio tape
    const inp = (k, l, ph = '') => `<label class="nwf${fill(k)}"><span>${l}${fromF(k) ? '<em>Fathom</em>' : ''}</span><input data-f="${k}" value="${esc(F[k] || '')}" placeholder="${ph}"></label>`;
    const chips = (k, opts, multi) => `<div class="pick sm">${opts.map((o) => `<button class="${(multi ? F[k].includes(o) : F[k] === o) ? 'on' : ''}" data-fc="${k}" data-m="${multi ? 1 : ''}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
    function draw() {
      if (step === 'paste') B.innerHTML = `${steps()}
        <p class="nwp">Colle les notes Fathom de l’appel. L’appli pré-remplit sa fiche et son questionnaire.</p>
        <textarea id="fNotes" class="nwt">${esc(notes)}</textarea>
        <div class="acts"><button class="btn" id="fFile">${ico.copy}Déposer le fichier Fathom</button><button class="btn dark" id="fPre">Pré-remplir la fiche</button></div>
        <p class="muted sm">Un exemple de notes est déjà collé. Plus tard, les notes pourraient arriver toutes seules depuis Fathom : à vérifier.</p>`;
      else if (step === 'check') B.innerHTML = `${steps()}
        <p class="nwp">Vérifie. Ce qui vient de Fathom est en vert. Tout arrive pré-rempli dans son questionnaire : ${esc(F.name || 'le coaché')} confirme au lieu de réécrire.</p>
        <div class="nwg">
          <section><span class="lbl">La personne</span>${inp('name', 'Prénom')}${inp('age', 'Âge')}${inp('job', 'Métier et ville')}${inp('phone', 'Numéro WhatsApp · pour ses notifications', '+33 6 …')}</section>
          <section><span class="lbl">L’accompagnement</span>${inp('weeks', 'Semaines')}${inp('price', 'Prix', '390 €')}${inp('start', 'Début', 'lundi 14 décembre')}
            <div class="nwf${ctFile ? ' fill' : ''}"><span>Contrat · rédigé par ChatGPT</span>${ctFile ? `<p class="vok">${ico.check}${esc(ctFile)}</p>` : `<button class="btn sm" id="fCt">Déposer le PDF du contrat</button>`}</div></section>
        </div>
        <section class="nws"><span class="lbl">Ce qu’on s’est dit</span><textarea data-f="call" class="nwt sm${fill('call')}">${esc(F.call)}</textarea></section>
        <section class="nws"><span class="lbl">Objectifs${F.goals.length ? ' <em class="ftg">Fathom</em>' : ''}</span>${chips('goals', GOALS, true)}</section>
        <section class="nws"><span class="lbl">Douleur${F.pain ? ' <em class="ftg">Fathom</em>' : ''}</span>${chips('painZ', PAINZ, true)}<input data-f="painTxt" class="nwi${fill('painTxt')}" value="${esc(F.painTxt)}" placeholder="Aucune douleur évoquée"></section>
        <section class="nws"><span class="lbl">Cadre${F.days ? ' <em class="ftg">Fathom</em>' : ''}</span>${chips('days', ['2', '3', '4', '5'], false)}${chips('dur', ['45 min', '1 h', '1 h 15', '1 h 30'], false)}</section>
        <section class="nws"><span class="lbl">Matériel évoqué${F.where.length ? ' <em class="ftg">Fathom</em>' : ''}</span>${F.where.length ? F.where.map((l) => `<div class="eql"><small>${l}</small><div>${(F.eq[l] || []).map((x) => `<span class="chip">${esc(x)}</span>`).join('') || '<span class="nr">Rien de précis</span>'}</div></div>`).join('') : '<p class="muted sm">Rien d’évoqué. Le questionnaire le demande.</p>'}</section>
        <div class="acts nwa"><button class="btn" id="fBack">Revoir les notes</button><button class="btn dark" id="fCreate">Créer la fiche de ${esc(F.name || 'ce coaché')}</button></div>`;
      else B.innerHTML = `${steps()}
        <p class="okline">${ico.check}La fiche de ${esc(F.name)} est créée.</p>
        <p class="nwp">Envoie-lui son lien. Il contient son contrat, le paiement Revolut et son questionnaire déjà pré-rempli.</p>
        <textarea id="fMsg" class="nwt sm">Hey ${F.name} ! Trop content de t’avoir avec nous. Voici ton lien pour démarrer : ton contrat, le paiement et ton questionnaire. 12 minutes en tout. On va bien s’amuser !</textarea>
        <p class="lnkp">${ico.copy}Son lien personnel est ajouté à la fin du message.</p>
        <div class="acts nwa"><button class="btn dark wa2" id="fSend">${ico.wa}Envoyer le lien sur WhatsApp</button><button class="btn" id="fLater">Plus tard</button></div>`;
      bind();
    }
    function create() {
      const id = (F.name || 'nouveau').toLowerCase().normalize('NFD').replace(/[^a-z]/g, '') + (ARR[(F.name || '').toLowerCase()] ? '2' : '');
      const A = Object.assign(newA(), { call: F.call, goals: [...F.goals], pain: F.painZ.length || F.painTxt ? 'Oui' : '', painZ: [...F.painZ], painTxt: F.painTxt, days: F.days, dur: F.dur, since: F.since,
        where: [...F.where], eq: JSON.parse(JSON.stringify(F.eq)) });
      A.pre = ['goals', 'pain', 'days', 'dur', 'where', 'since'].filter((k) => (Array.isArray(A[k]) ? A[k].length : A[k]));
      ARR[id] = { id, name: F.name || 'Nouveau', age: F.age || '?', job: F.job || '', col: COLS[Object.keys(ARR).length % COLS.length], phone: F.phone,
        plan: `${F.weeks || 12} semaines · ${F.days || 3} séances par semaine`, price: F.price || '390 €', start: F.start || 'à définir', end: 'à 12 semaines du début', notes, ctFile,
        steps: { linkSent: null, contract: null, payLink: null, paid: null, quiz: null, testSent: null, testBack: null, prog: null }, quizAt: 0, payAge: 0,
        back: { feel: 'Kiffé', liked: 'Les tractions', less: 'Rien de particulier', diff: 'Juste bien', word: 'Hâte de la suite !' }, A };
      return id;
    }
    function bind() {
      const on = (id, f) => { const b = $('#' + id, el); if (b) b.onclick = f; };
      const n = $('#fNotes', el); if (n) n.oninput = () => (notes = n.value);
      on('fFile', () => toast('Choisis le fichier exporté de Fathom (maquette).'));
      on('fPre', () => { if (!notes.trim()) { toast('Colle d’abord les notes de l’appel.'); return; } F = parseNotes(notes); F.src = Object.keys(F).filter((k) => F[k] && (!Array.isArray(F[k]) || F[k].length)); step = 'check'; draw(); toast('Fiche pré-remplie depuis les notes Fathom.'); });
      $$('[data-f]', el).forEach((i) => (i.oninput = () => (F[i.dataset.f] = i.value)));
      $$('[data-fc]', el).forEach((b) => (b.onclick = () => { const k = b.dataset.fc, v = b.dataset.v; if (b.dataset.m) { const L = F[k], j = L.indexOf(v); if (j >= 0) L.splice(j, 1); else L.push(v); } else F[k] = F[k] === v ? '' : v; draw(); }));
      on('fCt', () => { ctFile = `contrat-${(F.name || 'coache').toLowerCase()}.pdf`; draw(); });
      on('fBack', () => { step = 'paste'; draw(); });
      on('fCreate', () => { if (!F.name) { toast('Il manque le prénom.'); return; } F.id = create(); step = 'send'; draw(); renderCoach(); });
      const go = () => { progP = F.id; ltab = 'people'; close(); renderCoach(); scrollTo(0, 0); };
      on('fSend', () => { const a = ARR[F.id]; a.steps.linkSent = a.steps.payLink = '7 déc.'; answered.unshift(`Lien envoyé · ${a.name}`); go(); toast(`Lien envoyé sur WhatsApp à ${a.name}.`); });
      on('fLater', go);
    }
    draw();
  }

  /* ---------- Bibliothèque : versions calisthénie et salle ---------- */
  const SALLE = new Set(['Rowing haltère', 'Développé militaire', 'Curl incliné sur banc', 'Tirage vertical à la poulie', 'Développé couché', 'Soulevé de terre roumain', 'Hip thrust', 'Squat gobelet', 'Fente bulgare', 'Rotation externe à l’élastique']);
  const styleOf = (n) => (SALLE.has(n) ? 'Salle' : 'Calisthénie');
  // Pour chaque exercice : sa version calisthénie et sa version salle
  const TWINS = [
    ['Pelican curl aux anneaux', 'Curl incliné sur banc', 'Biceps · coudes derrière le buste'],
    ['Traction stricte', 'Tirage vertical à la poulie', 'Dos · tirer vers le bas'],
    ['Traction australienne', 'Rowing haltère', 'Dos · tirer vers soi'],
    ['Pompes', 'Développé couché', 'Pectoraux · pousser devant soi'],
    ['Pike push-up', 'Développé militaire', 'Épaules · pousser au-dessus de la tête'],
    ['Pistol squat assisté', 'Fente bulgare', 'Cuisses · une jambe à la fois'],
  ];
  const twinOf = (n) => TWINS.find((t) => t[0] === n || t[1] === n);
  const twinHtml = (n, attr = 'data-bex') => { const t = twinOf(n); if (!t) return '';
    return `<div class="twin"><span class="lbl">Les 2 versions · ${t[2]}</span><div class="twg">${[['Calisthénie', t[0]], ['Salle', t[1]]].map(([k, x]) => `<button class="${x === n ? 'on' : ''}" ${attr}="${esc(x)}"><em class="stl ${k === 'Salle' ? 's' : 'c'}">${k}</em><b>${esc(x)}</b></button>`).join('')}</div></div>`; };

  // Fiche exercice côté coaché : la démo de Livio, ses conseils, les 2 versions
  function exSheet(n, back) {
    const e = LIB.find((x) => x.n === n) || { n, f: '', v: false };
    return `<div class="top2"><button class="back" data-${back[0]}="${back[1]}" aria-label="Retour">${ico.back}</button><div><b>${esc(n)}</b><small>${e.f ? e.f + ' · ' : ''}${styleOf(n)}</small></div></div>
      <div class="dplay"><div class="fig">${fig}</div><span class="dl1">${e.v ? 'Démo de Livio · 0:35' : 'Démo de Livio · à venir'}</span><i class="dbar"></i></div>
      <div class="card"><span class="lbl">Les 3 clés d’exécution</span><ul class="cues">${cuesOf(n).map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
      <div class="card"><span class="lbl">Les erreurs fréquentes</span><ul class="errs">${errsOf(n).map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
      ${twinHtml(n)}`;
  }
  // Par défaut : les exercices de la séance du jour. « Tout » ouvre toute la bibliothèque.
  const bankSel = { thomas: 0, camille: 1 };
  const bkRow = (n, sub) => `<button class="bkr" data-bex="${esc(n)}"><span class="bkt">${fig}</span><span class="tt"><b>${esc(n)}</b><small>${sub} · <em class="stl ${styleOf(n) === 'Salle' ? 's' : 'c'}">${styleOf(n)}</em></small></span>${ico.chev}</button>`;
  const bankRows = (q, pid) => {
    const k = q.trim().toLowerCase(), sel = bankSel[pid] ?? 'all', hit = (n, f = '') => !k || n.toLowerCase().includes(k) || f.toLowerCase().includes(k);
    if (sel !== 'all') { const sx = PG[pid].S[sel], R = sx.rows.filter((r) => hit(r.n));
      return R.length ? R.map((r) => bkRow(r.n, `${r.sets} × ${r.ph[0].reps} rép.`)).join('') + `<p class="muted sm bkm">Ta séance ${sx.k} : ${sx.rows.length} exercices, dans l’ordre.</p>` : `<p class="muted sm bkm">Rien à ce nom dans ta séance ${sx.k}. Essaie « Tout ».</p>`; }
    const L = LIB.filter((x) => hit(x.n, x.f + ' ' + styleOf(x.n)));
    return L.length ? L.slice(0, k ? 25 : 6).map((x) => bkRow(x.n, x.f)).join('') + (k ? '' : `<p class="muted sm bkm">${LIB.length} exercices. Tape un nom pour chercher.</p>`)
      : '<p class="muted sm bkm">Aucun exercice à ce nom. Demande à Livio, il l’ajoute.</p>'; };
  const bankChips = (pid) => { const sel = bankSel[pid] ?? 'all'; return PG[pid].S.map((sx, k) => `<button class="${sel === k ? 'on' : ''}" data-bkf="${k}">Séance ${sx.k}</button>`).join('') + `<button class="${sel === 'all' ? 'on' : ''}" data-bkf="all">Tout · ${LIB.length}</button>`; };
  const bankCard = (pid) => `<div class="card bank"><span class="lbl">Les exercices de Livio</span><b>Comment on fait, déjà ?</b>
    <div class="pick sm bkf" id="bankF">${bankChips(pid)}</div>
    <input id="bankQ" type="search" placeholder="Traction, squat, curl…" autocomplete="off"><div id="bankL">${bankRows('', pid)}</div></div>`;
  function bindBank(onPick, pid) {
    const q = $('#bankQ'), L = $('#bankL'), F = $('#bankF'); if (!q) return;
    const wire = () => { $$('#client [data-bex]').forEach((b) => (b.onclick = () => onPick(b.dataset.bex)));
      $$('[data-bkf]', F).forEach((b) => (b.onclick = () => { const v = b.dataset.bkf; bankSel[pid] = v === 'all' ? 'all' : +v; F.innerHTML = bankChips(pid); L.innerHTML = bankRows(q.value, pid); wire(); })); };
    q.oninput = () => { L.innerHTML = bankRows(q.value, pid); wire(); }; wire();
  }

  /* ---------- Review de séance : 1 module = 1 idée ---------- */
  const fmtD = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const fmtT = (s) => (s < 60 ? `${s} s` : `${Math.floor(s / 60)} min${s % 60 ? ' ' + String(s % 60).padStart(2, '0') : ''}`);
  const SIDES = {
    demo: ['Ta démo', 'Extrait de ta playlist YouTube'],
    past: ['Sa vidéo d’avant', 'Semaine 5'],
    yt: ['YouTube', 'Lien collé'],
  };
  const newMod = (o) => Object.assign({ id: 'm' + Math.random().toString(36).slice(2, 7), kind: 'free', title: '', ex: null, vid: null, side: null, rec: 0, est: 60, keep: '', ai: '', att: [], sug: [] }, o);
  const REV = {
    camille: {
      seance: 'Séance B', when: 'mardi 8 décembre',
      inbox: [['vid', 'Traction australienne', '0:41', 'Je sens surtout les bras.', 'app'], ['vid', 'Traction stricte', '0:38', 'Ma première sans élastique !!', 'app'], ['vid', 'Pike push-up', '0:33', 'Ma tête va assez loin ?', 'app'],
        ['voc', 'Vocal', '0:42', 'Première traction sans élastique ! Je crie encore.', 'app'], ['meal', 'Repas', '2 photos', 'Déjeuner et dîner de mardi', 'app']],
      conf: true, sent: null, seen: {}, mods: [],
    },
  };
  REV.camille.mods = [
    newMod({ kind: 'ex', ex: 'Traction australienne', title: 'Ton rowing : tire avec les coudes', vid: ['Traction australienne', '0:41'], side: 'demo', est: 85,
      ai: 'Coudes vers les hanches, poitrine vers la barre. Tes bras tirent moins, ton dos travaille plus.', sug: [['ex', 'Traction australienne'], ['les', 'train-1']] }),
    newMod({ kind: 'ex', ex: 'Traction stricte', title: 'Ta 1re traction stricte', vid: ['Traction stricte', '0:38'], side: 'past', est: 70,
      ai: 'Énorme. On garde 3 × 2, et tu descends en 3 secondes pour gagner la 3e répétition.', sug: [['ex', 'Traction stricte'], ['les', 'train-0']] }),
    newMod({ kind: 'ex', ex: 'Pike push-up', title: 'Pike push-up : la tête devant les mains', vid: ['Pike push-up', '0:33'], side: 'demo', est: 95,
      ai: 'Ta tête descend devant tes mains, pas entre elles. Hanches hautes, regard vers tes pieds.', sug: [['ex', 'Pike push-up'], ['ex', 'Développé militaire']] }),
    newMod({ kind: 'meal', title: 'Tes repas de mardi', est: 50,
      ai: 'Belles assiettes. Ajoute une poignée de légumes au déjeuner, le reste est parfait.', sug: [['les', 'philo-1']] }),
    newMod({ kind: 'bilan', title: 'La séance en 1 minute', est: 55,
      ai: 'Tu progresses, ça se voit. Avec tes gardes, 2 séances suffisent cette semaine. Prends du plaisir, on continue.', sug: [['les', 'life-0']] }),
  ];
  // Les vidéos de la coachée : filmées dans l'appli pendant ses séances, rangées par date
  const CAMV = { camille: [
    { t: 'Traction australienne', dt: '2026-12-08', dl: 'Mar. 8 déc.', sx: 'Séance B · semaine 7', dur: '0:41' },
    { t: 'Traction stricte', dt: '2026-12-08', dl: 'Mar. 8 déc.', sx: 'Séance B · semaine 7', dur: '0:38' },
    { t: 'Pike push-up', dt: '2026-12-08', dl: 'Mar. 8 déc.', sx: 'Séance B · semaine 7', dur: '0:33' },
    { t: 'Traction stricte', dt: '2026-12-01', dl: 'Mar. 1er déc.', sx: 'Séance B · semaine 6', dur: '0:35' },
    { t: 'Pike push-up', dt: '2026-12-01', dl: 'Mar. 1er déc.', sx: 'Séance B · semaine 6', dur: '0:29' },
    { t: 'Traction australienne', dt: '2026-11-24', dl: 'Mar. 24 nov.', sx: 'Séance A · semaine 5', dur: '0:40' },
    { t: 'Traction stricte', dt: '2026-11-10', dl: 'Mar. 10 nov.', sx: 'Séance B · semaine 4', dur: '0:31' },
    { t: 'Pompes', dt: '2026-10-27', dl: 'Mar. 27 oct.', sx: 'Séance A · semaine 2', dur: '0:22' },
    { t: 'Squat gobelet', dt: '2026-10-20', dl: 'Mar. 20 oct.', sx: 'Séance A · semaine 1', dur: '0:30' },
  ] };
  const lesOf = (k) => { const [mid, i] = k.split('-'), m = SCHOOL.find((x) => x.id === mid); return m && m.L[+i] ? { m, l: m.L[+i] } : null; };
  const attName = ([k, v]) => (k === 'ex' ? v : (lesOf(v) || { l: [v] }).l[0]);
  const attLbl = ([k, v]) => (k === 'ex' ? `Exercice · ${styleOf(v)}` : `Leçon · ${(lesOf(v) || { l: ['', ''] }).l[1]}`);
  const modDur = (m) => m.rec || m.est;
  const KIND = { ex: 'Exercice', meal: 'Alimentation', bilan: 'Bilan', free: 'Libre' };
  // Ce que voit le coaché : la review envoyée, sinon un exemple rempli
  const shownMods = (r) => (r.sent ? r.mods : r.mods.map((m) => Object.assign({}, m, { keep: m.keep || m.ai, att: m.att.length ? m.att : m.sug })));

  // Les vidéos d'un module : 1 seule piste, 1 vidéo à l'écran. Celles du coaché, la bibliothèque, YouTube, un fichier.
  const SPS = 4; // pixels par seconde dans la timeline
  const secOf = (d) => { const x = /(\d+):(\d\d)/.exec(d || ''); return x ? Math.max(20, +x[1] * 60 + +x[2]) : 30; };
  const initClips = (m) => { if (m.clips) return m;
    m.clips = [m.kind === 'ex' ? { s: 'her', t: m.vid ? m.vid[0] : m.ex, d: 'Mar. 8 déc.', dur: secOf(m.vid && m.vid[1]) } : m.kind === 'meal' ? { s: 'meal', t: 'Ses repas', d: 'Mar. 8 déc.', dur: 20 } : m.kind === 'bilan' ? { s: 'bilan', t: 'Son bilan', d: 'Séance B', dur: 20 } : { s: 'face', t: 'Toi, face caméra', d: '', dur: 30 }];
    if (m.side === 'demo') m.clips.push({ s: 'you', t: m.ex || 'Démo', d: 'Démo de Livio', dur: 30 });
    if (m.side === 'past') m.clips.push({ s: 'her', t: m.ex, d: 'Mar. 10 nov.', dur: 31 });
    m.ph = 0; m.pf = 0; return m; };
  const CLS = { her: '', you: 'Bibliothèque', yt: 'YouTube', file: 'Fichier' };
  const clipLbl = (c, p) => (c.s === 'her' ? p.name : CLS[c.s] || '');
  function clipPane(c, p, big) {
    if (c.s === 'meal') return `<div class="rvmeal">${['tray', 'bowl'].map((k) => plate(k)).join('')}<small>Déjeuner · Dîner</small></div>`;
    if (c.s === 'bilan') return `<div class="rvbil"><div><b>3 sur 3</b><small>exercices faits</small></div><div><b>Kiffé</b><small>son ressenti</small></div><div><b>+1</b><small>1re traction stricte</small></div></div>`;
    if (c.s === 'face') return `<div class="rvfree"><img src="/livio/img/livio.jpg" alt=""><small>Livio face caméra</small></div>`;
    return `<div class="player rvp ${c.s === 'her' ? '' : 'side'} src-${c.s}"><div class="ov">${big ? `<span>${c.s === 'her' ? 'Toi' : c.s === 'you' ? 'Livio' : esc(clipLbl(c, p))}</span>` : `<span>${esc(clipLbl(c, p))} · ${esc(c.t)}</span><span>${esc(c.d)}</span>`}</div><div class="fig">${fig}</div>${c.s === 'her' ? '<div class="tl"><i></i></div>' : ''}</div>`;
  }
  function modMedia(m, p, big, ed) {
    initClips(m);
    const c = m.clips[ed ? Math.min(m.ph || 0, m.clips.length - 1) : 0];
    // Coaché : la vidéo Loom de Livio, sa tête en bulle, sa souris qui montre
    const lay = !ed && big && m.kind === 'ex' ? '<div class="rvdemo"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M24 34 Q30 52 26 74"/></svg><i class="rvhalo"></i></div>' : '';
    return `<div class="rvmd ${big ? 'big' : ''}">${clipPane(c, p, big)}${ed ? '' : '<img class="rvface" src="/livio/img/livio.jpg" alt="">'}${lay}</div>`;
  }

  const revBlock = () => { const L = Object.keys(REV).filter((id) => REV[id].sent); if (!L.length) return '';
    return `<div class="h2"><h2>Reviews envoyées</h2><span>${L.length}</span></div><div class="roster2 arrl">${L.map((id) => { const r = REV[id], p = byId[id], n = r.mods.filter((m) => r.seen[m.id]).length;
      return `<div class="arow"><span class="av sm" style="background:${p.col}">${p.name[0]}</span><span class="tt"><b>${p.name} · ${r.seance}</b><small>Envoyée le ${r.sent} · vue ${n} sur ${r.mods.length}</small></span><span class="odots">${r.mods.map((m) => `<i class="${r.seen[m.id] ? 'on' : ''}"></i>`).join('')}</span></div>`; }).join('')}</div>`; };
  // Livio : construire la review
  /* L'onglet à partager dans Loom : Livio y prépare la playlist d'un module, puis passe d'une vidéo à l'autre en filmant.
     Rien n'est filmé ici : sa tête, sa voix et sa souris viennent de Loom. */
  const LIBFILES = [];
  // Vitesse de lecture des vidéos : 1x, 1,5x, 2x, 0,5x
  const SPEEDS = [1, 1.5, 2, 0.5], spL = (v) => String(v).replace('.', ',') + 'x';
  function openLib(pid, start, mod, onDone, opt = {}) {
    const p = byId[pid];
    const pl = mod ? initClips(mod).clips : start ? [Object.assign({}, start)] : [];
    const L = { src: 'her', q: '', fam: 'Tout', v: pl.length ? { k: 'pl', i: 0 } : null, slow: false, sp: 1, file: null, f: 0, play: null, br: !pl.length };
    const durOf = (c) => c.dur || (c.s === 'her' ? secOf(c.sub) : c.s === 'yt' ? 45 : 30);
    const own = !opt.el, el = opt.el || document.createElement('div');
    if (own) { el.className = 'cmp-ov lbx-ov'; el.id = 'lbxOv'; document.body.appendChild(el); document.body.style.overflow = 'hidden'; requestAnimationFrame(() => el.classList.add('on')); }
    const hit = (t) => !L.q || t.toLowerCase().includes(L.q.trim().toLowerCase());
    const herAll = () => (CAMV[pid] || vdbOf(pid).filter((c) => !c.wa).map((c, i) => ({ t: c.ex, dt: String(90 - i), dl: c.w, sx: c.d, dur: '0:30' })));
    function brList() {
      if (L.src === 'her') return herAll().filter((v) => hit(v.t)).sort((a, b) => b.dt.localeCompare(a.dt)).map((v) => ({ s: 'her', t: v.t, d: v.dl, g: v.dl, gx: v.sx, sub: v.dur || '0:30' }));
      if (L.src === 'lib') return LIB.filter((x) => (L.fam === 'Tout' || x.f === L.fam) && hit(x.n)).map((x) => ({ s: 'you', t: x.n, d: 'Démo de Livio', sub: `${x.f} · ${styleOf(x.n)}` }));
      if (L.src === 'yt') { const q = L.q.trim() || (mod && (mod.ex || mod.title)) || 'traction';
        if (/^https?:/.test(q)) return [{ s: 'yt', t: 'Vidéo YouTube collée', d: 'YouTube', sub: q.replace(/^https?:\/\//, '').slice(0, 34) }];
        return [[`${q} : les 3 erreurs`, 'Street Workout Lab · 8:12'], [`${q}, tuto débutant`, 'Calisthenics Coach · 5:40'], [`${q} : la progression`, 'Bodyweight Basics · 11:03']].map(([t, sub]) => ({ s: 'yt', t, d: 'YouTube', sub })); }
      return LIBFILES.filter((f) => hit(f.t)).map((f) => ({ s: 'file', t: f.t, d: 'Ton fichier', sub: 'Ton fichier' }));
    }
    const kI = (c) => (c.s === 'her' ? esc(p.name[0]) : c.s === 'you' ? 'B' : c.s === 'yt' ? 'YT' : c.s === 'file' ? ico.copy : '·');
    const cur = () => (L.v ? (L.v.k === 'pl' ? pl[L.v.i] : L.v.c) : null);
    function rows() { let out = '', last = null;
      brList().forEach((c) => { if (c.g && c.g !== last) { out += `<p class="cpg"><b>${c.g}</b>${esc(c.gx || '')}</p>`; last = c.g; }
        const on = L.v && L.v.k === 'br' && L.v.c.t === c.t && L.v.c.d === c.d;
        out += `<div class="bnr ${on ? 'on' : ''}" draggable="true" data-br="${esc(JSON.stringify(c))}"><i class="k ${c.s}">${kI(c)}</i><span class="tt"><b>${esc(c.t)}</b><small>${esc(c.sub || '')}</small></span><button class="bna" data-bra title="Ajouter à la playlist">+</button></div>`; });
      if (L.src === 'file') out = (!L.file ? `<label class="drop" id="lbDrop"><input type="file" accept="video/*" id="lbF"><b>Importer une vidéo</b><small>Tu la nommes, elle rejoint ta playlist.</small></label>`
        : `<div class="cpfile"><span class="lbl">Nom de la vidéo</span><input id="lbN" value="${esc(L.file)}" autocomplete="off"><button class="btn dark" id="lbSave">Ajouter à la playlist</button></div>`) + out;
      return out || '<p class="muted sm">Aucune vidéo à ce nom.</p>'; }
    function screen() { const c = cur();
      if (!c) return '<div class="lbv0"><b>Ta playlist est vide.</b><small>Ajoute des vidéos avec le +, à gauche.</small></div>';
      const inPl = L.v.k === 'pl';
      return `<div class="vw"><div class="rvmd scrub ${L.slow ? 'slow' : ''}">${clipPane(Object.assign({ d: '' }, c), p, false)}<div class="lbbar"><i id="lbBi"></i></div></div>
        <div class="tp"><button class="tpb" id="lbPrev" aria-label="Précédente">‹‹</button><button class="tpb play" id="lbPlay" aria-label="Lecture">${L.play ? ico.pause : ico.play}</button><button class="tpb" id="lbNext" aria-label="Suivante">››</button>
          <span class="tpn"><b>${esc(c.t)}</b><small>${inPl ? `Vidéo ${L.v.i + 1} sur ${pl.length}` : 'Aperçu · pas encore dans ta playlist'} · <span id="lbT">${fmtD(Math.round(L.f * durOf(c)))} / ${fmtD(durOf(c))}</span></small></span><span class="rvsp"></span>
          ${inPl ? '' : '<button class="btn sm dark" id="lbAddCur">+ Playlist</button>'}<button class="rvtb ${L.sp !== 1 ? 'on' : ''}" id="lbSlow" title="Vitesse de lecture">${spL(L.sp)}</button></div></div>`; }
    function strip() {
      return `<div class="plh"><b>Ta timeline</b><small>Survole pour avancer dans la vidéo. Glisse un bloc pour changer l’ordre.</small><span class="rvsp"></span><button class="pladd" id="plAdd">${L.br ? 'Fermer la bibliothèque' : '+ Ajouter une vidéo'}</button></div>
        <div class="pls" id="plS">${pl.map((c, i) => `<div class="plb ${c.s} ${L.v && L.v.k === 'pl' && L.v.i === i ? 'on' : ''}" draggable="true" data-pl="${i}" style="width:${Math.max(170, durOf(c) * 4)}px"><i class="plph"></i><em>${i + 1}</em><i class="k ${c.s}">${kI(c)}</i><span class="tt"><b>${esc(c.t)}</b><small>${esc(c.d || '')}</small></span><button data-plx="${i}" aria-label="Retirer">×</button></div>`).join('')}
          ${L.br ? '<span class="pldrop">Glisse une vidéo ici</span>' : ''}</div>`; }
    function draw() {
      el.innerHTML = `<div class="cmp lbx">${opt.head ? opt.head() : `<header class="cmp-h"><div><small>Vidéos de ${p.name}</small><b>Lance Loom sur cet écran, parle par-dessus.</b></div><span class="rvsp"></span><button class="x" aria-label="Fermer">×</button></header>`}
        <div class="lbb ${L.br ? '' : 'nob'}">${L.br ? `<aside class="bin"><div class="pick sm bnt">${[['her', p.name], ['lib', 'Exercices'], ['yt', 'YouTube'], ['file', 'Fichiers']].map(([k, t]) => `<button class="${L.src === k ? 'on' : ''}" data-lbs="${k}">${t}</button>`).join('')}</div>
          ${L.src === 'lib' ? `<div class="pick sm bnf">${['Tout', ...FAM].map((x) => `<button class="${L.fam === x ? 'on' : ''}" data-lbf="${x}">${x}</button>`).join('')}</div>` : ''}
          ${L.src === 'file' ? '' : `<input id="lbQ" type="search" value="${esc(L.q)}" placeholder="${L.src === 'yt' ? 'Recherche YouTube, ou colle un lien' : L.src === 'her' ? 'Un exercice' : 'Une démo'}" autocomplete="off">`}
          <div class="bnl" id="lbL">${rows()}</div></aside>` : ''}
          <section class="lbs"><div id="lbS">${screen()}</div><div class="plw" id="plW">${strip()}</div></section></div>${opt.foot ? opt.foot() : ''}</div>`;
      bind(); if (opt.bind) opt.bind(el);
    }
    const refresh = () => { $('#lbS', el).innerHTML = screen(); setTimeout(applyF); $('#plW', el).innerHTML = strip(); const pa = $('#plAdd', el); if (pa) pa.onclick = () => { L.br = !L.br; draw(); setTimeout(applyF); }; $$('#lbL [data-br]', el).forEach((b) => { const c = JSON.parse(b.dataset.br); b.classList.toggle('on', !!(L.v && L.v.k === 'br' && L.v.c.t === c.t && L.v.c.d === c.d)); }); bindScreen(); bindStrip(); };
    const applyF = () => { const c = cur(); if (!c) return; const T = durOf(c), t = L.f * T;
      $$('#lbS .fig .mv', el).forEach((g) => (g.style.animationDelay = -t + 's'));
      const bi = $('#lbBi', el); if (bi) bi.style.width = L.f * 100 + '%'; const lt = $('#lbT', el); if (lt) lt.textContent = `${fmtD(Math.round(t))} / ${fmtD(T)}`;
      $$('[data-pl]', el).forEach((b) => { const ph = $('.plph', b); if (ph) ph.style.left = (L.v && L.v.k === 'pl' && +b.dataset.pl === L.v.i ? L.f * 100 : 0) + '%'; }); };
    const stopPlay = () => { if (L.play) { clearInterval(L.play); L.play = null; } };
    const goPl = (i, f = 0) => { if (!pl.length) return; L.f = f; L.v = { k: 'pl', i: Math.max(0, Math.min(pl.length - 1, i)) };
      // Survol : seul l'écran change, la playlist reste en place
      $('#lbS', el).innerHTML = screen(); bindScreen(); $$('[data-pl]', el).forEach((b) => b.classList.toggle('on', +b.dataset.pl === L.v.i)); $$('#lbL .bnr.on', el).forEach((b) => b.classList.remove('on')); applyF(); };
    const add = (c, at = pl.length) => { const x = { s: c.s, t: c.t, d: c.d, dur: durOf(c) }; pl.splice(at, 0, x); L.v = { k: 'pl', i: pl.indexOf(x) }; refresh(); };
    function bindScreen() {
      const o = (id, f) => { const b = $('#' + id, el); if (b) b.onclick = f; };
      o('lbPrev', () => goPl(L.v && L.v.k === 'pl' ? L.v.i - 1 : 0)); o('lbNext', () => goPl(L.v && L.v.k === 'pl' ? L.v.i + 1 : 0)); o('lbSlow', () => { L.sp = SPEEDS[(SPEEDS.indexOf(L.sp) + 1) % SPEEDS.length]; const b = $('#lbSlow', el); b.textContent = spL(L.sp); b.classList.toggle('on', L.sp !== 1); });
      o('lbPlay', () => { const b = $('#lbPlay', el); if (L.play) { stopPlay(); b.innerHTML = ico.play; return; } b.innerHTML = ico.pause;
        L.play = setInterval(() => { const c = cur(); if (!c) return stopPlay(); L.f += (0.25 * L.sp) / durOf(c);
          if (L.f < 1) return applyF(); if (L.v.k === 'pl' && L.v.i < pl.length - 1) { goPl(L.v.i + 1); const nb = $('#lbPlay', el); if (nb) nb.innerHTML = ico.pause; } else { L.f = 1; applyF(); stopPlay(); const nb = $('#lbPlay', el); if (nb) nb.innerHTML = ico.play; } }, 250); });
      o('lbAddCur', () => add(L.v.c));
    }
    function bindStrip() {
      const S = $('#plS', el);
      $$('[data-pl]', el).forEach((b) => { const fx = (e) => { const R = b.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - R.left) / R.width)); };
        b.onmousemove = (e) => { if (e.buttons || e.target.closest('button')) return; stopPlay(); const i = +b.dataset.pl;
          if (L.v && L.v.k === 'pl' && L.v.i === i) { L.f = fx(e); applyF(); } else goPl(i, fx(e)); };
        b.onclick = (e) => { if (!e.target.closest('button')) goPl(+b.dataset.pl, fx(e)); };
        b.ondragstart = (e) => { e.dataTransfer.setData('text/plain', 'pl:' + b.dataset.pl); e.dataTransfer.effectAllowed = 'move'; }; });
      $$('[data-plx]', el).forEach((b) => (b.onclick = () => { const i = +b.dataset.plx; pl.splice(i, 1); L.v = pl.length ? { k: 'pl', i: Math.min(i, pl.length - 1) } : null; refresh(); }));
      S.ondragover = (e) => { e.preventDefault(); S.classList.add('ov'); }; S.ondragleave = () => S.classList.remove('ov');
      S.ondrop = (e) => { e.preventDefault(); S.classList.remove('ov'); const src = e.dataTransfer.getData('text/plain'); if (!src) return;
        const B = $$('[data-pl]', el); let at = B.findIndex((b) => { const R = b.getBoundingClientRect(); return e.clientX < R.left + R.width / 2; }); if (at < 0) at = pl.length;
        if (src.startsWith('br:')) add(JSON.parse(src.slice(3)), at);
        else { const i = +src.slice(3), c = pl.splice(i, 1)[0]; if (i < at) at--; pl.splice(at, 0, c); L.v = { k: 'pl', i: at }; refresh(); } };
    }
    function bind() {
      if (!opt.head) $('.x', el).onclick = close;
      const pa = $('#plAdd', el); if (pa) pa.onclick = () => { L.br = !L.br; draw(); setTimeout(applyF); };
      $$('[data-lbs]', el).forEach((b) => (b.onclick = () => { L.src = b.dataset.lbs; L.q = ''; L.file = null; draw(); }));
      $$('[data-lbf]', el).forEach((b) => (b.onclick = () => { L.fam = b.dataset.lbf; draw(); }));
      const wire = () => { $$('#lbL [data-br]', el).forEach((b) => { const c = JSON.parse(b.dataset.br);
          b.onclick = (e) => { if (e.target.closest('[data-bra]')) { add(c); toast('Ajoutée à ta playlist.'); return; } stopPlay(); L.f = 0; L.v = { k: 'br', c }; refresh(); };
          b.ondragstart = (e) => { e.dataTransfer.setData('text/plain', 'br:' + b.dataset.br); e.dataTransfer.effectAllowed = 'copy'; }; });
        const f = $('#lbF', el); if (f) f.onchange = () => { const x = f.files[0]; if (!x) return; const n = x.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim(); L.file = n.charAt(0).toUpperCase() + n.slice(1); draw(); const i = $('#lbN', el); if (i) i.select(); };
        const sv = $('#lbSave', el); if (sv) sv.onclick = () => { const n = $('#lbN', el).value.trim() || L.file; LIBFILES.unshift({ t: n }); L.file = null; add({ s: 'file', t: n, d: 'Ton fichier' }); draw(); toast(`${n} : ajoutée à ta playlist.`); }; };
      wire(); bindScreen(); bindStrip();
      const q = $('#lbQ', el); if (q) q.oninput = () => { L.q = q.value; $('#lbL', el).innerHTML = rows(); wire(); };
    }
    function keys(e) { if (el.contains(e.target) && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return; const i = L.v && L.v.k === 'pl' ? L.v.i : -1;
      if (e.key === 'ArrowRight') { e.preventDefault(); goPl(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); goPl(i - 1); } }
    function close() { stopPlay(); removeEventListener('keydown', keys); if (own) { el.classList.remove('on'); document.body.style.overflow = ''; setTimeout(() => el.remove(), 300); } if (onDone) onDone(); }
    if (document.activeElement) document.activeElement.blur();
    addEventListener('keydown', keys);
    draw(); setTimeout(applyF);
    return { destroy: () => { stopPlay(); removeEventListener('keydown', keys); } };
  }

  /* Livio : la review, guidée. 1 module à l'écran : sa vidéo, la timeline, Loom par-dessus, le lien. Puis le suivant. */
  function openReview(pid) {
    const r = REV[pid], p = byId[pid];
    let cur = Math.max(0, r.mods.findIndex((m) => !m.rec)), end = false, lib = null, stage = 'tl', pick = false, pq = '';
    const el = document.createElement('div'); el.className = 'cmp-ov lbx-ov wz'; el.id = 'rvWz';
    document.body.appendChild(el); document.body.style.overflow = 'hidden'; requestAnimationFrame(() => el.classList.add('on'));
    const total = () => r.mods.reduce((n, m) => n + modDur(m), 0);
    const ready = () => r.mods.filter((m) => m.rec).length;
    const close = () => { if (lib) lib.destroy(); el.classList.remove('on'); document.body.style.overflow = ''; setTimeout(() => el.remove(), 300); renderCoach(); };
    const dots = () => `<nav class="wzd">${r.mods.map((m, i) => `<button class="${m.rec ? 'ok' : ''} ${!end && i === cur ? 'on' : ''}" data-wzi="${i}" title="${esc(m.title)}">${m.rec ? ico.check : i + 1}</button>`).join('')}
      <button class="${end ? 'on' : ''} wzfin" data-wzend title="Vérifier et envoyer">${ico.check}</button></nav>`;
    const head = () => { const m = r.mods[cur];
      return `<header class="cmp-h wzh"><div><small>Review de ${p.name} · module ${cur + 1} sur ${r.mods.length}</small><b>${esc(m.title || KIND[m.kind])}</b></div>${dots()}<button class="x" aria-label="Fermer">×</button></header>`; };
    const STEPS = ['Regarde sa vidéo', 'Lance Loom, parle par-dessus', 'Dépose ton lien', 'Complète le module'];
    const steps = () => { const m = r.mods[cur], on = stage === 'fin' ? 3 : m.rec ? 3 : 0;
      return `<p class="wzt">${STEPS.map((s, i) => `<span class="${stage === 'fin' && i < 3 ? 'dn' : ''} ${i === on || (stage === 'tl' && !m.rec && i < 3) ? 'on' : ''}"><b>${stage === 'fin' && i < 3 ? ico.check : i + 1}</b>${s}</span>`).join('')}</p>`; };
    const foot = () => { const m = r.mods[cur], last = cur === r.mods.length - 1;
      if (stage === 'fin') return `<footer class="wzf">${steps()}<span class="wzl"></span><button class="btn dark" id="wzN">${last ? 'Vérifier et envoyer' : 'Module suivant'}</button></footer>`;
      return `<footer class="wzf">${steps()}
        <span class="wzl ${m.rec ? 'ok' : ''}">${m.rec ? `${ico.check}<b>Loom ajouté</b><button class="lnk" id="wzRe">Changer</button>` : `<input id="wzL" type="url" placeholder="Dépose ton lien Loom ici" autocomplete="off">`}</span>
        <button class="btn dark" id="wzN" ${m.rec ? '' : 'disabled'}>Compléter le module</button></footer>`; };
    const go = (i) => { if (lib) lib.destroy(); lib = null; end = i === 'end'; pick = false; pq = ''; if (!end) { cur = i; stage = r.mods[i].rec ? 'fin' : 'tl'; } draw(); };
    const setLoom = (v) => { const m = r.mods[cur]; v = (v || '').trim(); if (!v || m.rec) return;
      if (!/loom\.com\//.test(v)) { toast('Dépose un lien loom.com.'); return; }
      m.loom = v.replace(/^https?:\/\/(www\.)?/, ''); m.rec = m.est; if (lib) lib.destroy(); lib = null; stage = 'fin'; draw(); };
    const bindNav = () => { $('.x', el).onclick = close;
      $$('[data-wzi]', el).forEach((b) => (b.onclick = () => go(+b.dataset.wzi)));
      const e = $('[data-wzend]', el); if (e) e.onclick = () => go('end'); };
    function bindMod() { bindNav();
      const L = $('#wzL', el); if (L) { L.onpaste = (e) => { const v = e.clipboardData ? e.clipboardData.getData('text') : ''; if (v) { e.preventDefault(); setLoom(v); } };
        L.onkeydown = (e) => { if (e.key === 'Enter') setLoom(L.value); }; L.onchange = () => setLoom(L.value);
        const F = $('.wzf', el); F.ondragover = (e) => { e.preventDefault(); F.classList.add('ov'); }; F.ondragleave = () => F.classList.remove('ov');
        F.ondrop = (e) => { e.preventDefault(); F.classList.remove('ov'); setLoom(e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text/plain')); }; }
      const re = $('#wzRe', el); if (re) re.onclick = () => { r.mods[cur].rec = 0; lib = null; draw(); };
      const n = $('#wzN', el); if (n) n.onclick = () => { if (lib) lib.destroy(); lib = null; stage = 'fin'; draw(); }; }
    // Étape 4 : le module complet (titre, commentaire, ressources), tout est prérempli, tout est modifiable
    const RES = () => [...LIB.map((x) => ['ex', x.n]), ...SCHOOL.flatMap((s) => s.L.map((l, i) => ['les', s.id + '-' + i]))];
    const resRow = (a, i) => `<div class="wzres"><span class="bkt ${a[0]}">${a[0] === 'ex' ? fig : ico.play}</span><span class="tt"><b>${esc(attName(a))}</b><small>${attLbl(a)}</small></span><button class="x" data-wzrx="${i}" aria-label="Retirer">×</button></div>`;
    const pickList = (m) => { const q = pq.trim().toLowerCase(), has = new Set(m.att.map((a) => a.join('|')));
      const L = RES().filter((a) => !has.has(a.join('|')) && (!q || attName(a).toLowerCase().includes(q))).slice(0, 30);
      return L.length ? L.map((a) => `<button class="wzpi" data-wzra="${esc(a.join('|'))}"><span class="bkt ${a[0]}">${a[0] === 'ex' ? fig : ico.play}</span><span class="tt"><b>${esc(attName(a))}</b><small>${attLbl(a)}</small></span><em>+</em></button>`).join('') : '<p class="muted sm">Rien trouvé.</p>'; };
    function finView() { const m = r.mods[cur];
      if (!m.done4) { m.done4 = true; if (!m.keep) m.keep = m.ai; if (!m.att.length) m.att = m.sug.map((a) => a.slice()); }
      el.innerHTML = `<div class="cmp lbx wzc">${head()}<div class="wzcb">
        <aside class="wzlm"><div class="wzth vw">${modMedia(m, p, true)}<span class="lmk lmb">Loom</span><i class="wzpl">${ico.play}</i></div>
          <p><b>${ico.check} Ton Loom</b><span>${fmtD(m.rec)} · ${esc(m.loom || 'loom.com')}</span></p>
          <div class="wzla"><button class="lnk" id="wzRe">Changer le lien</button><button class="lnk" id="wzTl">Revoir la timeline</button></div></aside>
        <section class="wzfm">
          <label class="wzlb"><span>Titre du module</span><input id="wzT" value="${esc(m.title)}" placeholder="${KIND[m.kind]}"></label>
          <label class="wzlb"><span>Ton commentaire <small>· optionnel</small></span><textarea id="wzC" rows="3" placeholder="1 ou 2 phrases que ${p.name} lit sous ta vidéo">${esc(m.keep)}</textarea></label>
          <div class="wzlb"><span>Ressources <small>· optionnel, ${p.name} les ouvre sous ta vidéo</small></span>
            <div class="wzrl">${m.att.map(resRow).join('') || `<p class="muted sm">Aucune ressource.</p>`}</div>
            ${pick ? `<div class="wzpk"><input id="wzQ" placeholder="Cherche un exercice ou une leçon" value="${esc(pq)}" autocomplete="off"><div class="wzpls">${pickList(m)}</div></div>`
              : `<button class="pladd wzadd" id="wzAdd">+ Ajouter un exercice ou une leçon</button>`}</div>
        </section></div>${foot()}</div>`;
      bindNav();
      $('#wzT', el).oninput = (e) => { m.title = e.target.value; const b = $('.wzh b', el); if (b) b.textContent = m.title || KIND[m.kind]; };
      $('#wzC', el).oninput = (e) => (m.keep = e.target.value);
      $('#wzRe', el).onclick = () => { m.rec = 0; m.loom = ''; stage = 'tl'; draw(); };
      $('#wzTl', el).onclick = () => { stage = 'tl'; draw(); };
      $$('[data-wzrx]', el).forEach((b) => (b.onclick = () => { m.att.splice(+b.dataset.wzrx, 1); draw(); }));
      const add = $('#wzAdd', el); if (add) add.onclick = () => { pick = true; draw(); const q = $('#wzQ', el); if (q) q.focus(); };
      const bindPick = () => $$('[data-wzra]', el).forEach((b) => (b.onclick = () => { m.att.push(b.dataset.wzra.split('|')); pick = false; pq = ''; draw(); }));
      const q = $('#wzQ', el); if (q) { q.oninput = () => { pq = q.value; $('.wzpls', el).innerHTML = pickList(m); bindPick(); }; q.onkeydown = (e) => { if (e.key === 'Escape') { pick = false; pq = ''; draw(); } }; }
      bindPick();
      $('#wzN', el).onclick = () => go(cur < r.mods.length - 1 ? cur + 1 : 'end');
    }
    function draw() {
      if (!end && stage === 'fin' && r.mods[cur].rec) { finView(); return; }
      if (!end) { if (lib) lib.destroy(); lib = openLib(pid, null, r.mods[cur], null, { el, head, foot, bind: bindMod }); return; }
      const left = r.mods.length - ready();
      el.innerHTML = `<div class="cmp lbx wze"><header class="cmp-h wzh"><div><small>Review de ${p.name} · ${r.seance}</small><b>Vérifie et envoie</b></div>${dots()}<button class="x" aria-label="Fermer">×</button></header>
        <div class="wzb"><div class="wzlist">${r.mods.map((m, i) => `<div class="wzr ${m.rec ? 'ok' : ''}"><i>${m.rec ? ico.check : i + 1}</i><div class="tt"><b>${esc(m.title || KIND[m.kind])}</b>
            ${m.rec ? `<small>${m.keep ? esc(m.keep) : 'Sans commentaire'}</small><small class="wzmeta">Loom ${fmtD(m.rec)}${m.att.length ? ` · ${m.att.length} ressource${m.att.length > 1 ? 's' : ''}` : ''}</small>` : `<small>Loom à déposer</small>`}</div><button class="lnk" data-wzi="${i}">${m.rec ? 'Modifier' : 'Compléter'}</button></div>`).join('')}</div>
          <span class="lbl">Ton mot</span><textarea class="nmsg" id="rvMsg">Hey ${p.name} ! Ta review de la ${r.seance} est prête : ${r.mods.length} modules, ${fmtT(total())}. Regarde-les un par un, quand tu as 2 minutes.</textarea>
          <div class="acts">${left ? `<button class="btn dark" data-wzi="${r.mods.findIndex((m) => !m.rec)}">${left} Loom${left > 1 ? 's' : ''} à déposer</button>` : `<button class="btn dark" id="rvGo">Envoyer à ${p.name}</button>`}</div>
          <p class="lnkp">${ico.check}${p.name} reçoit une notification et ouvre sa review dans l’appli.</p></div></div>`;
      bindNav();
      const g = $('#rvGo', el); if (g) g.onclick = () => { r.sent = '9 déc.'; r.seen = {}; answered.unshift(`Review envoyée · ${p.name}`); close(); toast(`Review envoyée à ${p.name}, dans son appli.`); };
    }
    draw();
  }

  // Coaché : lire sa review, 1 module à la fois
  // Les séances d'avant de Camille : ce qu'elle a fait, et la review de Livio quand il y en a une
  const hc = (s, t, d, dur, o = {}) => Object.assign({ s, t, d, dur }, o);
  const pmod = (o, clips) => Object.assign(newMod(o), { clips, ph: 0, pf: 0, rec: o.est, keep: o.ai, att: o.sug || [] });
  const REVP = {
    b6: { seance: 'Séance B', when: 'mardi 1er décembre', sent: '2 déc.', mods: [
      pmod({ kind: 'ex', ex: 'Traction stricte', title: 'Ta traction : finis menton au-dessus', est: 70, ai: 'Encore 5 cm et c’est une vraie traction. Tire jusqu’à voir la barre sous ton menton.', sug: [['ex', 'Traction stricte']] },
        [hc('her', 'Traction stricte', 'Mar. 1er déc.', 35), hc('you', 'Traction stricte', 'Démo de Livio', 30)]),
      pmod({ kind: 'ex', ex: 'Pike push-up', title: 'Pike push-up : hanches plus hautes', est: 60, ai: 'Monte les hanches, tes épaules travaillent plus et ta tête passe devant.', sug: [['ex', 'Pike push-up']] },
        [hc('her', 'Pike push-up', 'Mar. 1er déc.', 29), hc('yt', 'Pike push-up : les 3 erreurs', 'Extrait', 45)]),
      pmod({ kind: 'bilan', title: 'La semaine en 1 minute', est: 50, ai: 'Belle régularité : 3 séances sur 3. On garde le même plan.', sug: [['les', 'life-0']] }, [hc('bilan', 'Son bilan', 'Séance B', 20)]),
    ] },
    a5: { seance: 'Séance A', when: 'mardi 24 novembre', sent: '25 nov.', mods: [
      pmod({ kind: 'ex', ex: 'Traction australienne', title: 'Ton rowing : le corps gainé', est: 65, ai: 'Fesses serrées, le corps reste une planche du début à la fin.', sug: [['ex', 'Traction australienne']] },
        [hc('her', 'Traction australienne', 'Mar. 24 nov.', 40), hc('her', 'Traction australienne', 'Mar. 20 oct.', 30)]),
      pmod({ kind: 'bilan', title: 'Ton 1er mois', est: 55, ai: 'Un mois sans rater une séance. Tu as gagné 3 répétitions partout.', sug: [] }, [hc('bilan', 'Son bilan', 'Séance A', 20)]),
    ] },
  };
  Object.values(REVP).forEach((r) => (r.seen = Object.fromEntries(r.mods.map((m) => [m.id, true]))));
  const HIST = [
    { k: 'now', d: 'Mar. 8 déc.', sx: 'Séance B', w: 7, dur: '48 min', feel: 'Kiffé', rows: [['Traction australienne', '3 × 10'], ['Traction stricte', '3 × 2'], ['Pike push-up', '3 × 6'], ['Fente bulgare', '3 × 8 par jambe']], dt: '2026-12-08' },
    { k: 'a7', d: 'Sam. 5 déc.', sx: 'Séance A', w: 6, dur: '42 min', feel: 'Bien', rows: [['Squat gobelet', '3 × 10 · 12 kg'], ['Pompes', '3 × 8'], ['Planche', '3 × 40 s']], dt: '2026-12-05' },
    { k: 'b6', d: 'Mar. 1er déc.', sx: 'Séance B', w: 6, dur: '50 min', feel: 'Kiffé', rows: [['Traction australienne', '3 × 9'], ['Traction stricte', '3 × 1 · élastique'], ['Pike push-up', '3 × 5'], ['Fente bulgare', '3 × 8 par jambe']], dt: '2026-12-01' },
    { k: 'a6', d: 'Sam. 28 nov.', sx: 'Séance A', w: 5, dur: '40 min', feel: 'Dur', rows: [['Squat gobelet', '3 × 10 · 10 kg'], ['Pompes', '3 × 7'], ['Planche', '3 × 35 s']], dt: '2026-11-28' },
    { k: 'a5', d: 'Mar. 24 nov.', sx: 'Séance A', w: 5, dur: '45 min', feel: 'Bien', rows: [['Traction australienne', '3 × 8'], ['Squat gobelet', '3 × 10 · 10 kg'], ['Pompes', '3 × 6']], dt: '2026-11-24' },
  ];
  let rvScr = 'home', rvI = 0, rvBex = null, rvLes = null, rvCtx = 'now', rvSess = null;
  // Avant l'envoi : Camille sait que Livio prépare sa review (utilisé par le film « La review de séance »)
  let rvWait = false;
  const rvR = () => (rvCtx === 'now' ? REV.camille : REVP[rvCtx]);
  const revOf = (h) => (h.k === 'now' ? REV.camille : REVP[h.k]);
  const histRow = (h) => { const r = revOf(h);
    return `<button class="hsr" data-hs="${h.k}"><span class="hsd"><b>${h.d.split(' ')[1]}</b><small>${h.d.split(' ')[2]}</small></span><span class="tt"><b>${h.sx} · semaine ${h.w}</b><small>${h.rows.length} exercices · ${h.dur} · ${h.feel}</small></span>
      ${r ? `<em class="hsrv">Review · ${r.mods.length}</em>` : ''}${ico.chev}</button>`; };
  function rvHist() {
    return `<div class="top2"><button class="back" data-rvh aria-label="Retour">${ico.back}</button><div><b>Tes séances</b><small>${HIST.length} séances · ${HIST.filter(revOf).length} reviews de Livio</small></div></div>
      <div class="card hsl">${HIST.map(histRow).join('')}</div>`;
  }
  function rvSessScr() {
    const h = HIST.find((x) => x.k === rvSess), r = revOf(h), V = (CAMV.camille || []).filter((v) => v.dt === h.dt);
    return `<div class="top2"><button class="back" data-rvhist aria-label="Retour">${ico.back}</button><div><b>${h.sx} · ${h.d.toLowerCase()}</b><small>Semaine ${h.w} · ${h.dur} · ${h.feel}</small></div></div>
      ${r ? `<button class="card hsrev" data-rvopen="${h.k}"><img src="/livio/img/livio.jpg" alt=""><span class="tt"><b>${h.k === 'now' ? 'Ta review' : 'Revoir la review de Livio'}</b><small>${r.mods.length} modules · ${fmtT(r.mods.reduce((n, m) => n + modDur(m), 0))}</small></span>${ico.chev}</button>` : ''}
      <div class="card"><span class="lbl">Ce que tu as fait</span>${h.rows.map(([n, x]) => { const v = V.find((y) => y.t === n);
        return `<div class="hse"><span class="tt"><b>${esc(n)}</b><small>${esc(x)}</small></span>${v ? `<span class="hsv">${ico.play}<small>${v.dur}</small></span>` : ''}</div>`; }).join('')}</div>`;
  }
  function rvHome() {
    const r = rvR(), M = shownMods(r), n = M.filter((m) => r.seen[m.id]).length, tot = M.reduce((s, m) => s + modDur(m), 0), past = rvCtx !== 'now';
    if (rvWait && !r.sent && !past) return `<div class="c-hi"><small>${r.seance} · ${r.when}</small><h1>Séance envoyée.</h1></div>
      <div class="card rvhd"><img src="/livio/img/livio.jpg" alt=""><div><b>Livio prépare ta review</b><small>Il a reçu tes 3 vidéos, ton vocal et tes 2 photos de repas. Tu reçois une notification dès qu’elle est prête.</small></div></div>
      <div class="h2c"><b>Tes séances</b><button class="lnk" data-rvall>Tout voir</button></div><div class="card hsl">${HIST.slice(1, 4).map(histRow).join('')}</div>`;
    return `${past ? `<div class="top2"><button class="back" data-rvhist aria-label="Retour">${ico.back}</button><div><b>Review · ${r.seance}</b><small>${r.when}</small></div></div>` : `<div class="c-hi"><small>${r.seance} · ${r.when}</small><h1>Ta review.</h1></div>`}
      <div class="card rvhd"><img src="/livio/img/livio.jpg" alt=""><div><b>${M.length} modules · ${fmtT(tot)}</b><small>1 module = 1 idée. Regarde-les un par un, quand tu veux.</small></div></div>
      <div class="rvdots">${M.map((m) => `<i class="${r.seen[m.id] ? 'on' : ''}"></i>`).join('')}</div>
      <div class="card rvls">${M.map((m, i) => `<button class="rvrw ${r.seen[m.id] ? 'seen' : ''}" data-rvo="${i}"><i>${r.seen[m.id] ? ico.check : i + 1}</i><span class="tt"><b>${esc(m.title)}</b><small>${KIND[m.kind]}${m.kind === 'ex' ? ' · ' + esc(m.ex) : ''}</small></span><span class="rvd">${fmtD(modDur(m))}</span></button>`).join('')}</div>
      ${n === M.length ? '<p class="okline">' + ico.check + (past ? 'Tout vu.' : 'Tout vu. Livio le sait.') + '</p>' : `<button class="btn dark wide" data-rvo="${Math.max(0, M.findIndex((m) => !r.seen[m.id]))}">${n ? 'Continuer' : 'Commencer'} · module ${M.findIndex((m) => !r.seen[m.id]) + 1}</button>`}
      ${r.sent || past ? '' : '<p class="muted sm c-note">Exemple : la review que Camille reçoit quand Livio l’envoie.</p>'}
      ${past ? '' : `<div class="h2c"><b>Tes séances</b><button class="lnk" data-rvall>Tout voir</button></div><div class="card hsl">${HIST.slice(1, 4).map(histRow).join('')}</div>`}`;
  }
  const chLbl = (c) => (c.s === 'her' ? (c.d === 'Mar. 8 déc.' ? `Ta vidéo · ${c.t}` : `Ta vidéo du ${c.d.toLowerCase()} · ${c.t}`) : c.s === 'you' ? `Démo de Livio · ${c.t}` : c.s === 'yt' ? `YouTube · ${c.t}` : c.s === 'file' ? c.t : null);
  function rvPlayer(m, p, id) {
    return `<div class="rvplay" id="${id}"><div class="rvfr">${modMedia(m, p, true)}<span class="lmk lmb">Loom</span><button class="rvpb" aria-label="Lecture">${ico.play}</button><button class="rvsx" title="Vitesse de lecture">1x</button></div><div class="rvpl"><i></i></div></div>`;
  }
  const rvInner = (m, p, id, keep, att) => `${rvPlayer(m, p, id)}<h2 class="lesh">${esc(m.title || 'Sans titre')}</h2>
      ${keep ? `<div class="card"><span class="lbl">Le mot de Livio</span><p class="rvkeep">${esc(keep)}</p></div>` : ''}
      ${att.length ? `<div class="card"><span class="lbl">Pour aller plus loin</span>${att.map((a) => `<button class="bkr" ${a[0] === 'ex' ? `data-bex="${esc(a[1])}"` : `data-rvles="${a[1]}"`}><span class="bkt ${a[0]}">${a[0] === 'ex' ? fig : ico.play}</span><span class="tt"><b>${esc(attName(a))}</b><small>${attLbl(a)}</small></span>${ico.chev}</button>`).join('')}</div>` : ''}`;
  function rvMod() {
    const r = rvR(), M = shownMods(r), m = M[rvI], last = rvI === M.length - 1;
    return `<div class="top2"><button class="back" data-rvh aria-label="Retour">${ico.back}</button><div><b>Module ${rvI + 1} sur ${M.length}</b><small>${KIND[m.kind]} · ${fmtD(modDur(m))}</small></div></div>
      <div class="rvdots">${M.map((x, i) => `<i class="${r.seen[x.id] ? 'on' : ''} ${i === rvI ? 'cur' : ''}"></i>`).join('')}</div>
      ${rvInner(m, byId.camille, 'rvPlay', m.keep, m.att)}
      <button class="qmic" id="rvAsk">${ico.mic}Une question sur ce module ? En vocal</button>
      <button class="btn dark wide" id="rvSeen">${last ? 'Vu · terminer' : 'Vu · module suivant'}</button>`;
  }
  function rvLesson() {
    const o = lesOf(rvLes), [t, d, pts, q] = o.l;
    return `<div class="top2"><button class="back" data-rvbk aria-label="Retour">${ico.back}</button><div><b>${esc(o.m.t)}</b><small>Leçon · ${d}</small></div></div>
      <button class="lesvid"><img src="/livio/img/livio.jpg" alt=""><em>${ico.play}</em><span>${d}</span></button>
      <h2 class="lesh">${esc(t)}</h2>${q ? `<p class="lv-txt">« ${esc(q)} »</p>` : ''}
      <div class="card"><span class="lbl">À retenir</span><ul class="cues">${pts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  }
  function renderRev() {
    const body = rvBex ? exSheet(rvBex, ['rvbk', '1']) : rvLes ? rvLesson() : rvScr === 'mod' ? rvMod() : rvScr === 'hist' ? rvHist() : rvScr === 'sess' ? rvSessScr() : rvHome() + (rvCtx === 'now' ? bankCard('camille') : '');
    $('#client').innerHTML = `<div class="stagec">${whoSw('mob')}
      <div class="aside-note">${whoSw()}<h2>Ce que voit Camille quand sa review arrive.</h2>
        <p>Une notification sur son téléphone, puis des modules courts dans l’appli.</p>
        <ul><li><b>1 module = 1 idée</b> : un titre, une durée, 2 min maximum.</li><li><b>Le Loom de Livio</b> : 1 vidéo par module. Sa tête, sa voix, sa souris sur les vidéos de Camille et ses démos.</li><li><b>Ses séances d’avant</b> : ce qu’elle a fait, ses vidéos, et chaque review de Livio à revoir.</li><li><b>À retenir</b> : 1 phrase sous la vidéo.</li><li><b>Pour aller plus loin</b> : la fiche de l’exercice, une leçon de l’école.</li><li><b>Les exercices de Livio</b> : rangés par séance, A, B, C. Elle cherche un nom, elle voit comment faire.</li></ul></div>
      <div class="phone"><div class="notch"></div><div class="scr slide" id="scr">${body}</div></div></div>`;
    const C = '#client ', s = $('#scr');
    const re = () => { renderRev(); const x = $('#scr'); if (x) x.scrollTop = 0; if (innerWidth <= 640) scrollTo(0, 0); };
    $$(C + '[data-who]').forEach((b) => (b.onclick = () => { cWho = b.dataset.who; renderClient(); }));
    $$(C + '[data-rvo]').forEach((b) => (b.onclick = () => { rvI = +b.dataset.rvo; rvScr = 'mod'; re(); }));
    $$(C + '[data-rvh]').forEach((b) => (b.onclick = () => { if (rvScr === 'hist') rvCtx = 'now'; rvScr = 'home'; re(); }));
    $$(C + '[data-rvall]').forEach((b) => (b.onclick = () => { rvScr = 'hist'; re(); }));
    $$(C + '[data-rvhist]').forEach((b) => (b.onclick = () => { if (rvScr === 'home' && rvCtx !== 'now') { rvScr = 'sess'; rvSess = rvCtx; } else rvScr = 'hist'; rvCtx = 'now'; re(); }));
    $$(C + '[data-hs]').forEach((b) => (b.onclick = () => { rvSess = b.dataset.hs; rvScr = 'sess'; re(); }));
    $$(C + '[data-rvopen]').forEach((b) => (b.onclick = () => { rvCtx = b.dataset.rvopen; rvScr = 'home'; rvI = 0; re(); }));
    $$(C + '[data-rvbk]').forEach((b) => (b.onclick = () => { rvBex = null; rvLes = null; re(); }));
    $$(C + '[data-rvles]').forEach((b) => (b.onclick = () => { rvLes = b.dataset.rvles; re(); }));
    $$(C + '#scr [data-bex]').forEach((b) => (b.onclick = () => { rvBex = b.dataset.bex; re(); }));
    bindBank((n) => { rvBex = n; re(); }, 'camille');
    const pl = $('#rvPlay'); if (pl) { $('.rvpb', pl).onclick = () => { const on = pl.classList.toggle('playing'); $('.rvpb', pl).innerHTML = on ? ico.pause : ico.play; };
      const sx = $('.rvsx', pl); sx.onclick = () => { const v = [1, 1.5, 2][([1, 1.5, 2].indexOf(+(pl.dataset.sp || 1)) + 1) % 3]; pl.dataset.sp = v; pl.style.setProperty('--rvsp', v); sx.textContent = spL(v); sx.classList.toggle('on', v !== 1); }; }
    const sk = $('#rvAsk'); if (sk) sk.onclick = () => toast('Ton vocal part à Livio, rangé avec ce module.');
    const sn = $('#rvSeen'); if (sn) sn.onclick = () => { const r = rvR(), M = shownMods(r); r.seen[M[rvI].id] = true; if (rvI < M.length - 1) rvI++; else rvScr = 'home'; re(); };
    if (s) s.classList.add('slide');
  }

  /* ---------- Vue coaché : l'arrivée de Sofia ---------- */
  let cWho = 'thomas', oScreen = 'home', oLieu = null, oRec = null, oRecS = 0, oRecK = null;
  const SA = () => ARR.sofia.A;
  const whoSw = (cls = '') => `<div class="whos ${cls}">${[['thomas', 'Thomas', 'semaine 3'], ['camille', 'Camille', 'sa review'], ['sofia', 'Sofia', 'son arrivée']].map(([k, n, d]) => `<button data-who="${k}" class="${cWho === k ? 'on' : ''}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>`;
  const QT = ['Ton objectif', 'Ton niveau', 'Ton cadre', 'Ton quotidien', 'Ton départ'];
  const QM = ['1 min', '2 min', '2 min', '2 min', '1 min'];
  const qOne = (key, opts, cur) => `<div class="pick">${opts.map((o) => `<button class="${cur === o ? 'on' : ''}" data-one="${key}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  const qMulti = (key, opts, arr) => `<div class="pick">${opts.map((o) => `<button class="${arr.includes(o) ? 'on' : ''}" data-multi="${key}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  // Une réponse notée pendant l'appel reste cachée. Elle revient si le coaché veut corriger.
  const ask = (k) => !(SA().pre || []).includes(k) || SA().callOk === 'Je corrige';
  const preT = (k) => ((SA().pre || []).includes(k) ? '<em class="pret">Noté pendant l’appel</em>' : '');
  const qc = (t, hint, inner) => `<div class="qc"><b>${t}</b>${hint ? `<small>${hint}</small>` : ''}${inner}</div>`;
  const qTri = (map, opts, cur, marks) => `<div class="pick tri">${opts.map((o) => `<button class="${cur[o] ? 'on t-' + cur[o] : ''}" data-tri="${map}" data-v="${esc(o)}">${cur[o] ? marks[cur[o]] : ''}${esc(o)}</button>`).join('')}</div>`;
  const qMic = (k) => { const A = SA(); return A.voice[k] ? `<p class="vok">${ico.check}Vocal ${A.voice[k]} · transcrit pour Livio <button class="lnk" data-unmic="${k}">Effacer</button></p>`
    : `<button class="qmic ${oRecK === k ? 'on' : ''}" data-mic="${k}">${oRecK === k ? ico.stop + 'Appuie pour arrêter' : ico.mic + 'Ou le dire en vocal'}</button>`; };
  function qFrame(n, body) {
    return `<div class="top2"><button class="back" data-o="${n === 1 ? 'home' : 'q' + (n - 1)}" aria-label="Retour">${ico.back}</button><div><b>${QT[n - 1]}</b><small>Étape ${n} sur 5 · ≈ ${QM[n - 1]} · tout est gardé</small></div></div>
      <div class="qbar">${QT.map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>
      ${body}
      ${n < 5 ? `<button class="btn dark wide qnext" data-o="q${n + 1}">Continuer</button>` : '<button class="btn dark wide qnext" id="oSend">Envoyer à Livio</button>'}`;
  }
  function oHome() {
    const a = ARR.sofia, s = a.steps;
    const row = (k, n, t, d, st) => `<button class="ostep ${st}" data-o="${k}"><i>${st === 'ok' ? ico.check : n}</i><span class="tt"><b>${t}</b><small>${d}</small></span>${ico.chev}</button>`;
    return `<div class="c-hi"><small>Bienvenue chez Livio</small><h1>Salut Sofia.</h1></div>
      <div class="card"><span class="lbl">Le mot de Livio</span>
        <div class="voice"><img src="/livio/img/livio.jpg" alt=""><button class="play" aria-label="Écouter">${ico.play}</button><div class="wave">${waves(22)}</div><span class="t">0:21</span></div>
        <p class="lv-txt">« Trop content de t’avoir avec nous, Sofia ! On va bien s’amuser ensemble. Retiens juste une chose : on se prend pas la tête. »</p></div>
      <div class="card ost"><span class="lbl">Pour démarrer · ≈ 12 min</span>
        ${row('contract', 1, 'Ton contrat', s.contract ? `Accepté le ${s.contract}` : 'Lire et accepter · 2 min', s.contract ? 'ok' : 'cur')}
        ${row('pay', 2, 'Ton paiement', s.paid ? `Reçu par Livio le ${s.paid}` : a.payClaimed ? 'Envoyé · Livio confirme la réception' : `${a.price} · Revolut · 1 min`, s.paid ? 'ok' : a.payClaimed ? 'wait' : 'cur')}
        ${row(s.quiz ? 'sent' : 'q' + Math.max(1, a.quizAt), 3, 'Ton questionnaire', s.quiz ? `Envoyé le ${s.quiz}` : a.quizAt ? `Étape ${a.quizAt} sur 5 · on reprend` : ((A0) => (A0.pre || []).length ? `5 étapes · ≈ 6 min · ${A0.pre.length} réponses déjà notées par Livio` : '5 étapes · ≈ 8 min, en touchant l’écran')(a.A), s.quiz ? 'ok' : a.payClaimed || s.paid ? 'cur' : '')}</div>
      ${s.testSent ? `<div class="card ost"><span class="lbl">Ta 1re séance</span>${row('test', 4, 'Ta séance test', s.testBack ? 'Faite · ton retour est parti' : 'Full body · ≈ 45 min · prête', s.testBack ? 'ok' : 'cur')}</div>` : ''}
      ${s.prog ? `<div class="card prgok"><span class="lbl">Ton programme</span><b>Il est prêt, Sofia.</b><p>3 séances par semaine, sur 12 semaines. Tu démarres le ${a.start}.</p></div>` : ''}
      <p class="muted sm c-note">Tu peux t’arrêter quand tu veux. Tout est gardé.</p>`;
  }
  function oTest() {
    const a = ARR.sofia; if (!a.test) a.test = genTest(a);
    return `<div class="top2"><button class="back" data-o="home" aria-label="Retour">${ico.back}</button><div><b>Ta séance test</b><small>Full body · ≈ 45 min</small></div></div>
      <div class="card"><span class="lbl">Préparée par Livio</span>${a.lvVoice ? `<div class="voice"><img src="/livio/img/livio.jpg" alt=""><button class="play" aria-label="Écouter">${ico.play}</button><div class="wave">${waves(22)}</div><span class="t">${a.lvVoice}</span></div>` : ''}<p class="tl0">Échauffement · 8 min</p>
        <ol class="tl2">${a.test.map((r) => `<li><span class="tt"><b>${esc(r.n)}</b><small>${esc(r.why.replace(/ par toi$/, ' par Livio'))}</small></span><em>${esc(r.sr)}</em></li>`).join('')}</ol>
        <p class="tl0">Mobilité de fin · 6 min</p></div>
      <p class="muted sm c-note">Chaque exercice arrive avec la démo de Livio et ses 3 consignes.</p>
      <button class="btn dark wide" data-o="testfb">J’ai fini ma séance</button>`;
  }
  function oTestFb() {
    const a = ARR.sofia, T = (a.tfb = a.tfb || {}), ch = (k, L) => `<div class="pick">${L.map((o) => `<button class="${T[k] === o ? 'on' : ''}" data-tfb="${k}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
    return `<div class="top2"><button class="back" data-o="test" aria-label="Retour">${ico.back}</button><div><b>Ton retour</b><small>3 appuis · 20 secondes</small></div></div>
      ${qc('Comment c’était ?', '', ch('feel', ['Kiffé', 'Bien', 'Bof']))}
      ${qc('Ce que tu as préféré', '', ch('liked', a.test.slice(0, 4).map((r) => r.n)))}
      ${qc('La difficulté', '', ch('diff', ['Trop facile', 'Juste bien', 'Trop dur']))}
      <button class="btn dark wide" id="oTestSend">Envoyer à Livio</button>`;
  }
  function oContract() {
    const a = ARR.sofia;
    return `<div class="top2"><button class="back" data-o="home" aria-label="Retour">${ico.back}</button><div><b>Ton contrat</b><small>2 minutes</small></div></div>
      <div class="card"><span class="lbl">L’essentiel</span><dl class="kv"><dt>Formule</dt><dd>${a.plan}</dd><dt>Durée</dt><dd>Du ${a.start} au ${a.end}</dd><dt>Prix</dt><dd>${a.price}, en une fois</dd><dt>Comprend</dt><dd>Programme sur mesure, retours vidéo de Livio, messages dans l’appli, point du mois</dd></dl></div>
      <details class="card ctfull"><summary>Lire le contrat complet</summary><p>Livio prépare ton programme à partir de ton questionnaire et d’une 1re séance test. Il l’ajuste toutes les semaines selon tes retours.</p><p>Tu lui écris dans l’appli, onglet Messages. Il répond sous 24 h, du lundi au samedi. Tu reçois une notification WhatsApp à chaque réponse.</p><p>Tes photos, mesures et vidéos restent privées. Elles servent seulement à ton suivi.</p></details>
      ${a.steps.contract ? `<p class="okline">${ico.check}Accepté le ${a.steps.contract}</p><button class="btn dark wide" data-o="pay">Continuer : ton paiement</button>` : '<button class="btn dark wide" id="oAccept">J’ai lu et j’accepte</button>'}`;
  }
  function oPay() {
    const a = ARR.sofia, s = a.steps;
    return `<div class="top2"><button class="back" data-o="home" aria-label="Retour">${ico.back}</button><div><b>Ton paiement</b><small>1 minute</small></div></div>
      <div class="card paycard"><span class="lbl">12 semaines avec Livio</span><b class="big">${a.price}</b><p class="muted sm">En une fois, par Revolut.</p></div>
      ${s.paid ? `<p class="okline">${ico.check}Reçu par Livio le ${s.paid}</p><button class="btn dark wide" data-o="q${Math.max(1, a.quizAt)}">Continuer : ton questionnaire</button>`
        : a.payClaimed ? `<div class="card"><b>Merci Sofia !</b><p>Livio confirme la réception, en général dans la journée. Tu peux déjà remplir ton questionnaire.</p></div><button class="btn dark wide" data-o="q${Math.max(1, a.quizAt)}">Remplir mon questionnaire</button>`
        : `<button class="btn dark wide" id="oRev">Payer avec Revolut</button>${a.revOpened ? `<button class="btn wide" id="oPaid" style="margin-top:8px">${ico.check}C’est fait, j’ai payé</button>` : ''}<p class="muted sm c-note">Le paiement s’ouvre dans Revolut. Reviens ici ensuite.</p>`}`;
  }
  function q1() {
    const A = SA();
    return qFrame(1, `${qc('Ce que Livio a noté pendant l’appel', 'Déjà rempli pour toi. C’est bien ça ?', `<p class="callq">« ${esc(A.call)} »</p>${(A.pre || []).length ? `<dl class="prel" data-auto="a">
        ${A.pre.includes('goals') ? `<dt>Objectifs</dt><dd>${A.goals.map(esc).join(' · ')}</dd>` : ''}
        ${A.pre.includes('days') ? `<dt>Rythme</dt><dd>${A.days} jours par semaine${A.pre.includes('dur') && A.dur ? ` · ${A.dur}` : ''}</dd>` : ''}
        ${A.pre.includes('where') ? `<dt>Où</dt><dd>${A.where.join(', ')}</dd>` : ''}
        ${A.pre.includes('since') && A.since ? `<dt>Sport</dt><dd>${esc(A.since)}</dd>` : ''}
        ${A.pre.includes('pain') ? `<dt>Douleur</dt><dd>${A.pain === 'Oui' ? esc(A.painZ.join(', ') + (A.painTxt ? ' · ' + A.painTxt : '')) : 'Aucune'}</dd>` : ''}</dl>` : ''}${qOne('callOk', ['C’est ça', 'Je corrige'], A.callOk)}
        ${A.callOk === 'Je corrige' ? `<textarea data-txt="callFix" placeholder="Ton objectif, avec tes mots…">${esc(A.callFix)}</textarea>${qMic('call')}` : ''}`)}
      ${!ask('goals') ? '' : qc(`Ce que tu veux en 12 semaines${preT('goals')}`, 'Jusqu’à 3 choix. Le 1er touché est ta priorité.', `<div class="pick">${GOALS.map((o) => { const i = A.goals.indexOf(o); return `<button class="${i >= 0 ? 'on' : ''}" data-goal="${esc(o)}">${i >= 0 ? `<em class="rk">${i + 1}</em>` : ''}${esc(o)}</button>`; }).join('')}</div>`)}
      ${qc('Les zones à travailler', '1 appui : à développer. 2 appuis : à maintenir.', qTri('zones', ZONES, A.zones, { dev: '↑ ', keep: '= ' }) + '<p class="tleg"><span>↑ À développer</span><span>= À maintenir</span></p>')}`);
  }
  function q2() {
    const A = SA();
    return qFrame(2, `${!ask('since') ? '' : qc(`Tu t’entraînes depuis${preT('since')}`, '', qOne('since', ['Jamais', 'Moins de 6 mois', '6 mois à 2 ans', 'Plus de 2 ans'], A.since))}
      <p class="qhint">Pour chaque mouvement, tes repères habituels. Pas de test max. « Jamais », c’est une bonne réponse.</p>
      ${MOVES.map((m) => { const x = A.mv[m] || {}; return `<div class="qc mvc"><b>${m}</b>
        <div class="seg">${LVL.map((l) => `<button class="${x.lv === l ? 'on' : ''}" data-mvl="${m}" data-v="${l}">${l}</button>`).join('')}</div>
        ${x.lv && x.lv !== 'Jamais' ? `<div class="mvx"><span class="stp"><button data-mvr="${m}" data-d="-1" aria-label="Moins">−</button><b>${x.reps}</b><small>rép.</small><button data-mvr="${m}" data-d="1" aria-label="Plus">+</button></span>
          <div class="pick sm">${['Poids du corps', 'Élastique', 'Charge'].map((w) => `<button class="${x.w === w ? 'on' : ''}" data-mvw="${m}" data-v="${w}">${w}</button>`).join('')}${x.w === 'Charge' ? `<span class="kgi"><input inputmode="decimal" data-mvk="${m}" value="${esc(x.kg || '')}" placeholder="12"> kg</span>` : ''}</div>
          <button class="gene ${x.pain ? 'on' : ''}" data-mvp="${m}">${x.pain ? 'Une gêne · c’est noté' : 'Une gêne sur ce mouvement ?'}</button></div>` : ''}</div>`; }).join('')}
      ${qc('Ton programme actuel', 'Facultatif. Une capture ou une photo suffit.', A.progPic ? `<p class="vok">${ico.check}Capture ajoutée</p>` : `<button class="qmic" id="oProgPic">${ico.cam}Ajouter une capture</button>`)}`);
  }
  function q3() {
    const A = SA();
    if (!A.where.includes(oLieu)) oLieu = A.where[0] || null;
    const cur = A.eq[oLieu] || [];
    const fam = EQUIP.map(([f, items]) => `<div class="eqf"><span class="lbl">${f}</span><div class="pick sm">${items.map((x) => `<button class="${cur.includes(x) ? 'on' : ''}" data-eq="${esc(x)}" data-n="${esc(x.toLowerCase())}">${esc(x)}</button>`).join('')}</div></div>`).join('');
    return qFrame(3, `${!ask('days') ? '' : qc(`Combien de jours par semaine ?${preT('days')}`, '', qOne('days', ['2', '3', '4', '5', '6'], A.days))}
      ${!ask('dur') ? '' : qc(`Combien de temps par séance ?${preT('dur')}`, '', qOne('dur', ['45 min', '1 h', '1 h 15', '1 h 30'], A.dur))}
      ${!ask('where') ? '' : qc(`Où tu t’entraînes ?${preT('where')}`, 'Plusieurs choix possibles.', qMulti('where', LIEUX, A.where))}
      ${oLieu ? `<div class="qc eqc"><b>Ton matériel${A.where.length > 1 ? '' : ` · ${oLieu}`}${preT('where')}</b><small>Coche ce que tu as. Chaque lieu a sa liste.</small>
        ${A.where.length > 1 ? `<div class="seg">${A.where.map((l) => `<button class="${l === oLieu ? 'on' : ''}" data-lieu="${l}">${l} · ${(A.eq[l] || []).length}</button>`).join('')}</div>` : ''}
        <div class="eqbar">${oLieu === 'Salle' ? '<button class="btn sm dark" id="oFull">Salle complète en 1 appui</button>' : ''}<input id="eqQ" type="search" placeholder="Chercher : anneaux, rack…"></div>
        ${fam}
        <input class="oin" data-txt="eqOther" value="${esc(A.eqOther)}" placeholder="Autre chose ? Écris-le ici">
        ${A.salPic ? `<p class="vok">${ico.check}Photo ajoutée</p>` : `<button class="qmic" id="oSalPic">${ico.cam}Prendre en photo ${oLieu === 'Salle' ? 'ta salle' : 'ton matériel'}</button>`}</div>` : ''}
      ${!ask('pain') ? '' : qc(`Une douleur ou une blessure ?${preT('pain')}`, 'Ajoute les consignes d’un professionnel, s’il y en a.', `${qOne('pain', ['Non', 'Oui'], A.pain)}${A.pain === 'Oui' ? `${qMulti('painZ', PAINZ, A.painZ)}<textarea data-txt="painTxt" placeholder="Ce qui gêne, depuis quand…">${esc(A.painTxt)}</textarea>${qMic('pain')}` : ''}`)}
      ${qc('Ce que tu aimes, ce que tu préfères éviter', '1 appui : j’aime. 2 appuis : à éviter.', qTri('likes', LIKES, A.likes, { like: '♥ ', no: '✕ ' }))}`);
  }
  function q4() {
    const A = SA();
    return qFrame(4, `<p class="qhint">Pas de calories, pas de pesée. Juste ton rythme.</p>
      ${qc('Combien de repas par jour ?', '', qOne('meals', ['1', '2', '3', '4 et plus'], A.meals))}
      ${qc('Un petit-déjeuner ?', '', qOne('bk', ['Oui', 'Parfois', 'Non'], A.bk))}
      ${qc('Tu sautes des repas ?', 'Par choix ou faute de temps, les deux comptent.', qOne('fast', ['Non', 'Oui, par choix', 'Oui, faute de temps'], A.fast))}
      ${qc('Ta faim dans la journée', '', qOne('hunger', ['Régulière', 'Forte par moments', 'Rare'], A.hunger))}
      ${qc('À savoir sur ton alimentation', 'Plusieurs choix possibles.', qMulti('diet', ['Rien de particulier', 'Allergie', 'Végétarien', 'Sans lactose', 'Sans gluten', 'Digestion difficile', 'Autre'], A.diet))}
      ${qc('Ton sommeil', '', `<small class="sub">Coucher</small>${qOne('bed', ['22 h', '23 h', 'Minuit', 'Plus tard'], A.bed)}<small class="sub">Lever</small>${qOne('wake', ['6 h', '7 h', '8 h', 'Plus tard'], A.wake)}<small class="sub">Au réveil</small>${qOne('rest', ['En forme', 'Bof', 'À plat'], A.rest)}`)}
      ${qc('Par quoi tu veux commencer ?', 'Vous choisirez ensemble une 1re action simple.', qOne('first', ['L’entraînement', 'L’alimentation', 'Le sommeil et la récup'], A.first) + qMic('first'))}`);
  }
  function q5() {
    const A = SA(), n = Object.keys(A.photos).length;
    return qFrame(5, `${qc('Tes photos de départ', 'Face, profil, dos. Même endroit, même lumière. Seul Livio les voit. Dans 12 semaines, tu verras tout ton chemin.',
        `<div class="shots">${['Face', 'Profil', 'Dos'].map((q) => `<button class="shot ${A.photos[q] ? 'ok' : ''}" data-oshot="${q}">${A.photos[q] ? body(q, 1) : ico.cam}<span>${q}</span></button>`).join('')}</div>
        ${n < 3 ? `<button class="lnk later" id="oLater">${A.photosLater ? 'C’est noté : elles t’attendent dans l’appli.' : 'Je les fais plus tard'}</button>` : ''}`)}
      ${qc('Autre chose pour Livio ?', 'Facultatif. Ce qui t’aiderait, ce qui t’inquiète.', `<textarea data-txt="more" placeholder="Écris ici…">${esc(A.more)}</textarea>${qMic('more')}`)}`);
  }
  function oSent() {
    const a = ARR.sofia;
    return `<div class="fin"><div class="ok">${ico.check}</div><h2>Merci Sofia.</h2>
      <p>Livio a tout reçu. Il prépare ta séance test, un full body pour faire connaissance. Elle arrive ici dès qu’elle est prête.</p>
      ${a.steps.paid ? '' : '<p class="muted sm">Il confirme aussi la réception de ton paiement.</p>'}
      <button class="btn" data-o="home">Retour à l’accueil</button></div>`;
  }
  const OSCR = { home: oHome, contract: oContract, pay: oPay, q1, q2, q3, q4, q5, sent: oSent, test: oTest, testfb: oTestFb };
  function renderOnb() {
    $('#client').innerHTML = `<div class="stagec">${whoSw('mob')}
      <div class="aside-note">${whoSw()}<h2>Ce que voit Sofia à son arrivée.</h2>
        <p>1 seul lien, reçu sur WhatsApp juste après le closing.</p>
        <ul><li><b>Son contrat</b> : lire et accepter, 2 min.</li><li><b>Son paiement</b> : Revolut, 1 min. Livio confirme.</li><li><b>Son questionnaire</b> : ≈ 6 min. Ce qui a été dit à l’appel est déjà rempli : elle confirme en 1 appui.</li><li><b>Ses photos de départ</b> : guidées, tout de suite ou plus tard.</li></ul></div>
      <div class="phone"><div class="notch"></div><div class="scr slide" id="scr">${OSCR[oScreen]()}</div></div></div>`;
    bindOnb();
  }
  function keepO() { const s = $('#scr'), y = s.scrollTop; s.classList.remove('slide'); s.innerHTML = OSCR[oScreen](); s.scrollTop = y; bindOnb(); }
  function goO(k) { oScreen = k; const m = k.match(/^q(\d)$/); if (m) ARR.sofia.quizAt = Math.max(ARR.sofia.quizAt, +m[1]); renderOnb(); const s = $('#scr'); if (s) s.scrollTop = 0; if (innerWidth <= 640) scrollTo(0, 0); }
  function bindOnb() {
    const a = ARR.sofia, A = a.A, C = '#client ';
    $$(C + '[data-who]').forEach((b) => (b.onclick = () => { cWho = b.dataset.who; renderClient(); }));
    $$(C + '[data-o]').forEach((b) => (b.onclick = () => goO(b.dataset.o)));
    const play = $(C + '.play');
    if (play) play.onclick = () => { const v = play.closest('.voice'), on = v.classList.toggle('playing'); play.innerHTML = on ? ico.pause : ico.play; clearTimeout(play.k); if (on) play.k = setTimeout(() => { v.classList.remove('playing'); play.innerHTML = ico.play; }, 4000); };
    $$(C + '[data-one]').forEach((b) => (b.onclick = () => { const k = b.dataset.one, v = b.dataset.v; A[k] = A[k] === v ? '' : v; keepO(); }));
    $$(C + '[data-multi]').forEach((b) => (b.onclick = () => {
      const k = b.dataset.multi, v = b.dataset.v, L = A[k], i = L.indexOf(v);
      if (i >= 0) L.splice(i, 1); else { if (k === 'diet') { if (v === 'Rien de particulier') L.length = 0; else { const j = L.indexOf('Rien de particulier'); if (j >= 0) L.splice(j, 1); } } L.push(v); }
      if (k === 'where' && i < 0) oLieu = v;
      keepO();
    }));
    $$(C + '[data-goal]').forEach((b) => (b.onclick = () => { const v = b.dataset.goal, i = A.goals.indexOf(v); if (i >= 0) A.goals.splice(i, 1); else if (A.goals.length < 3) A.goals.push(v); else { toast('3 choix maximum. Retires-en un pour changer.'); return; } keepO(); }));
    $$(C + '[data-tri]').forEach((b) => (b.onclick = () => { const m = A[b.dataset.tri], v = b.dataset.v, cyc = b.dataset.tri === 'zones' ? ['dev', 'keep'] : ['like', 'no']; const i = cyc.indexOf(m[v]); if (i === cyc.length - 1) delete m[v]; else m[v] = cyc[i + 1]; keepO(); }));
    $$(C + '[data-mvl]').forEach((b) => (b.onclick = () => { const m = b.dataset.mvl, x = (A.mv[m] = A.mv[m] || {}); x.lv = b.dataset.v; x.reps = x.reps || DEFR[m]; x.w = x.w || 'Poids du corps'; keepO(); }));
    $$(C + '[data-mvr]').forEach((b) => (b.onclick = () => { const x = A.mv[b.dataset.mvr]; x.reps = Math.max(1, Math.min(50, x.reps + +b.dataset.d)); keepO(); }));
    $$(C + '[data-mvw]').forEach((b) => (b.onclick = () => { A.mv[b.dataset.mvw].w = b.dataset.v; keepO(); }));
    $$(C + '[data-mvk]').forEach((i) => (i.oninput = () => (A.mv[i.dataset.mvk].kg = i.value)));
    $$(C + '[data-mvp]').forEach((b) => (b.onclick = () => { const x = A.mv[b.dataset.mvp]; x.pain = !x.pain; keepO(); }));
    $$(C + '[data-txt]').forEach((i) => (i.oninput = () => (A[i.dataset.txt] = i.value)));
    $$(C + '[data-mic]').forEach((b) => (b.onclick = () => {
      const k = b.dataset.mic;
      if (oRecK === k) { clearInterval(oRec); A.voice[k] = `0:${String(Math.max(oRecS, 5)).padStart(2, '0')}`; A.voiceTx[k] = VTX[k]; oRecK = null; keepO(); toast('Vocal transcrit pour Livio.'); return; }
      clearInterval(oRec); oRecK = k; oRecS = 0; oRec = setInterval(() => oRecS++, 1000); keepO();
    }));
    $$(C + '[data-unmic]').forEach((b) => (b.onclick = () => { delete A.voice[b.dataset.unmic]; delete A.voiceTx[b.dataset.unmic]; keepO(); }));
    $$(C + '[data-lieu]').forEach((b) => (b.onclick = () => { oLieu = b.dataset.lieu; keepO(); }));
    $$(C + '[data-eq]').forEach((b) => (b.onclick = () => { const L = (A.eq[oLieu] = A.eq[oLieu] || []), v = b.dataset.eq, i = L.indexOf(v); if (i >= 0) L.splice(i, 1); else L.push(v); b.classList.toggle('on', i < 0); const t = $(`[data-lieu="${oLieu}"]`); if (t) t.textContent = `${oLieu} · ${L.length}`; }));
    const q = $(C + '#eqQ');
    if (q) q.oninput = () => { const v = q.value.trim().toLowerCase(); $$(C + '.eqf').forEach((f) => { let any = false; $$('[data-eq]', f).forEach((b) => { const ok = !v || b.dataset.n.includes(v); b.hidden = !ok; any = any || ok; }); f.hidden = !any; }); };
    const on = (id, f) => { const b = $(C + '#' + id); if (b) b.onclick = f; };
    on('oFull', () => { A.eq.Salle = [...new Set([...(A.eq.Salle || []), ...GYM])]; keepO(); toast(`${GYM.length} équipements cochés. Décoche ce qui manque.`); });
    on('oSalPic', () => { A.salPic = true; keepO(); toast('Photo ajoutée pour Livio.'); });
    on('oProgPic', () => { A.progPic = true; keepO(); toast('Capture ajoutée pour Livio.'); });
    on('oLater', () => { A.photosLater = !A.photosLater; keepO(); });
    on('oAccept', () => { a.steps.contract = '7 déc.'; goO('pay'); });
    on('oRev', () => { a.revOpened = true; keepO(); toast('Revolut s’ouvre (maquette).'); });
    on('oPaid', () => { a.payClaimed = true; keepO(); toast('Merci ! Livio est prévenu.'); });
    on('oSend', () => {
      a.steps.quiz = '7 déc.'; a.quizAt = 5; a.test = null;
      if (Object.keys(A.photos).length < 3) { a.photosAsked = '7 déc.'; a.late = 0; }
      goO('sent'); toast('Envoyé à Livio.');
    });
    $$(C + '[data-oshot]').forEach((b) => (b.onclick = () => { A.photos[b.dataset.oshot] = true; keepO(); }));
    $$(C + '[data-tfb]').forEach((b) => (b.onclick = () => { const T = (a.tfb = a.tfb || {}); T[b.dataset.tfb] = b.dataset.v; keepO(); }));
    on('oTestSend', () => { const T = a.tfb || {}; a.steps.testBack = '8 déc.'; a.back = { feel: T.feel || 'Kiffé', liked: T.liked || a.test[0].n, less: 'Rien de particulier', diff: T.diff || 'Juste bien', word: 'Hâte de la suite !' }; goO('home'); toast('Merci ! Livio prépare ton programme.'); });
  }

  /* ---------- Vue coaché ---------- */
  let screen = 'today';
  /* Messages du coaché : sa discussion avec Livio, dans l'appli (onglet Messages).
     waWho : le coaché affiché (Thomas par défaut ; les films montrent Léa, Julien, Karim, Sofia avec waOn). */
  let waOn = false, waWho = 'lea', waAt = 'À l’instant', waVoc = { v: '0:12', x: '' };
  const waBub = (m) => `<div class="wa-m ${m.f === 'c' ? 'me' : ''}">${m.vd ? `<div class="wa-vd"><span class="play">${ico.play}</span><span>Vidéo · ${m.vd}</span></div>${m.x ? `<p>${esc(m.x)}</p>` : ''}` : m.vid ? `<div class="wa-vd"><span class="play">${ico.play}</span><span>Retour vidéo · ${m.vid}</span></div><p>${esc(m.x)}</p>` : m.v ? `<div class="wa-vn"><span class="play">${ico.play}</span><span class="wave">${waves(22)}</span><span>${m.v}</span></div>` : `<p>${esc(m.x)}</p>`}<time>${esc(String(m.at).split(' · ')[0])}</time></div>`;
  function renderWa() {
    const c = convos[waWho];
    $('#client').innerHTML = `<div class="stagec">${whoSw('mob')}
      <div class="aside-note">${whoSw()}<h2>L’onglet Messages.</h2><p>La seule messagerie entre Livio et ses coachés : texte, vocal, vidéo.</p>
        <ul><li><b>Le coaché écrit ici</b>, plus sur WhatsApp.</li><li><b>WhatsApp le prévient</b> à chaque réponse de Livio : « Livio t’a répondu, ouvre l’appli ».</li></ul></div>
      <div class="phone has-tabs"><div class="notch"></div><div class="wa">
      <header class="wa-h"><span class="wa-av"><img src="/livio/img/livio.jpg" alt=""></span><span class="tt"><b>Livio</b><small>Ton coach · répond sous 24 h</small></span></header>
      <div class="wa-b" id="waB">${c.m.map((m, i) => (i === c.m.findIndex((x) => !/^(Hier|Lundi|Mardi|Vendredi|Il y a)/.test(x.at)) ? '<span class="wa-d">Aujourd’hui</span>' : '') + waBub(m)).join('')}</div>
      <div class="wa-c"><button class="wa-at" id="waVid" aria-label="Envoyer une vidéo">${ico.cam}</button><div class="wa-in"><input id="waT" placeholder="Écris à Livio…" autocomplete="off"><span class="wa-rec"><i></i><b id="waS">0:00</b></span></div>
        <button class="wa-go" id="waSend" aria-label="Envoyer">${ico.send}</button><button class="wa-go" id="waMic" aria-label="Note vocale">${ico.mic}</button></div></div>
      <nav class="tabs">${tabbar('msgs')}</nav></div></div>`;
    const b = $('#waB'), t = $('#waT'), cp = $('.wa-c'), mic = $('#waMic');
    b.scrollTop = b.scrollHeight;
    const push = (m) => { c.m.push({ f: 'c', at: waAt, ...m }); c.unread = true; renderWa(); };
    t.oninput = () => cp.classList.toggle('txt', !!t.value.trim());
    t.onkeydown = (e) => { if (e.key === 'Enter') $('#waSend').click(); };
    $('#waSend').onclick = () => { const x = t.value.trim(); if (x) push({ x }); };
    $('#waVid').onclick = () => push({ vd: '0:18', x: '' });
    $$('#client nav.tabs [data-go]').forEach((g) => (g.onclick = () => { waOn = false; screen = g.dataset.go; renderClient(); }));
    $$('#client [data-who]').forEach((g) => (g.onclick = () => { waOn = false; screen = 'today'; cWho = g.dataset.who; renderClient(); }));
    let k = null, s = 0; const end = +waVoc.v.split(':')[1] || 12;
    mic.onclick = () => {
      if (k) { clearInterval(k); k = null; push({ v: waVoc.v, x: waVoc.x }); return; }
      s = 0; cp.classList.add('rec'); mic.innerHTML = ico.stop;
      k = setInterval(() => { s = Math.min(s + 1, end); $('#waS').textContent = `0:${String(s).padStart(2, '0')}`; }, 120);
    };
  }
  /* Notification WhatsApp sur le téléphone du coaché : un appui ouvre l'onglet Messages */
  function notifWa(txt, open) {
    const old = $('#nwa'); if (old) old.outerHTML = '';
    const n = document.createElement('button'); n.id = 'nwa'; n.className = 'nwa-b';
    n.innerHTML = `<span class="nwa-i">${ico.wa}</span><span><b>WhatsApp · Livio Coaching</b><span>${esc(txt || 'Livio t’a répondu. Ouvre l’appli pour lire.')}</span></span>`;
    ($('#client .phone') || document.body).appendChild(n); requestAnimationFrame(() => requestAnimationFrame(() => n.classList.add('on')));
    n.onclick = () => { n.classList.remove('on'); setTimeout(() => (n.outerHTML = ''), 300); if (open !== false) { waOn = true; renderClient(); } };
  }
  const SCREENS = () => ({ today: cToday, session: cSession, feedback: cFeedback, fin: cFin, meals: cMeals, progress: cProgress, point: cPoint, learn: cLearn, lesson: cLesson, demo: cDemo, bex: () => exSheet(st.bex, ['go', 'learn']) });
  const TABS = [['today', 'Aujourd’hui', '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>'], ['meals', 'Assiettes', '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.5"/>'],
    ['progress', 'Progrès', '<path d="M4 18h3v-6H4zm6.5 0h3V8h-3zM17 18h3V4h-3z"/>'], ['learn', 'Apprendre', '<path d="M12 4 2 9l10 5 8-4v6h2V9zM6 13v4l6 3 6-3v-4l-6 3z"/>'],
    ['msgs', 'Messages', '<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>']];
  const tabbar = (cur = screen) => TABS.map(([k, l, svg]) => `<button class="${cur === k ? 'on' : ''}" data-go="${k}"><svg viewBox="0 0 24 24">${svg}</svg>${l}</button>`).join('');
  function renderClient() {
    if (screen === 'msgs' && !waOn && cWho !== 'sofia' && cWho !== 'camille') { waWho = cWho; renderWa(); return; }
    if (waOn) { renderWa(); return; }
    if (cWho === 'sofia') { renderOnb(); return; }
    if (cWho === 'camille') { renderRev(); return; }
    const body = SCREENS()[screen]();
    const tabs = TABS.some(([k]) => k === screen);
    $('#client').innerHTML = `<div class="stagec">${whoSw('mob')}
      <div class="aside-note">${whoSw()}<h2>Ce que voit Thomas sur son téléphone.</h2>
        <p>5 onglets, une seule chose à faire à la fois.</p>
        <ul><li><b>Aujourd’hui</b> : la séance, le dernier mot de Livio.</li><li><b>Assiettes</b> : une photo, Livio répond.</li><li><b>Progrès</b> : le point du mois, photos, poids, mesures.</li><li><b>Apprendre</b> : l’école de Livio, 1 leçon par semaine.</li><li><b>Messages</b> : texte, vocal, vidéo avec Livio. Une notif WhatsApp à chaque réponse.</li></ul></div>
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
    // Le rappel du point du mois : toutes les 4 semaines, le matin
    const ptr = st.ptAsk && !thomasPoint ? `<div class="card"><span class="lbl">Rappel · Ton point du mois</span>
        <p><b>4 semaines depuis ton départ.</b> 3 photos, ton poids et 5 mesures. 5 minutes, le matin à jeun.</p>
        <button class="btn dark wide" id="ptGo" data-go="point" style="margin-top:12px">Faire mon point</button></div>` : '';
    return `<div class="c-hi"><small>Semaine ${byId.thomas.week} sur 12</small><h1>Salut Thomas.</h1></div>
      ${ptr}${night}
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
    return `<div class="c-hi"><small>Semaine ${byId.thomas.week} sur 12</small><h1>Tes progrès.</h1></div>
      <div class="card"><span class="lbl">Le point du mois</span>
        ${last ? (last.reply ? `<p><b>Livio a regardé ton point.</b></p><p class="lvr"><img src="/livio/img/livio.jpg" alt="">${esc(last.reply)}</p>` : '<p><b>Envoyé à Livio aujourd’hui.</b> Il te répond sous 48 h.</p>') : `<p><b>Prochain : lundi 14 décembre.</b> 3 photos, ton poids et 5 mesures. 5 minutes.</p><button class="btn dark wide" data-go="point" style="margin-top:12px">Le faire maintenant</button>`}</div>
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
        <div class="shots">${['Face', 'Profil', 'Dos'].map((q) => `<button class="shot ${shots[q] ? 'ok' : ''}" data-shot="${q}">${shots[q] ? body(q, 0.95) : ico.cam}<span>${q}</span></button>`).join('')}</div>
        <p class="muted sm" style="margin-top:10px">Comme au départ : à 2 m du miroir, bras le long du corps, téléphone à hauteur de poitrine.</p></div>
      <div class="card"><span class="lbl">Ton poids et 5 mesures</span>
        <div class="minputs">${MES.map(([l, u], i) => `<label>${l}<span><input inputmode="decimal" value="${num(def[i])}" data-m="${i}"> ${u}</span><small>départ ${num(thomasStart.m[i])}</small></label>`).join('')}</div></div>
      <div class="qc"><b>Un mot pour Livio</b><small>Si tu veux : ce que tu vois, ce que tu sens.</small><textarea id="ptNote"></textarea></div>
      <button class="btn dark wide" id="sendPt">Envoyer à Livio</button>`;
  }

  function cLearn() {
    return `<div class="c-hi"><small>L’école de Livio</small><h1>Apprendre.</h1></div>
      ${bankCard('thomas')}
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
    const EX = session.blocks.filter((x) => x.kind === 'ex');
    const row = (x) => { const v = st.mus[x.t] || 'Oui';
      return `<div class="fbm"><span class="tt"><b>${esc(x.t)}</b><small>Visé : ${MUS[x.t] || 'le bon muscle'}</small></span><div class="pick sm">${['Oui', 'Ailleurs'].map((o) => `<button class="${(o === 'Oui' ? v === 'Oui' : v !== 'Oui') ? 'on' : ''}" data-mus="${esc(x.t)}" data-v="${o}">${o}</button>`).join('')}</div>
        ${v !== 'Oui' ? `<div class="pick sm fbw">${WHERE.map((w) => `<button class="${v === w ? 'on' : ''}" data-mus="${esc(x.t)}" data-v="${w}">${w}</button>`).join('')}</div>` : ''}</div>`; };
    return `<div class="top2"><button class="back" data-go="session" aria-label="Retour">${ico.back}</button><div><b>Séance A</b><small>4 questions · 30 secondes</small></div></div>
      <div class="fb"><h2>Comment c’était ?</h2><p class="muted">Livio lit tes réponses avant de préparer ta review.</p>
        <div class="q"><b>1. Le plaisir</b><div class="pick">${pick('feel', ['Kiffé', 'Ça va', 'Dur aujourd’hui'])}</div></div>
        <div class="q"><b>2. Tu as senti les bons muscles ?</b><small class="qh">Oui pour tout ? Rien à toucher.</small>${EX.map(row).join('')}</div>
        <div class="q"><b>3. La difficulté</b><div class="pick">${pick('diff', ['Trop facile', 'Juste bien', 'Trop dur'])}</div></div>
        <div class="q"><b>4. Une douleur ?</b><div class="pick">${pick('pain', ['Rien', 'Une gêne', 'Ça fait mal'])}</div>
          <div class="pick zones ${st.pain && st.pain !== 'Rien' ? 'on' : ''}">${pick('zone', ['Épaule', 'Coude', 'Dos', 'Hanche', 'Genou', 'Autre'])}</div></div>
        <div class="q"><b>Un mot pour Livio <small>si tu veux</small></b><textarea id="word" placeholder="Ce que tu as senti, une question…">${esc(st.word)}</textarea></div>
        <button class="btn dark wide" id="sendFb" style="margin-top:20px">Envoyer à Livio</button></div>`;
  }

  function cFin() {
    const filmed = Object.keys(st.filmed).length;
    return `<div class="fin"><div class="ok">${ico.check}</div><h2>Merci Thomas.</h2>
      <p>Séance A faite. 3 séances sur 3 en 7 jours.${filmed ? ' Livio regarde ta vidéo dans les 24&nbsp;h.' : ''}</p>
      <button class="btn" data-go="today">Retour à aujourd’hui</button></div>
      <div class="card upv"><span class="lbl">Des vidéos dans ta galerie ?</span>
        ${st.galSent ? `<p class="vok">${ico.check}${st.galSent} vidéos envoyées à Livio, rangées par exercice.</p>`
          : st.gal ? st.gal.map((g, i) => `<div class="galr"><span class="gth">${ico.play}<small>${g.d}</small></span><div class="pick sm">${session.blocks.filter((b) => b.kind === 'ex').map((b) => `<button class="${g.ex === b.t ? 'on' : ''}" data-galex="${i}" data-v="${esc(b.t)}">${esc(b.t)}</button>`).join('')}</div></div>`).join('') + '<button class="btn dark wide" id="galSend">Envoyer à Livio</button>'
          : `<button class="btn wide" id="galAdd">${ico.cam}Ajouter mes vidéos</button>`}
        ${st.galSent ? '' : `<p class="muted sm">${st.gal && st.gal.some((g) => g.ex) ? 'L’appli range chaque vidéo avec son heure et tes séries cochées. Corrige si besoin : Livio les retrouve sous chaque exercice.' : 'Choisis l’exercice de chaque vidéo : Livio la retrouve rangée, sans rien télécharger.'}</p>`}</div>`;
  }

  function go(s) { screen = s; renderClient(); }

  function bindClient() {
    $$('#client [data-who]').forEach((b) => (b.onclick = () => { cWho = b.dataset.who; renderClient(); }));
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
    bindBank((n) => { st.bex = n; go('bex'); }, 'thomas');
    $$('#client [data-demo]').forEach((b) => (b.onclick = () => { st.demo = +b.dataset.demo; go('demo'); }));
    const dok = $('#demoOk'); if (dok) dok.onclick = () => { st.seen[st.demo] = true; go('session'); };
    $$('#client [data-film]').forEach((b) => (b.onclick = () => {
      const i = +b.dataset.film; if (st.filmed[i] || b.classList.contains('busy')) return;
      b.classList.add('busy'); $('span', b).textContent = 'Envoi de la vidéo…'; requestAnimationFrame(() => ($('i', b).style.width = '100%'));
      setTimeout(() => {
        st.filmed[i] = true; const ex = session.blocks[i], ns = [0, 1, 2].filter((s) => st.sets[i + '-' + s]).length;
        queue.unshift({ id: 'vt' + i, who: 'thomas', ex: ex.t, set: `Série ${Math.min(ns + 1, 3)} sur 3`, tempo: ex.d.split('·')[1].trim().replace('tempo', 'Tempo'), when: 'À l’instant', dur: '0:46', isNew: true,
          note: '', ctx: ex.first ? [['Première fois', 'démo de Livio vue avant la 1re série'], ['Charge', ex.d.split(' · ')[2] || 'poids du corps']] : [['La dernière fois', ex.last], ['Objectif du jour', ex.goal]],
          hist: ex.first ? [] : [['Semaine 1', 'Premiers essais', .5], ['Semaine 2', ex.last, .75]], now: ['Semaine 3', ex.d.split('·')[0].trim() + ' · aujourd’hui'], amp: .85 });
        keep(); toast('Vidéo envoyée. Elle arrive chez Livio.');
      }, 1700);
    }));
    $$('#client [data-mus]').forEach((b) => (b.onclick = () => { st.word = ($('#word') || {}).value || st.word; const k = b.dataset.mus, v = b.dataset.v; st.mus[k] = v === 'Ailleurs' ? (st.mus[k] && st.mus[k] !== 'Oui' ? st.mus[k] : 'Autre') : v; keep(); }));
    $$('#client [data-pick]').forEach((b) => (b.onclick = () => { const k = b.dataset.pick; st.word = ($('#word') || {}).value || st.word; st[k] = st[k] === b.textContent ? null : b.textContent; keep(); }));
    $$('#client [data-lesson]').forEach((b) => (b.onclick = () => { st.lesson = b.dataset.lesson; go('lesson'); }));
    const ld = $('#lesDone'); if (ld) ld.onclick = () => { if (!tSeen.has(st.lesson)) { tSeen.add(st.lesson); seen[st.lesson] = (seen[st.lesson] || 0) + 1; toast('Leçon vue. Livio le voit aussi.'); } go('learn'); };
    $$('#client [data-cpose]').forEach((b) => (b.onclick = () => { st.pose = b.dataset.cpose; keep(); }));
    $$('#client [data-shot]').forEach((b) => (b.onclick = () => { st.shots = st.shots || {}; st.shots[b.dataset.shot] = true; keep(); }));
    const sp = $('#sendPt'); if (sp) sp.onclick = () => {
      if (Object.keys(st.shots || {}).length < 3) { toast('Il manque des photos.'); return; }
      const m = $$('#client [data-m]').map((x) => parseFloat(x.value.replace(',', '.')) || 0);
      thomasPoint = { m };
      points.unshift({ id: 'pt', who: 'thomas', w: 'Semaine 3', when: 'À l’instant', from: { w: 'Semaine 1', m: thomasStart.m }, to: { m }, k: [1, 0.95], note: (($('#ptNote') || {}).value || '').trim() || 'Je sens que ça bouge au niveau du ventre.' });
      go('progress'); toast('Point envoyé à Livio.');
    };
    const ga = $('#galAdd'); if (ga) ga.onclick = () => { const L = session.blocks.filter((b, i) => b.kind === 'ex' && st.done[i] && !st.filmed[i]).map((b) => b.t);
      st.gal = [{ d: '0:22' }, { d: '0:41' }, { d: '0:18' }].map((g, i) => Object.assign(g, L[i] ? { ex: L[i] } : {})); keep(); };
    $$('#client [data-galex]').forEach((b) => (b.onclick = () => { st.gal[+b.dataset.galex].ex = b.dataset.v; keep(); }));
    const gs = $('#galSend'); if (gs) gs.onclick = () => {
      if (st.gal.some((g) => !g.ex)) { toast('Choisis l’exercice de chaque vidéo.'); return; }
      st.gal.forEach((g, i) => vdbOf('thomas').push({ id: 'thomas-g' + i, ex: g.ex, w: 'Semaine 3', d: `Aujourd’hui · galerie · ${g.d}`, a: 1 }));
      st.galSent = st.gal.length; if (FB.thomas) FB.thomas.gal = st.galSent; st.gal = null; keep(); toast('Vidéos envoyées. Livio les retrouve sous chaque exercice.');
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
      const off = Object.entries(st.mus).filter(([, v]) => v !== 'Oui');
      queue.filter((v) => v.who === 'thomas' && !v.note).forEach((v) => (v.note = st.word));
      FB.thomas = { d: 'aujourd’hui', s: 'Séance A', feel: st.feel, diff: st.diff, pain: st.pain || 'Rien', zone: st.zone, mus: Object.fromEntries(session.blocks.filter((x) => x.kind === 'ex').map((x) => [x.t, st.mus[x.t] || 'Oui'])), word: st.word };
      t.feel = [[st.feel, st.feel === 'Kiffé' ? 'ok' : st.feel === 'Ça va' ? '' : 'sable'], st.diff && st.diff !== 'Juste bien' ? [st.diff, 'sable'] : null, st.pain && st.pain !== 'Rien' ? [`${st.zone || 'Gêne'} · ${st.pain.toLowerCase()}`, 'brume'] : ['Aucune douleur', ''],
        ...off.map(([k, v]) => [`${k} : senti ${v === 'Autre' ? 'ailleurs' : 'dans ' + v.toLowerCase()}`, 'sable'])].filter(Boolean);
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
    (UNSORTED[pid] || []).forEach(([at, dur], i) => L.push({ id: pid + '-u' + i, ex: null, w: 'Reçue dans Messages', d: `${at} · ${dur}`, a: 1, wa: true }));
    return (VDB[pid] = L);
  }
  const wkN = (w) => +(String(w).match(/\d+/) || [0])[0];
  const clipsFor = (pid, ex) => [...vdbOf(pid).filter((c) => c.ex === ex).sort((a, b) => wkN(b.w) - wkN(a.w)), { id: 'demo:' + ex, ex, w: 'Ta démo', d: ex, a: 1, demo: true }];
  const clipById = (pid, id) => (String(id).startsWith('demo:') ? { id, ex: id.slice(5), w: 'Ta démo', d: id.slice(5), a: 1, demo: true } : vdbOf(pid).find((c) => c.id === id));
  const vidOf = (pid) => queue.find((x) => x.who === pid) || VIDS[pid];
  const toName = () => (cmp.who === 'all' ? 'tes 5 coachés' : byId[cmp.who].name);

  function pickStudio(src, sel) {
    const { el, close } = modal(`<header class="cmp-h"><div><small>Bibliothèque pour Loom</small><b>Pour qui ?</b></div><button class="x" aria-label="Fermer">×</button></header>
      <div class="pickto">${people.map((p) => `<button data-to="${p.id}"><span class="av sm" style="background:${p.col}">${p.name[0]}</span>${p.name}</button>`).join('')}</div>
      <p class="hint pk-h">L’onglet montre ses vidéos et tes démos. Tu filmes avec Loom, puis tu déposes le lien.</p>`, 'pk');
    const ex = sel && sel.ex ? (LIB.find((x) => x.id === sel.ex) || {}).n : null;
    $$('[data-to]', el).forEach((b) => (b.onclick = () => { close(); setTimeout(() => openLib(b.dataset.to, ex ? { s: 'you', t: ex } : null), 320); }));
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
  const openCompare = (v) => openLib(v.who, { s: 'her', t: v.ex });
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
          ${wa.length ? `<option value="~" ${cmp.vex === '~' ? 'selected' : ''}>À ranger · ${wa.length} reçue${wa.length > 1 ? 's' : ''} dans Messages</option>` : ''}</select></label>
        ${cmp.vex === '~' ? wa.map((c) => `<div class="s2-c s2-wa"><button class="s2-show" data-show="vid:${c.id}">${th(false)}<span class="tt"><b>${esc(c.w)}</b><small>${esc(c.d)}</small></span></button>
            <select data-sort="${c.id}" aria-label="Ranger dans"><option value="">Ranger dans…</option>${LIB.map((e) => `<option>${esc(e.n)}</option>`).join('')}</select></div>`).join('')
            + '<p class="muted sm">Filmée hors de l’appli, la vidéo arrive sans exercice. Choisis-le une fois, elle est rangée pour de bon.</p>'
          : clipsFor(cmp.who, cmp.vex).map((c) => it('vid', c.id, c.demo, c.demo ? 'Ta démo' : c.now ? `Aujourd’hui · ${c.w}` : c.w, c.demo ? 'Ta vidéo de démonstration' : c.d, true)).join('')
            + '<p class="muted sm">Clique pour montrer. « À côté » pour comparer 2 vidéos.</p>'}`;
      $('#s2Ex').onchange = (e) => { cmp.vex = e.target.value; renderList(); };
      $$('[data-sort]', L).forEach((sl) => (sl.onchange = () => { const c = db.find((x) => x.id === sl.dataset.sort); if (!sl.value) return; c.ex = sl.value; c.w = 'Reçue dans Messages'; toast(`Vidéo rangée dans ${sl.value}.`); if (!db.some((x) => !x.ex)) cmp.vex = sl.value; renderList(); renderStage(); }));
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
      const nx = queue.find((x) => x !== cmp.v);
      $('#side').innerHTML = `<div class="s2-sent"><span class="okc">${ico.check}</span><div><b>Envoyé à ${n}.</b><small>Dans ${all ? 'leur' : 'son'} appli. ${all ? 'Chacun reçoit' : 'Une'} notification WhatsApp${all ? '' : ' le prévient'}.</small></div>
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

  /* ---------- Cinématiques : les 2 applis côte à côte ---------- */
  /* Les films : un fichier par film, assemblés ici */
  const FILMS = [
    (() => {
      const C_ = (sel) => ({ t: 'click', sel }), L_ = (sel) => ({ t: 'look', sel });
      const W_ = (ms) => ({ t: 'wait', ms }), J_ = (js) => ({ t: 'js', js });
      const O_ = (id) => ({ t: 'click', sel: `.td[data-id="${id}"] .th`, unless: `.td.open[data-id="${id}"]` });
      // Le téléphone de Sofia est verrouillé tant que le lien n'est pas arrivé
      const LOCK = `(() => { if (document.getElementById('lk')) return; const d = document.createElement('div'); d.id = 'lk';
        d.style.cssText = 'position:fixed;inset:0;z-index:70;background:linear-gradient(170deg,#66735f 0%,#2a3127 100%);color:#f6f1e7;display:flex;flex-direction:column;align-items:center;padding:92px 14px 0;text-align:center';
        d.innerHTML = '<small style="font-size:15px;opacity:.85">lundi 7 décembre</small><b id="lkT" style="font-family:var(--serif);font-weight:400;font-size:88px;line-height:1;margin-top:4px">18:30</b><div id="lkN" style="width:100%;margin-top:44px"></div>';
        document.body.appendChild(d); })()`;
      const NOTIF = `(() => { const t = document.getElementById('lkT'); if (t) t.textContent = '18:35'; const n = document.getElementById('lkN'); if (!n) return;
        n.innerHTML = '<button id="lkB" style="display:block;width:100%;text-align:left;background:rgba(250,247,241,.94);color:#1f241d;border:0;border-radius:20px;padding:12px 14px;font:inherit;box-shadow:0 8px 24px rgba(0,0,0,.18)">'
          + '<span style="display:flex;justify-content:space-between;font-size:12px;opacity:.7"><span>● WhatsApp</span><span id="lkW">maintenant</span></span>'
          + '<b style="display:block;margin-top:4px;font-size:15px">Livio</b>'
          + '<span style="display:block;font-size:14px;line-height:1.35">Hey Sofia ! Trop content de t’avoir avec nous. Voici ton lien pour démarrer : ton contrat, le paiement et ton questionnaire. 12 minutes en tout.</span></button>';
        document.getElementById('lkB').onclick = () => document.getElementById('lk').remove(); })()`;
      // Ce que Livio a validé dans la fiche : Sofia voit exactement la même chose dans son questionnaire
      const CALL = { call: 'Retrouver de la force et réussir 10 pompes d’affilée.', goals: ['Réussir un mouvement', 'Gagner en force'] };
      // Les réponses de Sofia, telles que son appli les envoie (copie de ARR.sofia.A côté coaché après l'envoi)
      const A_SOFIA = {"call":"Retrouver de la force et réussir 10 pompes d’affilée.","callOk":"C’est ça","callFix":"","goals":["Réussir un mouvement","Gagner en force"],"zones":{"Dos":"dev","Épaules":"dev"},"since":"","mv":{"Squat":{"lv":"Je débute","reps":10,"w":"Poids du corps"},"Soulevé de terre":{"lv":"Jamais","reps":8,"w":"Poids du corps"},"Tractions":{"lv":"Jamais","reps":4,"w":"Poids du corps"},"Fentes":{"lv":"Je débute","reps":10,"w":"Poids du corps"},"Dips":{"lv":"Jamais","reps":5,"w":"Poids du corps"},"Pompes":{"lv":"Je débute","reps":8,"w":"Poids du corps"}},"days":"3","dur":"1 h","where":["Salle"],"eq":{"Salle":["Barre de traction","Barres parallèles","Haltères fixes","Barre et disques","Barre EZ","Kettlebells","Médecine ball","Banc plat","Banc inclinable","Rack à squat","Banc à lombaires","Box de saut","Poulie","Presse à cuisses","Smith machine","Leg extension","Leg curl","Tirage vertical","Chaise à abdos","Élastiques","Swiss ball","Rouleau de massage","Tapis","Rameur","Vélo","Tapis de course"]},"eqOther":"","pain":"Oui","painZ":["Dos"],"painTxt":"Bas du dos qui tire au travail, rien de grave selon son kiné.","likes":{"Pompes":"like"},"meals":"3","bk":"Oui","fast":"Non","hunger":"Régulière","diet":[],"bed":"23 h","wake":"7 h","rest":"Bof","first":"L’entraînement","voice":{},"voiceTx":{},"photos":{"Face":true,"Profil":true,"Dos":true},"photosLater":false,"more":"","pre":["goals","pain","days","where"]};
      const QUIZ_TO_L = J_(`${A_SOFIA ? `Object.assign(ARR.sofia.A, ${JSON.stringify(A_SOFIA)});` : ''} ARR.sofia.steps.quiz = '7 déc.'; ARR.sofia.quizAt = 5; ARR.sofia.test = null; renderCoach();`);
      // La séance test ajustée par Livio arrive telle quelle chez Sofia
      const TEST_TO_C = J_(`{ const a = ARR.sofia; a.test = genTest(a); a.test[0] = { n: 'Tirage vertical à la poulie', sr: '3 × 10', why: 'Choisi par toi' }; a.lvVoice = '0:20'; a.steps.testSent = '8 déc.'; oScreen = 'home'; renderClient(); }`);
      const BACK = { feel: 'Kiffé', liked: 'Pompes', less: 'Rien de particulier', diff: 'Juste bien', word: 'Hâte de la suite !' };
      return { id: 'arr', t: 'L’arrivée d’un coaché', d: 'Du closing à son programme', who: 'Sofia', dur: '≈ 2 min',
        init: {
          l: [J_("NOTES0 = NOTES0.replace('samedi 5 décembre, 11 h', 'lundi 7 décembre, 18 h');")],
          c: [J_(`Object.assign(ARR.sofia.A, ${JSON.stringify(CALL)}); renderClient();`), J_(LOCK)],
        },
        steps: [
            { w: 'l', cap: 'Lundi 18 h 30 · Fin de l’appel de closing. Livio ouvre « Nouveau coaché » et colle les notes Fathom.',
              acts: [C_('[data-newarr]'), L_('#fNotes'), W_(900)] },
            { w: 'l', cap: '1 clic : l’appli remplit sa fiche depuis les notes, en vert. Livio ajoute son numéro et le contrat.',
              acts: [C_('#fPre'), L_('.nwg'), W_(600), { t: 'type', sel: '[data-f="phone"]', v: '+33 6 48 21 07 93' }, C_('#fCt'), W_(500)] },
            { w: 'l', cap: '18 h 35 · Fiche créée. 1 seul message WhatsApp part : contrat, paiement, questionnaire. 5 min pour Livio.',
              acts: [C_('#fCreate'), L_('#fMsg'), W_(700), C_('#fSend'), W_(400)], sync: [{ s: 'c', a: J_(NOTIF) }] },
            { w: 'c', cap: '18 h 40 · Sofia ouvre le lien. Le vocal de Livio l’accueille, puis 3 étapes : 12 min.',
              acts: [J_("{ const t = document.getElementById('lkT'), w = document.getElementById('lkW'); if (t) t.textContent = '18:40'; if (w) w.textContent = 'il y a 5 min'; }"), C_('#lkB'), W_(300), C_('.play'), W_(900), L_('.ost')] },
            { w: 'c', cap: 'Son contrat en 4 lignes : 12 semaines, 390 €, début le 21 décembre. Elle accepte.',
              acts: [C_('[data-o="contract"]'), L_('.kv'), W_(600), C_('#oAccept'), C_('.top2 .back'), L_('.ost')],
              sync: [{ s: 'l', a: { t: 'set', v: { 'steps.contract': '7 déc.' } } }] },
            { w: 'c', cap: 'Elle paie 390 € avec Revolut, puis appuie sur « C’est fait, j’ai payé ». Livio est prévenu.',
              acts: [C_('[data-o="pay"]'), C_('#oRev'), C_('#oPaid')], sync: [{ s: 'l', a: { t: 'set', v: { payClaimed: true } } }] },
            { w: 'c', cap: 'Son questionnaire : ce que Livio a noté à l’appel est déjà rempli. Elle confirme et choisit 2 zones.',
              acts: [C_('#scr [data-o^="q"]'), L_('.callq'), C_('[data-one="callOk"][data-v="C’est ça"]'), C_('[data-tri="zones"][data-v="Dos"]'), C_('[data-tri="zones"][data-v="Épaules"]')] },
            { w: 'c', cap: 'Son niveau sur 6 mouvements : « Jamais », « Je débute » ou « À l’aise ». 6 appuis.',
              acts: [C_('.qnext'), C_('[data-mvl="Squat"][data-v="Je débute"]'), C_('[data-mvl="Soulevé de terre"][data-v="Jamais"]'), C_('[data-mvl="Tractions"][data-v="Jamais"]'),
                C_('[data-mvl="Fentes"][data-v="Je débute"]'), C_('[data-mvl="Dips"][data-v="Jamais"]'), C_('[data-mvl="Pompes"][data-v="Je débute"]')] },
            { w: 'c', cap: 'Sa salle cochée en 1 appui : 26 équipements. Puis son sommeil et ses repas.',
              acts: [C_('.qnext'), C_('[data-one="dur"][data-v="1 h"]'), C_('#oFull'), C_('[data-tri="likes"][data-v="Pompes"]'), C_('.qnext'),
                ...[['meals', '3'], ['bk', 'Oui'], ['fast', 'Non'], ['hunger', 'Régulière'], ['bed', '23 h'], ['wake', '7 h'], ['rest', 'Bof'], ['first', 'L’entraînement']].map(([k, v]) => C_(`[data-one="${k}"][data-v="${v}"]`))] },
            { w: 'c', cap: '18 h 52 · 3 photos de départ, puis « Envoyer à Livio ». 12 min en tout pour Sofia.',
              acts: [C_('.qnext'), C_('[data-oshot="Face"]'), C_('[data-oshot="Profil"]'), C_('[data-oshot="Dos"]'), C_('#oSend')], sync: [{ s: 'l', a: QUIZ_TO_L }] },
            { w: 'l', cap: 'Mardi 8 h 30 · « Aujourd’hui » : Sofia dit avoir payé. Livio vérifie Revolut et coche « 390 € reçus ». 1 min.',
              acts: [C_('[data-lt="today"]'), O_('pay-sofia'), L_('.td[data-id="pay-sofia"] [data-paid]'), W_(500),
                J_("{ const t = setInterval(() => { if (ARR.sofia.steps.paid) { clearInterval(t); ARR.sofia.steps.paid = '8 déc.'; renderCoach(); } }, 40); }"),
                C_('.td[data-id="pay-sofia"] [data-paid]'), W_(700)],
              sync: [{ s: 'c', a: { t: 'set', v: { 'steps.paid': '8 déc.' } } }] },
            { w: 'l', cap: 'Sa séance test est déjà proposée : elle part de sa salle, de son niveau et de son dos.',
              acts: [O_('test-sofia'), C_('.td[data-id="test-sofia"] [data-goarr]'), L_('.ob-test .tl2'), W_(1200)] },
            { w: 'l', cap: 'Sofia part de 0 traction. Livio met le tirage à la poulie et enregistre un vocal de 20 s.',
              acts: [C_('[data-tsw="0"]'), { t: 'type', sel: '#exQ', v: 'poulie' }, C_('[data-add][data-n="tirage vertical à la poulie"]'), J_("ARR.sofia.test[0].sr = '3 × 10'; renderCoach();"), W_(500),
                C_('#tVoc'), W_(1400), C_('#tVoc'), J_("ARR.sofia.lvVoice = '0:20'; renderCoach();"), W_(400)] },
            { w: 'l', cap: '8 h 38 · Il envoie la séance test à Sofia. 8 min en tout pour Livio.',
              acts: [C_('#sendTest'), { t: 'set', v: { 'steps.testSent': '8 déc.' } }, W_(600)], sync: [{ s: 'c', a: TEST_TO_C }] },
            { w: 'c', cap: 'Mardi 18 h · Sofia ouvre sa séance test : 5 exercices, 45 min, et le vocal de Livio.',
              acts: [C_('[data-o="test"]'), L_('.tl2'), W_(1200)] },
            { w: 'c', cap: 'Séance finie. Son retour en 3 appuis : « Kiffé », les pompes, « Juste bien ».',
              acts: [C_('[data-o="testfb"]'), C_('[data-tfb="feel"][data-v="Kiffé"]'), C_('[data-tfb="liked"][data-v="Pompes"]'), C_('[data-tfb="diff"][data-v="Juste bien"]'), C_('#oTestSend')],
              sync: [{ s: 'l', a: { t: 'set', v: { 'steps.testBack': '8 déc.', back: BACK } } }] },
            { w: 'l', cap: '18 h 50 · Son retour arrive dans sa fiche : « Kiffé », les pompes en préféré, difficulté juste bien.',
              acts: [J_('scrollTo(0, 0);'), L_('.back2'), W_(1400)] },
            { w: 'l', cap: 'Mercredi 8 h 30 · Livio crée son programme depuis la séance test : 3 séances par semaine, 12 semaines.',
              acts: [C_('#mkProg'), { t: 'set', v: { 'steps.prog': '9 déc.' } }, J_('scrollTo(0, 0);'), W_(600)],
              sync: [{ s: 'c', a: { t: 'set', v: { 'steps.prog': '9 déc.' } } }] },
            { w: 'c', cap: 'Sofia voit son programme. Elle démarre lundi 21 décembre, 14 jours après l’appel.',
              acts: [L_('.prgok'), W_(1500)] },
          ] };
    })(),
    (() => {
      // Film « Une journée type de Livio » : sa liste « Aujourd'hui », du matin à « Tout est fait ».
      const C_ = (sel) => ({ t: 'click', sel }), L_ = (sel) => ({ t: 'look', sel }), W_ = (ms) => ({ t: 'wait', ms });
      // Ouvre une carte de la liste si elle est encore fermée
      const O_ = (id) => ({ t: 'click', sel: `.td[data-id="${id}"] .th`, unless: `.td.open[data-id="${id}"]` });
      const MEAL_T = '9 repas sur 11 faits maison, bravo';
      // Remonte en haut : la carte suivante s'ouvre toute seule
      const TOP = { t: 'js', js: "scrollTo({ top: 0, behavior: 'smooth' })" };
      const TODAY = C_('[data-lt="today"]');
      // Durée affichée du vocal de Livio (le minuteur réel compte quelques secondes pendant le film)
      const VOC = (id, d) => ({ t: 'js', js: `document.querySelector('.td[data-id="${id}"] .rec .t').textContent = '${d}';` });
      // Notification sur le téléphone de Camille : un appui l'ouvre sur sa review
      const NOTIF = { t: 'js', js: `(() => { const o = document.createElement('div'); o.id = 'fnotifO';
        o.style.cssText = 'position:fixed;inset:0;z-index:98;background:rgba(28,30,26,.55);transition:opacity .25s';
        o.innerHTML = '<button id="fnotif" style="all:unset;box-sizing:border-box;position:absolute;left:12px;right:12px;top:-120px;display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:18px;background:rgba(250,248,243,.97);box-shadow:0 10px 30px rgba(0,0,0,.25);cursor:pointer;transition:top .5s cubic-bezier(.2,.8,.2,1);font:inherit;color:#2b2b26"><img src="/livio/img/livio.jpg" alt="" style="width:40px;height:40px;border-radius:50%;object-fit:cover"><span style="display:flex;flex-direction:column;gap:2px;font-size:14px;line-height:1.3"><b>Livio · maintenant</b><span>Ta review de la Séance B est prête : 5 modules, 5 min 55.</span></span></button>';
        document.body.appendChild(o); requestAnimationFrame(() => requestAnimationFrame(() => { o.querySelector('#fnotif').style.top = '14px'; }));
        o.querySelector('#fnotif').onclick = () => { o.style.opacity = '0'; setTimeout(() => o.remove(), 260); }; })();` };
      // La review de Camille, une fois les 5 Looms déposés (même état dans les 2 applis)
      const REV_DONE = "REV.camille.mods.forEach((m, i) => { m.rec = m.est; m.loom = 'loom.com/share/camille-b-' + (i + 1); m.done4 = true; if (!m.keep) m.keep = m.ai; if (!m.att.length) m.att = m.sug.map((a) => a.slice()); });";
      return { id: 'jour', t: 'Une journée type de Livio', d: 'De 8 h 30 à « Tout est fait »', who: 'Thomas', dur: '≈ 2 min 30',
        init: {
          l: [{ t: 'js', js: [
            // 1 vidéo de la séance B de Camille est arrivée dans Messages, sans exercice : l'appli devine
            "REV.camille.inbox[0][4] = 'wa'; REV.camille.conf = false;",
            // La question de Léa arrive en vocal
            "Object.assign(convos.lea.m[1], { v: '0:19', x: 'Hello Livio ! Mardi j’ai une réunion, j’aurai 40 minutes au lieu d’1 h. Je coupe quoi ?' });",
            "ltab = 'today'; openId = null; renderCoach(); scrollTo(0, 0);"].join(' ') }],
          c: [{ t: 'js', js: "cWho = 'thomas'; renderClient();" }],
        },
        steps: [
          { w: 'l', cap: '8 h 30 · « Aujourd’hui » : 12 choses, rangées par coaché. Temps estimé : 45 min.',
            acts: [L_('.hello b'), W_(500), L_('.todo .tdg small'), L_('.td.open .mn')] },
          { w: 'l', cap: '8 h 30 · Nora a payé et rempli son questionnaire. Sa séance test est prête : Livio vérifie et envoie. 8 min.',
            acts: [O_('test-nora'), C_('.td[data-id="test-nora"] [data-goarr]'), L_('.ob-test'), C_('#sendTest'), W_(400), TODAY] },
          { w: 'l', cap: '8 h 38 · Nora : ses photos de départ ont 3 jours de retard. Le rappel est écrit, 1 clic.',
            acts: [O_('late-nora'), L_('.td[data-id="late-nora"] .nmsg'), C_('[data-nudge="late-nora"]'), W_(400), TOP] },
          { w: 'l', cap: '8 h 39 · Sofia dit avoir payé. Livio vérifie Revolut et coche « 390 € reçus ». 1 min.',
            acts: [O_('pay-sofia'), L_('.td[data-id="pay-sofia"] .stp, .td[data-id="pay-sofia"] p'), C_('[data-paid="sofia"]'), W_(400), TOP] },
          { w: 'l', cap: '8 h 40 · Le vocal de Léa est transcrit et résumé en 1 ligne. Livio répond. 2 min.',
            acts: [O_('c-lea'), L_('.td[data-id="c-lea"] .lastm'), L_('.td[data-id="c-lea"] .aisum'),
              { t: 'type', sel: '.td[data-id="c-lea"] .nmsg', v: 'Garde les 3 premiers exercices et saute la mobilité de fin. 40 min, c’est top.' },
              C_('[data-reply="lea"]'), W_(400), TOP] },
          { w: 'l', cap: '8 h 42 · Sa vidéo de squat : « Je descends assez bas ? ». Livio répond en vocal et en 1 ligne. 3 min.',
            acts: [O_('v3'), L_('.td[data-id="v3"] .player'), C_('.td[data-id="v3"] details.vocal summary'), C_('.td[data-id="v3"] .mic'), W_(1600), C_('.td[data-id="v3"] .mic'), VOC('v3', '0:48'),
              { t: 'type', sel: '.td[data-id="v3"] .reply textarea', v: 'Oui, assez bas : hanches sous les genoux. Garde ce tempo.' }, C_('.td[data-id="v3"] .send'), W_(400), TOP] },
          { w: 'l', cap: '8 h 45 · Camille dort 5 h 53 par nuit. Son message est prêt : Livio l’envoie. 2 min.',
            acts: [O_('n-camille'), L_('.td[data-id="n-camille"] .nmsg'), C_('[data-write="camille"]'), C_('#msend'), W_(600), TODAY, C_('[data-news="camille"]'), W_(400), TOP] },
          { w: 'l', cap: '8 h 47 · Camille a envoyé 1 vidéo dans Messages, sans exercice. L’appli le devine : Livio confirme en 1 clic.',
            acts: [O_('rev-camille'), L_('.td[data-id="rev-camille"] li.cf'), C_('[data-rvconf="camille"]'), W_(400), TOP] },
          { w: 'l', cap: '8 h 47 · Sa review guidée démarre : 5 modules, 1 idée chacun. Livio filme le 1er Loom et colle le lien.',
            acts: [O_('rev-camille'), C_('[data-rev="camille"]'), W_(500), L_('#rvWz .wzd'), L_('#rvWz .wzt'), { t: 'type', sel: '#wzL', v: 'loom.com/share/camille-b-1', change: true }, W_(500), L_('#wzT')] },
          { w: 'l', cap: '8 h 59 · Les 5 Looms sont prêts en 12 min. Livio relit les 5 modules et envoie.',
            acts: [{ t: 'js', js: REV_DONE }, C_('#rvWz [data-wzend]'), W_(400), L_('#rvWz .wzlist'), C_('#rvGo'), W_(500), TOP],
            sync: [{ s: 'c', a: { t: 'js', js: REV_DONE + " REV.camille.sent = '9 déc.'; REV.camille.seen = {};" } }] },
          { w: 'c', n: 'Camille', cap: '8 h 59 · Une notification arrive sur son téléphone. Camille ouvre sa review et lance le 1er module.',
            acts: [{ t: 'js', js: "cWho = 'camille'; rvScr = 'home'; rvCtx = 'now'; renderClient();" }, NOTIF, W_(700), L_('#fnotif'), W_(900), C_('#fnotif'), W_(500), L_('.rvhd'), C_('[data-rvo="0"]'), W_(400), C_('#rvPlay .rvpb'), W_(900)],
            sync: [{ s: 'l', a: { t: 'js', js: "REV.camille.seen[REV.camille.mods[0].id] = true; renderCoach();" } }] },
          { w: 'l', cap: '8 h 59 · Julien : 8 jours de silence. Son message est prêt, Livio l’envoie. 2 min.',
            acts: [O_('n-julien'), L_('.td[data-id="n-julien"] .nmsg'), C_('[data-write="julien"]'), C_('#msend'), W_(600), L_('.win'), TODAY, C_('[data-news="julien"]'), W_(400), TOP] },
          { w: 'l', cap: '9 h 01 · Karim : l’épaule tire sur ses pompes. Livio lui répond en vocal. 3 min.',
            acts: [O_('v2'), L_('.td[data-id="v2"] .lastm'), C_('.td[data-id="v2"] details.vocal summary'), C_('.td[data-id="v2"] .mic'), W_(1600), C_('.td[data-id="v2"] .mic'), VOC('v2', '0:41'),
              { t: 'type', sel: '.td[data-id="v2"] .reply textarea', v: 'Cette semaine, pompes mains sur un banc. Stop si la douleur dépasse 3 sur 10.' }, C_('.td[data-id="v2"] .send'), W_(400), TOP] },
          { w: 'l', cap: '9 h 04 · Son point du mois : +2,2 kg, même tour de taille. Livio relit son retour et l’envoie. 5 min.',
            acts: [O_('p1'), C_('[data-point="p1"]'), W_(500), L_('.mes'), C_('[data-pose="Profil"]'), L_('#ptxt'), C_('#psend'), W_(700), L_('#pside .okc')] },
          { w: 'l', cap: '9 h 09 · Karim finit ses 12 semaines le 3 janvier. Livio lui propose un appel. 2 min.',
            acts: [C_('#pside .lnk.x'), W_(400), TOP, O_('end-karim'), L_('.td[data-id="end-karim"] .nmsg'), C_('[data-nudge="end-karim"]'), W_(400), TOP] },
          { w: 'l', cap: '9 h 11 · Les assiettes de la semaine : 4 coachés, 1 conseil chacun. 4 min.',
            acts: [O_('meals'),
              ...[['camille', 3], ['thomas', 1], ['karim', 2], ['lea', 1]].flatMap(([id, k]) => [C_(`.mw[data-mw="${id}"] .tips button:nth-child(${k})`),
                ...(id === 'thomas' ? [{ t: 'type', sel: '.mw[data-mw="thomas"] .mwt', v: MEAL_T }] : []), C_(`[data-mws="${id}"]`), W_(250)]), W_(400)],
            sync: [{ s: 'c', a: { t: 'js', js: `thomasWeek = 'Belle semaine. ${MEAL_T}.'; mealSent.thomas = thomasWeek;` } }] },
          { w: 'c', n: 'Thomas', cap: '9 h 15 · Thomas ouvre ses assiettes. Le mot de Livio sur ses 11 repas est arrivé.',
            acts: [{ t: 'js', js: "cWho = 'thomas'; screen = 'today'; renderClient();" }, W_(300), C_('nav.tabs [data-go="meals"]'), W_(400), L_('.card.wk')] },
          { w: 'l', cap: '9 h 15 · Tout est fait : 12 choses en 45 min. Livio ferme son ordi, le reste de la journée est à lui.',
            acts: [{ t: 'js', js: 'scrollTo(0, 0);' }, L_('.hello b'), C_('.done-d summary'), W_(1200),
              { t: 'js', js: "document.body.style.transition = 'filter 1.6s'; document.body.style.filter = 'brightness(.1)';" }, W_(1600)] },
        ] };
    })(),
    (() => {
      const C_ = (sel) => ({ t: 'click', sel }), L_ = (sel) => ({ t: 'look', sel }), J_ = (js) => ({ t: 'js', js }), W_ = (ms) => ({ t: 'wait', ms });
      const RDL = 'Soulevé de terre roumain';
      const WORD = 'Le soulevé de terre, je le sens dans le bas du dos. C’est normal ?';
      // Côté Livio : la vidéo filmée dans l'appli arrive, rangée (exercice, série, contexte)
      const VID = `queue.unshift({ id: 'vt4', who: 'thomas', ex: '${RDL}', set: 'Série 1 sur 3', tempo: 'Tempo 3-3', when: 'À l’instant', dur: '0:46', isNew: true, note: '',
        ctx: [['Première fois', 'démo de Livio vue avant la 1re série'], ['Charge', '2 × 8 kg']], hist: [], now: ['Semaine 3', '3 × 10 · aujourd’hui'], amp: .85 }); renderCoach();`;
      // Côté Livio : le questionnaire d'après séance arrive (mêmes calculs que l'appli du coaché)
      const FBK = `{ const t = byId.thomas; t.done = 3; t.last = 'À l’instant'; t.quote = '${WORD}';
        FB.thomas = { d: 'aujourd’hui', s: 'Séance A', feel: 'Kiffé', diff: 'Juste bien', pain: 'Rien', zone: null, word: '${WORD}',
          mus: { 'Traction australienne': 'Oui', 'Pompes': 'Oui', 'Squat gobelet': 'Oui', '${RDL}': 'Le bas du dos' } };
        t.feel = [['Kiffé', 'ok'], ['Juste bien', ''], ['Aucune douleur', ''], ['${RDL} : senti dans le bas du dos', 'sable']];
        queue.filter((v) => v.who === 'thomas' && !v.note).forEach((v) => (v.note = '${WORD}')); renderCoach(); }`;
      const GAL = `FB.thomas.gal = 3; ['Traction australienne', 'Pompes', 'Squat gobelet'].forEach((ex, i) => vdbOf('thomas').push({ id: 'thomas-g' + i, ex, w: 'Semaine 3', d: 'Aujourd’hui · galerie', a: 1 })); renderCoach();`;
      const V = '.td[data-id="vt4"]';
      const REP = 'Normal la 1re fois. Pousse les fesses en arrière, dos plat : ça passe dans l’arrière des cuisses.';
      // Côté Livio : la carte vidéo en haut de l'écran, son titre visible
      const TOP = J_(`{ const e = document.querySelector('${V}'); if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY - 70, behavior: fast ? 'auto' : 'smooth' }); }`);
      return { id: 'seance', t: 'Une séance d’entraînement', d: 'Il s’entraîne, filme, dit son ressenti', who: 'Thomas', dur: '≈ 2 min',
        init: { c: [J_("cWho = 'thomas'; screen = 'today'; renderClient();")], l: [J_("ltab = 'today'; renderCoach();")] },
        steps: [
          { w: 'c', cap: 'Semaine 3 sur 12. Il ouvre la Séance A : 6 blocs, 50 minutes, dont 1 exercice nouveau.',
            acts: [L_('.c-hi small'), L_('.card.sess h2'), C_('[data-go="session"]'), L_('.top2 small'), L_('.newp')] },
          { w: 'c', cap: 'Échauffement : 4 mouvements, 8 minutes. 1 appui sur « C’est fait », et le bloc suivant s’ouvre.', acts: [L_('.blk.open .mlist'), C_('[data-ok="0"]')] },
          { w: 'c', cap: 'Traction australienne : 3 × 8, 1 répétition de plus que la dernière fois. Il accepte +1 pour la prochaine : Livio est prévenu.',
            acts: [L_('.blk.open .goal'), C_('[data-set="1-0"]'), C_('[data-set="1-1"]'), C_('[data-set="1-2"]'), L_('.upq'), C_('[data-upq="1-y"]')] },
          { w: 'c', cap: 'Pompes et squat : 6 séries cochées. Le soulevé de terre roumain est nouveau : la démo de Livio, 35 secondes, s’ouvre seule.',
            acts: [J_("[2, 3].forEach((i) => { [0, 1, 2].forEach((s) => (st.sets[i + '-' + s] = true)); st.done[i] = true; st.up[i] = 'n'; }); st.open = -1; keep();"),
              L_('.blk[data-b="3"] .bh'), C_('.blk[data-b="4"] .bh'), L_('.dplay'), L_('.errs')] },
          { w: 'c', cap: '2 haltères de 8 kg, pour apprendre le geste. Il filme sa 1re série depuis l’exercice : la vidéo part déjà rangée.',
            acts: [C_('#demoOk'), L_('.first1'), C_('[data-film="4"]'), W_(1200), L_('.film.sent'), C_('[data-set="4-0"]'), L_('.film.sent')], sync: [{ s: 'l', a: J_(VID) }] },
          { w: 'l', cap: 'La vidéo arrive dans « Aujourd’hui », rangée : soulevé de terre roumain, série 1 sur 3, 1re fois, 2 × 8 kg.',
            acts: [{ t: 'click', sel: V + ' .th', unless: V + '.open' }, W_(300), TOP, W_(500), L_(V + ' .th small'), L_(V + ' .player .ov'), L_(V + ' .ctx')] },
          { w: 'c', cap: 'Séries 2 et 3, puis 6 minutes de mobilité. 6 blocs sur 6 : il termine la séance.', acts: [C_('[data-set="4-1"]'), C_('[data-set="4-2"]'), C_('[data-ok="5"]'), L_('.top2 small'), C_('#scr .btn[data-go="feedback"]')] },
          { w: 'c', cap: '4 questions, 30 secondes. Plaisir : kiffé. Bons muscles : oui, sauf au soulevé de terre, senti dans le bas du dos.',
            acts: [C_('.pick > [data-pick="feel"]:nth-child(1)'), L_('.qh'), C_(`[data-mus="${RDL}"][data-v="Ailleurs"]`), C_(`[data-mus="${RDL}"][data-v="Le bas du dos"]`)] },
          { w: 'c', cap: 'Difficulté : juste bien. Douleur : rien. Il pose sa question à Livio, puis envoie.',
            acts: [C_('.pick > [data-pick="diff"]:nth-child(2)'), C_('.pick > [data-pick="pain"]:nth-child(1)'), { t: 'type', sel: '#word', v: WORD }, C_('#sendFb'), L_('.fin h2')],
            sync: [{ s: 'l', a: J_(FBK) }] },
          { w: 'c', cap: '3 vidéos dans sa galerie : l’appli devine l’exercice avec l’heure de ses séries. Il vérifie et envoie.',
            acts: [C_('#galAdd'), L_('.galr'), L_('.upv .muted.sm'), W_(600), C_('#galSend'), L_('.vok')], sync: [{ s: 'l', a: J_(GAL) }] },
          { w: 'l', cap: 'Le soir, ses réponses sont sous la vidéo. Bas du dos sur un exercice nouveau : Livio sait quoi regarder.',
            acts: [J_("{ const v = queue.find((x) => x.id === 'vt4'); if (v) v.when = 'Il y a 2 h'; byId.thomas.last = 'Il y a 2 h'; renderCoach(); }"),
              TOP, W_(500), L_(V + ' .th small'), L_(V + ' .vfb .chip.sable'), L_(V + ' .vfb small:last-child')] },
          { w: 'l', cap: '2 façons de répondre : un retour vidéo dans Loom, ou un vocal. Pour une question simple, 20 secondes de vocal suffisent.',
            acts: [L_(V + ' .cmpbtn'), C_(V + ' details.vocal summary'), C_(V + ' .mic'), W_(1600), C_(V + ' .mic'), J_(`document.querySelector('${V} .rec .t').textContent = '0:20';`)] },
          { w: 'l', cap: 'Il ajoute la consigne écrite, puis envoie. La carte passe dans « Fait aujourd’hui ».',
            acts: [{ t: 'type', sel: V + ' .reply textarea', v: REP }, C_(V + ' .send'), C_('.done-d summary')],
            sync: [{ s: 'c', a: J_(`lastWord = { txt: '${REP}', dur: '0:20', fresh: true }; go('today');`) }] },
          { w: 'c', cap: 'Il rouvre l’appli : la réponse de Livio l’attend. 20 secondes de vocal et la consigne écrite.', acts: [L_('.card.sess'), C_('.play'), W_(1500), L_('.lv-txt')] },
        ] };
    })(),
    (() => {
      // Film « La review de séance » : Livio construit la review guidée de Camille, elle la regarde sur son téléphone.
      const C_ = (sel) => ({ t: 'click', sel }), L_ = (sel) => ({ t: 'look', sel }), W_ = (ms) => ({ t: 'wait', ms }), J_ = (js) => ({ t: 'js', js });
      // Ouvre une carte de la liste « Aujourd'hui » si elle est encore fermée
      const O_ = (id) => ({ t: 'click', sel: `.td[data-id="${id}"] .th`, unless: `.td.open[data-id="${id}"]` });
      // Ce que Livio écrit dans le film : la coachée voit exactement les mêmes mots
      const LOOM1 = 'loom.com/share/camille-rowing-b', LOOM2 = 'loom.com/share/camille-traction-b';
      const T1 = 'Ton rowing : les coudes vers les hanches';
      const K1 = 'Tes bras tirent encore trop. Coudes vers les hanches, poitrine vers la barre : ton dos prend le relais.';
      const K2 = 'Ta 1re traction sans élastique, bravo ! On garde 3 × 2 et tu descends en 3 secondes.';
      const ASK = 'Sur le rowing, je garde les pieds au sol ou je les monte sur un banc ?';
      const REPLY = 'Pieds au sol tant que tu fais moins de 10 répétitions propres. À 10, pieds sur le banc. Et avec tes gardes, 2 séances cette semaine, c’est parfait.';
      const q = (s) => JSON.stringify(s);
      // Module 1 : la timeline démarre avec sa vidéo seule, Livio y ajoute sa démo pendant le film
      const M1_SOLO = 'REV.camille.mods[0].side = null; delete REV.camille.mods[0].clips;';
      // Les 3 derniers modules, faits comme les 2 premiers (Loom déposé, module complété)
      const DONE_REST = "REV.camille.mods.slice(2).forEach((m, i) => { m.rec = m.est; m.loom = 'loom.com/share/camille-b-' + (i + 3); m.done4 = true; if (!m.keep) m.keep = m.ai; if (!m.att.length) m.att = m.sug.map((a) => a.slice()); });";
      // Côté Camille : la review telle que Livio l'a envoyée
      const SENT_C = `{ const r = REV.camille, a = r.mods[0], b = r.mods[1];
        Object.assign(a, { title: ${q(T1)}, keep: ${q(K1)}, loom: ${q(LOOM1)}, rec: a.est, done4: true, att: [['ex', 'Traction australienne'], ['les', 'train-1'], ['les', 'train-2']] });
        a.clips = [{ s: 'her', t: 'Traction australienne', d: 'Mar. 8 déc.', dur: 41 }, { s: 'you', t: 'Traction australienne', d: 'Démo de Livio', dur: 30 }]; a.ph = 0; a.pf = 0;
        Object.assign(b, { keep: ${q(K2)}, loom: ${q(LOOM2)}, rec: b.est, done4: true, att: b.sug.map((x) => x.slice()) });
        ${DONE_REST} r.sent = '9 déc.'; r.seen = {}; rvWait = false; rvScr = 'home'; rvCtx = 'now'; rvI = 0; renderClient();
        toast('Livio : ta review de la Séance B est prête. 5 modules, 5 min 55.'); }`;
      // Côté Livio : la question en vocal arrive par l'appli, transcrite
      const ASK_L = `convos.camille.m.push({ f: 'c', v: '0:18', x: ${q(ASK)}, at: 'À l’instant', sum: 'Rowing : pieds au sol ou sur un banc ?' }); convos.camille.unread = true; msgDraft.camille = ${q(REPLY)}; openId = null; renderCoach();`;
      // Survole la timeline : l'image avance avec la souris (le curseur suit)
      const SCRUB = (sel) => J_(`(async () => { const b = document.querySelector(${q(sel)}); if (!b) return; const c = document.querySelector('.cicur');
        for (const f of fast ? [0.7] : [0.1, 0.25, 0.4, 0.55, 0.7, 0.85]) { const R = b.getBoundingClientRect(), x = R.left + R.width * f, y = R.top + R.height / 2;
          if (c) c.style.transform = 'translate(' + x + 'px,' + y + 'px)'; b.dispatchEvent(new MouseEvent('mousemove', { clientX: x, clientY: y, bubbles: true })); if (!fast) await new Promise((r) => setTimeout(r, 320)); } })();`);
      // Pendant le Loom : la bulle de Livio et le bandeau d'enregistrement, comme Loom les affiche sur l'écran partagé
      const LOOM_ON = J_(`{ const S = document.querySelector('#rvWz .lbs'), V = document.querySelector('#rvWz #lbS .rvmd');
        if (S && V && !document.getElementById('filmLoom')) { S.style.position = 'relative';
          const sr = S.getBoundingClientRect(), vr = V.getBoundingClientRect(); const d = document.createElement('div'); d.id = 'filmLoom';
          d.style.cssText = 'position:absolute;left:' + (vr.left - sr.left + 16) + 'px;top:' + (vr.bottom - sr.top - 112) + 'px;display:flex;align-items:flex-end;gap:10px;z-index:5;pointer-events:none';
          d.innerHTML = '<img src="/livio/img/livio.jpg" alt="" style="width:92px;height:92px;border-radius:50%;object-fit:cover;border:3px solid #fff;box-shadow:0 6px 20px rgba(0,0,0,.35)">'
            + '<span style="display:flex;align-items:center;gap:8px;background:#1d1d1f;color:#fff;font:600 14px/1 system-ui,sans-serif;padding:9px 13px;border-radius:999px;margin-bottom:8px"><i style="width:10px;height:10px;border-radius:50%;background:#e5484d;display:inline-block"></i>Loom · <b id="filmLoomT" style="font-variant-numeric:tabular-nums">0:00</b></span>';
          S.appendChild(d); const T = d.querySelector('#filmLoomT'), fmt = (x) => Math.floor(x / 60) + ':' + String(Math.floor(x % 60)).padStart(2, '0');
          if (fast) T.textContent = '1:25'; else { let t = 0; const k = setInterval(() => { t = Math.min(85, t + 1.7 * (typeof SP === 'number' ? SP : 1)); if (!document.body.contains(T)) return clearInterval(k); T.textContent = fmt(t); if (t >= 85) clearInterval(k); }, 100); } } }`);
      // Le vocal de Camille : le bouton passe en enregistrement et compte jusqu'à 0:18
      const REC_ASK = J_(`(async () => { const b = document.getElementById('rvAsk'); if (!b) return; b.classList.add('on');
        for (let s = fast ? 18 : 1; s <= 18; s += 1) { b.innerHTML = ico.stop + 'Enregistrement · 0:' + String(s).padStart(2, '0'); if (!fast) await new Promise((r) => setTimeout(r, 110)); } })();`);
      // Le toast de notification disparaît quand Camille touche son écran
      const NO_TOAST = J_("document.getElementById('toast').classList.remove('on');");
      return { id: 'review', t: 'La review de séance', d: 'Timeline, Loom, envoi, le coaché regarde', who: 'Camille', dur: '≈ 2 min 30',
        init: {
          l: [J_(`${M1_SOLO} ltab = 'today'; openId = null; renderCoach(); scrollTo(0, 0);`)],
          c: [J_(`${M1_SOLO} cWho = 'camille'; rvWait = true; rvScr = 'home'; rvCtx = 'now'; renderClient();`)],
        },
        steps: [
          { w: 'l', cap: 'Mercredi 9 déc. Camille a envoyé sa séance B : 3 vidéos, 1 vocal, 2 photos de repas. L’appli propose déjà 5 modules.',
            acts: [O_('rev-camille'), L_('.td[data-id="rev-camille"] .rvinb'), L_('[data-rev="camille"]')] },
          { w: 'l', cap: 'La review guidée s’ouvre sur le module 1 : sa traction australienne. Il survole la timeline pour revoir ses 41 secondes.',
            acts: [C_('[data-rev="camille"]'), W_(600), L_('#rvWz .wzt'), L_('#rvWz [data-pl="0"]'), SCRUB('#rvWz [data-pl="0"]'), W_(2000)] },
          { w: 'l', cap: 'Il ajoute sa démo depuis ses exercices : 30 secondes, juste après sa vidéo. La comparaison est prête.',
            acts: [C_('#plAdd'), C_('[data-lbs="lib"]'), { t: 'type', sel: '#lbQ', v: 'australienne' }, W_(300), C_('#lbL [data-bra]'), W_(400), C_('#plAdd'), L_('#rvWz [data-pl="1"]')] },
          { w: 'l', cap: 'Il lance Loom sur cet écran et parle par-dessus. Loom filme sa tête, sa voix et sa souris : 1 min 25.',
            acts: [L_('#rvWz .wzt span:nth-child(2)'), LOOM_ON, W_(600), SCRUB('#rvWz [data-pl="0"]'), W_(2200), SCRUB('#rvWz [data-pl="1"]'), W_(2200)] },
          { w: 'l', cap: 'Loom donne un lien. Il le colle ici : son Loom de 1 min 25 entre dans le module.',
            acts: [{ t: 'type', sel: '#wzL', v: LOOM1 }, W_(300), { t: 'key', key: 'Enter' }, W_(500), L_('#rvWz .wzlm')] },
          { w: 'l', cap: 'Titre, mot et 2 ressources sont déjà proposés. Il ajuste le texte et ajoute la leçon « Le tempo lent ».',
            acts: [{ t: 'type', sel: '#wzT', v: T1 }, { t: 'type', sel: '#wzC', v: K1 }, C_('#wzAdd'), { t: 'type', sel: '#wzQ', v: 'tempo' }, W_(300),
              C_('[data-wzra="les|train-2"]'), L_('#rvWz .wzrl .wzres:last-child')] },
          { w: 'l', cap: 'Module 2 : sa 1re traction sans élastique. Même chemin : sa vidéo, un Loom de 1 min 10, le lien, 1 phrase.',
            acts: [C_('#wzN'), W_(500), SCRUB('#rvWz [data-pl="0"]'), W_(1200), { t: 'type', sel: '#wzL', v: LOOM2 }, { t: 'key', key: 'Enter' }, W_(400),
              { t: 'type', sel: '#wzC', v: K2 }] },
          { w: 'l', cap: 'Il fait pareil pour les 3 autres modules : pike push-up, repas, bilan. Total : 12 minutes pour toute la review.',
            acts: [J_(DONE_REST), C_('#rvWz [data-wzend]'), W_(500), L_('#rvWz .wzd'), L_('#rvWz .wzlist')] },
          { w: 'l', cap: 'Il relit les 5 modules, 5 min 55 de vidéo, et son mot. 1 clic : Camille reçoit tout dans l’appli.',
            acts: [L_('#rvWz .wzr:first-child'), L_('#rvMsg'), C_('#rvGo'), W_(600)], sync: [{ s: 'c', a: J_(SENT_C) }] },
          { w: 'c', n: 'Camille', cap: 'Notification : sa review est là. 5 modules, 1 idée chacun, 2 minutes maximum par module.',
            acts: [W_(800), L_('.rvhd'), L_('.rvls')] },
          { w: 'c', n: 'Camille', cap: 'Module 1. Elle lance le Loom : Livio parle sur sa vidéo, puis sur sa démo.',
            acts: [NO_TOAST, C_('.rvls [data-rvo="0"]'), W_(400), C_('#rvPlay .rvpb'), W_(2500)] },
          { w: 'c', n: 'Camille', cap: 'Sous la vidéo : le mot de Livio et 3 ressources. Elle ouvre la leçon « Le tempo lent », 3 min.',
            acts: [L_('.rvkeep'), L_('#scr [data-rvles="train-2"]'), C_('#scr [data-rvles="train-2"]'), W_(1200), L_('.cues'), W_(800)] },
          { w: 'c', n: 'Camille', cap: 'Une question sur le rowing ? Elle l’enregistre en vocal : 18 secondes. Livio la reçoit transcrite.',
            acts: [NO_TOAST, C_('[data-rvbk]'), W_(400), L_('#rvAsk'), REC_ASK, W_(2300), C_('#rvAsk'), J_("{ const b = document.getElementById('rvAsk'); if (b) { b.classList.remove('on'); b.innerHTML = ico.check + 'Vocal envoyé à Livio · 0:18'; } }"), W_(1600)], sync: [{ s: 'l', a: J_(ASK_L) }] },
          { w: 'c', n: 'Camille', cap: 'Elle touche « Vu · module suivant » : le module 2 s’ouvre. Livio voit qu’elle a regardé le 1.',
            acts: [NO_TOAST, C_('#rvSeen'), W_(500), L_('.rvdots')],
            sync: [{ s: 'l', a: J_('REV.camille.seen[REV.camille.mods[0].id] = true; renderCoach();') }] },
          { w: 'l', cap: 'Dans « Reviews envoyées », sa review passe à « vue 1 sur 5 ». Il sait où elle en est en 1 seconde.',
            acts: [J_(`document.getElementById('toast').classList.remove('on'); const r = [...document.querySelectorAll('.arow')].find((e) => e.textContent.includes('Séance B'));
              if (r) { r.setAttribute('data-film', 'rev'); scrollTo({ top: r.getBoundingClientRect().top + scrollY - 110, behavior: fast ? 'auto' : 'smooth' }); }`), W_(700),
              L_('[data-film="rev"] small'), W_(600), L_('[data-film="rev"] .odots'), W_(1200)] },
          { w: 'l', cap: 'Sa question arrive dans « Aujourd’hui », transcrite, avec une réponse proposée. Il la relit et l’envoie : 2 minutes. Camille reçoit une notif WhatsApp.',
            acts: [O_('c-camille'), W_(400), L_('.td[data-id="c-camille"] .lastm'), W_(600), L_('.td[data-id="c-camille"] .aisum'), W_(400),
              L_('.td[data-id="c-camille"] .nmsg'), W_(1800), C_('.td[data-id="c-camille"] [data-reply="camille"]'), W_(900)] },
        ] };
    })(),
    (() => {
      // Film « Un message » : Léa écrit et envoie un vocal dans l'appli, l'appli trie, Livio répond. WhatsApp sert seulement à la notification.
      const C_ = (sel) => ({ t: 'click', sel }), L_ = (sel) => ({ t: 'look', sel }), W_ = (ms) => ({ t: 'wait', ms });
      const J_ = (js) => ({ t: 'js', js });
      const O_ = (id) => ({ t: 'click', sel: `.td[data-id="${id}"] .th`, unless: `.td.open[data-id="${id}"]` });
      const S = (o) => JSON.stringify(o);
      // La discussion de Léa avant le film : identique dans les 2 applis
      const LEA0 = [
        { f: 'l', x: 'Hey Léa ! Semaine 2 : on garde le tempo 4-4 sur le squat gobelet. Filme ta 3e série, je regarde.', at: 'Lundi, 9 h' },
        { f: 'c', v: '0:31', x: 'Je découvre le squat, j’adore. Par contre je me demande si je descends assez bas. Tu me diras ?', at: 'Hier, 20 h 05', lnk: 'v3' },
      ];
      const M1 = 'Séance A faite, j’ai kiffé 👍';
      const VOC = { v: '0:19', x: 'Hello Livio ! Mardi j’ai une réunion, j’aurai 40 minutes au lieu d’1 h. Je coupe quoi ?' };
      const PREP = 'Hey Léa ! Mardi en 40 min : échauffement 8 min, puis tes 4 exercices en 2 séries au lieu de 3. La mobilité de fin passe au soir.';
      const ADD = ' Dis-moi mercredi comment ça s’est passé.';
      const M2 = 'Top, merci Livio 🙏';
      const Q2 = 'Jeudi je suis en déplacement. Je peux prendre un haltère de 8 kg à la place du kettlebell ?';
      const PH = 'Oui, même tempo 4-4. Tiens-le à la verticale contre ta poitrine.';
      // Côté Livio : un message de Léa arrive, l'appli le range
      const IN = (m) => ({ s: 'l', a: J_(`convos.lea.m.push(${S(m)}); convos.lea.unread = true; renderCoach();`) });
      // Côté Léa : un message de Livio arrive dans son onglet Messages
      const OUT = (m) => J_(`convos.lea.m.push(${S({ f: 'l', ...m })}); renderClient();`);
      const LAST = L_('#waB .wa-m:last-child');
      
      return { id: 'msg', t: 'Un message', d: 'Question, vocal, tri, réponse, notification', who: 'Léa', dur: '≈ 2 min',
        init: {
          l: [J_(`convos.lea.m = ${S(LEA0)}; convos.lea.unread = true; byId.lea.msg = ${S(PREP)}; ltab = 'today'; openId = null; renderCoach(); scrollTo(0, 0);`)],
          c: [J_(`convos.lea.m = ${S(LEA0)}; waOn = true; waWho = 'lea'; renderClient();`)],
        },
        steps: [
          { w: 'c', cap: '18 h 05 · Séance A finie. Léa l’écrit à Livio dans l’appli, onglet Messages.',
            acts: [J_("waAt = '18 h 05';"), { t: 'type', sel: '#waT', v: M1 }, C_('#waSend'), W_(500)],
            sync: [IN({ f: 'c', x: M1, at: '18 h 05', fyi: 'Séance faite' })] },
          { w: 'l', cap: '18 h 06 · « Séance faite » va dans « Lu pour toi ». 0 carte, 0 minute pour Livio.',
            acts: [L_('.hello b'), L_('.fyi summary'), C_('.fyi summary'), W_(300), L_('.fyi li:last-child'), W_(900)] },
          { w: 'c', cap: '18 h 20 · Une question lui vient. Elle envoie un vocal de 19 secondes.',
            acts: [J_(`waAt = '18 h 20'; waVoc = ${S(VOC)};`), C_('#waMic'), W_(2500), C_('#waMic'), W_(500)],
            sync: [IN({ f: 'c', ...VOC, at: '18 h 20', sum: 'Séance de mardi en 40 min au lieu d’1 h', prog: true })] },
          { w: 'l', cap: '18 h 21 · Son vocal devient une carte « Répondre à Léa ». Temps estimé : 2 min.',
            acts: [J_('scrollTo(0, 0);'), L_('[data-lt="today"] .nb'), L_('.td[data-id="c-lea"] .th b'), W_(400), L_('.td[data-id="c-lea"] .mn'), W_(600)] },
          { w: 'l', cap: 'Carte ouverte : le vocal est transcrit, la question tient en 1 ligne. Livio lit au lieu d’écouter.',
            acts: [O_('c-lea'), W_(300), L_('.td[data-id="c-lea"] .lastm'), W_(900), L_('.td[data-id="c-lea"] .aisum'), W_(900)] },
          { w: 'l', cap: 'Sa réponse est déjà prête, tirée du programme de Léa. Il la relit et ajoute 1 phrase.',
            acts: [L_('.td[data-id="c-lea"] .nmsg'), W_(600), { t: 'type', sel: '.td[data-id="c-lea"] .nmsg', v: ADD, add: true }, W_(900)] },
          { w: 'l', cap: '18 h 24 · 1 clic sur « Envoyer ». La réponse part dans l’appli de Léa, la carte passe dans « Fait aujourd’hui ».',
            acts: [L_('[data-reply="lea"]'), W_(300), C_('[data-reply="lea"]'), W_(300), L_('.done-d summary'), W_(900)],
            sync: [{ s: 'c', a: OUT({ x: PREP + ADD, at: '18 h 24' }) }] },
          { w: 'c', cap: '18 h 24 · Notif WhatsApp : « Livio t’a répondu ». Léa ouvre l’appli et lit, 4 min après son vocal. Elle dit merci.',
            acts: [J_("notifWa()"), W_(1500), C_('#nwa'), W_(500), LAST, W_(1200), J_("waAt = '18 h 26';"), { t: 'type', sel: '#waT', v: M2 }, C_('#waSend'), W_(500)],
            sync: [{ s: 'l', a: J_("convos.lea.m.forEach((m) => { if (m.at === 'À l’instant') m.at = '18 h 24'; });") }, IN({ f: 'c', x: M2, at: '18 h 26', fyi: 'Merci' })] },
          { w: 'c', cap: '21 h 10 · Nouvelle question, par écrit cette fois : jeudi, elle sera en déplacement.',
            acts: [J_("waAt = '21 h 10';"), { t: 'type', sel: '#waT', v: Q2 }, C_('#waSend'), W_(600)],
            sync: [IN({ f: 'c', x: Q2, at: '21 h 10', sum: 'Haltère de 8 kg à la place du kettlebell, jeudi' }), { s: 'l', a: J_("convos.lea.open = '23 h';") }] },
          { w: 'l', cap: '21 h 10 · Sa question écrite crée une nouvelle carte « Répondre à Léa ». Temps estimé : 2 min.',
            acts: [J_('scrollTo(0, 0);'), L_('.td[data-id="c-lea"] .th b'), W_(500), L_('.td[data-id="c-lea"] .th small'), W_(600), L_('.td[data-id="c-lea"] .th .mn'), W_(700)] },
          { w: 'c', cap: '21 h 12 · Livio répond depuis l’appli sur son téléphone. Léa reçoit la notif, 2 min après sa question.',
            acts: [W_(400), OUT({ x: PH, at: '21 h 12' }), W_(200), J_("notifWa()"), W_(1500), C_('#nwa'), W_(500), LAST, W_(1200)] },
          { w: 'l', cap: '21 h 12 · L’appli voit sa réponse et ferme la carte toute seule. 0 clic pour Livio.',
            acts: [L_('.td[data-id="c-lea"] .th b'), W_(500),
              J_(`convos.lea.m.push(${S({ f: 'l', x: PH, at: '21 h 12 · depuis ton téléphone' })}); convos.lea.unread = false;
                { const el = $('.td[data-id="c-lea"]'); if (el) el.classList.add('gone'); }
                toast('Réponse envoyée depuis ton téléphone. Carte de Léa fermée.');
                setTimeout(() => { answered.unshift('Réponse à Léa · depuis ton téléphone'); openId = null; renderCoach(); }, fast ? 0 : 450);`),
              W_(700), J_("{ const d = $('.done-d'); if (d) d.open = true; }"), L_('.done-list li:first-child'), W_(1100)] },
          { w: 'l', cap: 'Fiche de Léa, onglet Échanges : les 8 messages du fil, vocaux transcrits. Prêts pour sa prochaine review.',
            acts: [C_('[data-lt="people"]'), C_('[data-pp="lea"]'), { t: 'click', sel: '[data-ft="msg"]', unless: '[data-ft="msg"].on' }, W_(400),
              L_('#bbs .bub:nth-child(4) .tr'), W_(1000), L_('#bbs .bub:last-child time'), W_(1200)] },
        ] };
    })(),
    (() => {
      // Film « Les photos du mois » : le rappel, les photos guidées de Thomas, le point chez Livio, sa réponse, les transformations.
      const C_ = (sel) => ({ t: 'click', sel }), L_ = (sel) => ({ t: 'look', sel }), W_ = (ms) => ({ t: 'wait', ms });
      // Ouvre une carte de la liste si elle est encore fermée
      const O_ = (id) => ({ t: 'click', sel: `.td[data-id="${id}"] .th`, unless: `.td.open[data-id="${id}"]` });
      // Remonte en haut de page (instantané en mode rapide, pour que le curseur vise juste)
      const TOP = { t: 'js', js: "scrollTo({ top: 0, behavior: fast ? 'auto' : 'smooth' })" };
      // Le curseur avant/après, glissé en plusieurs fois
      const SLIDE = (v) => ({ t: 'js', js: `(() => { const r = document.querySelector('#phX'); if (r) { r.value = ${v}; r.dispatchEvent(new Event('input')); } })();` });
      const NOTE = 'Je vois mon ventre changer dans le miroir.';
      const REPLY = '−2 cm de taille et +0,5 cm de bras en 4 semaines. Le gras part, le muscle arrive : on garde le cap.';
      const MV = ['81,6', '90', '100', '103,5', '34,5', '58'];
      const M = '[81.6, 90, 100, 103.5, 34.5, 58]';
      const K4 = 0.94; // silhouette semaine 4 : taille plus fine, visible à l'écran
      // Le point de Thomas arrive dans l'appli de Livio (2 applis séparées : on recopie l'envoi)
      const PT_L = `thomasPoint = { m: ${M} };
        points.unshift({ id: 'pt', who: 'thomas', w: 'Semaine 4', when: 'Ce matin, 7 h', from: { w: 'Semaine 1', m: thomasStart.m }, to: { m: thomasPoint.m }, k: [1.12, ${K4}], note: ${JSON.stringify(NOTE)} });
        PHK.thomas.push(${K4}); PHW.thomas.push(81.6); PHT.thomas.push(90);
        byId.thomas.ph = { k: 'ok', v: 'Point du mois reçu', d: 'Ce matin, 7 h' };
        renderCoach();`;
      return { id: 'photos', t: 'Les photos du mois', d: 'Rappel, photos, transformation', who: 'Thomas', dur: '≈ 2 min',
        init: {
          c: [{ t: 'js', js: "cWho = 'thomas'; byId.thomas.week = 4; st.ptAsk = true; screen = 'today'; renderClient();" }],
          l: [{ t: 'js', js: "byId.thomas.week = 4; ltab = 'today'; openId = null; trfOn = false; renderCoach(); scrollTo(0, 0);" }],
        },
        steps: [
          { w: 'c', cap: '7 h, semaine 4. Le rappel du point du mois arrive : 3 photos et 6 chiffres, 5 minutes.',
            acts: [W_(400), L_('#ptGo'), W_(700)] },
          { w: 'c', cap: 'Il ouvre son point. Le guide rappelle la pose du départ : même endroit, même lumière, 2 m du miroir.',
            acts: [C_('#ptGo'), { t: 'js', js: "document.querySelectorAll('#client [data-m]').forEach((x) => { x.value = ''; });" }, W_(400), L_('#scr .shots'), L_('#scr .shots + p'), W_(400)] },
          { w: 'c', cap: 'Face, profil, dos : 3 photos en 1 minute. Livio pourra les comparer angle par angle.',
            acts: [C_('[data-shot="Face"]'), W_(300), C_('[data-shot="Profil"]'), W_(300), C_('[data-shot="Dos"]'), W_(500)] },
          { w: 'c', cap: 'Son poids et 5 mesures. Ses chiffres de départ sont écrits dessous : 92 cm de taille au départ.',
            acts: [...MV.map((v, i) => ({ t: 'type', sel: `[data-m="${i}"]`, v })), L_('.minputs label:nth-child(2) small'), W_(500)] },
          { w: 'c', cap: 'Un mot pour Livio, puis il envoie. Son avant/après et ses écarts s’affichent aussitôt : −2 cm de taille.',
            acts: [{ t: 'type', sel: '#ptNote', v: NOTE }, C_('#sendPt'), W_(500), L_('#scr .pair'), L_('#scr table.mes tr:nth-child(3)'), W_(400)],
            sync: [{ s: 'l', a: { t: 'js', js: PT_L } }] },
          { w: 'l', cap: '9 h. La carte « Point du mois » de Thomas attend dans « Aujourd’hui ». Les écarts sont déjà calculés.',
            acts: [TOP, O_('pt'), W_(300), L_('.td[data-id="pt"] .quote'), L_('.td[data-id="pt"] .kd'), W_(400)] },
          { w: 'l', cap: 'Il ouvre le point : semaine 1 et semaine 4 côte à côte, en face, profil et dos.',
            acts: [C_('[data-point="pt"]'), W_(600), L_('#phs'), C_('[data-pose="Profil"]'), W_(700), C_('[data-pose="Dos"]'), W_(600), C_('[data-pose="Face"]'), W_(500)] },
          { w: 'l', cap: 'Les mesures, au même endroit : −0,8 kg et −2 cm de tour de taille.',
            acts: [L_('.mes tr:nth-child(2) .dl'), W_(500), L_('.mes tr:nth-child(3) .dl'), W_(600)] },
          { w: 'l', cap: 'Il répond en 2 phrases, avec les chiffres. Le retour arrive dans l’appli de Thomas.',
            acts: [{ t: 'type', sel: '#ptxt', v: REPLY }, W_(400), C_('#psend'), W_(600), L_('#pside h3'), W_(400)],
            sync: [{ s: 'c', a: { t: 'js', js: `thomasPoint.reply = ${JSON.stringify(REPLY)};` } }] },
          { w: 'l', cap: 'Rien d’autre à faire : Thomas reçoit une notif WhatsApp qui l’envoie vers son retour, dans l’appli.',
            acts: [L_('#pside .wa-prev'), W_(1400)],
            sync: [{ s: 'c', a: { t: 'js', js: "screen = 'today'; renderClient(); notifWa('Livio a regardé ton point du mois. Ouvre l’appli pour lire son retour.', false);" } }] },
          { w: 'c', cap: 'Midi. Thomas touche la notif : l’appli s’ouvre sur « Progrès », le retour de Livio en haut.',
            acts: [C_('#nwa'), W_(300), { t: 'js', js: "screen = 'today'; renderClient(); document.querySelector('#scr') && (document.querySelector('#scr').scrollTop = 0);" }, W_(400), C_('nav.tabs [data-go="progress"]'), W_(500), L_('#scr .lvr'), W_(1000)] },
          { w: 'l', cap: '« Transformations » : 5 coachés sur 1 écran, départ et dernière photo. Julien est en retard sur ses photos.',
            acts: [C_('#pside .lnk.x'), W_(300), C_('[data-lt="people"]'), W_(300), C_('[data-trf]'), W_(500), L_('.trc[data-trp="thomas"]'), W_(400), L_('.trc[data-trp="julien"]'), W_(500)] },
          { w: 'l', cap: 'La fiche de Thomas : l’avant/après se glisse, angle par angle. Toutes ses photos sont rangées par semaine.',
            acts: [C_('.trc[data-trp="thomas"]'), W_(500), L_('#cmpr'), SLIDE(70), W_(250), SLIDE(85), W_(250), SLIDE(30), W_(250), SLIDE(15), W_(300), SLIDE(50), W_(400), C_('[data-pha="Profil"]'), W_(600), C_('[data-pha="Face"]'), W_(400), TOP, W_(400), L_('.frz b:nth-of-type(2)'), W_(600)] },
        ] };
    })(),
    (() => {
      // Film « Les relances » : l'appli prévient, Livio décide. Paiement (Sofia), photos (Nora), silence (Julien), fin d'accompagnement (Karim).
      // Utilise l'onglet Messages du coaché (waOn, waWho, waAt). WhatsApp sert seulement aux notifications (notifWa).
      const C_ = (sel) => ({ t: 'click', sel }), L_ = (sel) => ({ t: 'look', sel }), W_ = (ms) => ({ t: 'wait', ms });
      const J_ = (js) => ({ t: 'js', js });
      const O_ = (id) => ({ t: 'click', sel: `.td[data-id="${id}"] .th`, unless: `.td.open[data-id="${id}"]` });
      const S = (o) => JSON.stringify(o);
      const TOP = J_('scrollTo(0, 0);');
      const LAST = L_('#waB .wa-m:last-child');
      const HIDE = "document.querySelector('.cicur').classList.remove('on');";
      
      // Les messages de Sofia avant le film (côté coachée)
      const SOFIA0 = [
        { f: 'l', x: 'Bienvenue Sofia ! Tout est dans l’appli : ton contrat, ton paiement Revolut et ton questionnaire.', at: 'Il y a 2 jours' },
        { f: 'c', x: 'Merci Livio ! Je regarde ça ce week-end 🙌', at: 'Il y a 2 jours' },
      ];
      const PAY_NUDGE = 'Hey Sofia ! Petit point paiement : ton paiement t’attend dans l’appli, étape 2. Dis-moi si quelque chose bloque.';
      const SOFIA_R = 'Oups, j’avais zappé ! Je paie tout de suite 🙏';
      const JUL_ADD = ' Je t’ai préparé une semaine à 2 séances de 40 min.';
      const JUL_MSG = 'Hey Julien ! Ça fait une semaine, comment tu vas ? Dis-moi juste où tu en es, on adapte la semaine ensemble. Même 2 séances, c’est top.' + JUL_ADD;
      const JUL_R1 = 'Hello Livio ! Désolé, grosse période au boulot.';
      const JUL_R2 = '2 séances de 40 min, ça me va. Je reprends jeudi 💪';
      const KARIM_KEEP = 'Hey Karim ! On arrive au bout de tes 12 semaines le 3 janvier. Quel chemin depuis octobre.';
      const KARIM_ADD = ' Je te propose 12 semaines de plus, objectif muscle-up. On en parle 15 min jeudi ?';
      const KARIM_MSG = KARIM_KEEP + KARIM_ADD;
      const KARIM_R = 'Grave ! Le muscle-up, j’en rêve. Jeudi 18 h ?';
      
      return { id: 'relance', t: 'Les relances', d: 'Paiement, silence, fin d’accompagnement', who: 'Sofia', dur: '≈ 2 min',
        init: {
          // Livio : la liste du matin réduite aux 4 relances, dans l'ordre du film
          l: [J_(`queue.length = 0; points.forEach((x) => (x.done = true)); Object.keys(MW).forEach((k) => (mealSent[k] = 'ok'));
            Object.keys(REV).forEach((k) => { REV[k].sent = '4 déc.'; REV[k].seen = REV[k].seen || {}; });
            Object.values(convos).forEach((c) => (c.unread = false)); fyiList().forEach(({ m }) => (m.seen = true));
            byId.camille.newsDone = true; byId.karim.newsDone = true; byId.karim.sig = null;
            ARR.nora.steps.testSent = '6 déc.';
            PRIO.splice(0, PRIO.length, 'sofia', 'nora', 'julien', 'karim');
            ltab = 'today'; openId = null; renderCoach(); scrollTo(0, 0);`)],
          // Sofia : ses messages, avec le mot de bienvenue d’il y a 2 jours
          c: [J_(`convos.sofia = { open: '22 h', m: ${S(SOFIA0)} }; waOn = true; waWho = 'sofia'; renderClient();`)],
        },
        steps: [
          { w: 'l', cap: '8 h 30 · 4 relances ce matin, ≈ 6 min. Chaque message est déjà écrit. Livio choisit ce qui part.',
            acts: [L_('.hello b'), W_(500), L_('.td[data-id="pay-sofia"] .th b'), L_('.td[data-id="late-nora"] .th b'), L_('.td[data-id="n-julien"] .th b'), L_('.td[data-id="end-karim"] .th b'), W_(400)] },
          { w: 'l', cap: 'Sofia : lien de paiement envoyé il y a 2 jours, 0 € reçu sur Revolut. Livio lui envoie le rappel prêt.',
            acts: [TOP, O_('pay-sofia'), L_('.td[data-id="pay-sofia"] .th small'), W_(500), C_('.td[data-id="pay-sofia"] details.vocal summary'), L_('.td[data-id="pay-sofia"] .nmsg'), W_(700),
              C_('[data-nudge="pay-sofia"]'), W_(500)],
            sync: [{ s: 'c', a: J_(`convos.sofia.m.push(${S({ f: 'l', x: PAY_NUDGE, at: '8 h 31' })}); renderClient(); ${HIDE}`) }] },
          { w: 'c', n: 'Sofia', cap: '8 h 31 · Notif WhatsApp : « Livio t’a écrit ». Sofia ouvre l’appli et répond dans la minute.',
            acts: [J_("notifWa('Livio t’a écrit. Ouvre l’appli pour lire.')"), W_(1500), C_('#nwa'), W_(500), LAST, W_(1200), J_("waAt = '8 h 32';"), { t: 'type', sel: '#waT', v: SOFIA_R }, C_('#waSend'), W_(600)] },
          { w: 'c', n: 'Sofia', cap: 'Elle rouvre son lien, paie 390 € avec Revolut, puis appuie sur « J’ai payé ».',
            acts: [J_("waOn = false; cWho = 'sofia'; oScreen = 'home'; renderClient();"), W_(400), C_('[data-o="pay"]'), C_('#oRev'), W_(400), C_('#oPaid'), W_(600)],
            sync: [{ s: 'l', a: { t: 'set', who: 'sofia', v: { payClaimed: true } } }] },
          { w: 'l', cap: '8 h 34 · La carte change : Sofia dit avoir payé. Livio voit 390 € sur Revolut et coche.',
            acts: [O_('pay-sofia'), L_('.td[data-id="pay-sofia"] .th small'), W_(600), L_('.td[data-id="pay-sofia"] p.muted'), W_(500), C_('[data-paid="sofia"]'), W_(600)],
            sync: [{ s: 'c', a: { t: 'set', who: 'sofia', v: { 'steps.paid': '7 déc.' } } }] },
          { w: 'l', cap: 'Nora : photos en retard de 3 jours. Sa séance test est arrivée hier, Livio laisse passer. Elle reçoit seulement ce qu’il envoie.',
            acts: [TOP, O_('late-nora'), L_('.td[data-id="late-nora"] p.muted'), W_(1200), C_('[data-skip="late-nora"]'), W_(600)] },
          { w: 'l', cap: 'Julien : 8 jours de silence, 1 séance en 14 jours. Livio ajoute 1 phrase au message prêt, puis ouvre sa fiche.',
            acts: [TOP, O_('n-julien'), L_('.td[data-id="n-julien"] .th small'), L_('.td[data-id="n-julien"] p.muted'), W_(500),
              { t: 'type', sel: '.td[data-id="n-julien"] .nmsg', v: JUL_ADD, add: true }, W_(500), C_('[data-write="julien"]'), W_(500), L_('#mtx'), W_(400)] },
          { w: 'l', cap: '8 h 37 · Envoyé dans l’appli de Julien. Une notif WhatsApp le prévient : « Livio t’a écrit ».',
            acts: [C_('#msend'), W_(500), L_('#bbs .bub:last-child'), L_('.win'), W_(1200), C_('[data-gotodo="n-julien"]'), W_(500), C_('[data-news="julien"]'), W_(600)],
            sync: [{ s: 'c', a: J_(`waOn = true; waWho = 'julien'; convos.julien.m.push(${S({ f: 'l', x: JUL_MSG, at: '8 h 37' })}); renderClient(); notifWa('Livio t’a écrit. Ouvre l’appli pour lire.'); ${HIDE}`) }] },
          { w: 'l', cap: 'Karim finit ses 12 semaines dans 27 jours. Avant de proposer la suite, Livio relit son contrat.',
            acts: [TOP, O_('end-karim'), L_('.td[data-id="end-karim"] .th small'), W_(500), C_('[data-contract="karim"]'), W_(400), L_('.ctdoc .kv'), W_(1200)] },
          { w: 'l', cap: '8 h 39 · Il remplace la fin du message par son offre : 12 semaines de plus, objectif muscle-up. Liste finie : 4 sur 4.',
            acts: [C_('.ctm .x'), W_(400), L_('.td[data-id="end-karim"] .nmsg'), J_(`{ const t = document.querySelector('.td[data-id="end-karim"] .nmsg'); t.value = ${S(KARIM_KEEP)}; t.dispatchEvent(new Event('input', { bubbles: true })); }`), W_(300),
              { t: 'type', sel: '.td[data-id="end-karim"] .nmsg', v: KARIM_ADD, add: true }, W_(500), C_('[data-nudge="end-karim"]'), W_(700), L_('.hello b'), W_(600)],
            sync: [{ s: 'c', a: J_(`convos.karim.m.push(${S({ f: 'l', x: KARIM_MSG, at: '8 h 39' })});`) }] },
          { w: 'c', n: 'Julien', cap: '9 h 25 · Julien touche la notif et lit le mot de Livio dans l’appli. Il répond : il reprend jeudi.',
            acts: [C_('#nwa'), W_(300), LAST, W_(1200), J_("waAt = '9 h 25';"), { t: 'type', sel: '#waT', v: JUL_R1 }, C_('#waSend'), W_(700),
              J_("waAt = '9 h 27';"), { t: 'type', sel: '#waT', v: JUL_R2 }, C_('#waSend'), W_(600)],
            // Côté Livio : ses 2 réponses arrivent, la 2e rangée « pour info »
            sync: [{ s: 'l', a: J_(`{ const c = convos.julien; c.m.forEach((m) => { if (m.at === 'À l’instant') m.at = '8 h 37'; });
                c.m.push(${S({ f: 'c', x: JUL_R1, at: '9 h 25' })}, ${S({ f: 'c', x: JUL_R2, at: '9 h 27', fyi: 'Reprend jeudi' })}); c.unread = false; byId.julien.sig = null; renderCoach(); }`) }] },
          { w: 'c', n: 'Karim', cap: '9 h 40 · Notif reçue à 8 h 39 : Karim lit la proposition dans l’appli. Il dit oui et propose jeudi 18 h.',
            acts: [J_("waOn = true; waWho = 'karim'; renderClient();"), LAST, W_(1500), J_("waAt = '9 h 40';"), { t: 'type', sel: '#waT', v: KARIM_R }, C_('#waSend'), W_(600)],
            sync: [{ s: 'l', a: J_(`convos.karim.m.forEach((m) => { if (m.at === 'À l’instant') m.at = '8 h 39'; }); convos.karim.m.push(${S({ f: 'c', x: KARIM_R, at: '9 h 40' })}); convos.karim.unread = true;
                byId.karim.msg = 'Top, jeudi 18 h c’est calé ! Je t’envoie le nouveau contrat avant.'; openId = null; renderCoach(); scrollTo(0, 0);`) }] },
          { w: 'l', cap: '9 h 45 · Les 2 réponses arrivent dans l’appli, déjà triées. Karim pose une question : sa carte a une réponse prête.',
            acts: [TOP, L_('.td[data-id="c-karim"] .th b'), W_(500), L_('.td[data-id="c-karim"] .lastm'), W_(600), L_('.td[data-id="c-karim"] .nmsg'), W_(900)] },
          { w: 'l', cap: 'Julien reprend jeudi : l’appli le range dans « Lu pour toi ». Bilan : 4 cartes traitées, 3 messages partis, chacun choisi par Livio.',
            acts: [C_('details.fyi summary'), W_(400), L_('details.fyi li'), W_(900), C_('.done-d summary'), W_(300), L_('.done-list'), W_(1200)] },
        ] };
    })(),
  ];
  const WHO = { c: (f) => f.who || 'Le coaché', l: () => 'Livio' };
  const filmHtml = () => `<section class="cfm" id="film">
      <div class="fl-ch">${FILMS.map((f, i) => `<button class="${i === 0 ? 'on' : ''} ${f.steps ? '' : 'soon'}" data-film="${i}" ${f.steps ? '' : 'disabled'}><i>${i + 1}</i><span><b>${f.t}</b><small>${f.steps ? f.d : 'Bientôt'}</small></span></button>`).join('')}</div>
      <div class="fl-st">
        <div class="fl-fr c"><span class="fl-lb">L’appli du coaché</span><div class="fl-ph"><div class="fl-in"></div></div></div>
        <div class="fl-fr l"><span class="fl-lb">L’appli de Livio</span><div class="fl-pc"><div class="fl-bz"><i></i><i></i><i></i></div><div class="fl-in"></div></div></div>
        <button class="fl-go" id="flGo"><em>${ico.play}</em><b>Lancer le film</b><small>${FILMS[0].t} · ${FILMS[0].dur}</small></button>
      </div>
      <div class="fl-cap"><span class="fl-who" id="flWho"></span><b id="flCap">Les 2 applis tournent pour de vrai. Le côté qui agit s’allume.</b></div>
      <div class="fl-ctl"><button id="flPlay" aria-label="Lecture">${ico.play}</button><button id="flPrev" aria-label="Étape précédente">«</button><button id="flNext" aria-label="Étape suivante">»</button>
        <div class="fl-bar" id="flBar">${FILMS[0].steps.map((s, i) => `<button data-fs="${i}" title="${esc(s.cap)}"><i></i></button>`).join('')}</div><span class="fl-n" id="flN">0 / ${FILMS[0].steps.length}</span><button id="flSp" class="fl-sp" title="Vitesse du film">1x</button><button id="flFs" class="fl-fs" aria-label="Plein écran" title="Plein écran"><svg viewBox="0 0 24 24"><path d="M4 9V4h5v2H6v3zm11-5h5v5h-2V6h-3zM4 15h2v3h3v2H4zm14 0h2v5h-5v-2h3z"/></svg><span>Plein écran</span></button></div>
    </section>`;
  let FL = null;
  function bindFilm() {
    const root = $('#film'); if (!root) return;
    if (FL) FL.stop();
    const F = { f: FILMS[0], i: 0, playing: false, sp: 1, gen: 0, frames: {}, ready: {}, pend: {}, seq: 0, loaded: false };
    FL = F;
    const box = { c: $('.fl-fr.c .fl-in', root), l: $('.fl-fr.l .fl-in', root) };
    const SZ = { c: [390, 844], l: [1200, 800] };
    /* Plein écran : chaque appli prend toute la place de sa colonne (largeur et hauteur) */
    const fit = () => Object.keys(box).forEach((k) => { const fr = F.frames[k]; if (!fr) return; let sc;
      if (root.classList.contains('fs')) { const col = box[k].closest('.fl-fr'), lb = col.querySelector('.fl-lb');
        sc = Math.min((col.clientWidth - 16) / SZ[k][0], (col.clientHeight - lb.offsetHeight - 30) / SZ[k][1]); box[k].style.width = SZ[k][0] * sc + 'px'; }
      else { box[k].style.width = ''; sc = box[k].clientWidth / SZ[k][0]; }
      fr.style.transform = `scale(${sc})`; box[k].style.height = SZ[k][1] * sc + 'px'; });
    const fsIco = { on: '<svg viewBox="0 0 24 24"><path d="M7 4h2v5H4V7h3zm8 0h2v3h3v2h-5zM4 15h5v5H7v-3H4zm11 0h5v2h-3v3h-2z"/></svg>', off: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5v2H6v3zm11-5h5v5h-2V6h-3zM4 15h2v3h3v2H4zm14 0h2v5h-5v-2h3z"/></svg>' };
    const setFs = (on) => { root.classList.toggle('fs', on); document.documentElement.classList.toggle('fl-lock', on);
      const b = $('#flFs', root); b.innerHTML = (on ? fsIco.on : fsIco.off) + `<span>${on ? 'Quitter' : 'Plein écran'}</span>`; b.setAttribute('aria-label', on ? 'Quitter le plein écran' : 'Plein écran');
      setTimeout(fit, 60); setTimeout(fit, 400); };
    const onFsChange = () => { if (!document.fullscreenElement && root.classList.contains('fs')) setFs(false); };
    const onKey = (e) => { if (e.key === 'Escape' && root.classList.contains('fs') && !document.fullscreenElement) setFs(false); };
    document.addEventListener('fullscreenchange', onFsChange); addEventListener('keydown', onKey);
    const onMsg = (e) => { const d = e.data; if (!d || d.cine !== 1) return; const k = Object.keys(F.frames).find((x) => F.frames[x].contentWindow === e.source); if (!k) return;
      if (d.ready) { F.ready[k] = true; (F.onReady || (() => {}))(); }
      if (d.ok && F.pend[d.ok]) { F.pend[d.ok](d.err); delete F.pend[d.ok]; } };
    addEventListener('message', onMsg); addEventListener('resize', fit);
    F.stop = () => { F.gen++; removeEventListener('message', onMsg); removeEventListener('resize', fit); document.removeEventListener('fullscreenchange', onFsChange); removeEventListener('keydown', onKey); document.documentElement.classList.remove('fl-lock'); };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const ABORT = {};
    const guard = (g) => { if (g !== F.gen) throw ABORT; };
    const load = () => new Promise((res) => {
      F.ready = {}; F.onReady = () => { if (F.ready.c && F.ready.l) res(); };
      const base = location.pathname;
      ['c', 'l'].forEach((k) => { if (F.frames[k]) F.frames[k].remove(); const fr = document.createElement('iframe');
        fr.setAttribute('tabindex', '-1'); fr.title = k === 'c' ? 'Appli du coaché' : 'Appli de Livio';
        fr.style.width = SZ[k][0] + 'px'; fr.style.height = SZ[k][1] + 'px'; fr.src = `${base}?cine=${k}&pre=${F.f.id}`; box[k].appendChild(fr); F.frames[k] = fr; });
      fit(); root.classList.add('live');
    });
    const send = (k, a, fast) => new Promise((res) => { const id = 'm' + ++F.seq; F.pend[id] = (err) => { if (err) console.warn('Cinématique', err); res(); };
      F.frames[k].contentWindow.postMessage({ cine: 1, id, a, fast, sp: F.sp }, '*'); setTimeout(() => { if (F.pend[id]) { delete F.pend[id]; res(); } }, 9000); });
    const show = (i, done) => { const s = F.f.steps[i]; setTimeout(fit, 30);
      root.dataset.w = s ? s.w : ''; $('#flWho', root).textContent = s ? (s.w === 'c' ? `Côté ${s.n || WHO.c(F.f)}` : 'Côté Livio') : '';
      $('#flCap', root).textContent = s ? s.cap : 'Fin du film. Rejoue-le ou choisis une étape.';
      $$('#flBar button', root).forEach((b, j) => { b.classList.toggle('dn', j < (done ? i + 1 : i)); b.classList.toggle('on', j === i && !done); });
      $('#flN', root).textContent = `${Math.min(i + 1, F.f.steps.length)} / ${F.f.steps.length}`; };
    const setPlay = (p) => { F.playing = p; $('#flPlay', root).innerHTML = p ? ico.pause : ico.play; root.classList.toggle('playing', p); };
    const holdPlay = async (g) => { while (!F.playing) { await wait(120); guard(g); } };
    async function runStep(i, fast, g) {
      const s = F.f.steps[i]; if (!fast) show(i);
      for (const a of s.acts) { if (!fast) await holdPlay(g); guard(g); await send(s.w, a, fast); guard(g); }
      for (const x of s.sync || []) { await send(x.s, x.a, fast); guard(g); }
    }
    async function from(k, autoplay) {
      const g = ++F.gen; F.i = k;
      try {
        root.classList.add('busy'); await load(); guard(g); await wait(250);
        for (const k2 of ['c', 'l']) for (const a of (F.f.init || {})[k2] || []) { await send(k2, a, true); guard(g); }
        for (let j = 0; j < k; j++) { await runStep(j, true, g); }
        root.classList.remove('busy'); setPlay(autoplay);
        for (let j = k; j < F.f.steps.length; j++) { F.i = j; await runStep(j, false, g); show(j, true); await wait(Math.min(2600, 900 + F.f.steps[j].cap.length * 18) / F.sp); await holdPlay(g); }
        F.i = F.f.steps.length; show(F.i); setPlay(false); F.over = true;
      } catch (e) { if (e !== ABORT) console.warn(e); }
    }
    $('#flGo', root).onclick = () => { root.classList.add('started'); from(0, true); };
    $('#flPlay', root).onclick = () => { if (!root.classList.contains('started')) return $('#flGo', root).click(); if (F.over) { F.over = false; return from(0, true); } setPlay(!F.playing); };
    $('#flNext', root).onclick = () => { if (!root.classList.contains('started')) return; F.over = false; from(Math.min(F.i + 1, F.f.steps.length - 1), F.playing); };
    $('#flPrev', root).onclick = () => { if (!root.classList.contains('started')) return; F.over = false; from(Math.max(F.i - 1, 0), F.playing); };
    $('#flSp', root).onclick = () => { F.sp = [1, 1.5, 2][([1, 1.5, 2].indexOf(F.sp) + 1) % 3]; const b = $('#flSp', root); b.textContent = spL(F.sp); b.classList.toggle('on', F.sp !== 1); };
    $('#flFs', root).onclick = () => {
      if (root.classList.contains('fs')) { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); setFs(false); return; }
      setFs(true); if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
      if (!root.classList.contains('started')) $('#flGo', root).click(); };
    const bindBar = () => $$('#flBar [data-fs]', root).forEach((b) => (b.onclick = () => { root.classList.add('started'); F.over = false; from(+b.dataset.fs, true); }));
    bindBar();
    $$('[data-film]', root).forEach((b) => (b.onclick = () => { const f = FILMS[+b.dataset.film]; if (!f.steps || f === F.f) return;
      F.gen++; F.f = f; F.i = 0; F.over = false; setPlay(false);
      $$('[data-film]', root).forEach((x) => x.classList.toggle('on', x === b));
      $('#flBar', root).innerHTML = f.steps.map((s, i) => `<button data-fs="${i}" title="${esc(s.cap)}"><i></i></button>`).join(''); bindBar();
      Object.values(F.frames).forEach((fr) => fr.remove()); F.frames = {}; Object.values(box).forEach((x) => (x.style.height = '')); root.classList.remove('live', 'started'); root.dataset.w = '';
      $('#flGo small', root).textContent = `${f.t} · ${f.dur || '≈ 2 min'}`; $('#flCap', root).textContent = f.d + '.'; $('#flWho', root).textContent = '';
      $('#flN', root).textContent = `0 / ${f.steps.length}`; }));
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
      ['l', 'Ouvre la bibliothèque, filme son retour avec Loom'],
      ['l', 'Dépose le lien Loom dans le module'],
      ['a', 'Envoie la review dans l’appli du coaché, avec une notification'],
      ['c', 'Regarde ses modules et répond en vocal, dans l’appli'],
      ['a', 'Range la réponse dans sa fiche, avec la transcription'],
      ['l', 'Lit et répond depuis l’appli'],
    ];
    const pre = [
      ['Livio', 'Créer un compte Meta Business', 'Gratuit. Il sert à envoyer les notifications WhatsApp au nom de « Livio Coaching ».'],
      ['Nous', 'Brancher les notifications WhatsApp', '1 message type validé par Meta : « Livio t’a répondu, ouvre l’appli ». ≈ 0,03 € par notification.'],
      ['Livio', 'Partager sa playlist YouTube', 'Le lien suffit. Elle remplit la bibliothèque d’exercices.'],
      ['Nous', 'Récupérer et découper la playlist', 'Chaque vidéo devient 1 extrait par exercice, avec ses consignes. ≈ 0,40 € par heure de vidéo, une seule fois.'],
      ['Livio', 'Filmer les exercices clés absents de sa playlist', 'Ceux de ses séances A, B et C. 40 secondes chacun.'],
      ['Livio', 'Filmer les 13 leçons de l’école', '3 à 5 minutes chacune. 3 leçons suffisent pour démarrer.'],
      ['Livio', 'Mettre le programme de chaque coaché', 'Dans la fiche du coaché : 1 programme par personne, repris d’un autre puis ajusté.'],
      ['Livio', 'Donner son modèle de contrat', 'Celui que ChatGPT remplit après chaque closing, avec les notes Fathom.'],
      ['Livio', 'Passer Revolut en Business, plus tard', 'Le paiement se cochera alors tout seul.'],
      ['Nous', 'Ouvrir les comptes techniques', 'Vidéos, base de données, hébergement. 6 à 26 € par mois pour 5 coachés.'],
      ['Nous', 'Recueillir l’accord des coachés', 'Photos, poids, messages et vocaux. Données hébergées en Europe. On précise qu’elles passent aussi par ChatGPT.'],
    ];
    const arrSteps = [
      ['l', 'Livio', 'Fait le closing en visio', 'Fathom prend les notes de l’appel.'],
      ['g', 'ChatGPT', 'Rédige le contrat', 'À partir des notes Fathom et du modèle de Livio.'],
      ['l', 'Livio', 'Crée la fiche, colle les notes Fathom', 'L’appli pré-remplit la fiche et le questionnaire. Puis 1 seul lien sur WhatsApp, le seul message hors de l’appli : contrat, paiement, questionnaire.'],
      ['c', 'Coaché', 'Accepte, paie, répond', '≈ 10 min. Ce qui a été dit à l’appel est déjà rempli : il confirme.'],
      ['l', 'Livio', 'Coche « Payé »', 'Revolut perso : 1 clic. Revolut Business : automatique.'],
      ['a', 'Appli', 'Prépare le résumé et la séance test', 'Avec son matériel, son niveau et ses douleurs.'],
      ['l', 'Livio', 'Ajuste et envoie la séance test', 'Un full body pour faire connaissance. Un vocal s’il veut.'],
      ['c', 'Coaché', 'Fait la séance, donne son retour', 'Ce qu’il a aimé, moins aimé, la difficulté.'],
      ['l', 'Livio', 'Valide le programme complet', '2 ou 3 séances par semaine, sur 12 semaines.'],
    ];
    $('#doc').innerHTML = `<div class="wrap doc">
      <section class="hello"><h1>Comment ça marche.</h1>
        <p>Un seul outil. Le coaché s’entraîne et écrit dans l’appli, l’appli range, Livio répond. WhatsApp sert seulement aux notifications.</p></section>
      ${CINE ? '' : `<h2 class="dh">Le coaching en film</h2><p class="swn" style="margin:-4px 0 12px">Les 2 applis tournent pour de vrai, côte à côte. Le côté qui agit s’allume. Mets sur pause quand tu veux.</p>${filmHtml()}`}
      <h2 class="dh">Ce qui est automatique, et ce qui ne l’est pas</h2>
      <p class="swn" style="margin:-4px 0 12px">Comme si l’outil tournait demain. En haut de l’écran, « Automatique ou à la main ? » montre chaque cas dans la maquette.</p>
      <div class="auto4">${[
        ['a', 'Automatique', ['Chaque message de Livio déclenche une notification WhatsApp chez le coaché', 'Les vocaux passent en texte', 'Une vidéo filmée dans l’appli connaît son exercice et sa séance', 'Les modules de la review sont proposés : 1 par vidéo, plus un bilan', 'Les photos prises dans l’appli se rangent par angle et par date', 'L’appli sait quels modules le coaché a vus']],
        ['c', 'L’IA propose, Livio vérifie', ['Le tri des messages : question, info, vidéo. 1 clic pour corriger', 'L’exercice d’une vidéo envoyée dans Messages. 1 clic pour confirmer', 'La phrase « À retenir » de chaque module', 'Le pré-remplissage de la fiche depuis les notes Fathom', 'La playlist YouTube découpée en extraits. Validée 1 fois, en 1 à 2 h']],
        ['m', 'À la main, et c’est voulu', ['Filmer chaque retour avec Loom : c’est son métier', 'Choisir qui relancer, et quand', 'Écrire ses réponses']],
        ['l', 'À la main aujourd’hui, automatisable plus tard', ['Vérifier le paiement Revolut : automatique avec un compte Business', 'Coller les notes Fathom : Fathom peut les envoyer seul, à vérifier', 'Copier pour ChatGPT : ChatGPT lira les fiches directement']],
      ].map(([k, t, L]) => `<div class="card a4 ${k}"><span class="lbl">${t}</span><ul>${L.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
      <p class="swn">La règle : une vidéo filmée pendant la séance ne demande rien à Livio. Une vidéo envoyée dans Messages lui coûte 1 clic.</p>
      <h2 class="dh">L’arrivée d’un coaché</h2>
      <ol class="arrs">${arrSteps.map(([k, w, t, d], i) => `<li><i>${i + 1}</i><span class="by ${k}">${w}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
      <p class="swn">Dans la fiche du nouveau coaché, une barre montre les 5 étapes : contrat, paiement, questionnaire, séance test, programme. Livio voit seulement la prochaine action.</p>
      <h2 class="dh">Le trajet d’une vidéo</h2>
      <div class="sw">
        <div class="sw-h">${Object.entries(LANES).map(([k, t]) => `<span class="${k}">${t}</span>`).join('')}</div>
        <ol>${steps.map(([k, t], i) => `<li class="${k}"><em>${LANES[k]}</em><i>${i + 1}</i><b>${t}</b></li>`).join('')}</ol>
      </div>
      <p class="swn">Filmée pendant la séance, la vidéo connaît son exercice. Envoyée dans Messages, l’appli propose l’exercice du jour : Livio confirme en 1 clic.</p>
      <h2 class="dh">Ce qui arrive dans « Aujourd’hui »</h2>
      <p class="swn" style="margin:-4px 0 12px">Le coaché écrit dans l’appli, onglet Messages : texte, vocal, vidéo. L’appli lit chaque message, transcrit les vocaux et range. Livio décide : rien ne part sans lui.</p>
      <div class="card flowt"><ul>${[
        ['Une séance avec plusieurs vidéos', '1 carte « Review de séance ». Livio répond en modules : 1 idée chacun.'],
        ['Une vidéo filmée dans l’appli', 'Carte « Retour vidéo ». L’exercice, la série et l’historique sont déjà là.'],
        ['Une vidéo envoyée dans Messages', 'L’appli propose l’exercice de la séance du jour. Livio confirme en 1 clic, puis même carte.'],
        ['Une vidéo et son message', '1 seule carte : la vidéo, avec le message à côté.'],
        ['Une question, en texte ou en vocal', 'Carte « Répondre ». Le vocal est transcrit, la question résumée en 1 ligne.'],
        ['Le ressenti d’après séance', '4 questions en 30 s : plaisir, bons muscles, difficulté, douleur. Livio les voit en haut de chaque module de review.'],
        ['Une douleur, un sommeil court, 7 jours de silence', 'Carte « Prendre des nouvelles », en haut de la liste. Le message est prêt.'],
        ['Un merci, un pouce, « séance faite »', 'Rangé dans « Lu pour toi ». Aucune carte. Livio le lit s’il veut.'],
        ['Livio répond depuis son téléphone', 'Dans l’appli, sur son téléphone. La carte se ferme toute seule. Le coaché reçoit une notification WhatsApp.'],
      ].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>
      <h2 class="dh">Les reviews de séance : 1 module = 1 idée</h2>
      <div class="vs">
        <div class="card"><span class="lbl">Aujourd’hui</span><b>1 longue vidéo, plusieurs écrans.</b><p>Avec 5 coachés : 12 h 30 de retours par semaine. Livio réexplique le mouvement, le tempo, sa philosophie. Le coaché reçoit tout d’un bloc et ne retrouve plus un passage.</p></div>
        <div class="card good"><span class="lbl">Avec l’appli</span><b>Des modules courts, à regarder un par un.</b><p>1 module par exercice filmé, plus les repas et un bilan. Chacun a un titre, une durée, 2 min maximum, 1 phrase à retenir. Livio joint une fiche exercice ou une leçon.</p></div>
      </div>
      <div class="card flowt"><ul>${[
        ['La bibliothèque', 'Un onglet que Livio partage dans Loom. Pour chaque module, il prépare sa playlist : vidéos du coaché par date, ses démos, YouTube, ses fichiers. En filmant, il glisse sa souris d’une vidéo à l’autre.'],
        ['Loom', 'Livio filme comme aujourd’hui : son écran, sa tête, sa souris. Il garde ses onglets YouTube et ses fichiers.'],
        ['La review guidée', '1 module à l’écran : la vidéo du coaché, la timeline, le champ du lien Loom. Puis « Module suivant ». À la fin, il vérifie les phrases à retenir, déjà écrites, et il envoie.'],
        ['Le coaché', 'Il reçoit une notification, puis ouvre ses modules et les Looms dans son appli.'],
      ].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>
      <p class="swn">Le coaché coche chaque module vu. Livio voit où il en est. Une question sur un module ? Un vocal, rangé avec ce module.</p>
      <h2 class="dh">La 1re fois d’un coaché</h2>
      <div class="vs first">
        <div class="card"><span class="lbl">L’appli explique</span><b>Chaque exercice nouveau arrive avec tout.</b>
          <ul class="cues"><li>La démo de Livio, d’office avant la 1re série</li><li>Les 3 consignes d’exécution</li><li>Les 3 erreurs fréquentes</li><li>La note de Livio sous l’exercice</li></ul></div>
        <div class="card"><span class="lbl">Livio donne l’envie</span><b>Plus besoin de longs retours pour tout expliquer.</b>
          <p>Son 1er message dit juste : trop content, ça fait plaisir, on va bien s’amuser ensemble.</p>
          <p class="quote">« Bienvenue Léa ! Trop content de t’avoir avec nous. Retiens juste une chose : on se prend pas la tête. Le reste, on l’ajuste ensemble. »</p>
          <p class="muted sm">Les retours précis viennent ensuite, au fil des vidéos.</p></div>
      </div>
      <h2 class="dh">Les alertes : l’appli prévient, Livio relance</h2>
      <div class="grid3">
        <div class="card"><span class="lbl">Paiement</span><b>Lien envoyé, rien reçu après 2 jours</b><p>Livio vérifie son Revolut. Il coche, ou envoie un mot déjà écrit.</p></div>
        <div class="card"><span class="lbl">Photos</span><b>3 jours de retard</b><p>Photos de départ ou du mois. Le message est prêt, Livio l’envoie s’il veut.</p></div>
        <div class="card"><span class="lbl">Fin d’accompagnement</span><b>30 jours avant la fin</b><p>Le bon moment pour proposer la suite. Le contrat est rangé dans la fiche.</p></div>
      </div>
      <p class="swn">Le coaché reçoit seulement les messages de Livio. C’est Livio qui choisit qui relancer, et quand.</p>
      <h2 class="dh">ChatGPT reste l’assistant de Livio</h2>
      <div class="vs">
        <div class="card"><span class="lbl">Aujourd’hui</span><b>Livio glisse tout à la main.</b><p>1 chat par coaché. Chaque vocal, texte et vidéo reçu sur WhatsApp y est déposé un par un.</p></div>
        <div class="card good"><span class="lbl">Avec l’appli</span><b>Le dossier se remplit tout seul.</b><p>Messages, vocaux transcrits, vidéos par exercice, questionnaire, contrat. « Copier pour ChatGPT » donne ce qui est nouveau, en 1 geste. Plus tard, ChatGPT lira le dossier directement : abonnement à vérifier.</p></div>
      </div>
      <h2 class="dh">Une seule messagerie : l’appli</h2>
      <div class="vs">
        <div class="card"><span class="lbl">Aujourd’hui</span><b>Tout passe par WhatsApp.</b><p>Messages, vocaux, vidéos et photos dans le même fil. Livio télécharge chaque vidéo et la range à la main.</p></div>
        <div class="card good"><span class="lbl">Avec l’appli</span><b>Tout arrive dans l’appli, déjà rangé.</b><p>Le coaché écrit, envoie ses vocaux et ses vidéos dans l’onglet Messages. WhatsApp sert seulement à le prévenir : « Livio t’a répondu, ouvre l’appli ». 1 seule exception : le lien d’arrivée, juste après le closing.</p></div>
      </div>
      <h2 class="dh">Ce que ça coûte</h2>
      <div class="card cost"><span class="lbl">5 coachés · par mois</span>
        <ul>${[
          ['L’appli', 'Les pages que Livio et les coachés ouvrent', '0 €'],
          ['La base de données', 'Comptes, programmes, messages, photos', '0 à 20 €'],
          ['Les vidéos', 'Stockage et lecture, en Europe', '≈ 5 €'],
          ['Les notifications WhatsApp', '≈ 0,03 € chacune, environ 100 par mois', '≈ 3 €'],
          ['La lecture des notes Fathom', 'Par une IA, quelques centimes par closing', '≈ 0 €'],
          ['Les vocaux en texte et le tri des messages', 'Environ 3 h de vocaux et 600 messages par mois', '≈ 2 €'],
        ].map(([t, d, p]) => `<li><span><b>${t}</b><small>${d}</small></span><em>${p}</em></li>`).join('')}
          <li class="tot"><span><b>Total</b><small>Soit 2 à 6 € par coaché</small></span><em>9 à 29 €</em></li></ul>
        <p class="muted sm">À 50 coachés : environ 85 € par mois. Le prix monte avec les vidéos, le reste bouge peu.</p></div>
      <h2 class="dh">Pour lancer l’outil</h2>
      <ul class="pre">${pre.map(([w, t, d]) => `<li><span class="by ${w === 'Livio' ? 'l' : 'n'}">${w}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ul>
      <div class="card base"><span class="lbl">La bibliothèque d’exercices</span><b>3 sources, dans cet ordre.</b>
        <ol class="libs">
          <li><b>La playlist YouTube de Livio.</b> On récupère toutes ses vidéos. L’IA les écoute et repère chaque exercice : nom, consignes, erreurs fréquentes, minute exacte. Chaque passage devient un extrait rangé dans la bibliothèque. Livio valide la liste en 1 passage.</li>
          <li><b>Ses nouvelles vidéos.</b> Les exercices clés absents de la playlist, filmés en 40 secondes.</li>
          <li><b>Une base libre : free-exercise-db.</b> 800 exercices, textes libres de droits, traduits en français. Elle complète les noms et les consignes. Ses images restent de côté : leurs droits sont flous.</li></ol>
        <p class="muted sm">Chaque exercice a sa version calisthénie et sa version salle. Exemple pour les biceps : pelican curl aux anneaux, ou curl incliné sur banc, coudes derrière le buste.</p>
        <p class="muted sm">Les coachés retrouvent les exercices de leur séance A, B ou C en 1 appui, ou cherchent un nom dans toute la bibliothèque : la démo de Livio, ses conseils, les 2 versions.</p></div>
    </div>`;
    if (!CINE) bindFilm();
  }

  /* ---------- Automatique ou à la main ? ---------- */
  { const at = $('#autoT'); if (at) { const lg = document.createElement('div'); lg.className = 'autolg'; lg.innerHTML = '<span class="a">Automatique</span><span class="c">L’IA propose, Livio vérifie</span><span class="m">À la main</span><button aria-label="Fermer">×</button>'; document.body.appendChild(lg);
    const t = () => { at.classList.toggle('on', document.body.classList.toggle('show-auto')); }; at.onclick = t; $('button', lg).onclick = t; } }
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

  /* ---------- Cinématiques : chaque appli se laisse piloter ---------- */
  const QS = new URLSearchParams(location.search), CINE = QS.get('cine');
  if (CINE) {
    document.body.classList.add('cine', 'cine-' + CINE);
    if (QS.get('pre') === 'arr') {
      const S = ARR.sofia;
      if (CINE === 'l') { NOTES0 = S.notes; delete ARR.sofia; ltab = 'today'; }
      else { Object.assign(S.steps, { linkSent: '7 déc.', contract: null, payLink: '7 déc.', paid: null, quiz: null, testSent: null, testBack: null, prog: null }); S.quizAt = 0; S.payClaimed = false; S.revOpened = false; S.payAge = 0; cWho = 'sofia'; oScreen = 'home'; }
    }
  }
  renderCoach(); renderClient(); renderDoc(); setPill();
  if (CINE) {
    if (CINE === 'c') $('[data-v="client"]', sw).click();
    const cur = document.createElement('div'); cur.className = 'cicur'; document.body.appendChild(cur);
    let SP = 1; // vitesse du film, envoyée par le lecteur
    const wait = (ms) => new Promise((r) => setTimeout(r, ms / SP));
    const vis = (sel) => [...document.querySelectorAll(sel)].find((e) => e.offsetParent !== null || e.getClientRects().length);
    const find = async (sel) => { for (let i = 0; i < 40; i++) { const e = vis(sel); if (e) return e; await wait(100); } throw new Error('introuvable : ' + sel); };
    const reRender = () => (CINE === 'l' ? renderCoach() : renderClient());
    async function point(el, fast) {
      const bh = fast ? 'auto' : 'smooth'; let moved = false;
      for (let q = el.parentElement; q && q !== document.body && q !== document.documentElement; q = q.parentElement) {
        const o = getComputedStyle(q).overflowY; if (!/(auto|scroll)/.test(o) || q.scrollHeight <= q.clientHeight + 2) continue;
        const r = el.getBoundingClientRect(), qr = q.getBoundingClientRect(); if (r.top < qr.top + 40 || r.bottom > qr.bottom - 40) { q.scrollBy({ top: r.top - qr.top - (qr.height - r.height) / 2, behavior: bh }); moved = true; } break; }
      { const r = el.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 60) { scrollBy({ top: r.top - innerHeight / 2 + r.height / 2, behavior: bh }); moved = true; } }
      if (moved && !fast) await wait(420);
      const r = el.getBoundingClientRect(); cur.classList.add('on');
      cur.style.transform = `translate(${r.left + Math.min(r.width / 2, 60)}px,${r.top + r.height / 2}px)`; if (!fast) await wait(620);
    }
    async function act(a, fast) {
      if (a.t === 'set') { if (a.o) oScreen = a.o; const o = ARR[a.who || 'sofia']; Object.entries(a.v).forEach(([k, v]) => { if (k.startsWith('steps.')) o.steps[k.slice(6)] = v; else o[k] = v; }); reRender(); return; }
      if (a.t === 'wait') { if (!fast) await wait(a.ms); return; }
      if (a.t === 'js') { eval(a.js); await wait(fast ? 30 : 120); return; } // eslint-disable-line no-eval
      if (a.t === 'key') { (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', { key: a.key, bubbles: true })); await wait(60); return; }
      if (a.unless && vis(a.unless)) return;
      const el = await find(a.sel); await point(el, fast);
      if (a.t === 'type') { el.focus(); if (!a.add) el.value = ''; for (const ch of fast ? [a.v] : Array.from(a.v)) { el.value += ch; el.dispatchEvent(new Event('input', { bubbles: true })); if (!fast) await wait(28); } if (a.change) el.dispatchEvent(new Event('change', { bubbles: true })); return; }
      if (a.t === 'click') { cur.classList.add('tap'); if (!fast) await wait(160); el.click(); await wait(fast ? 40 : 140); cur.classList.remove('tap'); }
    }
    addEventListener('message', async (e) => { const d = e.data; if (!d || d.cine !== 1 || !d.a || e.source !== parent || e.origin !== location.origin) return;
      if (d.sp && d.sp !== SP) { SP = d.sp; cur.style.transitionDuration = `${0.6 / SP}s, ${0.3 / SP}s`; }
      try { await act(d.a, d.fast); parent.postMessage({ cine: 1, ok: d.id }, '*'); } catch (err) { parent.postMessage({ cine: 1, ok: d.id, err: String(err.message || err) }, '*'); } });
    parent.postMessage({ cine: 1, ready: CINE }, '*');
  }
  const start = Object.keys(HASH).find((k) => HASH[k] === location.hash && k !== 'coach');
  if (start) $(`[data-v="${start}"]`, sw).click();
})();
