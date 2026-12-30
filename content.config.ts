import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    journal: defineCollection({
      type: 'page',
      source: 'journal/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
        category: z.enum(['Announcements', 'Releases', 'Engineering', 'Desktop', 'Development', 'Security']),
        author: z.string().default('Snigdha OS Maintainers'),
        readingTime: z.number().int().positive().default(4),
        featured: z.boolean().default(false),
        tags: z.array(z.string()).default([]),
      }),
    }),
    guides: defineCollection({
      type: 'page',
      source: 'guides/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        section: z.string(),
        order: z.number().int().default(10),
        updatedAt: z.string(),
      }),
    }),
    faq: defineCollection({
      type: 'data',
      source: 'faq/*.json',
      schema: z.object({
        question: z.string(),
        answer: z.string(),
        category: z.string(),
        order: z.number().int().default(10),
      }),
    }),
  },
})
