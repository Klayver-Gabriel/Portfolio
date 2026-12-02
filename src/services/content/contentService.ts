import type {
  Education,
  Experience,
  ProfileConfig,
  Project,
  Publication,
  ResearchLine,
  Skill,
  SkillCategory,
} from '@/domain/types/portfolio';
import { profileData } from '@/data/profile/profile';
import { skillCategories } from '@/data/skills/categories';
import { skillsData } from '@/data/skills/skills';
import { experiencesData } from '@/data/experiences/experiences';
import { educationData } from '@/data/education/education';
import { researchLinesData } from '@/data/research/research';
import { publicationsData } from '@/data/publications/publications';
import { projectsRegistry } from '@/data/projects';
import { getVisibleProjects } from '@/services/projects/projectService';

export function getProfile(): ProfileConfig {
  return profileData;
}

export function getSkillCategories(): SkillCategory[] {
  return [...skillCategories].sort((a, b) => a.order - b.order);
}

export function getSkills(): Skill[] {
  return skillsData;
}

export function getSkillsByCategory(categoryId: string): Skill[] {
  return skillsData.filter((skill) => skill.categoryId === categoryId);
}

/**
 * Resolve projetos relacionados a uma competência combinando:
 * 1) vínculos explícitos (`skill.relatedProjectIds`)
 * 2) descoberta automática pela lista `project.technologies`
 */
export function getRelatedProjectsForSkill(
  skill: Skill,
  sourceProjects: Project[] = projectsRegistry,
): Project[] {
  const visible = getVisibleProjects(sourceProjects);
  const matchedIds = new Set<string>(skill.relatedProjectIds ?? []);
  const skillNameLower = skill.name.toLowerCase();
  const skillIdLower = skill.id.toLowerCase();

  for (const project of visible) {
    const usesSkill = project.technologies.some((tech) => {
      const normalized = tech.toLowerCase();
      return normalized === skillNameLower || normalized === skillIdLower;
    });
    if (usesSkill) {
      matchedIds.add(project.id);
    }
  }

  return visible.filter((project) => matchedIds.has(project.id));
}

export function getExperiences(): Experience[] {
  return [...experiencesData].sort((a, b) => a.order - b.order);
}

export function getEducation(): Education[] {
  return [...educationData].sort((a, b) => a.order - b.order);
}

export function getResearchLines(): ResearchLine[] {
  return [...researchLinesData].sort((a, b) => a.order - b.order);
}

export function getPublications(): Publication[] {
  return [...publicationsData].sort((a, b) => b.date.localeCompare(a.date));
}
