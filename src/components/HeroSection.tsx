import { ArrowRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { useTypingRoles } from '../hooks/usePortfolioMotion';

interface HeroSectionProps {
  reducedMotion: boolean;
  onDownloadResume: () => void;
}

export function HeroSection({ reducedMotion, onDownloadResume }: HeroSectionProps) {
  const typedRole = useTypingRoles(PORTFOLIO_PROFILE.typingRoles, reducedMotion);
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.14),transparent_55%)] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                Location: {PORTFOLIO_PROFILE.location}
              </span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="text-blue-400 font-medium">
                {PORTFOLIO_PROFILE.roleLine}
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] text-balance">
              {PORTFOLIO_PROFILE.headline}
            </h1>

            <div className="mt-4 flex min-h-[2rem] items-center">
              <span className="sr-only">{PORTFOLIO_PROFILE.roleLine}</span>
              <p
                aria-hidden="true"
                className="font-mono text-base font-medium text-blue-400 sm:text-lg"
              >
                {typedRole}
                {!reducedMotion && <span className="typing-caret" />}
              </p>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              &ldquo;{PORTFOLIO_PROFILE.tagline}&rdquo;
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 active:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1120] px-5 py-3 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#101930] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-5 py-3 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-600 hover:bg-slate-900/70 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>

              {PORTFOLIO_PROFILE.linkedinUrl && (
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-5 py-3 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-600 hover:bg-slate-900/70 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Portrait Visual Column */}
          <div className="flex items-stretch lg:col-span-5">
            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-800/90 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.14),rgba(11,17,32,1)_72%)] p-8 text-center min-h-[340px] sm:min-h-[400px] lg:min-h-[430px]">
              {!imageError ? (
                <div className="relative flex h-60 w-60 items-center justify-center rounded-full border border-blue-500/30 bg-[#0F172A] p-2 shadow-2xl sm:h-68 sm:w-68">
                  <img
                    src={PORTFOLIO_PROFILE.portraitImage}
                    alt={PORTFOLIO_PROFILE.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-blue-500/40 bg-blue-600/15 font-display text-3xl font-bold text-blue-300">
                  {PORTFOLIO_PROFILE.initials}
                </div>
              )}

              <div className="mt-6">
                <p className="font-display text-lg font-semibold text-white">
                  {PORTFOLIO_PROFILE.name}
                </p>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Frontend &amp; Software Development · {PORTFOLIO_PROFILE.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Highlights Strip Below Hero Split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-y border-slate-800/80 py-6 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl font-semibold text-white tabular-nums">
              4 Months
            </p>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Web Development Experience
            </p>
          </div>
          <div>
            <p className="font-display text-xl font-semibold text-white tabular-nums">
              B.Tech (2021–2025)
            </p>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              CGPA: 7.2 · GNIT, Kolkata
            </p>
          </div>
          <div>
            <p className="font-display text-xl font-semibold text-white tabular-nums">
              4 Projects
            </p>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Responsive &amp; Interactive Builds
            </p>
          </div>
          <div>
            <p className="font-display text-xl font-semibold text-white tabular-nums">
              4 Certifications
            </p>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              UCSD · IBM · Accenture · ARDENT
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
