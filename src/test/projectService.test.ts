import { describe, expect, it } from 'vitest';
import {
  filterAndSortProjects,
  getFeaturedProjects,
  getProjectBySlug,
} from '@/services/projects/projectService';
import { getRelatedProjectsForSkill, getSkills } from '@/services/content/contentService';
import { projectsRegistry } from '@/data/projects';

describe('Project & content services', () => {
  it('orders featured projects with Hunter first by priority', () => {
    const featured = getFeaturedProjects();
    expect(featured.length).toBe(6);
    expect(featured[0]?.slug).toBe('hunter');
    expect(featured[1]?.slug).toBe('gestao-estoque-xai');
    expect(featured[2]?.slug).toBe('segmentacao-medica');
    expect(featured[3]?.slug).toBe('matcher-de-produtos');
    expect(featured[4]?.slug).toBe('keymatcher');
    expect(featured[5]?.slug).toBe('extracao-ia');
  });

  it('filters projects by category, area, status, technology, and search query', () => {
    const thirdParty = filterAndSortProjects({ categoryId: 'third-party' });
    expect(thirdParty.map((p) => p.slug)).toEqual(['matcher-de-produtos']);

    const experimental = filterAndSortProjects({ status: 'experimental' });
    expect(experimental.map((p) => p.slug)).toEqual(['keymatcher']);

    const visionArea = filterAndSortProjects({ areaId: 'computer-vision' });
    expect(visionArea.map((p) => p.slug)).toEqual(['keymatcher']);

    const pgMatches = filterAndSortProjects({ technology: 'PostgreSQL' });
    expect(pgMatches.map((p) => p.slug)).toEqual(['hunter', 'matcher-de-produtos']);

    const searchEn = filterAndSortProjects({ searchQuery: 'contour', locale: 'en' });
    expect(searchEn.map((p) => p.slug)).toEqual(['keymatcher']);
  });

  it('excludes hidden projects from public queries', () => {
    const hiddenCopy = [
      ...projectsRegistry,
      {
        ...projectsRegistry[0]!,
        id: 'secret-draft',
        slug: 'secret-draft',
        visibility: 'hidden' as const,
      },
    ];
    expect(getProjectBySlug('secret-draft', hiddenCopy)).toBeUndefined();
  });

  it('resolves related projects for skills dynamically', () => {
    const skills = getSkills();
    const minio = skills.find((s) => s.id === 'minio');
    expect(minio).toBeDefined();
    const minioProjects = getRelatedProjectsForSkill(minio!);
    expect(minioProjects.map((p) => p.slug)).toEqual(['hunter']);

    const dtw = skills.find((s) => s.id === 'dtw');
    expect(dtw).toBeDefined();
    expect(getRelatedProjectsForSkill(dtw!).map((p) => p.slug)).toEqual(['keymatcher']);
  });
});
