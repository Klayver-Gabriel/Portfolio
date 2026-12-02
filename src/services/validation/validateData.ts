import {
  educationSchema,
  experienceSchema,
  profileConfigSchema,
  projectCategorySchema,
  projectSchema,
  publicationSchema,
  researchLineSchema,
  skillCategorySchema,
  skillSchema,
} from '@/domain/schemas/portfolioSchema';
import { profileData } from '@/data/profile/profile';
import { projectsRegistry } from '@/data/projects';
import { projectCategories } from '@/data/projects/categories';
import { skillCategories } from '@/data/skills/categories';
import { skillsData } from '@/data/skills/skills';
import { experiencesData } from '@/data/experiences/experiences';
import { educationData } from '@/data/education/education';
import { researchLinesData } from '@/data/research/research';
import { publicationsData } from '@/data/publications/publications';

export interface ValidationReport {
  valid: boolean;
  errors: string[];
}

export function validatePortfolioDataset(): ValidationReport {
  const errors: string[] = [];

  const profileCheck = profileConfigSchema.safeParse(profileData);
  if (!profileCheck.success) {
    errors.push(`Profile invalid: ${profileCheck.error.message}`);
  }

  const categoryIds = new Set<string>();
  for (const category of projectCategories) {
    const res = projectCategorySchema.safeParse(category);
    if (!res.success) {
      errors.push(`ProjectCategory ${category.id}: ${res.error.message}`);
    }
    categoryIds.add(category.id);
  }

  const projectIds = new Set<string>();
  const projectSlugs = new Set<string>();
  for (const project of projectsRegistry) {
    const res = projectSchema.safeParse(project);
    if (!res.success) {
      errors.push(`Project ${project.id}: ${res.error.message}`);
    }
    if (projectIds.has(project.id)) {
      errors.push(`Duplicate project id: ${project.id}`);
    }
    if (projectSlugs.has(project.slug)) {
      errors.push(`Duplicate project slug: ${project.slug}`);
    }
    if (!categoryIds.has(project.categoryId)) {
      errors.push(`Project ${project.id} references unknown categoryId: ${project.categoryId}`);
    }
    projectIds.add(project.id);
    projectSlugs.add(project.slug);
  }

  const skillCatIds = new Set<string>();
  for (const cat of skillCategories) {
    const res = skillCategorySchema.safeParse(cat);
    if (!res.success) {
      errors.push(`SkillCategory ${cat.id}: ${res.error.message}`);
    }
    skillCatIds.add(cat.id);
  }

  for (const skill of skillsData) {
    const res = skillSchema.safeParse(skill);
    if (!res.success) {
      errors.push(`Skill ${skill.id}: ${res.error.message}`);
    }
    if (!skillCatIds.has(skill.categoryId)) {
      errors.push(`Skill ${skill.id} references unknown categoryId: ${skill.categoryId}`);
    }
  }

  for (const exp of experiencesData) {
    const res = experienceSchema.safeParse(exp);
    if (!res.success) {
      errors.push(`Experience ${exp.id}: ${res.error.message}`);
    }
  }

  for (const edu of educationData) {
    const res = educationSchema.safeParse(edu);
    if (!res.success) {
      errors.push(`Education ${edu.id}: ${res.error.message}`);
    }
  }

  for (const line of researchLinesData) {
    const res = researchLineSchema.safeParse(line);
    if (!res.success) {
      errors.push(`ResearchLine ${line.id}: ${res.error.message}`);
    }
  }

  for (const pub of publicationsData) {
    const res = publicationSchema.safeParse(pub);
    if (!res.success) {
      errors.push(`Publication ${pub.id}: ${res.error.message}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
