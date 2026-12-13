import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// Inscrits à la communauté WhatsApp de Livio (numéro gardé chez nous, exportable),
// visites de la page lien en bio et clics « Rejoindre le groupe ».
// Cette base est partagée avec l'espace de travail de Livio : chaque mise en ligne envoie toutes les fonctions ci-dessous.
export default defineSchema({
  subscribers: defineTable({
    phone: v.optional(v.string()), // format international, ex. +33612345678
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
  // Espace de travail de Livio (creator.app/livio) : même base, ne pas retirer.
  kv: defineTable({ area: v.string(), key: v.string(), value: v.string() }).index("by_area", ["area"]).index("by_key", ["key"]),
  folders: defineTable({ name: v.string() }),
  files: defineTable({ storageId: v.id("_storage"), name: v.string(), type: v.string(), size: v.number(), folder: v.optional(v.id("folders")), bin: v.boolean() }),
  versions: defineTable({ sheet: v.string(), n: v.number(), at: v.number(), value: v.string(), filled: v.number(), total: v.number() }).index("by_sheet", ["sheet", "n"]),
});
