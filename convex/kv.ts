import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// es = home layout, fi = identity sheet, av = client sheet, cv = content canvas, db = dashboard setup and screenshots, dv = dashboard figures, ca = calendar tasks, id = ideas box
const AREAS = ["es", "fi", "av", "cv", "db", "dv", "ca", "id"];
const MAX_VALUE = 300_000, MAX_ROWS = 4000, MAX_TOTAL = 12_000_000;
function area(key: string) {
  const a = key.slice(0, 2);
  if (!AREAS.includes(a) || !/^[a-z]{2}:[A-Za-z0-9_-]{1,40}$/.test(key)) throw new Error("bad key");
  return a;
}
export const list = query({
  args: { area: v.string() },
  handler: async (ctx, { area: a }) => (await ctx.db.query("kv").withIndex("by_area", (q) => q.eq("area", a)).take(MAX_ROWS)).map((r) => ({ key: r.key, value: r.value })),
});
export const set = mutation({
  args: { key: v.string(), value: v.string() },
  handler: async (ctx, { key, value }) => {
    const a = area(key);
    if (value.length > MAX_VALUE) throw new Error("too big");
    JSON.parse(value);
    const row = await ctx.db.query("kv").withIndex("by_key", (q) => q.eq("key", key)).unique();
    if (row) { if (row.value !== value) await ctx.db.patch(row._id, { value }); return; }
    const all = await ctx.db.query("kv").withIndex("by_area", (q) => q.eq("area", a)).take(MAX_ROWS);
    if (all.length >= (a === "dv" || a === "ca" || a === "id" ? MAX_ROWS : 400) || all.reduce((n, r) => n + r.value.length, value.length) > MAX_TOTAL) throw new Error("full");
    await ctx.db.insert("kv", { area: a, key, value });
  },
});
export const del = mutation({
  args: { key: v.string() },
  handler: async (ctx, { key }) => { area(key); const row = await ctx.db.query("kv").withIndex("by_key", (q) => q.eq("key", key)).unique(); if (row) await ctx.db.delete(row._id); },
});
