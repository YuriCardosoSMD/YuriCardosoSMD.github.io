import { TechCard } from '../../components/TechCard';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { techPages } from '../../data/techPages';
import { useLanguage } from '../../i18n';

export function TechnologiesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="linguagens"
      className="min-h-[calc(100vh-73px)] scroll-mt-24 bg-muted px-6 py-24 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={t('nav.technologies')} />
        <p className="mx-auto mt-6 max-w-2xl text-center leading-8 text-slate-600 dark:text-slate-300">
          {t('technologies.description')}
        </p>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {techPages.map((tech) => (
            <TechCard key={tech.slug} tech={tech} />
          ))}
        </div>
      </div>
    </section>
  );
}
