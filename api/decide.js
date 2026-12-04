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
  const VERDICTS = 'Verdicts possibles : "ok" (réponse sérieuse), "inconnu" (la personne dit sérieusement qu\'elle ne sait pas), "horssujet" (charabia, sans rapport avec la question, incompréhensible, test), "troll" (insulte, moquerie, provocation, réponse volontairement absurde).';
  if (kind === 'number') {
    system = 'Tu analyses la réponse d\'un prospect à une question chiffrée. Réponds uniquement en JSON : {"number": <entier ou null>, "verdict": "<verdict>"}. Une fourchette donne sa moyenne. Une estimation floue ("une trentaine") donne la valeur approchée. ' + VERDICTS;
    user = `Question : ${question}\nRéponse : ${answer}`;
  } else {
    if (!options || typeof options !== 'object' || Object.keys(options).length > 8) return res.status(400).json({ error: 'bad options' });
    const list = Object.entries(options).map(([k, d]) => `- ${k} : ${String(d).slice(0, 160)}`).join('\n');
    system = `Tu classes la réponse d'un prospect dans UNE seule catégorie. Réponds uniquement en JSON : {"choice": "<clé>"}. Clés possibles :\n${list}\n- autre : réponse sérieuse et liée à la question, mais hors de ces catégories\n- inconnu : la personne dit sérieusement qu'elle ne sait pas\n- horssujet : charabia, sans rapport avec la question, incompréhensible, test\n- troll : insulte, moquerie, provocation, réponse volontairement absurde`;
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
        max_tokens: 40,
        response_format: { type: 'json_object' },
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
      }),
    });
    if (!r.ok) return res.status(502).json({ error: 'upstream ' + r.status });
    const data = await r.json();
    const out = JSON.parse(data.choices?.[0]?.message?.content || '{}');
    const V = ['ok', 'inconnu', 'horssujet', 'troll'];
    if (kind === 'number') return res.json({ number: Number.isFinite(out.number) ? Math.round(out.number) : null, verdict: V.includes(out.verdict) ? out.verdict : 'ok' });
    const choice = [...Object.keys(options), 'autre', 'inconnu', 'horssujet', 'troll'].includes(out.choice) ? out.choice : 'autre';
    return res.json({ choice });
  } catch (e) {
    return res.status(504).json({ error: 'timeout' });
  } finally {
    clearTimeout(timer);
  }
}
