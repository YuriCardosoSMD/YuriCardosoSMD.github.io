import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { techPages } from './data/techPages';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { useHashRoute } from './hooks/useHashRoute';
import { useTheme } from './hooks/useTheme';
import { LanguageProvider } from './i18n';
import { About } from './pages/About';
import { Home } from './pages/Home';
import { TechPage } from './pages/TechPage';

function PortfolioLayout() {
  const { page, slug, goToSection } = useHashRoute();
  const { dark, setDark } = useTheme();
  const techPage = slug ? techPages.find((tech) => tech.slug === slug) : undefined;

  useDocumentMeta(page, techPage);

  return (
    <div className="min-h-screen bg-page text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <Header dark={dark} setDark={setDark} onNavigateSection={goToSection} />
      {page === 'home' && <Home />}
      {page === 'about' && <About />}
      {page === 'technology' && techPage && (
        <TechPage
          key={techPage.slug}
          data={techPage}
          onViewAllTechnologies={() => goToSection('linguagens')}
        />
      )}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioLayout />
    </LanguageProvider>
  );
}
