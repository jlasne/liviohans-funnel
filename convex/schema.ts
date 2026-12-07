import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// Inscrits à la lettre du dimanche de Livio (en attendant l'outil newsletter).
export default defineSchema({
  subscribers: defineTable({
    email: v.string(),
    goal: v.optional(v.string()), // muscle | gras | skills | nutrition | reprise
    source: v.string(), // ex. "lien-bio"
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_email", ["email"]),
});
