import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Shared files. Flat folders. Deleting puts a file in the bin first.
const MAX_FILE = 50 * 1024 * 1024, MAX_ALL = 800 * 1024 * 1024, MAX_FILES = 500, MAX_FOLDERS = 60;
const clean = (s: string, n: number) => s.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, n);

export const list = query({
  args: {},
  handler: async (ctx) => ({
    folders: (await ctx.db.query("folders").take(MAX_FOLDERS)).map((f) => ({ id: f._id, name: f.name })),
    files: (await ctx.db.query("files").order("desc").take(MAX_FILES)).map((f) => ({ id: f._id, name: f.name, type: f.type, size: f.size, folder: f.folder ?? null, bin: f.bin, at: f._creationTime })),
  }),
});
export const url = query({ args: { id: v.id("files") }, handler: async (ctx, { id }) => { const f = await ctx.db.get(id); return f ? await ctx.storage.getUrl(f.storageId) : null; } });
export const uploadUrl = mutation({ args: {}, handler: async (ctx) => await ctx.storage.generateUploadUrl() });
export const add = mutation({
  args: { storageId: v.id("_storage"), name: v.string(), folder: v.union(v.id("folders"), v.null()) },
  handler: async (ctx, { storageId, name, folder }) => {
    const meta = await ctx.db.system.get(storageId);
    if (!meta) throw new Error("missing");
    const all = await ctx.db.query("files").take(MAX_FILES);
    if (all.some((f) => f.storageId === storageId)) throw new Error("duplicate");
    // returning a reason (not throwing) lets the refused upload really be removed
    if (meta.size > MAX_FILE) { await ctx.storage.delete(storageId); return "big"; }
    if (all.length >= MAX_FILES || all.reduce((n, f) => n + f.size, meta.size) > MAX_ALL) { await ctx.storage.delete(storageId); return "full"; }
    await ctx.db.insert("files", { storageId, name: clean(name, 160) || "Sans nom", type: meta.contentType ?? "", size: meta.size, folder: folder && (await ctx.db.get(folder)) ? folder : undefined, bin: false });
    return "ok";
  },
});
export const edit = mutation({
  args: { id: v.id("files"), name: v.optional(v.string()), folder: v.optional(v.union(v.id("folders"), v.null())), bin: v.optional(v.boolean()) },
  handler: async (ctx, { id, name, folder, bin }) => {
    if (!(await ctx.db.get(id))) return;
    if (name !== undefined && clean(name, 160)) await ctx.db.patch(id, { name: clean(name, 160) });
    if (folder !== undefined) await ctx.db.patch(id, { folder: folder && (await ctx.db.get(folder)) ? folder : undefined });
    if (bin !== undefined) await ctx.db.patch(id, { bin });
  },
});
export const remove = mutation({ args: { id: v.id("files") }, handler: async (ctx, { id }) => { const f = await ctx.db.get(id); if (!f || !f.bin) return; await ctx.storage.delete(f.storageId); await ctx.db.delete(id); } });
export const folderAdd = mutation({ args: { name: v.string() }, handler: async (ctx, { name }) => { if ((await ctx.db.query("folders").take(MAX_FOLDERS)).length >= MAX_FOLDERS) return null; return await ctx.db.insert("folders", { name: clean(name, 60) || "Dossier" }); } });
export const folderEdit = mutation({ args: { id: v.id("folders"), name: v.string() }, handler: async (ctx, { id, name }) => { if ((await ctx.db.get(id)) && clean(name, 60)) await ctx.db.patch(id, { name: clean(name, 60) }); } });
export const folderRemove = mutation({
  args: { id: v.id("folders") },
  handler: async (ctx, { id }) => {
    if (!(await ctx.db.get(id))) return;
    for (const f of await ctx.db.query("files").take(MAX_FILES)) if (f.folder === id) await ctx.db.patch(f._id, { folder: undefined });
    await ctx.db.delete(id);
  },
});
