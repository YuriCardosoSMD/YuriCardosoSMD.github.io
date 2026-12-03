import { ArrowLeft, Award, CalendarDays, Globe, GraduationCap, Mail, Users } from 'lucide-react';
import { CredentialCard } from '../components/CredentialCard';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Tag } from '../components/ui/Tag';
import { certificateGroups } from '../data/certificates';
import { education } from '../data/education';
import { events } from '../data/events';
import { experiences } from '../data/experiences';
import { profile } from '../data/profile';
import { useLanguage } from '../i18n';

export function About() {
  const { t } = useLanguage();

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-7xl px-6 py-20">
      <SectionTitle title={t('about.title')} as="h1" />
      <Button href={profile.resumeUrl} download className="mx-auto mt-8 flex w-fit">
        {t('resume.download')}
      </Button>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Card className="p-8 md:col-span-2">
          <h2 className="flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-white">
            <Users aria-hidden="true" /> {t('about.profile')}
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-700 dark:text-slate-200">
            {t('about.profileText')}
          </p>
        </Card>

        <Card className="p-8">
          <h2 className="flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-white">
            <Globe aria-hidden="true" /> {t('about.languages')}
          </h2>
          <ul className="mt-5 space-y-3 text-base text-slate-700 dark:text-slate-200">
            <li>
              <strong>{t('language.english')}:</strong> {t('level.advanced')}
            </li>
            <li>
              <strong>{t('language.spanish')}:</strong> {t('level.basic')}
            </li>
            <li>
              <strong>{t('language.french')}:</strong> {t('level.basic')}
            </li>
          </ul>
        </Card>

        <Card className="p-8">
          <h2 className="flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-white">
            <Mail aria-hidden="true" /> {t('about.contact')}
          </h2>
          <p className="mt-5 text-base text-slate-700 dark:text-slate-200">
            <strong>{t('about.location')}:</strong> {profile.city}
            <br />
            <strong>{t('social.email')}:</strong>{' '}
            <a href={`mailto:${profile.email}`} className="hover:underline">
              {profile.email}
            </a>
          </p>
        </Card>
      </div>

      <section className="mt-24">
        <SectionTitle title={t('about.experiences')} />
        <div className="relative mt-10 space-y-8 border-l-2 border-slate-300 pl-6 dark:border-slate-800 sm:pl-10">
          {experiences.map(({ key, company }) => (
            <Card key={key} className="relative p-6 sm:p-8">
              <span
                aria-hidden="true"
                className="absolute -left-[2.05rem] top-8 h-4 w-4 rounded-full border-4 border-page bg-slate-900 sm:-left-[2.55rem] dark:border-slate-950 dark:bg-white"
              />
              <div className="flex flex-col justify-between gap-3 sm:flex-row">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {t(`experience.${key}.role`)}
                  </h3>
                  <p className="mt-1 font-medium text-slate-700 dark:text-slate-300">{company}</p>
                </div>
                <Tag variant="subtle" className="h-fit w-fit px-3 py-1">
                  {t(`experience.${key}.period`)}
                </Tag>
              </div>
              <p className="mt-5 text-base leading-7 text-slate-700 dark:text-slate-200">
                {t(`experience.${key}.description`)}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <SectionTitle title={t('about.education')} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {education.map(({ key, institution }) => (
            <Card key={key} className="p-8">
              <GraduationCap className="text-slate-900 dark:text-white" aria-hidden="true" />
              <span className="mt-4 inline-block text-sm font-semibold text-slate-700 dark:text-slate-300">
                {t(`education.${key}.period`)}
              </span>
              <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                {t(`education.${key}.course`)}
              </h3>
              <p className="mt-2 text-base text-slate-700 dark:text-slate-200">{institution}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <SectionTitle title={t('about.courses')} />
        <h3 className="mt-10 text-2xl font-bold text-slate-900 dark:text-white">
          {t('about.certifications')}
        </h3>
        <div className="mt-6 space-y-10">
          {certificateGroups.map(({ key, items }) => (
            <div key={key}>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                {t(`certificate.${key}`)}
              </h4>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {items.map((item) => (
                  <CredentialCard key={item.key} item={item} icon={Award} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-10 text-2xl font-bold text-slate-900 dark:text-white">
          {t('about.events')}
        </h3>
        <div className="mt-6 grid gap-4">
          {events.map((item) => (
            <CredentialCard key={item.key} item={item} icon={CalendarDays} mutedProvider />
          ))}
        </div>
      </section>

      <Button href="#home" className="mx-auto mt-16 flex w-fit">
        <ArrowLeft size={18} aria-hidden="true" /> {t('about.back')}
      </Button>
    </main>
  );
}
