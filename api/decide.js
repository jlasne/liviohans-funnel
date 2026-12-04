// Comprend une réponse libre du prospect : choix forcé parmi des branches, ou extraction d'un nombre.
// Clé attendue dans les variables d'environnement Vercel : DEEPSEEK_API_KEY.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) return res.status(503).json({ error: 'no key' });

  const { kind, question, answer, options } = req.body || {};
  if (typeof answer !== 'string' || !answer.trim() || answer.length > 600) return res.status(400).json({ error: 'bad answer' });
  if (typeof question !== 'string' || question.length > 300) return res.status(400).json({ error: 'bad question' });

  let system, user;
  if (kind === 'number') {
    system = 'Tu extrais un nombre de la réponse d\'un prospect. Réponds uniquement en JSON : {"number": <entier ou null>}. Une fourchette donne sa moyenne. Une estimation floue ("une trentaine") donne la valeur approchée. Aucun nombre déductible : null.';
    user = `Question : ${question}\nRéponse : ${answer}`;
  } else {
    if (!options || typeof options !== 'object' || Object.keys(options).length > 8) return res.status(400).json({ error: 'bad options' });
    const list = Object.entries(options).map(([k, d]) => `- ${k} : ${String(d).slice(0, 160)}`).join('\n');
    system = `Tu classes la réponse d'un prospect dans UNE seule catégorie. Réponds uniquement en JSON : {"choice": "<clé>"}. Clés possibles :\n${list}\n- autre : aucune catégorie ne correspond`;
    user = `Question : ${question}\nRéponse : ${answer}`;
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 4000);
  try {
    const r = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: 'deepseek-chat',
        temperature: 0,
        max_tokens: 30,
        response_format: { type: 'json_object' },
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
      }),
    });
    if (!r.ok) return res.status(502).json({ error: 'upstream ' + r.status });
    const data = await r.json();
    const out = JSON.parse(data.choices?.[0]?.message?.content || '{}');
    if (kind === 'number') return res.json({ number: Number.isFinite(out.number) ? Math.round(out.number) : null });
    const choice = Object.keys(options).includes(out.choice) ? out.choice : 'autre';
    return res.json({ choice });
  } catch (e) {
    return res.status(504).json({ error: 'timeout' });
  } finally {
    clearTimeout(timer);
  }
}
