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
    up: '<svg viewBox="0 0 24 24"><path d="m16 6 2.3 2.3-4.9 4.9-4-4L2 16.6 3.4 18l6-6 4 4 6.3-6.3L22 12V6z"/></svg>',
  };
  const fig = '<svg viewBox="0 0 100 140" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><g class="mv"><circle cx="50" cy="22" r="11" fill="#fff" stroke="none"/><path d="M50 36v42M50 46 30 66M50 46l20 20M50 78l-16 32M50 78l16 32"/></g><path d="M18 132h64" stroke-opacity=".35"/></svg>';

  /* ---------- Données fictives ---------- */
  const TODAY = 'lundi 7 décembre';
  const people = [
    { id: 'camille', name: 'Camille', age: 31, job: 'Infirmière, Bruxelles', col: '#8C7B6B', week: 7, phase: 'Répéter', plan: 3, done: 3, last: 'Hier, 19 h',
      quote: 'Première traction sans élastique. Je crie encore.', feel: [['Kiffé', 'ok'], ['Aucune douleur', '']], win: 'Première traction stricte',
      sig: null },
    { id: 'thomas', name: 'Thomas', age: 34, job: 'Chef de projet, Lyon', col: '#6B7A63', week: 3, phase: 'Découvrir', plan: 3, done: 2, last: 'Vendredi, 12 h',
      quote: 'Le tempo lent, ça brûle. Mais je sens enfin mes dorsaux.', feel: [['Ça va', ''], ['Aucune douleur', '']], win: null, sig: null },
    { id: 'julien', name: 'Julien', age: 38, job: 'Commercial, Lille', col: '#A88458', week: 5, phase: 'Répéter', plan: 3, done: 1, last: 'Il y a 8 jours',
      quote: 'Grosse semaine au boulot, je reprends lundi.', feel: [['Dur aujourd’hui', 'sable']], win: null,
      sig: { tone: 'sable', t: 'Pas de nouvelles depuis 8 jours', d: '1 séance sur les 14 derniers jours.' },
      msg: 'Hey Julien ! Ça fait une semaine, comment tu vas ? Dis-moi juste où tu en es, on adapte la semaine ensemble. Même 2 séances, c’est top.' },
    { id: 'karim', name: 'Karim', age: 29, job: 'Développeur, Paris', col: '#6F7F8C', week: 9, phase: 'Progresser', plan: 3, done: 3, last: 'Hier, 7 h',
      quote: 'L’épaule tire en bas des pompes. Le reste, nickel.', feel: [['Kiffé', 'ok'], ['Épaule 6 sur 10', 'brume']], win: null,
      sig: { tone: 'brume', t: 'Gêne à l’épaule droite, 6 sur 10', d: 'Signalée après les pompes, 2 séances de suite.' },
      msg: 'Hey Karim, j’ai vu pour l’épaule. On remplace les pompes par des pompes sur poignées cette semaine. Tu peux me filmer 3 rotations externes ?' },
    { id: 'lea', name: 'Léa', age: 41, job: 'Architecte, Genève', col: '#8A7FA3', week: 2, phase: 'Découvrir', plan: 2, done: 2, last: 'Hier, 20 h', isNew: true,
      quote: 'Je découvre le squat. Je ne sais pas si je descends assez bas.', feel: [['Kiffé', 'ok'], ['Aucune douleur', '']], win: null, sig: null },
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
      note: 'Je descends assez bas ?', ctx: [['Charge', 'kettlebell 8 kg'], ['Semaine', '2 sur 12, phase Découvrir']],
      hist: [['Semaine 1', 'Poids du corps · 3 × 10', .5]], now: ['Semaine 2', 'Kettlebell 8 kg · 3 × 10'], amp: .75 },
  ];
  const answered = [];

  // Retour de Livio que Thomas voit sur son écran
  let lastWord = { txt: 'Sur ta traction australienne de vendredi : gainage parfait. Cette semaine, on garde 4 secondes à la descente.', dur: '0:24', fresh: false };

  /* ---------- Séance du jour de Thomas ---------- */
  const session = {
    name: 'Séance A', sub: 'Full body · 50 min',
    blocks: [
      { kind: 'warm', t: 'Échauffement et mobilité', d: '8 min', moves: [['Cercles d’épaules', '30 s'], ['Chat-vache', '8 fois'], ['Fente avec rotation', '5 par côté'], ['Squat profond tenu', '45 s']] },
      { kind: 'ex', t: 'Traction australienne', d: '3 × 8 · tempo 4-4', last: '3 × 7', goal: '+1 répétition par série', reps: 8,
        cues: ['Poitrine vers la barre, coudes près du corps.', '4 secondes pour monter, 4 pour descendre.', 'Corps gainé, une seule ligne des talons à la tête.'],
        alt: ['Pieds plus près de la barre', 'Pieds surélevés'] },
      { kind: 'ex', t: 'Pompes', d: '3 × 10 · tempo 3-3', last: '3 × 9', goal: '+1 répétition par série', reps: 10,
        cues: ['Mains sous les épaules, doigts écartés.', 'Coudes à 45°, la poitrine touche presque le sol.', 'Serre les fessiers du début à la fin.'],
        alt: ['Mains sur un banc', 'Pieds surélevés'] },
      { kind: 'ex', t: 'Squat gobelet', d: '3 × 10 · tempo 4-4 · 14 kg', last: '3 × 10 à 12 kg', goal: '+2 kg', reps: 10,
        cues: ['Kettlebell collée à la poitrine.', 'Genoux dans l’axe des pieds.', 'Descends tant que ton dos reste droit.'],
        alt: ['Squat sur une box', 'Pause de 2 s en bas'] },
      { kind: 'ex', t: 'Soulevé de terre roumain', d: '3 × 10 · tempo 3-3 · 2 × 14 kg', last: '3 × 10 à 2 × 12 kg', goal: '+2 kg par main', reps: 10,
        cues: ['Hanches vers l’arrière, genoux légèrement fléchis.', 'Haltères le long des cuisses.', 'Arrête-toi quand l’arrière des cuisses tire.'],
        alt: ['Bâton sur le dos', 'Une jambe'] },
      { kind: 'mob', t: 'Mobilité de fin', d: '6 min', moves: [['Pigeon', '1 min par côté'], ['Suspension passive', '3 × 20 s'], ['Respiration au sol', '1 min']] },
    ],
  };
  const st = { open: 0, done: {}, sets: {}, filmed: {}, feel: null, pain: null, zone: null, word: '', seanceDone: false };

  /* ---------- Outils ---------- */
  const toast = (t) => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.k); toast.k = setTimeout(() => el.classList.remove('on'), 2600); };
  const waves = (n = 26) => Array.from({ length: n }, (_, i) => `<i style="height:${25 + ((i * 37) % 60)}%;animation-delay:${(i % 7) * 0.09}s"></i>`).join('');
  const dots = (p) => Array.from({ length: p.plan }, (_, i) => `<i class="${i < p.done ? 'on' : ''}"></i>`).join('');

  /* ---------- Vue Livio ---------- */
  function renderCoach() {
    const done = people.reduce((a, p) => a + p.done, 0), plan = people.reduce((a, p) => a + p.plan, 0);
    const toCheck = people.filter((p) => p.sig).length;
    const cards = people.map((p) => {
      const sig = p.sig
        ? `<div class="sig ${p.sig.tone}"><b>${esc(p.sig.t)}</b>${esc(p.sig.d)}</div>`
        : `<div class="sig calm">Tout roule. Dernière nouvelle : ${esc(p.last.toLowerCase())}.</div>`;
      const act = p.sig
        ? `<a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(p.msg)}" target="_blank" rel="noopener">${ico.wa}Prendre des nouvelles</a>`
        : `<button class="btn" data-fiche="${p.id}">Voir la fiche</button>`;
      return `<article class="cc ${p.sig ? p.sig.tone : ''}" id="cc-${p.id}">
        <div class="cc-top"><span class="av" style="background:${p.col}">${p.name[0]}</span>
          <div><b>${p.name}, ${p.age} ans</b><small>${esc(p.job)}</small></div></div>
        <div class="row"><span class="dots">${dots(p)}</span><span class="nw">${p.done} sur ${p.plan} en 7 jours</span><span class="ph ${p.isNew ? 'new' : ''}">${p.isNew ? 'Nouvelle · ' : ''}Semaine ${p.week} · ${p.phase}</span></div>
        <p class="quote">« ${esc(p.quote)} »</p>
        <div class="feel">${p.feel.map(([t, c]) => `<span class="chip ${c}">${esc(t)}</span>`).join('')}${p.win ? `<span class="chip win">★ ${esc(p.win)}</span>` : ''}</div>
        ${sig}
        <div class="cc-act">${act}</div>
      </article>`;
    }).join('');

    $('#coach').innerHTML = `<div class="wrap">
      <section class="hello"><h1>Bonjour Livio.</h1>
        <p>On est ${TODAY}. <b>${toCheck} coachés</b> attendent un mot de toi et <b>${queue.length} vidéos</b> attendent ton retour. Le reste roule.</p>
        <div class="stats">
          <div class="stat"><b>${done} / ${plan}</b><span>séances faites en 7 jours</span></div>
          <div class="stat"><b>${queue.length}</b><span>vidéos à regarder</span></div>
          <div class="stat"><b>${toCheck}</b><span>nouvelles à prendre</span></div>
          <div class="stat"><b>5</b><span>coachés sur 3 mois</span></div>
        </div></section>
      <div class="grid">
        <section><div class="h2"><h2>Tes coachés</h2><span>Ceux qui ont besoin de toi en premier.</span></div>
          <div class="roster">${cards}</div></section>
        <aside><div class="h2"><h2>À regarder</h2><span>${queue.length} vidéo${queue.length > 1 ? 's' : ''}</span></div>
          <div class="queue" id="queue">${renderQueue()}</div>
          ${answered.length ? `<ul class="done-list">${answered.map((a) => `<li>Retour envoyé à ${esc(a)}</li>`).join('')}</ul>` : ''}
        </aside>
      </div></div>`;
    bindCoach();
  }

  function renderQueue() {
    if (!queue.length) return '<div class="empty"><b>Tout est regardé.</b>Les prochaines vidéos arrivent ici.</div>';
    return queue.map((v) => {
      const p = byId[v.who];
      return `<article class="qi" data-id="${v.id}">
        <button class="qh"><span class="thumb"><em>${v.dur}</em></span>
          <span><b>${p.name}${v.isNew ? '<span class="new-dot"></span>' : ''}</b><small>${esc(v.ex)} · ${esc(v.set)} · ${esc(v.when)}</small><p>« ${esc(v.note)} »</p></span></button>
        <div class="qb">
          <div class="player"><div class="ov"><span>${p.name} · ${esc(v.ex)}</span><span>${v.dur}</span></div>
            <div class="fig">${fig}</div><span class="tempo">${esc(v.tempo)}</span><div class="tl"><i></i></div></div>
          <div class="ctx">${v.ctx.map(([a, b]) => `<span>${esc(a)} : <b>${esc(b)}</b></span>`).join('')}</div>
          <button class="btn dark wide cmpbtn" data-cmp="${v.id}">Comparer avec ${v.hist.length > 1 ? 'les semaines' : 'la semaine'} d’avant</button>
          <p class="or">ou réponds en vocal</p>
          <div class="reply">
            <div class="rec"><button class="mic" aria-label="Enregistrer une note vocale">${ico.mic}</button><div class="wave">${waves()}</div><span class="t">0:00</span></div>
            <div class="quick"><button>Belle exécution</button><button>Ralentis la descente</button><button>Gaine plus fort</button><button>On monte la charge</button></div>
            <textarea placeholder="Ou écris ton retour à ${p.name}…"></textarea>
            <button class="btn dark send">Envoyer à ${p.name}</button>
          </div></div>
      </article>`;
    }).join('');
  }

  function bindCoach() {
    $$('.qi').forEach((el) => {
      const v = queue.find((x) => x.id === el.dataset.id);
      $('.qh', el).onclick = () => { const was = el.classList.contains('open'); $$('.qi.open').forEach((o) => o.classList.remove('open')); if (!was) el.classList.add('open'); };
      const rec = $('.rec', el), mic = $('.mic', el), t = $('.t', el), ta = $('textarea', el);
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
        el.classList.add('gone');
        setTimeout(() => { queue.splice(queue.indexOf(v), 1); answered.unshift(`${p.name} · ${v.ex}`); renderCoach(); }, 380);
        toast(`Retour envoyé à ${p.name} sur WhatsApp.`);
      };
    });
    $$('[data-fiche]').forEach((b) => (b.onclick = () => toast('La fiche coaché arrive à la prochaine étape.')));
    $$('[data-cmp]').forEach((b) => (b.onclick = () => openCompare(queue.find((x) => x.id === b.dataset.cmp))));
  }

  /* ---------- Vue coaché ---------- */
  let screen = 'today';
  function renderClient() {
    const body = { today: cToday, session: cSession, feedback: cFeedback, fin: cFin }[screen]();
    $('#client').innerHTML = `<div class="stagec">
      <div class="aside-note"><h2>Ce que voit Thomas sur son téléphone.</h2>
        <p>Il ouvre l’appli, fait sa séance, filme une série et dit à Livio comment il s’est senti.</p>
        <ul><li>Échauffement et mobilité à chaque séance.</li><li>4 exercices de base, avec l’objectif du jour.</li><li>Aucun chiffre à remplir chaque jour.</li></ul></div>
      <div class="phone"><div class="notch"></div><div class="scr slide" id="scr">${body}</div></div></div>`;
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
    return `<div class="c-hi"><small>Semaine 3 sur 12 · Découvrir</small><h1>Salut Thomas.</h1></div>
      <div class="week">${week}</div>
      ${sess}
      ${lastWord.video ? `<div class="card"><span class="lbl">Nouveau · Le retour vidéo de Livio</span>
        <div class="lvvid"><div class="mini"><span>${esc(lastWord.video.a)}</span>${fig}</div><div class="mini"><span>${esc(lastWord.video.b)}</span>${fig}</div>
          <img src="/livio/img/livio.jpg" alt=""><em>${ico.play}</em><small>${lastWord.dur}</small></div>
        <p class="lv-txt">« ${esc(lastWord.txt)} »</p></div>` : ''}
      <div class="card" ${lastWord.video ? 'hidden' : ''}><span class="lbl">${lastWord.fresh ? 'Nouveau · ' : ''}Le dernier mot de Livio</span>
        <div class="voice"><img src="/livio/img/livio.jpg" alt=""><button class="play" aria-label="Écouter">${ico.play}</button><div class="wave">${waves(22)}</div><span class="t">${lastWord.dur}</span></div>
        <p class="lv-txt">« ${esc(lastWord.txt)} »</p></div>
      <div class="card"><span class="lbl">Ta progression · traction australienne</span>
        <div class="prog">${[['S1', 6, 50], ['S2', 7, 70], ['S3', 8, 95]].map(([w, r, h]) => `<div><i style="height:${h * 0.42}px"></i>${w} · ${r}</div>`).join('')}</div>
        <p class="muted" style="font-size:13px">3 × 6 en semaine 1, 3 × 8 aujourd’hui. Même tempo, 4 secondes.</p></div>`;
  }

  function cSession() {
    const n = session.blocks.length, nd = Object.keys(st.done).length;
    const blocks = session.blocks.map((b, i) => {
      const open = st.open === i ? ' open' : '', done = st.done[i] ? ' done' : '';
      let inner = '';
      if (b.kind === 'ex') {
        const sets = [0, 1, 2].map((s) => `<button class="set ${st.sets[i + '-' + s] ? 'on' : ''}" data-set="${i}-${s}"><b>${b.reps}</b>série ${s + 1}</button>`).join('');
        inner = `<div class="goal">${ico.up}La dernière fois : ${esc(b.last)}. Objectif : ${esc(b.goal)}.</div>
          <button class="demo"><span>Démo de Livio · 0:35</span><div class="fig">${fig}</div></button>
          <ul class="cues">${b.cues.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
          <p class="alt">Trop dur : <b>${esc(b.alt[0])}</b>. Trop facile : <b>${esc(b.alt[1])}</b>.</p>
          <div class="sets">${sets}</div>
          <button class="film ${st.filmed[i] ? 'sent' : ''}" data-film="${i}"><i></i>${st.filmed[i] ? ico.check + '<span>Vidéo envoyée à Livio</span>' : ico.cam + '<span>Filmer une série pour Livio</span>'}</button>`;
      } else {
        inner = `<div class="mlist">${b.moves.map(([a, c]) => `<div>${esc(a)}<span>${esc(c)}</span></div>`).join('')}</div>
          <button class="okb" data-ok="${i}">${st.done[i] ? 'Fait' : 'C’est fait'}</button>`;
      }
      return `<div class="blk${open}${done}" data-b="${i}"><button class="bh"><span class="n">${st.done[i] ? '✓' : i + 1}</span><span><b>${esc(b.t)}</b><small>${esc(b.d)}</small></span>${ico.chev}</button><div class="bb">${inner}</div></div>`;
    }).join('');
    return `<div class="top2"><button class="back" data-go="today" aria-label="Retour">${ico.back}</button><div><b>${session.name}</b><small>${session.sub} · ${nd} sur ${n} blocs</small></div></div>
      <div class="pbar"><i style="width:${(nd / n) * 100}%"></i></div>
      ${blocks}
      <button class="btn dark wide" data-go="feedback" style="margin-top:6px">Terminer la séance</button>`;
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
    $$('#client .bh').forEach((b) => (b.onclick = () => { const i = +b.parentNode.dataset.b; st.open = st.open === i ? -1 : i; keep(); }));
    $$('#client [data-set]').forEach((b) => (b.onclick = () => {
      st.sets[b.dataset.set] = !st.sets[b.dataset.set];
      const i = b.dataset.set.split('-')[0];
      const all = [0, 1, 2].every((s) => st.sets[i + '-' + s]);
      if (all) { st.done[i] = true; st.open = nextOpen(+i); } else delete st.done[i];
      keep();
    }));
    $$('#client [data-ok]').forEach((b) => (b.onclick = () => { const i = +b.dataset.ok; st.done[i] = true; st.open = nextOpen(i); keep(); }));
    $$('#client .demo').forEach((b) => (b.onclick = () => b.classList.toggle('on')));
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
  function keep() { const y = $('#scr').scrollTop; const body = { today: cToday, session: cSession, feedback: cFeedback, fin: cFin }[screen](); const s = $('#scr'); s.classList.remove('slide'); s.innerHTML = body; s.scrollTop = y; bindClient(); }

  /* ---------- Comparer : façon logiciel de montage ---------- */
  const cmp = { v: null, clips: [], sel: 0, t: 0, play: true, speed: 1, raf: 0, last: 0, rec: null, recS: 0, done: false };
  const DUR = 16; // 2 répétitions lentes
  const fmt = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;

  function openCompare(v) {
    const p = byId[v.who];
    cmp.v = v; cmp.sel = v.hist.length - 1; cmp.t = 0; cmp.play = true; cmp.speed = 1; cmp.done = false; cmp.recS = 0;
    cmp.clips = [...v.hist.map(([w, d, a]) => ({ w, d, a, who: p.name })), { w: 'Ta démo', d: `${v.ex} · ${v.tempo.toLowerCase()}`, a: 1, demo: true, who: 'Livio' }];
    const el = document.createElement('div'); el.className = 'cmp-ov'; el.id = 'cmpOv';
    el.innerHTML = `<div class="cmp">
      <header class="cmp-h"><div><small>Comparer</small><b>${p.name} · ${esc(v.ex)}</b></div>
        <span class="keys"><kbd>←</kbd><kbd>→</kbd> changer de vidéo <kbd>Espace</kbd> lecture <kbd>Échap</kbd> fermer</span>
        <button class="x" aria-label="Fermer">×</button></header>
      <div class="cmp-b">
        <section class="stage" id="stage">
          <div class="pair"><div class="pan" id="panA"></div><div class="pan now" id="panB"></div>
            <div class="cam"><img src="/livio/img/livio.jpg" alt=""><span><i></i><b id="recT">0:00</b></span></div></div>
          <div class="tr">
            <button class="tb" id="tPlay" aria-label="Lecture">${ico.pause}</button>
            <button class="tb sm" id="tPrev" aria-label="Image précédente">‹</button><button class="tb sm" id="tNext" aria-label="Image suivante">›</button>
            <div class="scrub" id="scrub"><i id="scrubI"></i></div><span class="tc" id="tc">0:00</span>
            <div class="spd"><button data-s=".5">0,5×</button><button data-s="1" class="on">1×</button></div>
          </div>
          <div class="tl2"><div class="tl-lab"><span>Ses vidéos</span><span>Tes démos</span></div><div class="track" id="track"></div></div>
        </section>
        <aside class="side" id="side"></aside>
      </div></div>`;
    document.body.appendChild(el); document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => el.classList.add('on'));
    $('.x', el).onclick = closeCompare;
    $('#tPlay').onclick = () => { cmp.play = !cmp.play; $('#tPlay').innerHTML = cmp.play ? ico.pause : ico.play; };
    $('#tPrev').onclick = () => step(-1); $('#tNext').onclick = () => step(1);
    $$('.spd button', el).forEach((b) => (b.onclick = () => { cmp.speed = +b.dataset.s; $$('.spd button', el).forEach((x) => x.classList.toggle('on', x === b)); }));
    const sc = $('#scrub'); const seek = (e) => { const r = sc.getBoundingClientRect(); cmp.t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * DUR; draw(); };
    sc.onpointerdown = (e) => { cmp.play = false; $('#tPlay').innerHTML = ico.play; seek(e); sc.onpointermove = seek; sc.setPointerCapture(e.pointerId); };
    sc.onpointerup = () => (sc.onpointermove = null);
    renderPanels(); renderSide();
    cmp.last = performance.now(); cmp.raf = requestAnimationFrame(loop);
    addEventListener('keydown', keys);
  }
  function closeCompare() {
    const el = $('#cmpOv'); if (!el) return;
    cancelAnimationFrame(cmp.raf); clearInterval(cmp.rec); cmp.rec = null; removeEventListener('keydown', keys);
    el.classList.remove('on'); document.body.style.overflow = ''; setTimeout(() => el.remove(), 300);
  }
  function keys(e) {
    if (e.target.matches('textarea')) return;
    if (e.key === 'Escape') closeCompare();
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); pick((cmp.sel + (e.key === 'ArrowRight' ? 1 : -1) + cmp.clips.length) % cmp.clips.length); }
    else if (e.key === ' ') { e.preventDefault(); $('#tPlay').click(); }
  }
  function step(d) { cmp.play = false; $('#tPlay').innerHTML = ico.play; cmp.t = (cmp.t + d / 30 + DUR) % DUR; draw(); }
  function pick(i) { cmp.sel = i; renderPanels(); }
  function pan(c, tag) {
    return `<div class="pv ${c.demo ? 'lv' : ''}"><div class="fig" data-a="${c.a}">${fig}</div>
      <div class="ov"><span>${c.demo ? 'Livio' : esc(c.w)}</span></div><span class="tg">${tag}</span><span class="cap2">${esc(c.d)}</span></div>`;
  }
  function renderPanels() {
    const v = cmp.v, c = cmp.clips[cmp.sel];
    $('#panA').innerHTML = pan(c, c.demo ? 'Comme Livio' : 'Avant');
    $('#panB').innerHTML = pan({ w: v.now[0], d: v.now[1], a: v.amp || 1, who: byId[v.who].name }, 'Aujourd’hui');
    $('#track').innerHTML = cmp.clips.map((k, i) => `<button class="clip ${k.demo ? 'lv' : ''} ${i === cmp.sel ? 'on' : ''}" data-i="${i}" style="flex:${k.demo ? 1 : 1.3}"><b>${esc(k.w)}</b><small>${esc(k.d)}</small></button>`).join('')
      + `<div class="clip pin" style="flex:1.3"><b>${esc(v.now[0])}</b><small>Aujourd’hui · à droite</small></div>`;
    $$('#track .clip[data-i]').forEach((b) => (b.onclick = () => pick(+b.dataset.i)));
    draw();
  }
  function draw() {
    const ph = (cmp.t / DUR) * Math.PI * 4; // 2 répétitions
    $$('#stage .fig').forEach((f) => { const a = +f.dataset.a; $('.mv', f).style.transform = `translateY(${(1 - Math.cos(ph)) * 9 * a}%)`; });
    $('#scrubI').style.width = (cmp.t / DUR) * 100 + '%'; $('#tc').textContent = fmt(cmp.t);
  }
  function loop(now) {
    const dt = (now - cmp.last) / 1000; cmp.last = now;
    if (cmp.play) { cmp.t = (cmp.t + dt * cmp.speed) % DUR; draw(); }
    cmp.raf = requestAnimationFrame(loop);
  }
  function renderSide() {
    const v = cmp.v, p = byId[v.who], st = $('#stage');
    if (cmp.done) {
      $('#side').innerHTML = `<h3>Ton retour est prêt.</h3>
        <div class="prev"><img src="/livio/img/livio.jpg" alt=""><span>Retour vidéo · ${fmt(cmp.recS)}</span><button class="lnk" id="redo">Refaire</button></div>
        <p class="hint">${p.name} le reçoit dans son appli et sur WhatsApp, avec les 2 vidéos côte à côte.</p>
        <textarea id="cmpTxt" placeholder="Un mot à garder en tête pour la prochaine séance…"></textarea>
        <button class="btn dark wide" id="cmpSend">Envoyer à ${p.name}</button>`;
      $('#redo').onclick = () => { cmp.done = false; renderSide(); };
      $('#cmpSend').onclick = () => {
        const txt = $('#cmpTxt').value.trim() || (v.who === 'camille' ? 'Regarde la semaine 3 à côté : même tension, sans élastique. Énorme.' : 'Regarde la différence avec la semaine d’avant, et ma démo à côté.');
        if (p.id === 'thomas') lastWord = { txt, dur: fmt(cmp.recS), fresh: true, video: { a: cmp.clips[cmp.sel].demo ? 'Livio' : 'Toi · ' + cmp.clips[cmp.sel].w, b: 'Toi · ' + v.now[0] } };
        closeCompare();
        const i = queue.indexOf(v); if (i > -1) queue.splice(i, 1); answered.unshift(`${p.name} · ${v.ex} · retour vidéo`);
        renderCoach(); toast(`Retour vidéo envoyé à ${p.name}.`);
      };
      return;
    }
    $('#side').innerHTML = `<h3>Ton retour</h3>
      <ol class="steps"><li>Choisis la vidéo à mettre à côté, avec <kbd>←</kbd> <kbd>→</kbd> ou en bas.</li><li>Glisse ta démo si tu veux montrer le geste.</li><li>Enregistre : ton écran, ta tête et ta voix.</li></ol>
      <button class="recbtn ${cmp.rec ? 'on' : ''}" id="recBtn"><i></i>${cmp.rec ? 'Arrêter l’enregistrement' : 'Enregistrer mon retour'}</button>
      <p class="hint">${p.name} : « ${esc(v.note)} »</p>
      <button class="lnk" id="dl">Télécharger ses ${v.hist.length + 1} vidéos pour Final Cut</button>`;
    $('#dl').onclick = () => toast(`Maquette : ${v.hist.length + 1} vidéos de ${p.name}, triées par date.`);
    $('#recBtn').onclick = () => {
      if (cmp.rec) { clearInterval(cmp.rec); cmp.rec = null; st.classList.remove('recording'); cmp.done = true; renderSide(); return; }
      cmp.recS = 0; st.classList.add('recording'); $('#recT').textContent = '0:00';
      cmp.rec = setInterval(() => { cmp.recS++; $('#recT').textContent = fmt(cmp.recS); }, 1000);
      renderSide();
    };
  }

  /* ---------- Bascule entre les 2 vues ---------- */
  const sw = $('#switch'), pill = $('i', sw);
  function setPill() { const b = $('button.on', sw); pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft - 3}px)`; }
  $$('button', sw).forEach((b) => (b.onclick = () => {
    $$('button', sw).forEach((x) => x.classList.toggle('on', x === b)); setPill();
    $$('.view').forEach((v) => v.classList.toggle('on', v.id === b.dataset.v));
    if (b.dataset.v === 'coach') renderCoach(); else renderClient();
    scrollTo(0, 0); history.replaceState(null, '', b.dataset.v === 'client' ? '#coache' : '#');
  }));
  addEventListener('resize', setPill);
  document.fonts && document.fonts.ready.then(setPill);

  renderCoach(); renderClient(); setPill();
  if (location.hash === '#coache') $('[data-v="client"]', sw).click();
})();
