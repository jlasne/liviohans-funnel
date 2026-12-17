import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// Inscrits à la communauté WhatsApp de Livio (numéro gardé chez nous, exportable),
// visites de la page lien en bio et clics « Rejoindre le groupe ».
// Projet Convex dédié : livio-numero (séparé de Livio Espace).
export default defineSchema({
  subscribers: defineTable({
    phone: v.optional(v.string()), // format international, ex. +33612345678
    country: v.optional(v.string()), // pays choisi, ex. FR, BE, CH ("autre" si indicatif hors liste)
    dialCode: v.optional(v.string()), // indicatif, ex. +33
    email: v.optional(v.string()), // plus tard, via l'application
    variant: v.optional(v.string()), // a | b : version de la page vue à l'inscription
    source: v.string(), // ex. "lien-bio"
    test: v.optional(v.boolean()), // inscription faite depuis une version forcée (?v=)
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_phone", ["phone"])
    .index("by_email", ["email"]),
  views: defineTable({
    variant: v.string(),
    source: v.string(),
    at: v.number(),
  }).index("by_variant", ["variant"]),
  joins: defineTable({
    variant: v.string(),
    source: v.string(),
    at: v.number(),
  }).index("by_variant", ["variant"]),
});
