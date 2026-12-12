import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    liveUrl: z.url(),
    sourceUrl: z.url().optional(),
    stack: z.array(z.string()).default([]),
    problem: z.string().optional(),
    outcome: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { projects };
