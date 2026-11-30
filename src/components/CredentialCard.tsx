import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '../i18n';
import type { Certificate } from '../types';

interface CredentialCardProps {
  item: Certificate;
  icon: LucideIcon;
  headingAs?: 'h3' | 'h4' | 'h5';
  mutedProvider?: boolean;
}

export function CredentialCard({
  item,
  icon: Icon,
  headingAs: Heading = 'h4',
  mutedProvider = false,
}: CredentialCardProps) {
  const { t } = useLanguage();
  const providerText = 'key' in item.provider ? t(item.provider.key) : item.provider.text;

  const content = (
    <>
      <Icon className="shrink-0 text-slate-900 dark:text-white" />
      <div>
        <Heading className="font-semibold text-slate-900 dark:text-white">{t(item.name)}</Heading>
        <p
          className={`mt-1 text-sm ${
            mutedProvider
              ? 'text-slate-600 dark:text-slate-300'
              : 'text-slate-700 dark:text-slate-200'
          }`}
        >
          {providerText}
        </p>
      </div>
    </>
  );

  if (item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex gap-4 rounded-xl border border-slate-300 bg-surface p-5 transition hover:border-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-600"
      >
        {content}
      </a>
    );
  }

  return (
    <article className="flex gap-4 rounded-xl border border-slate-300 bg-surface p-5 dark:border-slate-800 dark:bg-slate-900">
      {content}
    </article>
  );
}
