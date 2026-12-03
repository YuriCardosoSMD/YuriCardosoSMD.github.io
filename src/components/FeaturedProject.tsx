import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n';
import type { ProjectItem } from '../types';
import { ProjectImage } from './ProjectImage';
import { Tag } from './ui/Tag';

interface FeaturedProjectProps {
  project: ProjectItem;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  const { t } = useLanguage();

  return (
    <article className="mt-12 overflow-hidden rounded-2xl border-2 border-slate-900 bg-slate-900 text-white shadow-lg dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900">
      <div className="grid items-center md:grid-cols-2">
        <ProjectImage
          src={project.image}
          alt={t(project.alt ?? 'alt.project')}
          className="h-full min-h-64 w-full object-cover"
        />
        <div className="p-8">
          <p className="text-sm font-bold uppercase tracking-widest opacity-70">
            {t('projects.backend')}
          </p>
          <h3 className="mt-3 text-3xl font-black">{t(project.title)}</h3>
          <p className="mt-4 leading-7 opacity-80">
            {t(project.description ?? 'projects.description')}
          </p>
          {project.technologies && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <Tag key={technology} variant="outline">
                  {t(technology)}
                </Tag>
              ))}
            </div>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 font-bold underline"
            >
              {t('projects.repository')} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
