import { FeaturedProject } from '../../components/FeaturedProject';
import { ProjectCard } from '../../components/ProjectCard';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { mainProjects } from '../../data/projects';
import { useLanguage } from '../../i18n';

export function ProjectsSection() {
  const { t } = useLanguage();
  const featuredProject = mainProjects.find((project) => project.featured);
  const secondaryProjects = mainProjects.filter((project) => !project.featured);

  return (
    <section
      id="projetos"
      className="mx-auto min-h-[calc(100vh-73px)] max-w-6xl scroll-mt-24 px-6 py-24"
    >
      <SectionTitle title={t('nav.projects')} />
      <p className="mx-auto mt-6 max-w-2xl text-center leading-8 text-slate-600 dark:text-slate-300">
        {t('projects.description')}
      </p>

      {featuredProject && <FeaturedProject project={featuredProject} />}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {secondaryProjects.map((project, index) => (
          <ProjectCard key={`${project.status}-${project.key}-${index}`} project={project} />
        ))}
      </div>
    </section>
  );
}
