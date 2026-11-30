import { useLanguage } from '../i18n';
import type { TechPageData } from '../types';

interface TechCardProps {
  tech: TechPageData;
}

export function TechCard({ tech }: TechCardProps) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => {
        window.location.hash = `/tecnologia/${tech.slug}`;
      }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-surface text-left shadow-sm transition hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-slate-900 hover:shadow-md dark:bg-slate-950 dark:hover:border-slate-600 ${
        tech.status === 'coming-soon'
          ? 'border-slate-300/70 opacity-75 dark:border-slate-800/70'
          : 'border-slate-300 dark:border-slate-800'
      }`}
    >
      <div className="flex h-48 items-center justify-center bg-surface dark:bg-slate-800">
        <img
          src={tech.icon}
          alt={tech.name}
          width={96}
          height={96}
          loading="lazy"
          className="h-24 w-24 object-contain transition group-hover:scale-110"
        />
      </div>
      <div className="min-h-[112px] p-6">
        <span className="block text-xl font-bold text-slate-900 dark:text-white">{tech.name}</span>
        <span className="mt-2 block text-sm text-slate-600 dark:text-slate-300">
          {tech.status === 'coming-soon'
            ? t('technologies.comingSoon')
            : `${tech.projects.length} ${t('technologies.projectCount')}`}
        </span>
      </div>
    </button>
  );
}
