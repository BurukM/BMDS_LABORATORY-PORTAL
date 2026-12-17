import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { PERMANENT_SLUGS } from './config/site';

const deviceSchema = z.object({
  title: z.string().min(1, 'Device title is required'),
  slug: z.enum(PERMANENT_SLUGS),
  status: z.enum(['draft', 'reviewed']),
  revision: z.string().min(1, 'Revision is required'),
  effectiveDate: z.string().min(1, 'Effective date is required'),
  supervisor: z.string().min(1, 'Supervisor is required'),
  emergencyContact: z.string().min(1, 'Emergency contact is required'),
  components: z.array(
    z.object({
      name: z.string().min(1),
      role: z.string().min(1),
    }),
  ),
  neverDo: z.array(z.string().min(1)).min(1, 'At least one "Never do" item is required'),
  quickCard: z.object({
    before: z.array(z.string().min(1)).min(1),
    during: z.array(z.string().min(1)).min(1),
    after: z.array(z.string().min(1)).min(1),
    ifSomethingGoesWrong: z
      .array(
        z.object({
          situation: z.string().min(1),
          action: z.string().min(1),
        }),
      )
      .min(1),
  }),
  manuals: z.array(
    z.object({
      title: z.string().min(1),
      file: z.string().min(1),
      note: z.string().min(1),
    }),
  ),
  videos: z.array(
    z.object({
      youtubeId: z.string().min(1),
      title: z.string().min(1),
      whyItHelps: z.string().min(1),
      component: z.string().min(1),
      reviewedBy: z.string().min(1),
      reviewed: z.boolean(),
    }),
  ),
});

export const collections = {
  devices: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/devices' }),
    schema: deviceSchema,
  }),
};

