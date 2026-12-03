import { lazy, Suspense } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { techPages } from './data/techPages';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { useHashRoute } from './hooks/useHashRoute';
import { useTheme } from './hooks/useTheme';
import { LanguageProvider, useLanguage } from './i18n';
import { Home } from './pages/Home';

const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const TechPage = lazy(() => import('./pages/TechPage').then((m) => ({ default: m.TechPage })));

function PageFallback() {
  const { t } = useLanguage();
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[50vh] max-w-6xl items-center justify-center px-6 py-20 text-sm font-semibold text-slate-600 dark:text-slate-300"
    >
      {t('loading.page')}
    </div>
  );
}

function PortfolioLayout() {
  const { page, section, slug, goToSection } = useHashRoute();
  const { dark, setDark } = useTheme();
  const techPage = slug ? techPages.find((tech) => tech.slug === slug) : undefined;

  useDocumentMeta(page, techPage);

  return (
    <div className="min-h-screen bg-page text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <Header
        dark={dark}
        setDark={setDark}
        onNavigateSection={goToSection}
        currentPage={page}
        currentSection={section}
      />
      <Suspense fallback={<PageFallback />}>
        {page === 'home' && <Home />}
        {page === 'about' && <About />}
        {page === 'technology' && techPage && (
          <TechPage
            key={techPage.slug}
            data={techPage}
            onViewAllTechnologies={() => goToSection('linguagens')}
          />
        )}
      </Suspense>
      <Footer />
    </div>
  );
}

function AppWithErrorBoundary() {
  const { t } = useLanguage();

  return (
    <ErrorBoundary
      title={t('error.title')}
      description={t('error.description')}
      reloadLabel={t('error.reload')}
    >
      <PortfolioLayout />
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppWithErrorBoundary />
    </LanguageProvider>
  );
}
