import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const VARIANTS = ["a", "b"];
const clean = (s: string | undefined, max: number) => (s || "").slice(0, max);
const PHONE = /^\+[1-9]\d{7,14}$/;

// Inscription avec un numéro WhatsApp. Un numéro déjà inscrit n'est pas recompté.
export const add = mutation({
  args: { phone: v.string(), country: v.optional(v.string()), dialCode: v.optional(v.string()), variant: v.optional(v.string()), source: v.optional(v.string()), test: v.optional(v.boolean()) },
  handler: async (ctx, { phone, country, dialCode, variant, source, test }) => {
    const p = phone.trim();
    if (!PHONE.test(p)) throw new Error("bad phone");
    const found = await ctx.db.query("subscribers").withIndex("by_phone", (q) => q.eq("phone", p)).first();
    if (found) return { ok: true, already: true };
    const now = Date.now();
    await ctx.db.insert("subscribers", {
      phone: p,
      country: country ? clean(country, 5) : undefined,
      dialCode: dialCode ? clean(dialCode, 5) : undefined,
      variant: variant && VARIANTS.includes(variant) ? variant : undefined,
      source: clean(source, 40) || "lien-bio",
      test: test || undefined,
      createdAt: now,
      updatedAt: now,
    });
    return { ok: true, already: false };
  },
});

// Une visite (une seule par navigateur, gérée côté page).
export const view = mutation({
  args: { variant: v.string(), source: v.optional(v.string()) },
  handler: async (ctx, { variant, source }) => {
    if (!VARIANTS.includes(variant)) throw new Error("bad variant");
    await ctx.db.insert("views", { variant, source: clean(source, 40) || "lien-bio", at: Date.now() });
    return { ok: true };
  },
});

// Un clic sur « Rejoindre la communauté » après l'inscription.
export const join = mutation({
  args: { variant: v.string(), source: v.optional(v.string()) },
  handler: async (ctx, { variant, source }) => {
    if (!VARIANTS.includes(variant)) throw new Error("bad variant");
    await ctx.db.insert("joins", { variant, source: clean(source, 40) || "lien-bio", at: Date.now() });
    return { ok: true };
  },
});

// Résultats du test : visites, inscriptions, taux et clics « Rejoindre » par version (hors visites forcées).
export const stats = query({
  args: {},
  handler: async (ctx) => {
    const out: Record<string, { views: number; signups: number; rate: number; joins: number }> = {};
    for (const k of VARIANTS) out[k] = { views: 0, signups: 0, rate: 0, joins: 0 };
    for (const r of await ctx.db.query("views").collect()) if (out[r.variant]) out[r.variant].views++;
    for (const r of await ctx.db.query("joins").collect()) if (out[r.variant]) out[r.variant].joins++;
    for (const s of await ctx.db.query("subscribers").collect()) if (s.variant && !s.test && out[s.variant]) out[s.variant].signups++;
    for (const k of VARIANTS) out[k].rate = out[k].views ? Math.round((out[k].signups / out[k].views) * 1000) / 10 : 0;
    return out;
  },
});
