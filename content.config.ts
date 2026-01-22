import { defineContentConfig, defineCollection, property } from "@nuxt/content";
import { z } from "zod";

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: "page",
      source: "**",
      exclude: ["test_content/**"],
    }),
    test_collection: defineCollection({
      type: "page",
      source: "test_content/**",
      schema: z.object({
        page_hero_properties: property(z.object({})).inherit(
          "@nuxt/ui/components/PageHero.vue",
        ),
      }),
    }),
  },
});
