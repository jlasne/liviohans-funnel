/* Prototype "Maxime t'appelle" : funnel conversationnel de démo pour Livio. */
(() => {
  const $ = (s) => document.querySelector(s);
  const app = $('#app'), thread = $('#thread'), chips = $('#chips');
  const input = $('#input'), send = $('#send'), form = $('#form');
  const stage = $('#stage'), loopVid = $('#loopVid');
  // Deux lecteurs qui alternent : le clip suivant se charge en coulisse, puis fondu enchaîné
  const talkEls = [$('#talkVid'), $('#talkVid2')];
  let talkVid = talkEls[0];
  const statusEl = $('#status');
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const lead = { prenom: 'Livio' };

  /* ---------- Son ---------- */
  // Tous les sons sont synthétisés : aucun fichier à charger.
  const V = '?v=3'; // à changer à chaque nouvelle vidéo, pour forcer le rechargement
  const INTRO = 'intro';
  const OUI = 'oui';
  const RACCROCHE = 'raccroche';
  const HANG_CLIP = () => RACCROCHE || 'non';
  let audioCtx = null;
  try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
  function tone(freq, start, dur, vol = 0.1, type = 'sine') {
    if (!audioCtx) return;
    const t = audioCtx.currentTime + start;
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  // Note "marimba" : fondamentale + harmonique, décroissance rapide
  const mallet = (f, s, v = 0.12) => { tone(f, s, 0.5, v); tone(f * 4, s, 0.12, v * 0.25); };
  const sfx = {
    blip: (out) => tone(out ? 880 : 620, 0, 0.14, 0.07),
    ring() { [659, 784, 988, 784, 659, 784, 988, 1319].forEach((f, i) => mallet(f, i * 0.13)); },
    connect() { tone(523, 0, 0.18, 0.12); tone(784, 0.12, 0.3, 0.12); tone(1047, 0.24, 0.35, 0.06); },
    whoosh() { tone(420, 0, 0.25, 0.04, 'triangle'); tone(300, 0.05, 0.25, 0.03, 'triangle'); },
    hangup() { [988, 784, 587].forEach((f, i) => tone(f, i * 0.16, 0.22, 0.11)); },
  };
  const blip = (out) => sfx.blip(out);

  // Sonnerie : fichier audio (joue même téléphone en silencieux), lancée dès que le navigateur l'autorise
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  const ringAudio = new Audio('videos/ring.m4a' + V);
  ringAudio.loop = true; ringAudio.preload = 'auto';
  let ringStopped = false, vibIv = null;
  function startRing() {
    if (ringStopped) return Promise.resolve(false);
    if (audioCtx) audioCtx.resume().catch(() => {});
    if (navigator.vibrate && !vibIv) { const v = () => navigator.vibrate([400, 200, 400]); v(); vibIv = setInterval(v, 2600); }
    if (!ringAudio.paused) return Promise.resolve(true);
    return ringAudio.play().then(() => true).catch(() => false);
  }
  function stopRing() {
    ringStopped = true; clearInterval(vibIv); vibIv = null;
    if (navigator.vibrate) navigator.vibrate(0);
    // petit fondu pour couper la sonnerie proprement
    const v0 = ringAudio.volume; let k = 0;
    const iv = setInterval(() => { k++; ringAudio.volume = Math.max(0, v0 * (1 - k / 5)); if (k >= 5) { clearInterval(iv); ringAudio.pause(); } }, 30);
  }
  // Écran verrouillé : si le son démarre tout seul, on passe direct à l'appel ; sinon une notification à toucher
  const lock = $('#lockscreen');
  const openLock = () => { if (!lock.classList.contains('gone')) { lock.classList.add('gone'); setTimeout(() => lock.remove(), 700); } };
  (() => {
    const d = new Date();
    $('#lsTime').textContent = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    $('#lsDate').textContent = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    startRing().then((ok) => { if (ok) openLock(); else lock.classList.add('ready'); });
    lock.addEventListener('click', () => { startRing(); haptic(20); openLock(); });
  })();
  document.addEventListener('pointerdown', () => startRing(), { once: true, capture: true });

  /* ---------- Chrono d'appel ---------- */
  let t0 = 0;
  const fmt = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  setInterval(() => {
    if (!t0) return;
    const s = Math.floor((Date.now() - t0) / 1000);
    $('#timer').textContent = fmt(s); $('#stageTimer').textContent = fmt(s);
  }, 500);

  /* ---------- Bulles ---------- */
  const now = () => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const TICKS = '<svg class="ticks" viewBox="0 0 16 11"><path d="M11.07.65l-6.6 7.3L1.9 5.3.5 6.7l4 4L12.5 2.1zM15.5 2.1l-1.4-1.4-6.6 7.3-.6-.6-1.4 1.4 2 2z"/></svg>';
  let lastSide = null;
  const EMO = /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*/gu;
  const EMO_ANIM = { '👋': 'wave', '🔥': 'flame', '😏': 'tilt', '😬': 'shake', '👀': 'look', '✅': 'pop', '💪': 'flex', '🙌': 'flex', '🤝': 'shake', '😎': 'pop', '👇': 'point', '🤔': 'tilt', '😅': 'shake', '🧠': 'pop', '📞': 'ring', '📵': 'shake', '🙂': 'pop' };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function rich(text) {
    let out = '', i = 0, k = 0;
    for (const m of text.matchAll(EMO)) {
      out += esc(text.slice(i, m.index));
      const e = m[0], a = EMO_ANIM[e.replace('\uFE0F', '')] || 'pop';
      out += `<span class="emo e-${a}" style="animation-delay:${0.25 + k++ * 0.12}s">${e}</span>`;
      i = m.index + e.length;
    }
    return out + esc(text.slice(i));
  }
  const onlyEmoji = (t) => t.replace(EMO, '').trim() === '' && t.trim() !== '';
  function bubble(text, side) {
    const el = document.createElement('div');
    const big = onlyEmoji(text);
    el.className = 'msg ' + side + (big ? ' big' : '') + (lastSide && lastSide !== side ? ' gap' : '');
    el.innerHTML = `<span class="txt">${rich(text)}</span><span class="meta">${now()}${side === 'out' ? TICKS : ''}</span>`;
    thread.appendChild(el); lastSide = side; scroll(); blip(side === 'out');
    return el;
  }
  // Réaction de Maxime sur un message du prospect
  async function react(el, emoji, delay = 500) {
    if (!el) return;
    await sleep(delay);
    const r = document.createElement('span');
    r.className = 'reaction'; r.textContent = emoji;
    el.appendChild(r); el.classList.add('has-reaction'); tone(1200, 0, 0.08, 0.05); scroll();
  }
  let lastOut = null;
  const haptic = (ms = 12) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
  function scroll() { requestAnimationFrame(() => (thread.scrollTop = thread.scrollHeight)); }
  function markRead() { thread.querySelectorAll('.ticks:not(.read)').forEach((t) => t.classList.add('read')); }

  async function say(text, extraPause = 0) {
    markRead();
    await sleep(220 + extraPause);
    const typing = document.createElement('div');
    typing.className = 'typing-bubble'; typing.innerHTML = '<i></i><i></i><i></i>';
    thread.appendChild(typing); scroll();
    statusEl.textContent = 'écrit…'; statusEl.classList.add('typing');
    await sleep(Math.min(420 + text.length * 15, 1500));
    typing.remove(); statusEl.textContent = 'en ligne'; statusEl.classList.remove('typing');
    return bubble(text, 'in');
  }
  async function says(...lines) { for (const l of lines) await say(l); }

  function insight(text) {
    const el = document.createElement('div');
    el.className = 'insight'; el.innerHTML = rich(text); tone(1568, 0, 0.12, 0.04);
    thread.appendChild(el); scroll();
  }

  /* ---------- Réponses du prospect ---------- */
  // Réponse libre, avec des suggestions en un tap pour éviter le clavier
  function askText(placeholder = 'Écris ta réponse…', type = 'text', suggestions = []) {
    return new Promise((resolve) => {
      input.type = type; input.placeholder = placeholder;
      input.disabled = false; input.value = ''; $('.composer').classList.add('live'); updSend();
      const finish = (v) => {
        chips.innerHTML = ''; input.value = ''; input.disabled = true; input.placeholder = 'Message'; updSend(); input.blur();
        $('.composer').classList.remove('live');
        form.onsubmit = (ev) => ev.preventDefault();
        haptic(); lastOut = bubble(v, 'out'); resolve(v);
      };
      chips.innerHTML = '';
      if (suggestions.length) {
        suggestions.forEach((s, i) => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'chip soft'; b.innerHTML = rich(s); b.style.animationDelay = i * 60 + 'ms';
          b.onclick = () => finish(s);
          chips.appendChild(b);
        });
      } else setTimeout(() => input.focus({ preventScroll: true }), 80);
      form.onsubmit = (e) => { e.preventDefault(); const v = input.value.trim(); if (v) finish(v); };
      scroll();
    });
  }
  function updSend() { send.disabled = input.disabled || !input.value.trim(); send.classList.toggle('ready', !send.disabled); }
  input.addEventListener('input', updSend);
  function choose(options) {
    return new Promise((resolve) => {
      chips.innerHTML = '';
      options.forEach((o, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'chip' + (o.primary ? ' primary' : '') + (o.ghost ? ' ghost' : '');
        b.innerHTML = rich(o.label); b.style.animationDelay = i * 70 + 'ms';
        b.onclick = () => { haptic(); chips.innerHTML = ''; lastOut = bubble(o.label, 'out'); resolve(o.value); };
        chips.appendChild(b);
      });
      scroll();
    });
  }

  /* ---------- Décision (simulation du modèle Jev : choix forcé parmi des branches) ---------- */
  function decide(answer, branches, fallback) {
    const t = answer.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    let best = fallback, score = 0;
    for (const [key, words] of Object.entries(branches)) {
      const s = words.reduce((n, w) => n + (t.includes(w) ? 1 : 0), 0);
      if (s > score) { score = s; best = key; }
    }
    return best;
  }
  const WORDS = { dizaine: 10, quinzaine: 15, vingtaine: 20, trentaine: 30, quarantaine: 40, cinquantaine: 50, centaine: 100, zero: 0, aucun: 0, personne: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, quinze: 15, vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60, cent: 100 };
  function parseNum(text) {
    let t = text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const range = t.match(/(\d+)\s*(?:-|a|à|ou)\s*(\d+)/);
    if (range) return Math.round((+range[1] + +range[2]) / 2);
    const d = t.match(/\d+/);
    if (d) return +d[0];
    const found = Object.entries(WORDS).filter(([w]) => new RegExp('\\b' + w + '\\b').test(t)).map(([, n]) => n);
    return found.length ? Math.max(...found) : null;
  }

  /* ---------- IA : compréhension des réponses libres (DeepSeek, avec repli sur les mots-clés) ---------- */
  async function askAI(payload) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3500);
    try {
      const r = await fetch('/api/decide', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctrl.signal });
      return r.ok ? await r.json() : null;
    } catch (e) { return null; } finally { clearTimeout(t); }
  }
  // Affiche "écrit…" pendant que l'IA réfléchit
  async function thinking(promise) {
    statusEl.textContent = 'écrit…'; statusEl.classList.add('typing');
    const typing = document.createElement('div');
    typing.className = 'typing-bubble'; typing.innerHTML = '<i></i><i></i><i></i>';
    await sleep(250); thread.appendChild(typing); scroll();
    try { return await promise; } finally { typing.remove(); statusEl.textContent = 'en ligne'; statusEl.classList.remove('typing'); }
  }
  // Filet de sécurité si l'IA ne répond pas : repère le charabia, les insultes et les "je sais pas"
  function localVerdict(text) {
    const s = text.trim(), t = s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const letters = t.replace(/[^a-z]/g, '');
    if (/(sais pas|aucune idee|jsp|chais pas|j'?en sais rien|je sais plus|sais rien)/.test(t)) return 'inconnu';
    if (/\b(connard|conne?|fdp|ta gueule|nique|pute|merde|batard|encule|abruti|debile|idiot)\b/.test(t)) return 'troll';
    if (!letters.length && !/\d/.test(s)) return 'horssujet';
    if (/(.)\1{4,}/.test(t)) return 'horssujet';
    if (letters.length >= 5 && !/[aeiouy]/.test(letters)) return 'horssujet';
    if (/^(test|azerty|qwerty|lol|mdr|ptdr|xd|ok|oui|non|bof|\?+|\.+)$/.test(t)) return 'horssujet';
    return 'ok';
  }
  async function understand(cfg, answer) {
    if (cfg.kind === 'number') {
      const local = parseNum(answer), lv = localVerdict(answer);
      if (local !== null && lv === 'ok') return { verdict: 'ok', value: local };
      const r = await thinking(askAI({ kind: 'number', question: cfg.q, answer }));
      if (r && r.verdict) return { verdict: r.verdict === 'ok' && r.number === null ? 'horssujet' : r.verdict, value: r.number };
      return { verdict: local !== null ? 'ok' : lv === 'ok' ? 'horssujet' : lv, value: local };
    }
    const r = await thinking(askAI({ kind: 'choice', question: cfg.q, answer, options: cfg.options }));
    if (r && r.choice) {
      if (['horssujet', 'troll', 'inconnu'].includes(r.choice)) return { verdict: r.choice, value: 'autre' };
      return { verdict: 'ok', value: r.choice };
    }
    const lv = localVerdict(answer);
    if (lv !== 'ok') return { verdict: lv, value: 'autre' };
    return { verdict: 'ok', value: decide(answer, cfg.keywords, 'autre') };
  }
  // Pose une question ouverte et gère les réponses absurdes : relance avec humour, puis boutons seuls
  let trollClipDone = false;
  async function askSmart(cfg) {
    let tries = 0;
    for (;;) {
      const txt = await askText(cfg.placeholder, 'text', cfg.suggestions.map((s) => s.label));
      const chip = cfg.suggestions.find((s) => s.label === txt);
      if (chip) return { value: chip.value, text: txt };
      const v = await understand(cfg, txt);
      if (v.verdict === 'ok') return { value: v.value, text: txt };
      if (v.verdict === 'inconnu') return { value: cfg.kind === 'number' ? null : 'autre', text: txt, unknown: true };
      lead.offtopic = (lead.offtopic || 0) + 1;
      tries++;
      if (v.verdict === 'troll') {
        react(lastOut, '🙃', 300);
        if (!trollClipDone) { trollClipDone = true; await sleep(900); await playClip('non'); }
        else await say('Mauvaise réponse 😏');
      } else {
        react(lastOut, '🤨', 300);
      }
      if (tries === 1) {
        await say(v.verdict === 'troll' ? 'Allez, sérieux 😏 Réponds-moi vraiment.' : "Haha j'ai rien compris 😅 Tu veux dire plutôt…");
        continue;
      }
      await say('Je te simplifie la tâche, choisis juste 👇');
      const value = await choose(cfg.suggestions);
      return { value, text: '' };
    }
  }

  /* ---------- Vidéo : plein écran <-> réduite ---------- */
  let pipCorner = { x: 'right', y: 'top' };
  function pipPos() {
    const big = stage.classList.contains('big');
    const W = app.clientWidth, H = app.clientHeight, w = big ? 150 : 88, h = big ? 266 : 156, m = 10;
    const top = $('.chat-head').offsetTop + 8;
    const bottom = H - $('.composer').offsetHeight - h - m;
    return { left: pipCorner.x === 'right' ? W - w - m : m, top: pipCorner.y === 'top' ? top : Math.max(top, bottom) };
  }
  function toPip() {
    const p = pipPos();
    stage.classList.add('pip');
    stage.style.left = p.left + 'px'; stage.style.top = p.top + 'px';
  }
  function toFull() {
    stage.classList.remove('pip');
    stage.style.left = '0px'; stage.style.top = '0px';
  }
  function askTap() {
    return new Promise((r) => {
      const btn = $('#tapPlay'); btn.classList.remove('hidden');
      if (stage.classList.contains('pip')) toFull();
      btn.onclick = () => { btn.classList.add('hidden'); talkVid.play().catch(() => {}); r(); };
    });
  }
  // Attend la fin du clip. Si la lecture bloque 3 s, propose un tap ; au-delà, on continue.
  function waitEnd() {
    return new Promise((resolve) => {
      let last = -1, still = 0, asked = false;
      const done = () => { clearInterval(iv); talkVid.onended = null; resolve(); };
      talkVid.onended = done;
      const iv = setInterval(() => {
        if (talkVid.ended) return done();
        if (talkVid.currentTime === last) still++; else { still = 0; asked = false; $('#tapPlay').classList.add('hidden'); }
        last = talkVid.currentTime;
        if (still === 6 && !asked) { asked = true; askTap(); }
        if (still >= 30) done();
      }, 500);
    });
  }
  const urlOf = (name) => `videos/${name}.mp4${V}`;
  const idleEl = () => talkEls.find((e) => e !== talkVid);
  // Charge un clip à l'avance dans le lecteur libre
  function preload(name) {
    const el = idleEl();
    if (el && !el.src.endsWith(urlOf(name))) { el.src = urlOf(name); el.load(); }
  }
  function show(el) {
    const prev = talkVid;
    talkVid = el;
    el.classList.add('on');
    if (prev !== el) {
      prev.classList.remove('on'); prev.classList.add('prev');
      setTimeout(() => { prev.classList.remove('prev'); if (prev !== talkVid) prev.pause(); }, 500);
    }
  }
  async function startTalk(name, alreadyStarted = false, keep = false) {
    const url = urlOf(name);
    stage.classList.add('talking');
    if (!(alreadyStarted && talkVid.src.endsWith(url))) {
      const el = idleEl();
      if (!el.src.endsWith(url)) el.src = url;
      try { el.currentTime = 0; } catch (e) {}
      el.muted = false;
      try { await el.play(); show(el); }
      catch (e) { show(el); await askTap(); }
    } else if (talkVid.paused) {
      try { await talkVid.play(); } catch (e) { await askTap(); }
    }
    await waitEnd();
    if (!keep) stage.classList.remove('talking');
  }
  // Attend que l'image bouge vraiment (au plus 2,5 s)
  function firstFrame(el) {
    return new Promise((r) => {
      const t0 = Date.now();
      const iv = setInterval(() => { if (el.currentTime > 0.05 || Date.now() - t0 > 2500) { clearInterval(iv); r(); } }, 50);
    });
  }
  let talkChain = Promise.resolve();
  const exclusive = (fn) => (talkChain = talkChain.then(fn, fn));
  const playClip = (name) => exclusive(() => playClipNow(name));
  const LEAD = { close: 1500, objection: 1200, non: 650 };
  async function playClipNow(name) {
    chips.innerHTML = '';
    input.blur();
    stage.classList.add('soft');
    sfx.whoosh(); toFull();
    await sleep(LEAD[name] || 900);
    stage.classList.remove('soft');
    await startTalk(name);
    await sleep(150);
    sfx.whoosh(); toPip();
    await sleep(650);
  }

  // Message vocal : la vidéo réduite parle, une bulle vocale s'affiche dans le chat
  const PLAY_ICON = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z"/></svg>';
  const PAUSE_ICON = '<svg viewBox="0 0 24 24"><rect x="6.5" y="5" width="4" height="14" rx="1.5"/><rect x="13.5" y="5" width="4" height="14" rx="1.5"/></svg>';
  const MIC_ICON = '<svg viewBox="0 0 24 24"><path d="M12 15a3.5 3.5 0 003.5-3.5v-6a3.5 3.5 0 10-7 0v6A3.5 3.5 0 0012 15zm6-3.5a1 1 0 112 0 8 8 0 01-7 7.94V21a1 1 0 11-2 0v-1.56A8 8 0 014 11.5a1 1 0 112 0 6 6 0 0012 0z"/></svg>';
  async function peaks(name, n = 34) {
    // Forme d'onde réelle, calculée à partir du son du clip
    try {
      const buf = await (await fetch(`videos/${name}.mp4${V}`)).arrayBuffer();
      const audio = await audioCtx.decodeAudioData(buf);
      const d = audio.getChannelData(0), size = Math.floor(d.length / n), out = [];
      for (let i = 0; i < n; i++) {
        let s = 0; for (let k = i * size; k < (i + 1) * size; k += 64) s += d[k] * d[k];
        out.push(Math.sqrt(s / (size / 64)));
      }
      const max = Math.max(...out) || 1;
      return { bars: out.map((v) => 0.12 + 0.88 * Math.pow(v / max, 0.7)), dur: audio.duration };
    } catch (e) {
      return { bars: Array.from({ length: n }, (_, i) => 0.25 + 0.6 * Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.4))), dur: 0 };
    }
  }
  const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  async function voiceNote(name) {
    markRead();
    await sleep(300);
    statusEl.textContent = 'enregistre un vocal…'; statusEl.classList.add('typing');
    const rec = document.createElement('div');
    rec.className = 'typing-bubble rec'; rec.innerHTML = `<span class="rec-dot"></span><span class="rec-txt">Enregistrement…</span>`;
    thread.appendChild(rec); scroll();
    const [wf] = await Promise.all([peaks(name), sleep(1800)]);
    rec.remove(); statusEl.textContent = 'en ligne'; statusEl.classList.remove('typing');
    const el = document.createElement('div');
    el.className = 'msg in voice' + (lastSide && lastSide !== 'in' ? ' gap' : '');
    el.innerHTML = `<button class="v-play" aria-label="Lecture">${PLAY_ICON}</button>
      <div class="v-body"><div class="v-wave">${wf.bars.map((h) => `<b style="--h:${h.toFixed(2)}"></b>`).join('')}<span class="v-head"></span></div>
      <div class="v-meta"><span class="v-dur">${wf.dur ? mmss(wf.dur) : ''}</span><span>${now()}</span></div></div>
      <div class="v-av"><img src="img/pp.jpg" alt=""><span class="v-mic">${MIC_ICON}</span></div>`;
    thread.appendChild(el); lastSide = 'in'; scroll(); blip(false);
    const bars = el.querySelectorAll('.v-wave b'), head = el.querySelector('.v-head'), dur = el.querySelector('.v-dur'), btn = el.querySelector('.v-play');
    const upd = () => {
      const d = talkVid.duration || wf.dur || 1, c = talkVid.currentTime || 0, p = Math.min(1, c / d);
      const k = Math.floor(p * bars.length);
      bars.forEach((b, i) => { b.classList.toggle('on', i < k); b.classList.toggle('now', i === k); });
      head.style.left = p * 100 + '%';
      dur.textContent = mmss(c);
    };
    const run = async () => {
      el.classList.add('playing'); btn.innerHTML = PAUSE_ICON;
      talkVid.ontimeupdate = upd;
      await startTalk(name);
      talkVid.ontimeupdate = null;
      el.classList.remove('playing'); el.classList.add('played'); btn.innerHTML = PLAY_ICON;
      bars.forEach((b) => { b.classList.add('on'); b.classList.remove('now'); });
      head.style.left = '100%'; dur.textContent = mmss(talkVid.duration || wf.dur);
    };
    btn.onclick = () => { if (!stage.classList.contains('talking')) exclusive(run); };
    await sleep(350);
    await exclusive(run);
  }

  // Déplacer la vidéo réduite (accroche au coin le plus proche)
  let drag = null, pinching = false;
  stage.addEventListener('pointerdown', (e) => {
    if (!stage.classList.contains('pip') || pinching) return;
    drag = { x: e.clientX, y: e.clientY, l: stage.offsetLeft, t: stage.offsetTop };
    stage.classList.add('dragging'); stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    stage.style.left = drag.l + e.clientX - drag.x + 'px';
    stage.style.top = drag.t + e.clientY - drag.y + 'px';
  });
  stage.addEventListener('pointerup', (e) => {
    if (!drag) return;
    const moved = Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 8;
    drag = null; stage.classList.remove('dragging');
    if (!moved) { stage.classList.toggle('big'); toPip(); return; }
    pipCorner = {
      x: stage.offsetLeft + 44 > app.clientWidth / 2 ? 'right' : 'left',
      y: stage.offsetTop + 78 > app.clientHeight / 2 ? 'bottom' : 'top',
    };
    $('.head-actions').style.marginRight = pipCorner.x === 'right' && pipCorner.y === 'top' ? '96px' : '0';
    toPip();
  });
  window.addEventListener('resize', () => stage.classList.contains('pip') && toPip());
  (() => {
    const pts = new Map(); let d0 = 0;
    const dist = () => { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    const zoom = (k) => {
      if (k > 1.12 && !stage.classList.contains('big')) { stage.classList.add('big'); toPip(); haptic(); }
      if (k < 0.89 && stage.classList.contains('big')) { stage.classList.remove('big'); toPip(); haptic(); }
    };
    stage.addEventListener('pointerdown', (e) => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && stage.classList.contains('pip')) { pinching = true; drag = null; stage.classList.remove('dragging'); d0 = dist(); }
    }, true);
    stage.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && d0) { zoom(dist() / d0); }
    }, true);
    const up = (e) => { pts.delete(e.pointerId); if (pts.size === 0) pinching = false; if (pts.size < 2) { if (d0) { d0 = 0; drag = null; stage.classList.remove('dragging'); toPip(); } } };
    stage.addEventListener('pointerup', up, true); stage.addEventListener('pointercancel', up, true);
    // Safari : geste natif à deux doigts, sans zoomer la page
    stage.addEventListener('gesturestart', (e) => e.preventDefault());
    stage.addEventListener('gesturechange', (e) => { e.preventDefault(); if (stage.classList.contains('pip')) zoom(e.scale); });
    document.addEventListener('gesturestart', (e) => e.preventDefault());
  })();

  /* ---------- Confettis ---------- */
  function confetti() {
    const c = $('#confetti'), ctx = c.getContext('2d');
    c.width = app.clientWidth; c.height = app.clientHeight;
    const colors = ['#25d366', '#128c7e', '#ffd60a', '#ff6b6b', '#53bdeb', '#ffffff'];
    const ps = Array.from({ length: 160 }, () => ({
      x: c.width / 2, y: c.height * 0.45, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 15 - 4,
      s: Math.random() * 7 + 4, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: colors[(Math.random() * colors.length) | 0],
    }));
    let f = 0;
    (function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      ps.forEach((p) => {
        p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
      });
      if (++f < 200) requestAnimationFrame(tick); else ctx.clearRect(0, 0, c.width, c.height);
    })();
  }

  /* ---------- Fiche prospect ---------- */
  function leadCard() {
    const rows = [
      ['Prénom', lead.prenom],
      ['Email', lead.email],
      ['DM par semaine', lead.dm ?? 'non précisé'],
      ['Blocage principal', lead.blocage],
      ['Ressenti', lead.ressenti],
    ];
    if (lead.offtopic) rows.push(['Réponses hors sujet', String(lead.offtopic)]);
    const serious = (lead.offtopic || 0) < 2;
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `<div class="card-head"><b>Nouveau prospect</b><span class="badge">${serious ? 'Qualifié ✅' : 'À vérifier ⚠️'}</span></div>` +
      rows.map(([k, v]) => `<div class="card-row"><span>${k}</span><span></span></div>`).join('');
    el.querySelectorAll('.card-row span:last-child').forEach((s, i) => (s.textContent = rows[i][1]));
    el.querySelectorAll('.card-row').forEach((r, i) => (r.style.animationDelay = 0.25 + i * 0.12 + 's'));
    thread.appendChild(el); scroll(); blip(false);
  }

  /* ---------- Email ---------- */
  const DOMAIN_FIX = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmal.com': 'gmail.com', 'gmail.fr': 'gmail.com', 'gamil.com': 'gmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'hotmal.fr': 'hotmail.fr', 'hotmial.fr': 'hotmail.fr', 'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com', 'yahoo.con': 'yahoo.com', 'yaho.fr': 'yahoo.fr', 'icloud.con': 'icloud.com' };
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  async function askEmail() {
    const RETRY = ['Hmm, ça ressemble pas à un mail 😅 Réessaie ?', 'Il me faut juste ton mail pour le récap. Exemple : prenom@gmail.com', 'Promis, zéro spam 🙏 Juste le récap.'];
    for (let n = 0; ; n++) {
      const raw = await askText('ton@email.com', 'email');
      const m = raw.match(/[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}/i);
      let email = (m ? m[0] : raw).trim().toLowerCase().replace(/\s+/g, '').replace(/[.,;!]+$/, '');
      const [user, dom] = email.split('@');
      if (dom && DOMAIN_FIX[dom]) {
        const fixed = `${user}@${DOMAIN_FIX[dom]}`;
        await say(`Tu voulais dire ${fixed} ?`);
        const yes = await choose([{ label: 'Oui 👍', value: true }, { label: 'Non, je corrige', value: false }]);
        if (yes) return fixed;
        continue;
      }
      if (EMAIL_RE.test(email)) return email;
      const lv = localVerdict(raw);
      if (lv === 'troll') { react(lastOut, '🙃', 300); lead.offtopic = (lead.offtopic || 0) + 1; }
      await say(RETRY[Math.min(n, RETRY.length - 1)]);
    }
  }

  /* ---------- Réservation ---------- */
  const CAL_URL = 'https://cal.com/jeremy-lasne/app-partnership-call';
  let sheetDone = null;
  function calUrl(embed) {
    const u = new URL(CAL_URL);
    if (embed) u.searchParams.set('embed', 'true');
    u.searchParams.set('name', lead.prenom);
    if (lead.email) u.searchParams.set('email', lead.email);
    return u.toString();
  }
  function closeSheet(result) {
    $('#sheet').classList.remove('open'); $('#sheetBg').classList.remove('open');
    if (sheetDone) { const r = sheetDone; sheetDone = null; r(result); }
  }
  function openBooking() {
    const f = $('#calFrame');
    if (!f.src) { f.onload = () => $('#sheet').classList.add('loaded'); f.src = calUrl(true); }
    $('#sheetOpen').href = calUrl(false);
    $('#sheet').classList.add('open'); $('#sheetBg').classList.add('open'); haptic(15);
    return new Promise((r) => (sheetDone = r));
  }
  $('#sheetClose').onclick = () => closeSheet('closed');
  $('#sheetBg').onclick = () => closeSheet('closed');
  // cal.com prévient la page quand la réservation est confirmée
  window.addEventListener('message', (e) => {
    try { if (!/(^|\.)cal\.com$/.test(new URL(e.origin).hostname)) return; } catch (err) { return; }
    const s = typeof e.data === 'string' ? e.data : JSON.stringify(e.data || '');
    if (/booking_?successful|bookingSuccessful|booking-successful/i.test(s)) setTimeout(() => closeSheet('booked'), 1200);
  });
  function bookingCard() {
    const el = document.createElement('div');
    el.className = 'book';
    el.innerHTML = `<div class="book-ico"><svg viewBox="0 0 24 24"><path d="M7 2a1 1 0 011 1v1h8V3a1 1 0 112 0v1h1a3 3 0 013 3v12a3 3 0 01-3 3H5a3 3 0 01-3-3V7a3 3 0 013-3h1V3a1 1 0 011-1zm13 8H4v9a1 1 0 001 1h14a1 1 0 001-1v-9zM8 13a1 1 0 110 2 1 1 0 010-2zm4 0a1 1 0 110 2 1 1 0 010-2zm4 0a1 1 0 110 2 1 1 0 010-2z"/></svg></div><div class="book-txt"><b>Appel avec Maxime</b><span>On met en place ton funnel</span></div><button class="book-btn">Choisir mon créneau</button>`;
    thread.appendChild(el); scroll(); blip(false);
    return new Promise((r) => (el.querySelector('.book-btn').onclick = () => r()));
  }
  async function booking() {
    await bookingCard();
    for (;;) {
      const res = await openBooking();
      if (res === 'booked') {
        lead.booked = true;
        confetti(); sfx.connect();
        await says("C'est calé ✅", 'Je t\'envoie la confirmation par mail.', 'À très vite Livio 🤝');
        return;
      }
      await say('Pas de stress, le lien reste là 👇');
      const again = await choose([{ label: 'Réserver mon créneau', value: true, primary: true }, { label: 'Plus tard', value: false, ghost: true }]);
      if (!again) { await says('Ok ! Je te renvoie le lien par mail 😉', "Merci pour l'appel, à très vite 🙌"); return; }
    }
  }

  /* ---------- Progression ---------- */
  const STEPS = 6;
  function progress(n) { $('#progress i').style.width = Math.round((n / STEPS) * 100) + '%'; }

  /* ---------- Carte chiffrée animée ---------- */
  async function statCard(value, unit, label, sub) {
    const el = document.createElement('div');
    el.className = 'stat';
    el.innerHTML = `<div class="stat-num"><span class="n">0</span><small>${unit}</small></div><div class="stat-lbl">${esc(label)}</div><div class="stat-bar"><i></i></div><div class="stat-sub">${esc(sub)}</div>`;
    thread.appendChild(el); scroll(); blip(false);
    const n = el.querySelector('.n'), t0s = performance.now(), D = 1100;
    await new Promise((res) => {
      (function f(t) {
        const p = Math.min(1, (t - t0s) / D), e = 1 - Math.pow(1 - p, 3);
        n.textContent = (value * e).toFixed(value % 1 ? 1 : 0).replace('.', ',');
        if (p < 1) requestAnimationFrame(f); else res();
      })(t0s);
    });
    el.querySelector('.stat-bar i').style.width = Math.min(100, (value / 40) * 100) + '%';
    tone(1047, 0, 0.15, 0.06);
    await sleep(500);
  }

  /* ---------- Le parcours ---------- */
  async function conversation() {
    const day = document.createElement('div');
    day.className = 'day'; day.textContent = "Aujourd'hui"; thread.appendChild(day);

    await say('Yo Livio 👋');
    await says("Là, t'es dans la peau d'un de tes futurs prospects 😏", '4 questions, 2 minutes. Réponds avec tes mots ou en un tap 👇');

    // Q1 : volume de DM
    progress(1);
    await say('Tu reçois combien de DM de gens intéressés par ton coaching, par semaine ?');
    const r1 = await askSmart({
      kind: 'number', q: 'Combien de DM de personnes intéressées par le coaching reçois-tu par semaine ?', placeholder: 'Ou écris ton chiffre…',
      suggestions: [{ label: 'Moins de 10', value: 5 }, { label: '10 à 30', value: 20 }, { label: '30 à 50', value: 40 }, { label: 'Plus de 50', value: 60 }],
    });
    let dm = r1.value;
    if (dm !== null && dm > 500) { await say(`${dm} DM par semaine ?! 😳 Respect. Je pars sur 500 pour le calcul.`); dm = 500; }
    lead.dm = dm;
    if (r1.unknown) await say('Pas évident à chiffrer, je comprends. Je pars sur 30.');
    if (!r1.unknown && dm !== null) react(lastOut, dm >= 20 ? '😮' : '👍');
    if (dm === 0) {
      await say("Alors le funnel va surtout t'aider à en générer plus 😄");
    } else {
      await voiceNote('calcul');
      const d = dm ?? 30, h = Math.round(d * 10 / 6) / 10;
      await statCard(h, 'h', `perdues chaque semaine à trier ${d} DM à la main`, `Soit ${Math.round(h * 4)} h par mois. Ici, le tri se fait tout seul.`);
    }

    // Q2 : appels sans budget
    progress(2);
    await say('Et sur 10 appels de découverte, combien de personnes ont vraiment le budget ?');
    const r2 = await askSmart({
      kind: 'number', q: 'Sur 10 appels de découverte, combien de personnes ont le budget ?', placeholder: 'Ou écris ton chiffre…',
      suggestions: [{ label: '1 ou 2', value: 2 }, { label: '3 à 5', value: 4 }, { label: '6 ou plus', value: 7 }],
    });
    let ok = r2.value;
    if (ok !== null && ok > 10) { await say('Sur 10 hein 😄 Je compte 10 sur 10.'); ok = 10; }
    if (ok === null || ok <= 5) {
      if (ok !== null) react(lastOut, '😬');
      await says(ok === null ? 'Pas de souci, je note.' : `Donc ${10 - ok} appels sur 10 qui finissent dans le vide.`,
        "C'est pour ça qu'ici, la question du budget arrive AVANT l'appel.",
        'Sous 300 € par mois, le prospect est filtré automatiquement. Tu gardes ton temps pour les bons.');
    } else {
      await says('Solide 💪', 'Le funnel garde ce niveau, sans que tu passes tes soirées en DM.');
    }

    // Q3 : blocage principal (démo de compréhension du langage naturel)
    progress(3);
    await say("Qu'est-ce qui te prend le plus la tête dans ta prospection aujourd'hui ?");
    const r3 = await askSmart({
      kind: 'choice', q: "Qu'est-ce qui te prend le plus la tête dans ta prospection ?", placeholder: 'Ou dis-moi avec tes mots…',
      suggestions: [{ label: 'Le temps passé en DM', value: 'temps' }, { label: 'Des gens pas sérieux', value: 'qualite' }, { label: "Les ghosts après l'appel", value: 'ghost' }, { label: 'Le budget', value: 'budget' }],
      options: {
        temps: 'manque de temps, trop de DM à gérer, prospection chronophage',
        qualite: 'prospects pas sérieux, curieux, pas motivés, mal qualifiés',
        budget: "prospects sans budget, objection prix, problème d'argent",
        ghost: "prospects qui disparaissent, ne répondent plus, ne viennent pas à l'appel",
        closing: "difficulté à closer, convaincre, vendre pendant l'appel",
      },
      keywords: {
        temps: ['temps', 'heure', 'long', 'chronophage', 'repondre', 'dm', 'message', 'journee', 'soir', 'nuit'],
        qualite: ['serieux', 'curieux', 'touriste', 'qualifi', 'motive', 'perdre', 'glandeur', 'pas pret', 'veulent pas'],
        budget: ['budget', 'prix', 'cher', 'argent', 'thune', 'payer', 'moyens', 'tarif'],
        ghost: ['ghost', 'repond plus', 'relance', 'disparai', 'vent', 'lapin', 'no show', 'viennent pas', 'absent', 'nouvelles'],
        closing: ['clos', 'vendre', 'vente', 'convaincre', 'objection', 'signer'],
      },
    });
    const cat = r3.value;
    if (r3.text) react(lastOut, '💯');
    const LABEL = { temps: 'Manque de temps', qualite: 'Prospects peu qualifiés', budget: 'Budget des prospects', ghost: 'Prospects qui disparaissent', closing: 'Closing', autre: 'Autre' };
    lead.blocage = LABEL[cat];
    await sleep(500);
    if (cat !== 'autre') insight(`🧠 Réponse comprise → « ${LABEL[cat]} »`);
    const REPLY = {
      temps: ['Le funnel fait le premier tri à ta place.', 'Tu ouvres seulement les profils qualifiés.'],
      qualite: ['Ici, chaque prospect répond à tes questions avant de te parler.', 'Tu vois sa motivation noir sur blanc avant même de décrocher.'],
      budget: ['La question du budget est posée dans le funnel.', 'Tu appelles seulement ceux qui peuvent investir.'],
      ghost: ["Le prospect s'investit déjà 3 minutes avant l'appel. Il arrive chaud.", 'Et son email est récupéré à chaque fois, pour les relances.'],
      closing: ["Tu arrives à l'appel avec sa fiche complète : frustration, objectif, budget.", 'Le closing devient une formalité.'],
      autre: ['Je note, et je comprends.', "C'est exactement le genre de point qu'on règle ensemble en construisant ton funnel."],
    };
    await says(...REPLY[cat]);

    // Q4 : ressenti + objection en vidéo
    progress(4);
    await say("Pour l'instant, ça te plaît ?");
    const feel = await choose([{ label: 'Grave 🔥', value: 'oui' }, { label: "J'hésite 🤔", value: 'doute' }, { label: 'Pas convaincu 😐', value: 'non' }]);
    lead.ressenti = { oui: 'Emballé 🔥', doute: 'Hésitant 🤔', non: 'Sceptique 😐' }[feel];
    if (feel === 'oui') {
      react(lastOut, '🔥');
      await say('Attends, le meilleur arrive 😏');
    } else {
      await say("Dis-moi ce qui coince 👇");
      const r4 = await askSmart({
        kind: 'choice', q: "Qu'est-ce qui te fait hésiter sur ce funnel ?", placeholder: 'Ou explique-moi…',
        suggestions: [{ label: 'Pas à mon image', value: 'perso' }, { label: 'Mes questions à moi', value: 'questions' }, { label: 'Mon ton, mon style', value: 'ton' }],
        options: { perso: "pas assez personnel, pas à son image, pas authentique, robotique, pas humain", questions: "il pose d'autres questions, son propre questionnaire, ses critères à lui", ton: "son ton, sa façon de parler, son style, ses vidéos, son univers" },
        keywords: { perso: ['image', 'perso', 'authentique', 'robot', 'faux', 'humain', 'moi'], questions: ['question', 'questionnaire', 'critere', 'formulaire'], ton: ['ton', 'style', 'parle', 'video', 'univers', 'vibe'] },
      });
      const o = r4.value;
      await sleep(400);
      insight(`🧠 Objection détectée → « ${{ perso: 'À ton image', questions: 'Tes questions', ton: 'Ton style', autre: 'Hésitation' }[o]} »`);
      preload('objection');
      await say(o === 'autre' ? 'Je comprends 🙏 Écoute ça.' : "Ah, ça c'est la bonne question 👌");
      await say('Je te réponds en vidéo 👇');
      await sleep(1500);
      insight('📹 Maxime passe en vidéo…');
      await sleep(1100);
      await playClip('objection');
      lead.objection = { perso: 'À son image', questions: 'Ses questions', ton: 'Son style', autre: 'Autre' }[o];
      await say("C'est plus clair comme ça ?");
      const clear = await choose([{ label: 'Oui 👍', value: true }, { label: 'Toujours pas', value: false }]);
      await say(clear ? 'Top 🙌' : 'Aucun souci, on en parle de vive voix juste après.');
    }

    // Email (toujours récupéré)
    progress(5);
    await say("Je t'envoie un récap de tout ça. C'est quoi ton mail ?");
    const email = await askEmail();
    lead.email = email;
    react(lastOut, '✅', 300);
    try { localStorage.setItem('lead-demo', JSON.stringify(lead)); } catch (e) {}
    await says('Reçu ✅', 'Au fait 👀 voilà ce que TU recevrais pour chaque prospect :');
    await sleep(600);
    leadCard();
    await sleep(1400);
    await say('Chaque fiche arrive dans ta boîte mail, en temps réel.');

    // Le close
    progress(6);
    preload('close');
    await say('Ok, tu as vu toute la machine 🙌', 600);
    await say('Il me reste une seule question pour toi…');
    await sleep(2200);
    insight('📹 Maxime repasse en vidéo…');
    await sleep(1600);
    await playClip('close');
    preload(OUI || 'non');
    let nonCount = 0, answer;
    for (;;) {
      const opts = [{ label: 'Je prends 🔥', value: 'oui', primary: true }, { label: 'On en parle 📞', value: 'parler' }];
      if (nonCount < 2) opts.push({ label: nonCount ? 'Toujours non' : 'Non', value: 'non', ghost: true });
      answer = await choose(opts);
      if (answer !== 'non') break;
      nonCount++;
      await playClip('non');
      await say(nonCount === 1 ? 'Allez, réfléchis bien 😏' : "Ok ok, message reçu 😄 Mais avoue, t'as kiffé.");
    }
    if (answer === 'oui') {
      confetti(); sfx.connect();
      if (OUI) { await sleep(900); await playClip(OUI); }
      await says('🔥🔥🔥', 'Prochaine étape : on lance la version avec TES vidéos.', 'Choisis ton créneau, on met tout en place ensemble 👇');
    } else {
      await says('Parfait 🤝', 'Choisis ton créneau, on en parle de vive voix 👇');
    }
    finalPhase = true;
    await booking();
    await goodbye();
  }

  // Fin d'appel en douceur : derniers mots, la vidéo s'éteint, le chat s'efface, écran de fin
  let finalPhase = false, ending = false;
  async function goodbye() {
    await sleep(1400);
    insight('📵 Maxime a raccroché');
    await sleep(1100);
    endCall();
  }

  async function endCall() {
    if (ending) return; ending = true;
    const s = Math.floor((Date.now() - t0) / 1000);
    t0 = 0; sfx.hangup(); haptic(40);
    closeSheet('closed'); chips.innerHTML = '';
    stage.classList.add('bye'); $('#chat').classList.add('leaving');
    await sleep(650);
    loopVid.pause(); talkEls.forEach((v) => v.pause());
    stage.classList.add('hidden');
    $('#chat').classList.remove('active');
    renderEnd(s);
    $('#ended').classList.add('active');
  }
  function renderEnd(s) {
    if (s !== undefined) $('#endDuration').textContent = 'Durée : ' + fmt(s);
    $('#ended').classList.toggle('booked', !!lead.booked);
    $('#endMsg').textContent = lead.booked ? 'Ton appel est réservé. À très vite 🤝' : 'Ton créneau t\'attend, ça prend 30 secondes.';
    $('#endRecap').innerHTML = [['DM / semaine', lead.dm ?? '–'], ['Blocage', lead.blocage || '–'], ['Ressenti', lead.ressenti || '–'], ['Appel', lead.booked ? 'Réservé ✅' : 'À réserver']]
      .map(([k, v], i) => `<div style="animation-delay:${0.35 + i * 0.08}s"><span>${k}</span><b>${esc(String(v))}</b></div>`).join('');
  }
  $('#endBook').onclick = async () => {
    const res = await openBooking();
    if (res === 'booked') { lead.booked = true; confetti(); sfx.connect(); renderEnd(); }
  };

  /* ---------- Démarrage ---------- */
  let started = false;
  function startCall(declined) {
    if (started) return; started = true;
    stopRing();
    if (audioCtx) audioCtx.resume();
    sfx.connect(); haptic(30);
    // Les deux lecteurs sont autorisés à jouer du son grâce à ce geste (lecture lancée puis suspendue aussitôt)
    talkEls.forEach((v) => (v.muted = false));
    const first = declined ? HANG_CLIP() : INTRO;
    talkEls[0].src = urlOf(first || 'boucle');
    talkEls[1].src = urlOf('boucle');
    talkEls.forEach((v) => { const pr = v.play(); if (pr) pr.catch(() => {}); v.pause(); });
    loopVid.play().catch(() => {});
    ['calcul', 'objection', 'close', 'non', OUI, RACCROCHE, INTRO].filter(Boolean).forEach((c) => {
      const l = document.createElement('link'); l.rel = 'prefetch'; l.href = `videos/${c}.mp4${V}`; document.head.appendChild(l);
    });
    connect(declined, first);
  }
  async function connect(declined, first) {
    // Écran "Connexion…" posé sur la vidéo, qui se dissipe pendant la seconde de silence du début
    $('#stageConnect .sc-txt').textContent = declined ? 'Tu croyais vraiment ? 😏' : 'Connexion…';
    stage.classList.remove('hidden'); toFull(); stage.classList.add('connecting');
    t0 = Date.now();
    $('#incoming').classList.remove('active');
    $('#chat').classList.add('active');
    await sleep(declined ? 800 : 650);
    let talking = Promise.resolve();
    if (first) { talking = startTalk(first, true, declined && !!INTRO); await firstFrame(talkVid); }
    stage.classList.remove('connecting');
    if (declined && INTRO) setTimeout(() => preload(INTRO), 400);
    else setTimeout(() => preload('calcul'), 400);
    await talking;
    if (declined && INTRO) { await startTalk(INTRO); preload('calcul'); }
    if (!first) await sleep(2500);
    await sleep(150);
    sfx.whoosh(); toPip();
    await sleep(700);
    conversation();
  }

  // Refuser : on ne s'en tire pas comme ça
  $('#decline').onclick = () => startCall(true);

  // Glisser vers le haut pour répondre
  (() => {
    const knob = $('#accept'), track = $('#slider');
    let s = null;
    const max = () => 140;
    const hint = () => {
      const t = $('#declineToast'); t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 1600);
      knob.classList.remove('nudge'); void knob.offsetWidth; knob.classList.add('nudge');
    };
    knob.addEventListener('pointerdown', (e) => {
      s = { y: e.clientY, dy: 0 }; knob.setPointerCapture(e.pointerId); knob.classList.add('held');
    });
    knob.addEventListener('pointermove', (e) => {
      if (!s) return;
      s.dy = Math.max(-max(), Math.min(0, e.clientY - s.y));
      knob.style.transform = `translateY(${s.dy}px)`;
      track.style.setProperty('--p', (-s.dy / max()).toFixed(2));
    });
    const release = () => {
      if (!s) return;
      const done = -s.dy > max() * 0.55, tapped = Math.abs(s.dy) < 6;
      s = null; knob.classList.remove('held');
      if (done) {
        knob.style.transform = `translateY(${-max()}px)`; track.style.setProperty('--p', 1);
        startCall(false);
      } else {
        knob.style.transform = ''; track.style.setProperty('--p', 0);
        if (tapped) startCall(false); // un simple tap lance aussi l'appel
      }
    };
    knob.addEventListener('pointerup', release);
    knob.addEventListener('pointercancel', release);
  })();

  // Raccrocher pendant l'appel : "bien essayé"
  let hangTries = 0;
  $('#hangup').onclick = async () => {
    if (finalPhase) return endCall();
    if (stage.classList.contains('talking')) return;
    haptic(30); sfx.hangup(); hangTries++;
    await playClip(HANG_CLIP());
    if (!RACCROCHE) await say(hangTries > 1 ? 'Encore ? 😏 On finit, promis ça vaut le coup.' : 'Bien essayé 😏 On continue.');
  };

  $('#replay').onclick = () => location.reload();
})();
