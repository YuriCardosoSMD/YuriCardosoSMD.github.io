import { ArrowUpRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { profile } from '../../data/profile';
import { useLanguage } from '../../i18n';

export function AboutSummary() {
  const { t } = useLanguage();

  return (
    <section
      id="resumo"
      className="min-h-[calc(100vh-73px)] scroll-mt-24 bg-muted px-6 py-24 dark:bg-slate-900/50"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <SectionTitle title={t('home.about')} />
          <h3 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">
            {t('home.summary')}
          </h3>
          <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
            {t('home.summaryOne')}
          </p>
          <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
            {t('home.summaryTwo')}
          </p>
          <Button href="#/sobre" className="mt-8">
            {t('home.readMore')} <ArrowUpRight size={18} aria-hidden="true" />
          </Button>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-bold">
            <a href={`mailto:${profile.email}`} className="hover:underline">
              {t('home.email')}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {t('home.linkedin')}
            </a>
          </div>
        </div>

        <img
          src="/assets/foto.jpeg"
          alt={t('alt.profile')}
          width={480}
          height={640}
          loading="lazy"
          decoding="async"
          className="mx-auto aspect-[3/4] w-full max-w-sm rounded-3xl object-cover shadow-2xl"
        />
      </div>
    </section>
  );
}
