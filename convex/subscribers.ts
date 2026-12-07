import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const VARIANTS = ["c", "f", "i"];
const clean = (s: string | undefined, max: number) => (s || "").slice(0, max);

// Inscription. Un email déjà inscrit n'est pas recompté.
export const add = mutation({
  args: { email: v.string(), variant: v.optional(v.string()), source: v.optional(v.string()), test: v.optional(v.boolean()) },
  handler: async (ctx, { email, variant, source, test }) => {
    const e = email.trim().toLowerCase();
    if (e.length > 120 || !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(e)) throw new Error("bad email");
    const found = await ctx.db.query("subscribers").withIndex("by_email", (q) => q.eq("email", e)).unique();
    if (found) return { ok: true, already: true };
    const now = Date.now();
    await ctx.db.insert("subscribers", {
      email: e,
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

// Résultats du test : visites, inscriptions et taux par version (hors visites forcées).
export const stats = query({
  args: {},
  handler: async (ctx) => {
    const out: Record<string, { views: number; signups: number; rate: number }> = {};
    for (const k of VARIANTS) out[k] = { views: 0, signups: 0, rate: 0 };
    for (const r of await ctx.db.query("views").collect()) if (out[r.variant]) out[r.variant].views++;
    for (const s of await ctx.db.query("subscribers").collect()) if (s.variant && !s.test && out[s.variant]) out[s.variant].signups++;
    for (const k of VARIANTS) out[k].rate = out[k].views ? Math.round((out[k].signups / out[k].views) * 1000) / 10 : 0;
    return out;
  },
});
