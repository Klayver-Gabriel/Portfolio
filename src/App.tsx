import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useParams } from 'react-router-dom';
import type { Project } from '@/domain/types/portfolio';
import { SITE_CONFIG } from '@/config/site';
import { decodeRouteToken } from '@/utils/routeCrypto';
import { ThemeProvider } from '@/hooks/useTheme';
import { I18nProvider } from '@/hooks/useI18n';
import { MainLayout } from '@/app/layouts/MainLayout';
import { HomePage } from '@/app/routes/HomePage';
import { AboutPage } from '@/app/routes/AboutPage';
import { ProjectsPage } from '@/app/routes/ProjectsPage';
import { ProjectDetailPage } from '@/app/routes/ProjectDetailPage';
import { ResearchPage } from '@/app/routes/ResearchPage';
import { ContactPage } from '@/app/routes/ContactPage';
import { NotFoundPage } from '@/app/routes/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function OpaqueRouteDispatcher({ sourceProjects }: { sourceProjects?: Project[] }) {
  const { token } = useParams<{ token: string }>();
  const decoded = token ? decodeRouteToken(token) : null;

  if (!decoded) return <NotFoundPage />;
  if (decoded === '/sobre') return <AboutPage />;
  if (decoded === '/projetos') return <ProjectsPage sourceProjects={sourceProjects} />;
  if (decoded === '/pesquisa') return <ResearchPage />;
  if (decoded === '/contato') return <ContactPage />;
  if (decoded.startsWith('/projetos/')) {
    const slug = decoded.slice('/projetos/'.length);
    return <ProjectDetailPage sourceProjects={sourceProjects} overrideSlug={slug} />;
  }

  return <NotFoundPage />;
}

export function AppRoutes({ sourceProjects }: { sourceProjects?: Project[] }) {
  return (
    <MainLayout>
      <ScrollToTop />
      <Routes>
        <Route
          path={SITE_CONFIG.routes.home}
          element={<HomePage sourceProjects={sourceProjects} />}
        />
        <Route
          path={SITE_CONFIG.routes.opaquePattern}
          element={<OpaqueRouteDispatcher sourceProjects={sourceProjects} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </MainLayout>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </I18nProvider>
    </ThemeProvider>
  );
}

export default App;
