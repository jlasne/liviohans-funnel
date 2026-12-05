(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const stage = $('#stage'), bar = $('#progress i');
  const answers = {};

  /* ---------- Livio en petit : il parle, on continue de remplir ---------- */
  // Vidéo pas encore tournée : on affiche sa photo et le texte du futur message.
  const VIDEO_SRC = null; // ex. '/livio/videos/accueil.mp4'
  const SCRIPT = [
    [0, 'Merci d’avoir cliqué, ça me touche vraiment.'],
    [3.2, 'J’ai beaucoup de demandes en ce moment.'],
    [6, 'Je peux pas t’appeler tout de suite. J’aurais adoré.'],
    [9.4, 'Remplis ça, 2 minutes. Je lis tout.'],
    [12.4, 'À très vite.'],
  ];
  const DURATION = 14.5;
  const bubble = $('#bubble'), vid = $('#vid'), cap = $('#cap');
  let capTimer = null;
  function captions(getTime, isPlaying) {
    clearInterval(capTimer);
    let last = -1;
    capTimer = setInterval(() => {
      const t = getTime();
      if (!isPlaying() || t >= DURATION) { clearInterval(capTimer); cap.classList.remove('on'); bubble.classList.remove('talking'); bubble.classList.add('done'); return; }
      const i = SCRIPT.reduce((a, [s], k) => (t >= s ? k : a), 0);
      if (i !== last) {
        last = i; cap.classList.remove('on');
        setTimeout(() => { cap.textContent = SCRIPT[i][1]; cap.classList.add('on'); }, last === 0 ? 0 : 180);
      }
    }, 120);
  }
  function startBubble() {
    bubble.classList.remove('done');
    bubble.classList.add('talking');
    if (VIDEO_SRC) {
      bubble.classList.add('has-video');
      vid.currentTime = 0;
      vid.muted = false;
      vid.play().catch(() => { vid.muted = true; bubble.classList.add('muted'); vid.play().catch(() => {}); });
      captions(() => vid.currentTime, () => !vid.paused && !vid.ended);
    } else {
      const t0 = performance.now();
      captions(() => (performance.now() - t0) / 1000, () => true);
    }
  }
  $('#vidBtn').addEventListener('click', () => {
    if (bubble.classList.contains('done') || !VIDEO_SRC) return startBubble();
    if (vid.muted) { vid.muted = false; bubble.classList.remove('muted'); vid.currentTime = 0; vid.play().catch(() => {}); }
    else { vid.muted = true; bubble.classList.add('muted'); }
  });
  if (VIDEO_SRC) vid.src = VIDEO_SRC;
  // Dès que la personne commence à répondre, les sous-titres s'effacent (la voix continue)
  ['pointerdown', 'keydown', 'scroll'].forEach((ev) => window.addEventListener(ev, () => bubble.classList.add('quiet'), { once: true, passive: true }));
  setTimeout(startBubble, 900);

  /* ---------- Compréhension d'un texte libre (Jev, sinon DeepSeek, sinon repli local) ---------- */
  // Mode test : ajouter ?dev à l'adresse affiche l'étiquette DEV et l'aperçu du rapport envoyé à Livio
  const DEV = /[?&]dev\b/.test(location.search);
  if (DEV) document.body.classList.add('dev');
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function localVerdict(text) {
    const t = norm(text.trim()), letters = t.replace(/[^a-z]/g, '');
    if (/(sais pas|aucune idee|jsp|chais pas|sais rien)/.test(t)) return 'inconnu';
    if (/\b(connard|conne?|fdp|ta gueule|nique|pute|merde|batard|encule|abruti|debile|idiot)\b/.test(t)) return 'troll';
    if (!letters.length || /(.)\1{4,}/.test(t) || (letters.length >= 5 && !/[aeiouy]/.test(letters))) return 'horssujet';
    if (/^(test|azerty|qwerty|lol|mdr|ptdr|xd|ok|bof|\?+|\.+)$/.test(t)) return 'horssujet';
    return null;
  }
  async function classify(question, answer, options) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3500);
    try {
      // Jev en priorité ; si sa clé manque, DeepSeek prend le relais
      const body = JSON.stringify({ kind: 'choice', question, answer, options: Object.fromEntries(options.map((o) => [o.k, o.d || o.l])) });
      for (const url of ['/api/jev', '/api/decide']) {
        const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal, body });
        if (r.ok) { const j = await r.json(); if (j.choice) return j.choice; }
      }
    } catch (e) {} finally { clearTimeout(t); }
    const lv = localVerdict(answer);
    if (lv) return lv;
    const s = norm(answer);
    const hit = options.find((o) => (o.kw || []).some((w) => s.includes(w)));
    return hit ? hit.k : 'autre';
  }

  /* ---------- Briques d'écran ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SEND = '<svg viewBox="0 0 24 24"><path d="M5 12h12m-5-6 6 6-6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const progress = (p) => { bar.style.width = p + '%'; };
  let offtopic = 0;
  async function leave(el) { el.classList.add('out'); await sleep(330); }
  function show(html) {
    const el = document.createElement('div');
    el.className = 'q'; el.innerHTML = html;
    stage.replaceChildren(el);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return el;
  }

  // Une question : réponses en un clic, et texte libre classé par Jev quand c'est utile
  function ask({ ack, title, options, free, freeFirst, freeOnly }) {
    return new Promise((resolve) => {
      const opts = `<div class="opts">${options.map((o) => `<button class="opt" data-k="${o.k}"><span class="dot"></span><span>${o.l}</span></button>`).join('')}</div>`;
      const field = free ? `<form class="free${freeFirst || freeOnly ? ' first' : ''}"><input type="text" maxlength="300" placeholder="${free}" enterkeyhint="send" aria-label="${free}"><button type="submit" aria-label="Envoyer">${SEND}</button></form>` : '';
      // freeOnly : une vraie question ouverte, la liste reste cachée derrière un lien discret
      const body = freeOnly ? field + `<p class="nudge" hidden></p><button type="button" class="pick">Je préfère choisir dans une liste</button><div class="later" hidden>${opts}</div>`
        : (freeFirst ? field + '<p class="or">ou en un clic</p>' + opts : opts + field) + '<p class="nudge" hidden></p>';
      const el = show(`${ack ? `<p class="ack">${ack}</p>` : ''}<h2>${title}</h2>${body}`);
      const reveal = () => { const l = el.querySelector('.later'); if (l) { l.hidden = false; el.querySelector('.pick')?.remove(); } };
      el.querySelector('.pick')?.addEventListener('click', reveal);
      let done = false, misses = 0;
      const nudge = el.querySelector('.nudge');
      const finish = async (k, text) => {
        if (done) return; done = true;
        await sleep(text ? 250 : 420);
        await leave(el);
        resolve({ k, text, label: (options.find((o) => o.k === k) || {}).l || 'Autre' });
      };
      el.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
        el.querySelectorAll('.opt').forEach((x) => x.classList.toggle('on', x === b));
        if (navigator.vibrate) navigator.vibrate(8);
        finish(b.dataset.k);
      }));
      if (!free) return;
      const form = el.querySelector('.free'), input = form.querySelector('input'), btn = form.querySelector('button');
      input.addEventListener('input', () => btn.classList.toggle('ready', input.value.trim().length > 1));
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (text.length < 2 || done || form.classList.contains('busy')) return;
        input.blur(); form.classList.add('busy'); nudge.hidden = true;
        const th = document.createElement('p'); th.className = 'thinking'; th.textContent = 'Je lis…';
        form.after(th);
        const [k] = await Promise.all([classify(title.replace(/<[^>]+>/g, ''), text, options), sleep(650)]);
        th.remove(); form.classList.remove('busy');
        if (k === 'horssujet' || k === 'troll' || k === 'inconnu') {
          misses++; offtopic += k === 'inconnu' ? 0 : 1;
          nudge.textContent = k === 'inconnu' ? 'Pas grave. Choisis juste ce qui s’en rapproche le plus.'
            : misses === 1 ? 'Haha, là je t’ai perdu. Redis-le autrement, ou choisis juste en dessous.'
            : 'On fait simple : choisis en un clic, c’est parfait.';
          nudge.hidden = false; reveal();
          if (misses >= 2 || k === 'inconnu') form.remove();
          input.value = ''; btn.classList.remove('ready');
          return;
        }
        el.querySelectorAll('.opt').forEach((x) => x.classList.toggle('on', x.dataset.k === k));
        finish(k, text);
      });
    });
  }

  // Prénom + email, avec correction des fautes de frappe courantes
  const DOMAIN_FIX = { 'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmail.fr': 'gmail.com', 'gamil.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'hotmal.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'hotmial.com': 'hotmail.com', 'yahoo.fe': 'yahoo.fr', 'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com', 'icloud.con': 'icloud.com', 'iclou.com': 'icloud.com' };
  function askContact(ack) {
    return new Promise((resolve) => {
      const el = show(`<p class="ack">${ack}</p><h2>Je t’envoie de quoi avancer. Tu t’appelles comment&nbsp;?</h2>
        <form class="contact" novalidate>
          <input name="prenom" type="text" autocomplete="given-name" placeholder="Ton prénom" maxlength="40" enterkeyhint="next">
          <input name="email" type="email" inputmode="email" autocomplete="email" placeholder="Ton email" maxlength="120" enterkeyhint="go">
          <p class="hint" hidden></p>
          <button type="submit" class="cta">Continuer</button>
          <p class="fine">Tu reçois aussi ma lettre du dimanche. Une par semaine, désinscription en un clic.</p>
        </form>`);
      const f = el.querySelector('form'), hint = f.querySelector('.hint');
      f.prenom.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); f.email.focus(); } });
      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const prenom = f.prenom.value.trim().replace(/^./, (c) => c.toUpperCase());
        let email = f.email.value.trim().toLowerCase();
        if (prenom.length < 2) { hint.textContent = 'Juste ton prénom, pour que je sache à qui je parle.'; hint.hidden = false; f.prenom.focus(); return; }
        if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email)) { hint.textContent = 'Cet email a l’air incomplet. Tu peux vérifier ?'; hint.hidden = false; f.email.focus(); return; }
        const dom = email.split('@')[1];
        if (DOMAIN_FIX[dom] && !f.dataset.fixed) {
          const fixed = email.replace(/@.*/, '@' + DOMAIN_FIX[dom]);
          hint.innerHTML = `Tu voulais dire <button type="button" class="fix">${esc(fixed)}</button>&nbsp;?`;
          hint.hidden = false; f.dataset.fixed = '1';
          hint.querySelector('.fix').onclick = () => { f.email.value = fixed; hint.hidden = true; f.requestSubmit(); };
          return;
        }
        f.querySelector('.cta').disabled = true;
        await leave(el);
        resolve({ prenom, email });
      });
    });
  }

  /* ---------- Les ressources (maquette : titres provisoires, à remplacer par le blog et la newsletter) ---------- */
  const RES = {
    temps: { f: 'Pour ton manque de temps', t: 'Ma séance full body en 30 minutes', s: 'Je la fais 3 fois par semaine, rien de plus.' },
    regularite: { f: 'Pour ta régularité', t: 'Pourquoi j’ai arrêté de me forcer', s: 'Le changement qui m’a rendu régulier.' },
    douleur: { f: 'Pour ta douleur', t: 'Reprendre sans douleur', s: 'Lent et contrôlé, expliqué simplement.' },
    methode: { f: 'Pour savoir quoi faire', t: 'Mes 3 séances de la semaine', s: 'Le plan exact que je suis.' },
    alimentation: { f: 'Pour ton alimentation', t: 'Manger sans compter', s: 'Ma méthode de l’assiette, sans appli ni balance.' },
    skills: { f: 'Pour tes skills', t: 'Mon premier muscle-up', s: 'Les 4 étapes qui m’ont débloqué.' },
    physique: { f: 'Pour ton physique', t: 'Le physique que je garde avec 3 séances', s: 'Moins d’entraînement, plus de résultats.' },
    mental: { f: 'Pour ta tête', t: 'Quand la tête bloque', s: 'Ce qui m’a aidé à aimer m’entraîner.' },
    entrainement: { f: 'Pour ton entraînement', t: 'Ma séance full body en 30 minutes', s: 'Je la fais 3 fois par semaine, rien de plus.' },
  };
  const card = (r, tag) => `<a class="res" href="#" onclick="return false"><span class="tag">${tag}</span><b>${r.t}</b><span>${r.s}</span></a>`;

  /* ---------- Les 3 issues ---------- */
  const CAL = 'https://cal.com/jeremy-lasne/app-partnership-call';
  function outcomeQualified(L) {
    const u = new URL(CAL); u.searchParams.set('embed', 'true'); u.searchParams.set('theme', 'light');
    u.searchParams.set('name', L.prenom); u.searchParams.set('email', L.email);
    const el = show(`<p class="ack">Merci pour ta franchise, ${esc(L.prenom)}.</p>
      <h2>Ton profil me parle.</h2>
      <p class="lead">Je te propose qu’on en parle de vive voix. 20 minutes, sans engagement. Juste pour voir si je peux vraiment t’aider.</p>
      <div class="cal"><div class="cal-load">Chargement de mon agenda…</div><iframe title="Réserver un appel avec Livio" loading="lazy" src="${u}"></iframe></div>
      <p class="fine">Ta ressource t’attend dans ta boîte mail : « ${RES[L.blocageKey] ? RES[L.blocageKey].t : RES.physique.t} ».</p>`);
    el.querySelector('iframe').addEventListener('load', () => el.querySelector('.cal').classList.add('ready'));
  }
  function outcomeLater(L, why) {
    const intro = {
      tard: 'Prends ton temps. En attendant, voilà de quoi avancer seul.',
      budget: 'Il y a d’autres façons d’avancer ensemble. On commence par là.',
      seul: 'Avancer seul, ça se respecte. Voilà de quoi le faire bien.',
      salle: 'Ma méthode est au poids du corps, mais ces conseils marchent partout.',
    }[why];
    const r = RES[L.blocageKey] || RES[L.objectifKey] || RES.physique;
    const el = show(`<p class="ack">Merci ${esc(L.prenom)}.</p><h2>Tu es au bon endroit.</h2>
      <p class="lead">${intro}</p>
      <div class="stack">
        ${card(r, r.f)}
        <div class="row"><div><b>Ma lettre du dimanche</b><span>Inscrit avec ${esc(L.email)}</span></div><span class="ok">✓</span></div>
        <button class="row join" data-k="lives"><div><b>Les lives</b><span>On s’entraîne et on échange, en direct.</span></div><span class="plus">Rejoindre</span></button>
        <button class="row join" data-k="appli"><div><b>L’appli arrive</b><span>Ma méthode dans ta poche.</span></div><span class="plus">Être prévenu</span></button>
      </div>`);
    el.querySelectorAll('.join').forEach((b) => b.addEventListener('click', () => {
      b.classList.add('done'); b.querySelector('.plus').textContent = '✓'; L.listes = [...new Set([...(L.listes || []), b.dataset.k])];
    }));
  }
  function outcomeCurious(L) {
    const first = RES[L.interetKey] || RES.physique;
    const others = ['methode', 'alimentation', 'mental', 'skills'].filter((k) => RES[k] !== first).slice(0, 2).map((k) => RES[k]);
    show(`<p class="ack">Bonne exploration, ${esc(L.prenom)}.</p><h2>Voilà par où je commencerais, à ta place.</h2>
      <div class="stack">${card(first, 'Commence ici')}${others.map((r) => card(r, 'Ensuite')).join('')}
        <div class="row"><div><b>Ma lettre du dimanche</b><span>Inscrit avec ${esc(L.email)}</span></div><span class="ok">✓</span></div>
      </div>`);
  }

  /* ---------- Le rapport pour Livio (maquette : envoyé par mail plus tard) ---------- */
  function report(L) {
    const rows = [
      ['Objectif', L.objectif], ['Où il en est', L.niveau], ['Ce qui coince', L.blocage], ['Poids du corps', L.cali],
      ['Commencer', L.quand], ['Format', L.format], ['Budget', L.budget], ['Pourquoi maintenant', L.pourquoi], ['Intérêt', L.interet],
    ].filter(([, v]) => v);
    const verdict = { qualifie: `Qualifié · appel découverte · ${L.budget}`, tard: 'Pas maintenant · newsletter', budget: 'Budget sous 300 € · newsletter', seul: 'Préfère avancer seul · newsletter', salle: 'Préfère la salle · newsletter', curieux: 'Curieux · ressources' }[L.issue];
    return `<div class="rep"><p class="rep-top">Nouveau contact · ${new Date().toLocaleDateString('fr-FR')}</p>
      <h3>${esc(L.prenom)} <span>${esc(L.email)}</span></h3><p class="rep-v">${verdict}${L.offtopic ? ` · ${L.offtopic} réponse(s) hors sujet` : ''}</p>
      ${rows.map(([k, v]) => `<div class="rep-r"><span>${k}</span><b>${esc(v)}</b></div>`).join('')}</div>`;
  }
  function devReport(L) {
    if (!DEV) return;
    const b = document.createElement('button'); b.className = 'dev-rep'; b.textContent = 'Aperçu du rapport envoyé à Livio';
    b.onclick = () => {
      const m = document.createElement('div'); m.className = 'sheet-bg'; bubble.style.visibility = 'hidden';
      m.innerHTML = `<div class="sheet">${report(L)}<button class="cta ghost">Fermer</button></div>`;
      m.onclick = (e) => { if (e.target === m || e.target.classList.contains('ghost')) { m.remove(); bubble.style.visibility = ''; } };
      document.body.appendChild(m);
    };
    stage.appendChild(b);
  }
  const withText = (r) => (r.text ? `${r.label} · « ${r.text} »` : r.label);

  /* ---------- Le parcours ---------- */
  async function run() {
    const L = {};
    progress(10);
    const q1 = await ask({
      title: '<span class="nw">Qu’est-ce</span> qui t’amène ?', free: 'Dis-le avec tes mots…', freeFirst: true,
      options: [
        { k: 'physique', l: 'Un corps qui me plaît', d: 'avoir un physique esthétique, perdre du gras, prendre du muscle', kw: ['corps', 'physique', 'muscle', 'gras', 'abdos', 'secher', 'maigrir'] },
        { k: 'reprise', l: 'Reprendre sans me blesser', d: "reprendre le sport après un arrêt ou une blessure, s'entraîner sans douleur", kw: ['bless', 'reprendre', 'douleur', 'pause', 'arret', 'dos', 'genou', 'epaule'] },
        { k: 'skills', l: 'Débloquer un skill', d: 'apprendre une figure de calisthénie : muscle-up, front lever, planche, handstand, traction', kw: ['muscle-up', 'muscle up', 'front', 'planche', 'handstand', 'figure', 'skill', 'traction'] },
        { k: 'mental', l: 'C’est ma tête qui bloque', d: 'problème de motivation, de régularité, de rapport à soi ou à l’entraînement', kw: ['motiv', 'tete', 'mental', 'regul', 'flemme', 'confiance', 'discipline'] },
        { k: 'curieux', l: 'Je découvre, je regarde', d: 'simple curiosité, découvre le contenu', kw: ['curieux', 'decouvr', 'regarde', 'voir'] },
      ],
    });
    L.objectif = withText(q1); L.objectifKey = q1.k;
    $('#intro').classList.add('gone');

    progress(26);
    const q2 = await ask({
      ack: { physique: 'On veut tous ça. Bonne nouvelle : ça demande moins que tu crois.', reprise: 'Ça, je connais. J’ai tout cassé avant de comprendre.', skills: 'Les skills, mon petit plaisir.', mental: 'Merci de le dire aussi franchement.', curieux: 'Prends ton temps.', autre: 'Je note, merci.' }[q1.k],
      title: 'Et aujourd’hui, tu en es où ?', free: 'Ou raconte-moi en une phrase…',
      options: [
        { k: 'debut', l: 'Je débute', d: 'débutant, ne fait pas ou peu de sport', kw: ['debut', 'jamais', 'commence', 'zero'] },
        { k: 'stagne', l: 'Je m’entraîne, mais je stagne', d: 's’entraîne régulièrement mais ne progresse plus', kw: ['stagn', 'plateau', 'progresse plus', 'bloque'] },
        { k: 'pause', l: 'J’ai arrêté, ou je me suis blessé', d: 'a arrêté le sport ou est blessé', kw: ['arret', 'bless', 'pause', 'repris'] },
        { k: 'ok', l: 'Ça roule, je veux aller plus loin', d: 's’entraîne bien et veut passer un cap', kw: ['bien', 'roule', 'plus loin', 'cap'] },
      ],
    });
    L.niveau = withText(q2);

    progress(42);
    Object.assign(L, await askContact({ debut: 'Le meilleur moment pour commencer, c’est maintenant.', stagne: 'Stagner en s’entraînant dur, je connais par cœur.', pause: 'Reprendre, c’est déjà une victoire. Doucement, cette fois.', ok: 'Top. On va chercher le prochain cap.', autre: 'Merci, c’est noté.' }[q2.k]));
    try { localStorage.setItem('livio-lead', JSON.stringify(L)); } catch (e) {}

    const end = (issue, fn) => { L.issue = issue; L.offtopic = offtopic; progress(100); fn(); devReport(L); try { localStorage.setItem('livio-lead', JSON.stringify(L)); } catch (e) {} };

    // Branche courte : les curieux
    if (q1.k === 'curieux') {
      progress(75);
      const qi = await ask({
        ack: `Enchanté ${esc(L.prenom)}.`, title: '<span class="nw">Qu’est-ce</span> qui t’intéresse le plus ?', free: 'Ou dis-le avec tes mots…',
        options: [
          { k: 'entrainement', l: 'M’entraîner simplement', kw: ['entrain', 'seance', 'programme'] },
          { k: 'alimentation', l: 'Manger sans compter', kw: ['mang', 'nutri', 'bouffe', 'alim', 'calorie'] },
          { k: 'skills', l: 'Les skills au poids du corps', kw: ['skill', 'muscle-up', 'figure', 'planche', 'calisth'] },
          { k: 'mental', l: 'L’état d’esprit', kw: ['mental', 'tete', 'motiv', 'esprit'] },
        ],
      });
      L.interet = withText(qi); L.interetKey = qi.k;
      return end('curieux', () => outcomeCurious(L));
    }

    progress(56);
    const q4 = await ask({
      ack: `Enchanté ${esc(L.prenom)}.`, title: 'En une phrase, <span class="nw">qu’est-ce</span> qui coince aujourd’hui ?', free: 'Écris comme tu me parlerais…', freeOnly: true,
      options: [
        { k: 'temps', l: 'Le temps', d: 'manque de temps, emploi du temps chargé', kw: ['temps', 'boulot', 'travail', 'enfant', 'occupe', 'charge'] },
        { k: 'regularite', l: 'La régularité', d: 'motivation, discipline, abandonne vite, pas régulier', kw: ['regul', 'motiv', 'discipline', 'abandon', 'flemme', 'tenir'] },
        { k: 'douleur', l: 'Une douleur, une blessure', d: 'douleur, blessure, peur de se blesser', kw: ['douleur', 'mal', 'bless', 'dos', 'genou', 'epaule', 'tendin'] },
        { k: 'methode', l: 'Je sais pas quoi faire', d: 'manque de méthode, trop d’infos, ne sait pas quel programme suivre', kw: ['programme', 'methode', 'quoi faire', 'perdu', 'info'] },
        { k: 'alimentation', l: 'L’alimentation', d: 'alimentation, nutrition, compter les calories, manger', kw: ['mang', 'nutri', 'alim', 'calorie', 'bouffe', 'regime'] },
      ],
    });
    L.blocage = withText(q4); L.blocageKey = q4.k;

    progress(68);
    const q5 = await ask({
      ack: { temps: '3 séances par semaine. C’est ce que je fais, et ça suffit.', regularite: 'La régularité vient quand c’est fun. Pas l’inverse.', douleur: 'Lent et contrôlé : c’est ce qui m’a réparé.', methode: 'Normal, il y a trop d’infos. Moins de règles, plus d’écoute.', alimentation: 'Je mange sans compter une calorie. Ça s’apprend.', autre: 'Merci de me le dire.' }[q4.k],
      title: 'Le poids du corps, ça te parle ?',
      options: [{ k: 'oui', l: 'J’en fais déjà' }, { k: 'envie', l: 'J’ai envie d’essayer' }, { k: 'salle', l: 'Je préfère la salle' }],
    });
    L.cali = q5.label;
    if (q5.k === 'salle') return end('salle', () => outcomeLater(L, 'salle'));

    progress(80);
    const q6 = await ask({
      ack: q5.k === 'oui' ? 'On parle le même langage.' : 'Tu vas kiffer. Promis.',
      title: 'Tu te vois commencer quand ?',
      options: [{ k: 'now', l: 'Maintenant' }, { k: 'mois', l: 'Dans le mois' }, { k: 'tard', l: 'Plus tard, je me renseigne' }],
    });
    L.quand = q6.label;
    if (q6.k === 'tard') return end('tard', () => outcomeLater(L, 'tard'));

    progress(86);
    const q7 = await ask({
      ack: q6.k === 'now' ? 'J’aime cette énergie.' : 'Ça laisse le temps de bien démarrer.',
      title: 'Tu te vois avancer comment ?',
      options: [{ k: 'seul', l: 'Seul, avec tes conseils' }, { k: 'suivi', l: 'Avec toi, qui me suis de près' }],
    });
    L.format = q7.label;
    if (q7.k === 'seul') return end('seul', () => outcomeLater(L, 'seul'));

    progress(92);
    const q7b = await ask({
      ack: 'Un suivi, c’est un engagement des deux côtés.',
      title: 'Pour te proposer ce qui te va, tu avais quel budget en tête ?',
      options: [{ k: 'lt300', l: 'Moins de 300 € par mois' }, { k: '300', l: '300 à 500 € par mois' }, { k: '500', l: '500 € et plus par mois' }],
    });
    L.budget = q7b.label;
    if (q7b.k === 'lt300') return end('budget', () => outcomeLater(L, 'budget'));

    progress(96);
    const q8 = await ask({
      ack: 'Merci.', title: 'Dernière question. Pourquoi maintenant ?', free: 'Ce qui t’a décidé…', freeOnly: true,
      options: [
        { k: 'declic', l: 'Un déclic récent', d: 'un déclic, une prise de conscience récente', kw: ['declic', 'conscience', 'miroir', 'reveil'] },
        { k: 'date', l: 'Un objectif avec une date', d: 'un événement à venir : mariage, vacances, compétition', kw: ['mariage', 'marie', 'ete', 'vacances', 'compet', 'date', 'juin', 'juillet', 'aout'] },
        { k: 'sante', l: 'Ma santé', d: 'raison de santé, douleur, médecin, forme', kw: ['sante', 'medecin', 'douleur', 'forme', 'dos'] },
        { k: 'stagne', l: 'Marre de stagner', d: 'en a assez de ne pas progresser', kw: ['stagn', 'progress', 'plateau'] },
      ],
    });
    L.pourquoi = withText(q8);
    end('qualifie', () => outcomeQualified(L));
  }
  run();
})();
