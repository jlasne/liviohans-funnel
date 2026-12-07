import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// Inscrits à la lettre du dimanche de Livio (en attendant l'outil newsletter),
// et visites de la page lien en bio pour le test A/B/C.
export default defineSchema({
  subscribers: defineTable({
    email: v.string(),
    variant: v.optional(v.string()), // c | f | i : version de la page vue à l'inscription
    source: v.string(), // ex. "lien-bio"
    test: v.optional(v.boolean()), // inscription faite depuis une version forcée (?v=)
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_email", ["email"]),
  views: defineTable({
    variant: v.string(),
    source: v.string(),
    at: v.number(),
  }).index("by_variant", ["variant"]),
});
