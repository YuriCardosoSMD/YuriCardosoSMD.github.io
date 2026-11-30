import { AboutSummary } from './AboutSummary';
import { Hero } from './Hero';
import { ProjectsSection } from './ProjectsSection';
import { TechnologiesSection } from './TechnologiesSection';

export function Home() {
  return (
    <main>
      <Hero />
      <AboutSummary />
      <ProjectsSection />
      <TechnologiesSection />
    </main>
  );
}
