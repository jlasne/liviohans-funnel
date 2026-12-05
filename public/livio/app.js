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
  setTimeout(startBubble, 900);

  /* ---------- Compréhension d'un texte libre (Jev, avec repli sur les mots-clés) ---------- */
  async function classify(question, answer, options) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3500);
    try {
      const r = await fetch('/api/jev', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
        body: JSON.stringify({ kind: 'choice', question, answer, options: Object.fromEntries(options.map((o) => [o.k, o.d || o.l])) }),
      });
      if (r.ok) { const j = await r.json(); if (j.choice) return j.choice; }
    } catch (e) {} finally { clearTimeout(t); }
    const s = answer.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const hit = options.find((o) => (o.kw || []).some((w) => s.includes(w)));
    return hit ? hit.k : 'autre';
  }

  /* ---------- Une question à la fois ---------- */
  const SEND = '<svg viewBox="0 0 24 24"><path d="M5 12h12m-5-6 6 6-6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function ask({ ack, title, options, free, freeFirst }) {
    return new Promise((resolve) => {
      const el = document.createElement('div');
      el.className = 'q';
      const opts = `<div class="opts">${options.map((o) => `<button class="opt" data-k="${o.k}"><span class="dot"></span><span>${o.l}${o.s ? `<small>${o.s}</small>` : ''}</span></button>`).join('')}</div>`;
      const field = free ? `<form class="free${freeFirst ? ' first' : ''}"><input type="text" maxlength="300" placeholder="${free}" enterkeyhint="send" aria-label="${free}"><button type="submit" aria-label="Envoyer">${SEND}</button></form>` : '';
      el.innerHTML = `${ack ? `<p class="ack">${ack}</p>` : ''}<h2>${title}</h2>${freeFirst ? field + '<p class="or">ou en un clic</p>' + opts : opts + field}`;
      stage.replaceChildren(el);
      let done = false;
      const finish = async (k, text) => {
        if (done) return; done = true;
        await sleep(text ? 0 : 420);
        el.classList.add('out'); await sleep(330);
        resolve({ k, text });
      };
      el.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
        el.querySelectorAll('.opt').forEach((x) => x.classList.toggle('on', x === b));
        if (navigator.vibrate) navigator.vibrate(8);
        finish(b.dataset.k);
      }));
      if (free) {
        const form = el.querySelector('.free'), input = form.querySelector('input'), btn = form.querySelector('button');
        input.addEventListener('input', () => btn.classList.toggle('ready', input.value.trim().length > 1));
        form.addEventListener('submit', async (e) => {
          e.preventDefault();
          const text = input.value.trim();
          if (text.length < 2 || done) return;
          input.blur();
          const th = document.createElement('p'); th.className = 'thinking'; th.textContent = 'Je lis…';
          form.after(th);
          const [k] = await Promise.all([classify(title, text, options), sleep(700)]);
          el.querySelectorAll('.opt').forEach((x) => x.classList.toggle('on', x.dataset.k === k));
          th.remove();
          finish(k, text);
        });
      }
    });
  }
  const progress = (p) => { bar.style.width = p + '%'; };

  /* ---------- Le parcours (échantillon : les 2 premières questions) ---------- */
  async function run() {
    progress(10);
    const q1 = await ask({
      title: "Qu’est-ce qui t’amène ?",
      free: 'Dis-le avec tes mots…',
      freeFirst: true,
      options: [
        { k: 'physique', l: 'Un corps qui me plaît', s: 'Sans y passer ma vie', d: 'avoir un physique esthétique, perdre du gras, prendre du muscle', kw: ['corps', 'physique', 'muscle', 'gras', 'abdos', 'secher', 'maigrir'] },
        { k: 'reprise', l: 'Reprendre sans me blesser', s: 'Après une pause ou une blessure', d: "reprendre le sport après un arrêt ou une blessure, s'entraîner sans douleur", kw: ['bless', 'reprendre', 'douleur', 'pause', 'arret', 'dos', 'genou', 'epaule'] },
        { k: 'skill', l: 'Débloquer un skill', s: 'Muscle-up, front lever, handstand…', d: 'apprendre une figure de calisthénie : muscle-up, front lever, planche, handstand, traction', kw: ['muscle-up', 'muscle up', 'front', 'planche', 'handstand', 'figure', 'skill', 'traction'] },
        { k: 'mental', l: 'C’est ma tête qui bloque', s: 'Le corps suit, pas la motivation', d: 'problème de motivation, de régularité, de rapport à soi ou à l’entraînement', kw: ['motiv', 'tete', 'mental', 'regul', 'flemme', 'confiance', 'discipline'] },
        { k: 'curieux', l: 'Je découvre, je regarde', d: 'simple curiosité, découvre le contenu', kw: ['curieux', 'decouvr', 'regarde', 'voir'] },
      ],
    });
    answers.objectif = q1;
    $('#intro').classList.add('gone');

    const ACK = {
      physique: 'On veut tous ça. Bonne nouvelle : ça demande moins que tu crois.',
      reprise: 'Ça, je connais. J’ai tout cassé avant de comprendre.',
      skill: 'Les skills, mon petit plaisir.',
      mental: 'Merci de le dire aussi franchement.',
      curieux: 'Prends ton temps.',
      autre: 'Je note, merci.',
    };
    progress(28);
    const q2 = await ask({
      ack: ACK[q1.k],
      title: 'Et aujourd’hui, tu en es où ?',
      free: 'Ou raconte-moi en une phrase…',
      options: [
        { k: 'debut', l: 'Je débute', s: 'Ou presque', d: 'débutant, ne fait pas ou peu de sport', kw: ['debut', 'jamais', 'commence', 'zero'] },
        { k: 'stagne', l: 'Je m’entraîne, mais je stagne', d: 's’entraîne régulièrement mais ne progresse plus', kw: ['stagn', 'plateau', 'progresse plus', 'bloque'] },
        { k: 'pause', l: 'J’ai arrêté, ou je me suis blessé', d: 'a arrêté le sport ou est blessé', kw: ['arret', 'bless', 'pause', 'repris'] },
        { k: 'ok', l: 'Ça roule, je veux aller plus loin', d: 's’entraîne bien et veut passer un cap', kw: ['bien', 'roule', 'plus loin', 'cap'] },
      ],
    });
    answers.niveau = q2;
    progress(46);
    stage.innerHTML = '<div class="q"><p class="ack">Échantillon terminé.</p><h2>La suite arrive après ta validation.</h2></div>';
  }
  run();
})();
