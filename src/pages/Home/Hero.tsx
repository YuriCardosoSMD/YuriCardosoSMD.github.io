import { SocialLinks } from '../../components/SocialLinks';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../i18n';

export function Hero() {
  const { language, t } = useLanguage();
  const isEnglish = language === 'en-US';

  return (
    <section
      id="home"
      className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl grid-cols-1 items-center gap-10 scroll-mt-24 px-6 py-24 lg:grid-cols-2"
    >
      <div className="max-w-3xl">
        <h1 className="text-5xl font-black tracking-tight text-slate-900 sm:text-7xl dark:text-white">
          {t('hero.title')}
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          {t('hero.description')}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="#projetos">{t('hero.projects')}</Button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="w-full max-w-xl justify-self-center rounded-3xl border border-slate-300 bg-surface p-8 font-mono text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-6 flex gap-2">
          <span className="h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-600" />
        </div>
        <p className="text-slate-500 dark:text-slate-400">
          {isEnglish ? 'const focus = {' : 'const foco = {'}
        </p>
        <p className="pl-4 text-slate-700 dark:text-slate-200">backEnd: ['TypeScript', 'Node.js'],</p>
        <p className="pl-4 text-slate-700 dark:text-slate-200">
          {isEnglish ? "data: 'SQL'," : "dados: 'SQL',"}
        </p>
        <p className="text-slate-500 dark:text-slate-400">{'}'};</p>
      </div>

      <SocialLinks variant="minimal" className="lg:col-start-1 lg:row-start-2" />
    </section>
  );
}
