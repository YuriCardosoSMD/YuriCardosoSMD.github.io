import { profile } from '../../data/profile';
import { useLanguage } from '../../i18n';
import { SocialLinks } from '../SocialLinks';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-300 bg-page px-6 py-12 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <SocialLinks variant="filled" />
        <p className="text-sm text-slate-600 dark:text-slate-400">
          © {currentYear} {profile.name} | {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}
