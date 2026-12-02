import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import type { Project } from '@/domain/types/portfolio';
import { SITE_CONFIG } from '@/config/site';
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

export function AppRoutes({ sourceProjects }: { sourceProjects?: Project[] }) {
  return (
    <MainLayout>
      <ScrollToTop />
      <Routes>
        <Route
          path={SITE_CONFIG.routes.home}
          element={<HomePage sourceProjects={sourceProjects} />}
        />
        <Route path={SITE_CONFIG.routes.about} element={<AboutPage />} />
        <Route
          path={SITE_CONFIG.routes.projects}
          element={<ProjectsPage sourceProjects={sourceProjects} />}
        />
        <Route
          path={SITE_CONFIG.routes.projectDetail}
          element={<ProjectDetailPage sourceProjects={sourceProjects} />}
        />
        <Route path={SITE_CONFIG.routes.research} element={<ResearchPage />} />
        <Route path={SITE_CONFIG.routes.contact} element={<ContactPage />} />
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
