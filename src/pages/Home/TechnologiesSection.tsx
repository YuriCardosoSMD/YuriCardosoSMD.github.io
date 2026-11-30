import { TechCard } from '../../components/TechCard';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { studyingTechnologies, techPages } from '../../data/techPages';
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

        <div className="mt-14">
          <h3 className="text-center text-xl font-bold text-slate-900 dark:text-white">
            {t('technologies.studying')}
          </h3>
          <ul className="mt-6 flex flex-wrap justify-center gap-4">
            {studyingTechnologies.map((tech) => (
              <li
                key={tech.slug}
                className="flex items-center gap-3 rounded-xl border border-slate-300 bg-surface px-5 py-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  width={32}
                  height={32}
                  loading="lazy"
                  className="h-8 w-8 object-contain"
                />
                <span className="font-semibold text-slate-900 dark:text-white">{tech.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
