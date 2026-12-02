import { describe, expect, it } from 'vitest';
import { validatePortfolioDataset } from '@/services/validation/validateData';
import { projectsRegistry } from '@/data/projects';

describe('Portfolio dataset integrity & confidentiality', () => {
  it('passes all Zod schema and referential integrity checks', () => {
    const report = validatePortfolioDataset();
    expect(report.errors).toEqual([]);
    expect(report.valid).toBe(true);
  });

  it('registers all projects with expected friendly slugs', () => {
    const slugs = projectsRegistry.map((p) => p.slug).sort();
    expect(slugs).toEqual([
      'extracao-ia',
      'gestao-estoque-xai',
      'hunter',
      'keymatcher',
      'matcher-de-produtos',
      'segmentacao-medica',
    ]);
  });

  it('strictly enforces ownership and privacy classifications', () => {
    const bySlug = Object.fromEntries(projectsRegistry.map((p) => [p.slug, p]));

    expect(bySlug['hunter']?.projectType).toBe('personal');
    expect(bySlug['hunter']?.categoryId).toBe('own-product');

    expect(bySlug['segmentacao-medica']?.projectType).toBe('collaborative');
    expect(bySlug['segmentacao-medica']?.repositoryVisibility).toBe('private');
    expect(bySlug['segmentacao-medica']?.repositoryUrl).toBeUndefined();

    expect(bySlug['matcher-de-produtos']?.projectType).toBe('third_party');
    expect(bySlug['matcher-de-produtos']?.categoryId).toBe('third-party');
    expect(bySlug['matcher-de-produtos']?.repositoryVisibility).toBe('private');

    expect(bySlug['keymatcher']?.projectType).toBe('experimental');
    expect(bySlug['keymatcher']?.status).toBe('experimental');
    expect(bySlug['keymatcher']?.repositoryVisibility).toBe('private');

    expect(bySlug['extracao-ia']?.projectType).toBe('collaborative');
    expect(bySlug['extracao-ia']?.categoryId).toBe('collaborative');
    expect(bySlug['extracao-ia']?.repositoryVisibility).toBe('private');
  });
});
