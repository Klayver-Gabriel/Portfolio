import type { Project } from '@/domain/types/portfolio';

/**
 * Descoberta automática de projetos cadastrados em `src/data/projects/items/*.ts`.
 * Para adicionar um novo projeto, basta criar um arquivo nesta pasta exportando
 * um objeto `Project` (nomeado ou default) — sem alterar componentes ou rotas.
 */
const modules = import.meta.glob<Record<string, unknown>>('./items/*.ts', {
  eager: true,
});

function extractProjects(loadedModules: Record<string, Record<string, unknown>>): Project[] {
  const collected: Project[] = [];

  for (const mod of Object.values(loadedModules)) {
    for (const exportedValue of Object.values(mod)) {
      if (
        exportedValue &&
        typeof exportedValue === 'object' &&
        'slug' in exportedValue &&
        'id' in exportedValue &&
        'sections' in exportedValue
      ) {
        collected.push(exportedValue as Project);
      }
    }
  }

  return collected;
}

export const projectsRegistry: Project[] = extractProjects(modules);
