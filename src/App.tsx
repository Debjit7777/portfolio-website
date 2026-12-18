/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  AboutSection,
  ExperienceSection,
} from './components/AboutAndExperience';
import { ContactAndFooter } from './components/ContactAndFooter';
import {
  CertificationsAndAchievementsSection,
  EducationSection,
} from './components/EducationAndCredentials';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { NAV_ITEMS } from './data/portfolioData';
import {
  useActiveSection,
  usePrefersReducedMotion,
} from './hooks/usePortfolioMotion';
import { downloadResumePdf } from './utils/resumeGenerator';

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const [resumeToast, setResumeToast] = useState(false);

  const handleDownloadResume = () => {
    downloadResumePdf();
    setResumeToast(true);
    window.setTimeout(() => setResumeToast(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onDownloadResume={handleDownloadResume}
      />

      <main id="main-content">
        <HeroSection
          reducedMotion={reducedMotion}
          onDownloadResume={handleDownloadResume}
        />
        <AboutSection reducedMotion={reducedMotion} />
        <SkillsSection reducedMotion={reducedMotion} />
        <ExperienceSection reducedMotion={reducedMotion} />
        <ProjectsSection reducedMotion={reducedMotion} />
        <EducationSection reducedMotion={reducedMotion} />
        <CertificationsAndAchievementsSection reducedMotion={reducedMotion} />
        <ContactAndFooter reducedMotion={reducedMotion} />
      </main>

      {resumeToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 rounded-lg border border-blue-500/40 bg-[#0B1120] px-4 py-3 text-sm font-medium text-white shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
          <span>Downloading Debjit_Samanta_Resume.pdf</span>
        </div>
      )}
    </div>
  );
}
