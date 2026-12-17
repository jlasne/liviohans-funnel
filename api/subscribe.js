// Page /lettre : enregistre une visite, une inscription (numéro WhatsApp) ou un clic « Rejoindre » dans la base Convex.
// Variable attendue dans Vercel : CONVEX_DEPLOY_KEY (l'adresse de la base en est déduite),
// ou CONVEX_URL (ex. https://xxx.convex.cloud).
const convexUrl = () => {
  const u = (process.env.CONVEX_URL || '').trim();
  if (u) return u.replace(/\/$/, '');
  const m = (process.env.CONVEX_DEPLOY_KEY || '').match(/^(?:prod|dev):([a-z0-9-]+)\|/);
  return m ? `https://${m[1]}.eu-west-1.convex.cloud` : ''; // projet livio-numero (Europe)
};
const str = (x, max) => (typeof x === 'string' ? x.slice(0, max) : undefined);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const url = convexUrl();
  if (!url) return res.status(503).json({ error: 'no convex url' });
  const b = req.body || {};
  let path, args;
  if (b.type === 'view' || b.type === 'join') {
    path = b.type === 'view' ? 'subscribers:view' : 'subscribers:join';
    args = { variant: str(b.variant, 4) || '', source: str(b.source, 40) };
  } else {
    if (typeof b.phone !== 'string' || !/^\+[1-9]\d{7,14}$/.test(b.phone)) return res.status(400).json({ error: 'bad phone' });
    path = 'subscribers:add';
    const country = /^[A-Z]{2}$|^autre$/.test(b.country || '') ? b.country : undefined;
    const dialCode = /^\+\d{1,4}$/.test(b.dialCode || '') ? b.dialCode : undefined;
    args = { phone: b.phone, country, dialCode, variant: str(b.variant, 4), source: str(b.source, 40), test: b.test === true ? true : undefined };
  }
  try {
    const r = await fetch(url + '/api/mutation', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path, args }) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || data.status !== 'success') return res.status(502).json({ error: 'convex' });
    return res.json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'convex' });
  }
}
