import type { LocaleCode } from '@/domain/types/i18n';
import type {
  Project,
  ProjectCategory,
  ProjectStatus,
  TechnicalArea,
} from '@/domain/types/portfolio';
import { resolveLocalizedText } from '@/config/translations';
import { projectsRegistry } from '@/data/projects';
import { projectCategories, technicalAreas } from '@/data/projects/categories';

export type ProjectSortOption = 'featured' | 'recent' | 'title';

export interface ProjectFilterCriteria {
  categoryId?: string;
  areaId?: string;
  status?: ProjectStatus | 'all';
  technology?: string;
  searchQuery?: string;
  sortBy?: ProjectSortOption;
  locale?: LocaleCode;
}

export function getVisibleProjects(source: Project[] = projectsRegistry): Project[] {
  return source.filter((project) => project.visibility === 'visible');
}

export function sortProjects(
  projects: Project[],
  sortBy: ProjectSortOption = 'featured',
  locale: LocaleCode = 'pt-BR',
): Project[] {
  const list = [...projects];

  if (sortBy === 'title') {
    return list.sort((a, b) =>
      resolveLocalizedText(a.title, locale).localeCompare(
        resolveLocalizedText(b.title, locale),
        locale,
      ),
    );
  }

  if (sortBy === 'recent') {
    return list.sort((a, b) => {
      const dateA = a.startDate ?? '';
      const dateB = b.startDate ?? '';
      if (dateA !== dateB) return dateB.localeCompare(dateA);
      return (a.featuredPriority ?? 999) - (b.featuredPriority ?? 999);
    });
  }

  // 'featured' default ordering: featured first, then priority, then title
  return list.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    const prioA = a.featuredPriority ?? 999;
    const prioB = b.featuredPriority ?? 999;
    if (prioA !== prioB) return prioA - prioB;
    return resolveLocalizedText(a.title, locale).localeCompare(
      resolveLocalizedText(b.title, locale),
      locale,
    );
  });
}

export function getFeaturedProjects(
  source: Project[] = projectsRegistry,
  locale: LocaleCode = 'pt-BR',
): Project[] {
  const visible = getVisibleProjects(source).filter((project) => project.featured);
  return sortProjects(visible, 'featured', locale);
}

export function getProjectBySlug(
  slug: string,
  source: Project[] = projectsRegistry,
): Project | undefined {
  return getVisibleProjects(source).find((project) => project.slug === slug);
}

export function getProjectById(
  id: string,
  source: Project[] = projectsRegistry,
): Project | undefined {
  return getVisibleProjects(source).find((project) => project.id === id);
}

export function getProjectCategories(): ProjectCategory[] {
  return [...projectCategories].sort((a, b) => a.order - b.order);
}

export function getCategoryById(id: string): ProjectCategory | undefined {
  return projectCategories.find((category) => category.id === id);
}

export function getTechnicalAreas(): TechnicalArea[] {
  return technicalAreas;
}

export function getAreaById(id: string): TechnicalArea | undefined {
  return technicalAreas.find((area) => area.id === id);
}

export function getAllAvailableTechnologies(
  source: Project[] = projectsRegistry,
): string[] {
  const techSet = new Set<string>();
  for (const project of getVisibleProjects(source)) {
    for (const tech of project.technologies) {
      techSet.add(tech);
    }
  }
  return Array.from(techSet).sort((a, b) => a.localeCompare(b));
}

export function filterAndSortProjects(
  criteria: ProjectFilterCriteria,
  source: Project[] = projectsRegistry,
): Project[] {
  const {
    categoryId,
    areaId,
    status,
    technology,
    searchQuery,
    sortBy = 'featured',
    locale = 'pt-BR',
  } = criteria;

  const normalizedQuery = searchQuery?.trim().toLowerCase() ?? '';
  const normalizedTech = technology?.trim().toLowerCase() ?? '';

  const filtered = getVisibleProjects(source).filter((project) => {
    if (categoryId && categoryId !== 'all' && project.categoryId !== categoryId) {
      return false;
    }

    if (areaId && areaId !== 'all' && !project.areas.includes(areaId)) {
      return false;
    }

    if (status && status !== 'all' && project.status !== status) {
      return false;
    }

    if (
      normalizedTech &&
      normalizedTech !== 'all' &&
      !project.technologies.some((tech) => tech.toLowerCase() === normalizedTech)
    ) {
      return false;
    }

    if (normalizedQuery) {
      const searchableText = [
        resolveLocalizedText(project.title, locale),
        resolveLocalizedText(project.subtitle, locale),
        resolveLocalizedText(project.shortDescription, locale),
        resolveLocalizedText(project.description, locale),
        ...project.technologies,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchableText.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  return sortProjects(filtered, sortBy, locale);
}
