import { Award, GraduationCap, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
} from '../data/portfolioData';
import { useScrollReveal } from '../hooks/usePortfolioMotion';

interface SectionMotionProps {
  reducedMotion: boolean;
}

export function EducationSection({ reducedMotion }: SectionMotionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>(reducedMotion);

  return (
    <section
      id="education"
      ref={ref}
      data-visible={visible}
      className="reveal-section border-t border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
            Education
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic timeline and qualifications.
          </h2>
        </div>

        <ol className="relative mt-10 ml-3 space-y-6 border-l border-slate-800 pl-7 sm:ml-4 sm:pl-9">
          {EDUCATION_TIMELINE.map((edu) => (
            <li key={edu.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[35px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-blue-400 bg-[#050814] sm:-left-[43px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              </span>

              <article className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-5 sm:p-6 transition-colors duration-200 hover:border-slate-700">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap
                      className="h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <h3 className="text-lg font-semibold text-white">
                      {edu.degree}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300 tabular-nums">
                    <span className="text-blue-400">{edu.period}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span className="font-medium text-white">{edu.score}</span>
                  </div>
                </div>

                <p className="mt-2 text-sm text-slate-400">{edu.institution}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CertificationsAndAchievementsSection({
  reducedMotion,
}: SectionMotionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>(reducedMotion);

  return (
    <section
      id="certifications"
      ref={ref}
      data-visible={visible}
      className="reveal-section border-t border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
            Certifications
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Verified technical coursework &amp; simulations.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-600/10 text-blue-400">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-blue-400">{cert.issuer}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {cert.focus}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Achievements & Activities */}
        <div className="mt-16 border-t border-slate-800/70 pt-14">
          <div className="flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-blue-400" aria-hidden="true" />
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Achievements and Activities
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ACHIEVEMENTS.map((achievement, index) => (
              <article
                key={achievement}
                className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-6"
              >
                <p className="font-mono text-xs font-medium text-blue-400 tabular-nums">
                  0{index + 1}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {achievement}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
