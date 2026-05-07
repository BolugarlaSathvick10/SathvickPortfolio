import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { BackToTop } from './components/BackToTop';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { SectionHeading } from './components/SectionHeading';
import { Skills } from './components/Skills';
import { navLinks } from './data/navLinks';
import { useActiveSection } from './hooks/useActiveSection';
import { useDarkMode } from './hooks/useDarkMode';

const sectionIds = navLinks.map((link) => link.id);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useDarkMode();

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <LoadingScreen isVisible={isLoading} />
      <Navbar
        activeSection={activeSection}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((currentValue) => !currentValue)}
        onMenuClose={() => setMenuOpen(false)}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <main className="relative">
        <Hero />

        <section id="about" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="About"
              title="A student portfolio built to impress recruiters and internship teams"
              description="A focused introduction to my academic background, interests, and the development path I am building through projects and problem solving."
            />
            <About />
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Skills"
              title="Technical skills organized for quick scanning"
              description="Each category pairs an icon with a clear visual progress indicator so the page stays readable and beginner-friendly."
            />
            <Skills />
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Projects"
              title="Hands-on applications that show practical full-stack thinking"
              description="The project cards highlight problem solving, stack choices, and the value each product is designed to deliver."
            />
            <Projects />
          </div>
        </section>

        <section id="achievements" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Achievements"
              title="Milestones that demonstrate consistency and growth"
              description="A timeline-style display keeps the section compact while still making the results easy to scan."
            />
            <Achievements />
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Contact"
              title="Let’s connect for internships, placements, or project opportunities"
              description="The form includes local validation and a clear message state, so the interaction feels polished even without a backend."
            />
            <Contact />
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}