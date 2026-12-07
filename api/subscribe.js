// Inscription à la lettre : transmet l'email et l'objectif à la base Convex.
// Variable attendue dans Vercel : CONVEX_DEPLOY_KEY (l'adresse de la base en est déduite),
// ou CONVEX_URL (ex. https://xxx.convex.cloud).
const convexUrl = () => {
  const u = (process.env.CONVEX_URL || '').trim();
  if (u) return u.replace(/\/$/, '');
  const m = (process.env.CONVEX_DEPLOY_KEY || '').match(/^(?:prod|dev):([a-z0-9-]+)\|/);
  return m ? `https://${m[1]}.convex.cloud` : '';
};
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const url = convexUrl();
  if (!url) return res.status(503).json({ error: 'no convex url' });
  const { email, goal, source } = req.body || {};
  if (typeof email !== 'string' || email.length > 120) return res.status(400).json({ error: 'bad email' });
  try {
    const r = await fetch(url + '/api/mutation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: 'subscribers:add', format: 'json', args: { email, goal: typeof goal === 'string' ? goal : undefined, source: typeof source === 'string' ? source : 'lien-bio' } }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || data.status !== 'success') return res.status(502).json({ error: 'convex' });
    return res.json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'convex' });
  }
}
