import { mutation } from "./_generated/server";
import { v } from "convex/values";

const GOALS = ["muscle", "gras", "skills", "nutrition", "reprise"];

// Ajoute un inscrit, ou met à jour son objectif s'il est déjà inscrit.
export const add = mutation({
  args: { email: v.string(), goal: v.optional(v.string()), source: v.optional(v.string()) },
  handler: async (ctx, { email, goal, source }) => {
    const e = email.trim().toLowerCase();
    if (e.length > 120 || !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(e)) throw new Error("bad email");
    const g = goal && GOALS.includes(goal) ? goal : undefined;
    const now = Date.now();
    const found = await ctx.db.query("subscribers").withIndex("by_email", (q) => q.eq("email", e)).unique();
    if (found) {
      if (g) await ctx.db.patch(found._id, { goal: g, updatedAt: now });
      return { ok: true, already: true };
    }
    await ctx.db.insert("subscribers", { email: e, goal: g, source: (source || "lien-bio").slice(0, 40), createdAt: now, updatedAt: now });
    return { ok: true, already: false };
  },
});
