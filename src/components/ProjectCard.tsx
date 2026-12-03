import { Code2, Play } from 'lucide-react';
import { useLanguage } from '../i18n';
import type { ProjectItem } from '../types';
import { ProjectImage } from './ProjectImage';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Tag } from './ui/Tag';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLanguage();
  const { status, title, description, technologies, icon: Icon, image, alt, repo, demoUrl } =
    project;

  return (
    <Card className="group overflow-hidden shadow-sm transition hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-slate-900 hover:shadow-md dark:hover:border-slate-600">
      {image ? (
        <ProjectImage
          src={image}
          alt={t(alt ?? 'alt.project')}
          className="h-48 w-full object-cover"
        />
      ) : (
        <div className="flex h-48 items-center justify-center bg-surface dark:bg-slate-800">
          <Icon
            size={48}
            aria-hidden="true"
            className="text-slate-900 transition group-hover:scale-110 dark:text-white"
          />
        </div>
      )}

      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t(title)}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {t(description ?? 'projects.comingSoon')}
        </p>
        {technologies && (
          <div className="mt-4 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <Tag key={technology} variant="compact">
                {t(technology)}
              </Tag>
            ))}
          </div>
        )}
        {status === 'active' && repo && (
          <div className="mt-4 flex flex-wrap gap-3">
            {demoUrl && (
              <Button
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                aria-label={`${t(title)} - ${t('projects.demo')}`}
              >
                {t('projects.demo')} <Play size={16} aria-hidden="true" />
              </Button>
            )}
            <Button
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              aria-label={`${t(title)} - ${demoUrl ? t('projects.code') : t('projects.repository')}`}
            >
              {demoUrl ? t('projects.code') : t('projects.repository')}{' '}
              <Code2 size={16} aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
