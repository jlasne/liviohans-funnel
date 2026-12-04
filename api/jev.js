// Version Livio : comprend une réponse libre du prospect avec Jev (TypeSafe, via OpenRouter).
// Jev ne rédige rien : il choisit seulement une catégorie parmi celles qu'on lui donne.
// Clé attendue dans les variables d'environnement Vercel : OPENROUTER_API_KEY.
const EXTRA = {
  inconnu: "il dit sérieusement qu'il ne sait pas ou n'a pas d'avis",
  horssujet: 'charabia, réponse sans rapport avec la question, test',
  troll: 'insulte, moquerie, provocation, réponse volontairement absurde',
};
// Accepte la clé sous son nom habituel, ou sous tout nom contenant OPENROUTER ou JEV
const keyName = () => ['OPENROUTER_API_KEY', ...Object.keys(process.env).filter((n) => /OPENROUTER|JEV/i.test(n))].find((n) => process.env[n]);
const keyOf = () => { const n = keyName(); return n ? process.env[n].trim() : ''; };

export default async function handler(req, res) {
  if (req.method === 'GET') return res.json({ ready: !!keyOf(), name: keyName() || null, deepseek: !!process.env.DEEPSEEK_API_KEY });
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = keyOf();
  if (!key) return res.status(503).json({ error: 'no key' });

  const { kind, question, answer, options, buckets } = req.body || {};
  if (typeof answer !== 'string' || !answer.trim() || answer.length > 600) return res.status(400).json({ error: 'bad answer' });
  if (typeof question !== 'string' || question.length > 300) return res.status(400).json({ error: 'bad question' });

  let criteria;
  if (kind === 'number') {
    // Pour un nombre, Jev choisit une tranche ; on renvoie la valeur de la tranche
    if (!Array.isArray(buckets) || !buckets.length || buckets.length > 8) return res.status(400).json({ error: 'bad buckets' });
    criteria = Object.fromEntries(buckets.map((b, i) => ['t' + i, String(b.label).slice(0, 80)]));
  } else {
    if (!options || typeof options !== 'object' || Object.keys(options).length > 8) return res.status(400).json({ error: 'bad options' });
    criteria = Object.fromEntries(Object.entries(options).map(([k, d]) => [k, String(d).slice(0, 160)]));
    criteria.autre = 'réponse sérieuse et liée à la question, mais hors de ces catégories';
  }
  Object.assign(criteria, EXTRA);

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 3000);
  try {
    const r = await fetch('https://openrouter.ai/api/alpha/decisions', {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: 'typesafe/jev-1.13',
        state: `Question posée au prospect : « ${question} »\nRéponse du prospect : « ${answer} »`,
        questions: { r: { type: 'choice', instructions: 'Classe la réponse du prospect.', criteria } },
      }),
    });
    if (!r.ok) return res.status(502).json({ error: 'upstream ' + r.status });
    const out = (await r.json()).answers?.r;
    if (!out || out.type !== 'choice' || !(out.choice in criteria)) return res.status(502).json({ error: 'no answer' });
    const c = out.choice;
    if (kind === 'number') {
      if (c in EXTRA) return res.json({ number: null, verdict: c, confidence: out.confidence });
      return res.json({ number: buckets[+c.slice(1)].value ?? null, verdict: 'ok', confidence: out.confidence });
    }
    return res.json({ choice: c, confidence: out.confidence });
  } catch (e) {
    return res.status(504).json({ error: 'timeout' });
  } finally {
    clearTimeout(timer);
  }
}
