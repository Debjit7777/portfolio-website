import { ArrowUpRight, Briefcase, Check } from 'lucide-react';
import { PORTFOLIO_PROFILE, WORK_EXPERIENCE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/usePortfolioMotion';

interface SectionMotionProps {
  reducedMotion: boolean;
}

export function AboutSection({ reducedMotion }: SectionMotionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>(reducedMotion);

  return (
    <section
      id="about"
      ref={ref}
      data-visible={visible}
      className="reveal-section py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
              About Me
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Focused on clean, responsive web interfaces and practical engineering.
            </h2>
            <p className="mt-6 text-base leading-[1.75] text-slate-300">
              {PORTFOLIO_PROFILE.aboutParagraph}
            </p>
            <div className="mt-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
              >
                <span>Get in touch for opportunities</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0B1120]">
              <dl className="divide-y divide-slate-800/80 text-sm">
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="text-slate-400">Full Name</dt>
                  <dd className="font-medium text-white text-right">
                    {PORTFOLIO_PROFILE.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="text-slate-400">Location</dt>
                  <dd className="font-medium text-white text-right">
                    {PORTFOLIO_PROFILE.location}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="text-slate-400">Education</dt>
                  <dd className="font-medium text-white text-right tabular-nums">
                    B.Tech (2021–2025)
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="text-slate-400">Experience</dt>
                  <dd className="font-medium text-blue-400 text-right tabular-nums">
                    {WORK_EXPERIENCE.duration}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="text-slate-400">WhatsApp</dt>
                  <dd className="font-medium text-white text-right tabular-nums">
                    {PORTFOLIO_PROFILE.whatsappNumber}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection({ reducedMotion }: SectionMotionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>(reducedMotion);

  return (
    <section
      id="experience"
      ref={ref}
      data-visible={visible}
      className="reveal-section border-t border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
            Work Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hands-on web development experience.
          </h2>
        </div>

        <article className="mt-10 rounded-xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-8 transition-colors duration-200 hover:border-slate-700">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-600/10 text-blue-400">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {WORK_EXPERIENCE.role}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Frontend &amp; Application Development
                </p>
              </div>
            </div>
            <p className="font-mono text-sm font-medium text-blue-400 tabular-nums">
              {WORK_EXPERIENCE.duration}
            </p>
          </div>

          <ul className="mt-6 space-y-4">
            {WORK_EXPERIENCE.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-300">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600/15 text-blue-400">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-sm sm:text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
