import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

// Cada pasta em src/content/projects é um projeto: o texto fica em index.md, com as imagens ao lado
const projects = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      status: z.enum(["Em produção", "Em desenvolvimento"]),
      order: z.number(), // posição na lista, do menor para o maior
      stack: z.array(z.string()),
      repo: z.url(),
      cover: image(),
      coverAlt: z.string(),
    }),
})

export const collections = { projects }
