import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds = []) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const getSections = () =>
      sectionIds
        .map((sectionId) => document.getElementById(sectionId))
        .filter(Boolean);

    const updateActiveSection = () => {
      const sections = getSections();
      if (sections.length === 0) {
        return;
      }

      const scrollPosition = window.scrollY + 180;
      const lastSection = sections[sections.length - 1];
      const reachedBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (reachedBottom && lastSection?.id) {
        setActiveSection(lastSection.id);
        return;
      }

      let currentSectionId = sections[0].id;

      sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition) {
          currentSectionId = section.id;
        }
      });

      setActiveSection(currentSectionId);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [sectionIds]);

  return activeSection;
}