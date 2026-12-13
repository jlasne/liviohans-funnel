import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Saved versions of a sheet. The server gives the number and the date. There is no edit and no delete.
const sheet = v.union(v.literal("fi"), v.literal("av"));
export const list = query({
  args: { sheet },
  handler: async (ctx, { sheet }) => (await ctx.db.query("versions").withIndex("by_sheet", (q) => q.eq("sheet", sheet)).order("desc").take(300)).map((r) => ({ n: r.n, at: r.at, filled: r.filled, total: r.total })),
});
export const get = query({
  args: { sheet, n: v.number() },
  handler: async (ctx, { sheet, n }) => { const r = await ctx.db.query("versions").withIndex("by_sheet", (q) => q.eq("sheet", sheet).eq("n", n)).unique(); return r && { n: r.n, at: r.at, value: r.value }; },
});
export const save = mutation({
  args: { sheet, value: v.string(), filled: v.number(), total: v.number() },
  handler: async (ctx, { sheet, value, filled, total }) => {
    if (value.length > 300_000) throw new Error("too big");
    JSON.parse(value);
    const last = await ctx.db.query("versions").withIndex("by_sheet", (q) => q.eq("sheet", sheet)).order("desc").first();
    const n = (last ? last.n : 0) + 1;
    if (n > 300) throw new Error("full");
    await ctx.db.insert("versions", { sheet, n, at: Date.now(), value, filled, total });
    return n;
  },
});
