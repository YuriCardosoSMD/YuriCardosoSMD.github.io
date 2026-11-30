import { ArrowUpRight, Code2, Github, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProjectImage } from '../components/ProjectImage';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Tag } from '../components/ui/Tag';
import { profile } from '../data/profile';
import { techPages } from '../data/techPages';
import { useLanguage, type TranslationKey } from '../i18n';
import type { TechPageData } from '../types';

interface TechPageProps {
  data: TechPageData;
  onViewAllTechnologies: () => void;
}

export function TechPage({ data, onViewAllTechnologies }: TechPageProps) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | TranslationKey>('all');

  const tags = Array.from(new Set(data.projects.flatMap((project) => project.tags)));
  const filterOptions: ('all' | TranslationKey)[] = ['all', ...tags];
  const visibleProjects =
    filter === 'all'
      ? data.projects
      : data.projects.filter((project) => project.tags.includes(filter));

  const currentIndex = techPages.findIndex((tech) => tech.slug === data.slug);
  const previous = currentIndex > 0 ? techPages[currentIndex - 1] : undefined;
  const next = currentIndex < techPages.length - 1 ? techPages[currentIndex + 1] : undefined;

  useEffect(() => {
    setFilter('all');
  }, [data.slug]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="sr-only">
        {t('nav.projects')} {data.name}
      </h1>
      <div className="flex flex-col items-center text-center">
        <img
          src={data.icon}
          alt={data.name}
          width={64}
          height={64}
          className="h-16 w-16 object-contain"
        />
        <div className="mt-6">
          <SectionTitle title={`${t('nav.projects')} ${data.name}`} />
        </div>
        {data.intro && (
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600 dark:text-slate-300">
            {t(data.intro)}
          </p>
        )}
      </div>

      {data.skills.length > 0 && (
        <section className="mt-12">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t('tech.whatPracticed')}
          </h3>
          <div className="mt-5 flex flex-wrap gap-3">
            {data.skills.map((skill) => (
              <Tag key={skill} variant="subtle">
                {t(skill)}
              </Tag>
            ))}
          </div>
        </section>
      )}

      {data.projects.length >= 4 && (
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {filterOptions.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                filter === value
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {value === 'all' ? t('tech.filter.all') : t(value)}
            </button>
          ))}
        </div>
      )}

      {data.projects.length === 0 ? (
        <Card as="div" className="mx-auto mt-12 max-w-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t('tech.inProgressTitle')}
          </h3>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            {t('tech.inProgressText')}
          </p>
          {data.repoUrl ? (
            <Button
              href={data.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6"
            >
              {t('projects.repository')} <ArrowUpRight size={18} />
            </Button>
          ) : (
            <Button
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="mt-6"
            >
              {t('tech.github')} <Github size={18} />
            </Button>
          )}
        </Card>
      ) : (
        <div className="mt-12 space-y-6">
          {visibleProjects.map((project) => (
            <Card key={project.key} className="overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="flex items-center justify-center gap-4 bg-surface p-4 dark:bg-slate-800 md:w-2/5">
                  <ProjectImage
                    key={project.key}
                    src={project.image}
                    alt={t(project.title)}
                    className="h-64 w-full object-cover"
                  />
                  {project.imageMobile && (
                    <ProjectImage
                      key={`${project.key}-mobile`}
                      src={project.imageMobile}
                      alt={`${t(project.title)} mobile view`}
                      className="h-40 w-auto object-contain"
                    />
                  )}
                </div>
                <div className="p-6 md:w-3/5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {t(project.title)}
                    </h3>
                    <Tag>
                      {project.status === 'completed'
                        ? t('status.completed')
                        : t('status.inProgress')}
                    </Tag>
                  </div>
                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                    {t(project.summary)}
                  </p>
                  <h4 className="mt-5 font-bold text-slate-900 dark:text-white">
                    {t('tech.highlights')}
                  </h4>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{t(highlight)}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{t(tag)}</Tag>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.liveUrl && (
                      <Button
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5"
                      >
                        {t('projects.demo')} <Play size={17} />
                      </Button>
                    )}
                    <Button
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      className="px-5"
                    >
                      {project.liveUrl ? t('projects.code') : t('projects.repository')}{' '}
                      <Code2 size={17} />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <nav className="mt-16 flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex flex-1 justify-start">
          {previous && (
            <a
              href={`#/tecnologia/${previous.slug}`}
              className="cursor-pointer rounded font-semibold text-slate-900 underline transition hover:text-slate-500 focus-visible:outline focus-visible:outline-2 dark:text-white"
            >
              {t('tech.previous')}
            </a>
          )}
        </div>
        <Button onClick={onViewAllTechnologies}>{t('tech.other')}</Button>
        <div className="flex flex-1 justify-end">
          {next && (
            <a
              href={`#/tecnologia/${next.slug}`}
              className="cursor-pointer rounded font-semibold text-slate-900 underline transition hover:text-slate-500 focus-visible:outline focus-visible:outline-2 dark:text-white"
            >
              {t('tech.next')}
            </a>
          )}
        </div>
      </nav>
    </main>
  );
}
