import { socialLinks } from '../data/profile';
import { useLanguage } from '../i18n';

interface SocialLinksProps {
  variant?: 'minimal' | 'filled';
  className?: string;
}

export function SocialLinks({ variant = 'minimal', className = '' }: SocialLinksProps) {
  const { t } = useLanguage();

  return (
    <div className={`flex gap-4 ${className}`.trim()}>
      {socialLinks.map(({ id, label, href, icon: Icon }) => {
        const labelText = 'key' in label ? t(label.key) : label.text;
        const isExternal = href.startsWith('http');

        return (
          <a
            key={id}
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={labelText}
            title={labelText}
            className={
              variant === 'filled'
                ? 'rounded-full bg-slate-200 p-3 text-slate-700 transition hover:bg-slate-900 hover:text-white dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-white dark:hover:text-slate-900'
                : 'cursor-pointer rounded-lg text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }
          >
            {variant === 'filled' ? (
              <Icon size={20} aria-hidden="true" />
            ) : (
              <Icon aria-hidden="true" />
            )}
          </a>
        );
      })}
    </div>
  );
}
