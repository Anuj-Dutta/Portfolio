import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import {
  AboutSection,
  ContactSection,
  EducationSection,
  HeroSection,
  ProjectsSection,
  SkillsSection,
  StatsSection,
  TimelineSection,
} from './components/sections';
import { portfolio } from './data/portfolio';

function App() {
  return (
    <div className="site-shell">
      <SiteHeader profile={portfolio.profile} />

      <main>
        <HeroSection portfolio={portfolio} />
        <StatsSection highlights={portfolio.highlights} />
        <AboutSection portfolio={portfolio} />
        <EducationSection education={portfolio.education} />
        <SkillsSection skillGroups={portfolio.skillGroups} />
        <ProjectsSection projects={portfolio.projects} />
        <TimelineSection timeline={portfolio.timeline} />
        <ContactSection profile={portfolio.profile} links={portfolio.links} />
      </main>

      <SiteFooter name={portfolio.profile.name} />
    </div>
  );
}

export default App;
