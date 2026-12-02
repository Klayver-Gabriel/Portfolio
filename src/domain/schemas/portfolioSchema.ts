import { z } from 'zod';

export const localizedTextSchema = z
  .object({
    'pt-BR': z.string().min(1),
    en: z.string().min(1),
  })
  .catchall(z.string());

export const localizedListSchema = z
  .object({
    'pt-BR': z.array(z.string()),
    en: z.array(z.string()),
  })
  .catchall(z.array(z.string()));

export const projectTypeSchema = z.enum([
  'personal',
  'collaborative',
  'third_party',
  'experimental',
]);

export const projectStatusSchema = z.enum([
  'completed',
  'in_progress',
  'experimental',
  'research',
  'planned',
]);

export const repositoryVisibilitySchema = z.enum([
  'public',
  'private',
  'unavailable',
]);

export const featureMaturitySchema = z.enum([
  'implemented',
  'in_progress',
  'planned',
]);

export const projectFeatureItemSchema = z.object({
  title: localizedTextSchema,
  description: localizedTextSchema.optional(),
  maturity: featureMaturitySchema,
});

export const projectSectionSchema = z.object({
  id: z.string().min(1),
  title: localizedTextSchema,
  content: localizedTextSchema,
  items: localizedListSchema.optional(),
  order: z.number().int().nonnegative(),
});

export const projectVisualSchema = z.object({
  type: z.enum(['image', 'conceptual_diagram']),
  src: z.string().optional(),
  diagramKey: z.string().optional(),
  caption: localizedTextSchema,
  isConceptual: z.boolean(),
});

export const projectSchema = z
  .object({
    id: z.string().min(1),
    slug: z
      .string()
      .min(1)
      .regex(/^[a-z0-9-]+$/, 'Slug must be URL-safe lowercase alphanumeric with hyphens'),
    title: localizedTextSchema,
    subtitle: localizedTextSchema.optional(),
    shortDescription: localizedTextSchema,
    description: localizedTextSchema,

    categoryId: z.string().min(1),
    projectType: projectTypeSchema,
    status: projectStatusSchema,

    role: localizedTextSchema,
    ownership: localizedTextSchema,
    contribution: localizedListSchema,

    technologies: z.array(z.string().min(1)).min(1),
    areas: z.array(z.string().min(1)).min(1),

    features: z.array(projectFeatureItemSchema).optional(),

    repositoryUrl: z.string().url().optional(),
    repositoryVisibility: repositoryVisibilitySchema,

    demoUrl: z.string().url().optional(),
    documentationUrl: z.string().url().optional(),
    publicationUrl: z.string().url().optional(),
    caseStudyUrl: z.string().optional(),

    coverImage: z.string().optional(),
    conceptualDiagramKey: z.string().optional(),
    gallery: z.array(projectVisualSchema).optional(),

    featured: z.boolean(),
    featuredPriority: z.number().int().optional(),
    visibility: z.enum(['visible', 'hidden']),

    startDate: z.string().optional(),
    endDate: z.string().optional(),

    sections: z.array(projectSectionSchema),
  })
  .superRefine((project, ctx) => {
    if (project.repositoryVisibility !== 'public' && project.repositoryUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Private or unavailable repositories must not expose a public repositoryUrl',
        path: ['repositoryUrl'],
      });
    }
    if (project.repositoryVisibility === 'public' && !project.repositoryUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Public repository requires a repositoryUrl',
        path: ['repositoryUrl'],
      });
    }
  });

export const projectCategorySchema = z.object({
  id: z.string().min(1),
  name: localizedTextSchema,
  description: localizedTextSchema,
  order: z.number().int().nonnegative(),
});

export const skillCategorySchema = z.object({
  id: z.string().min(1),
  name: localizedTextSchema,
  description: localizedTextSchema,
  order: z.number().int().nonnegative(),
});

export const skillSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  categoryId: z.string().min(1),
  description: localizedTextSchema,
  familiarity: localizedTextSchema.optional(),
  evidence: localizedListSchema.optional(),
  relatedProjectIds: z.array(z.string()).optional(),
});

export const experienceSchema = z.object({
  id: z.string().min(1),
  organization: localizedTextSchema,
  role: localizedTextSchema,
  type: z.enum(['research', 'development', 'third_party', 'collaborative']),
  period: localizedTextSchema,
  isCurrent: z.boolean().optional(),
  description: localizedTextSchema,
  responsibilities: localizedListSchema,
  technologies: z.array(z.string()),
  relatedProjectIds: z.array(z.string()),
  order: z.number().int().nonnegative(),
});

export const educationSchema = z.object({
  id: z.string().min(1),
  institution: localizedTextSchema,
  degree: localizedTextSchema,
  field: localizedTextSchema,
  period: localizedTextSchema,
  status: z.enum(['in_progress', 'completed', 'paused']),
  description: localizedTextSchema,
  highlights: localizedListSchema.optional(),
  order: z.number().int().nonnegative(),
});

export const researchLineSchema = z.object({
  id: z.string().min(1),
  title: localizedTextSchema,
  area: localizedTextSchema,
  objective: localizedTextSchema,
  description: localizedTextSchema,
  methods: z.array(z.string()),
  status: projectStatusSchema,
  relatedProjectIds: z.array(z.string()),
  order: z.number().int().nonnegative(),
});

export const publicationSchema = z.object({
  id: z.string().min(1),
  title: localizedTextSchema,
  authors: z.array(z.string().min(1)),
  venue: localizedTextSchema,
  date: z.string().min(1),
  type: z.enum(['article', 'conference', 'workshop', 'poster', 'talk', 'preprint']),
  doiOrUrl: z.string().url().optional(),
  summary: localizedTextSchema,
  relatedProjectIds: z.array(z.string()).optional(),
});

export const contactLinkSchema = z.object({
  id: z.string().min(1),
  platform: z.enum(['github', 'linkedin', 'email', 'resume', 'lattes', 'orcid', 'website']),
  label: localizedTextSchema,
  value: z.string().optional(),
  url: z.string().optional(),
  visible: z.boolean(),
  pendingNote: localizedTextSchema.optional(),
});

export const profileConfigSchema = z.object({
  displayName: z.string().min(1),
  isNamePending: z.boolean().optional(),
  avatarUrl: z.string().optional(),
  roleTitle: localizedTextSchema,
  institution: localizedTextSchema,
  degree: localizedTextSchema,
  location: localizedTextSchema.optional(),
  positioning: localizedTextSchema,
  aboutShort: localizedTextSchema,
  aboutExtended: localizedListSchema,
  mindset: localizedTextSchema,
  goals: localizedListSchema,
  interests: localizedListSchema,
  spokenLanguages: z.array(
    z.object({
      name: localizedTextSchema,
      level: localizedTextSchema,
    }),
  ),
  contacts: z.array(contactLinkSchema),
});
