import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import type { Project } from '@/domain/types/portfolio';
import { getProjectDetailRoute, SITE_CONFIG } from '@/config/site';
import { decodeRouteToken, encodeRoute } from '@/utils/routeCrypto';
import { ThemeProvider } from '@/hooks/useTheme';
import { I18nProvider } from '@/hooks/useI18n';
import { AppRoutes } from '@/App';
import { projectsRegistry } from '@/data/projects';

function renderAtRoute(route: string, sourceProjects?: Project[]) {
  return render(
    <ThemeProvider>
      <I18nProvider initialLocale="pt-BR">
        <MemoryRouter initialEntries={[route]}>
          <AppRoutes sourceProjects={sourceProjects} />
        </MemoryRouter>
      </I18nProvider>
    </ThemeProvider>,
  );
}

describe('Portfolio UI, navigation, theme, i18n, opaque routes, and modularity', () => {
  it('encodes internal routes into opaque /r/ tokens and rejects tampered tokens', () => {
    const encodedAbout = encodeRoute('/sobre');
    const encodedProject = encodeRoute('/projetos/hunter');

    expect(encodedAbout.startsWith('/r/')).toBe(true);
    expect(encodedAbout).not.toContain('sobre');
    expect(encodedProject.startsWith('/r/')).toBe(true);
    expect(encodedProject).not.toContain('hunter');
    expect(encodedProject).not.toContain('projetos');

    expect(decodeRouteToken(encodedAbout.replace('/r/', ''))).toBe('/sobre');
    expect(decodeRouteToken(encodedProject.replace('/r/', ''))).toBe('/projetos/hunter');
    expect(decodeRouteToken('invalid-tampered-token')).toBeNull();
  });

  it('renders home page with featured projects, theme toggle, and language switcher', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    expect(screen.getByRole('heading', { level: 1, name: 'Klayver Gabriel' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Klayver Gabriel' })).toBeInTheDocument();
    expect(screen.getByText('Hunter')).toBeInTheDocument();
    expect(screen.getAllByText('KeyMatcher').length).toBeGreaterThan(0);

    // Navigation links use opaque routes without plaintext route slugs
    const projectsNavLinks = screen.getAllByRole('link', { name: 'Projetos' });
    expect(projectsNavLinks[0]?.getAttribute('href')).toMatch(/^\/r\//);
    expect(projectsNavLinks[0]?.getAttribute('href')).not.toContain('projetos');

    // Theme toggle switches dark <-> light
    const themeButton = screen.getByRole('button', { name: /Ativar tema claro/i });
    await user.click(themeButton);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    // Language switch toggles pt-BR <-> en
    const langButton = screen.getByRole('button', { name: /Alterar idioma/i });
    await user.click(langButton);
    expect(screen.getByText('Featured Projects')).toBeInTheDocument();
    expect(screen.getByText('Product Entity Matcher')).toBeInTheDocument();
  });

  it('filters projects dynamically and handles empty search states', async () => {
    const user = userEvent.setup();
    renderAtRoute(SITE_CONFIG.routes.projects);

    const searchInput = screen.getByPlaceholderText(/Buscar por título/i);
    await user.type(searchInput, 'Deep Learning');

    expect(
      screen.getByText('Segmentação de Imagens Médicas com Deep Learning'),
    ).toBeInTheDocument();
    expect(screen.queryByText('Hunter')).not.toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, 'termo-inexistente-xyz');
    expect(
      screen.getByText('Nenhum projeto corresponde aos filtros selecionados'),
    ).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /Limpar filtros/i })[0]!);
    expect(screen.getByText('Hunter')).toBeInTheDocument();
  });

  it('opens project case study pages via opaque routes and hides private repo URLs', () => {
    renderAtRoute(getProjectDetailRoute('segmentacao-medica'));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Segmentação de Imagens Médicas com Deep Learning/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Código-fonte privado/i).length).toBeGreaterThan(0);
    expect(screen.queryByRole('link', { name: /Acessar GitHub/i })).not.toBeInTheDocument();
  });

  it('reveals related projects when clicking a technical skill', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    const minioBtn = screen.getByRole('button', { name: /MinIO/i });
    await user.click(minioBtn);

    const skillRegion = screen.getByRole('region', { name: 'MinIO' });
    expect(skillRegion).toHaveTextContent('Hunter');
  });

  it('renders about, research, contact (with Gmail, mailto, and copy), and 404 routes cleanly', () => {
    const { unmount } = renderAtRoute(SITE_CONFIG.routes.about);
    expect(screen.getByRole('heading', { level: 1, name: /Sobre Mim/i })).toBeInTheDocument();
    unmount();

    const res2 = renderAtRoute(SITE_CONFIG.routes.research);
    expect(
      screen.getByRole('heading', { level: 1, name: /Pesquisa & Experiências/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Nenhuma publicação cadastrada até o momento/i),
    ).toBeInTheDocument();
    res2.unmount();

    const res3 = renderAtRoute(SITE_CONFIG.routes.contact);
    expect(screen.getByRole('heading', { level: 1, name: /Contato/i })).toBeInTheDocument();
    expect(screen.getByText('avviolaouclassico@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('curriculo-klayver-gabriel.pdf')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Copiar e-mail/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Abrir no Gmail/i })).toHaveAttribute(
      'href',
      expect.stringContaining('mail.google.com'),
    );
    expect(screen.getByRole('link', { name: /App de e-mail/i })).toHaveAttribute(
      'href',
      'mailto:avviolaouclassico@gmail.com',
    );
    res3.unmount();

    // Unknown or plaintext routes fall through to 404
    renderAtRoute('/sobre');
    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('supports adding a new project in data without altering any UI components', () => {
    const customProject: Project = {
      id: 'new-vision-lab',
      slug: 'new-vision-lab',
      title: { 'pt-BR': 'VisionLab Pipeline', en: 'VisionLab Pipeline' },
      shortDescription: {
        'pt-BR': 'Novo experimento modular de visão computacional.',
        en: 'New modular computer vision experiment.',
      },
      description: {
        'pt-BR': 'Descrição completa do experimento modular.',
        en: 'Full description of modular experiment.',
      },
      categoryId: 'research-rd',
      projectType: 'experimental',
      status: 'research',
      role: { 'pt-BR': 'Pesquisador', en: 'Researcher' },
      ownership: { 'pt-BR': 'Pesquisa própria', en: 'Own research' },
      contribution: {
        'pt-BR': ['Implementação de módulo experimental.'],
        en: ['Experimental module implementation.'],
      },
      technologies: ['Python', 'Docker'],
      areas: ['computer-vision'],
      repositoryVisibility: 'public',
      repositoryUrl: 'https://github.com/example/visionlab',
      featured: true,
      featuredPriority: 10,
      visibility: 'visible',
      sections: [
        {
          id: 'overview',
          order: 1,
          title: { 'pt-BR': 'Visão Geral', en: 'Overview' },
          content: {
            'pt-BR': 'Conteúdo dinâmico gerado sem alterar UI.',
            en: 'Dynamic content rendered without touching UI.',
          },
        },
      ],
    };

    const extendedCatalog = [...projectsRegistry, customProject];

    const gallery = renderAtRoute(SITE_CONFIG.routes.projects, extendedCatalog);
    expect(screen.getByText('VisionLab Pipeline')).toBeInTheDocument();
    gallery.unmount();

    renderAtRoute(getProjectDetailRoute('new-vision-lab'), extendedCatalog);
    expect(
      screen.getByRole('heading', { level: 1, name: 'VisionLab Pipeline' }),
    ).toBeInTheDocument();
    const githubLinks = screen.getAllByRole('link', { name: /Acessar GitHub/i });
    expect(githubLinks.length).toBeGreaterThan(0);
    expect(githubLinks[0]).toHaveAttribute(
      'href',
      'https://github.com/example/visionlab',
    );
  });
});
