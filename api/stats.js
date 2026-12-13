// Page /lettre/resultats : chiffres du test A/B (visites, inscrits, taux, clics « Rejoindre »).
// Aucun numéro de téléphone ne passe ici, seulement des totaux par version.
const convexUrl = () => {
  const u = (process.env.CONVEX_URL || '').trim();
  if (u) return u.replace(/\/$/, '');
  const m = (process.env.CONVEX_DEPLOY_KEY || '').match(/^(?:prod|dev):([a-z0-9-]+)\|/);
  return m ? `https://${m[1]}.eu-west-1.convex.cloud` : ''; // projet livio-numero (Europe)
};

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  const url = convexUrl();
  if (!url) return res.status(503).json({ error: 'no convex url' });
  try {
    const r = await fetch(url + '/api/query', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: 'subscribers:stats', args: {} }) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || data.status !== 'success') return res.status(502).json({ error: 'convex' });
    return res.json({ ok: true, at: Date.now(), stats: data.value });
  } catch {
    return res.status(502).json({ error: 'convex' });
  }
}
