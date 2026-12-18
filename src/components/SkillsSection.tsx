import { Code2, Database, Terminal, Wrench } from 'lucide-react';
import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/usePortfolioMotion';

interface SkillsSectionProps {
  reducedMotion: boolean;
}

const CATEGORY_ICONS = {
  frontend: Code2,
  programming: Terminal,
  database: Database,
  tools: Wrench,
} as const;

export function SkillsSection({ reducedMotion }: SkillsSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>(reducedMotion);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleGroups =
    selectedCategory === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedCategory);

  return (
    <section
      id="skills"
      ref={ref}
      data-visible={visible}
      className="reveal-section border-t border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
              Technical Skills
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Core languages, frameworks, databases, and tools.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1120] p-1 self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === group.id}
                onClick={() => setSelectedCategory(group.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === group.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleGroups.map((group) => {
            const IconComponent =
              CATEGORY_ICONS[group.id as keyof typeof CATEGORY_ICONS] ?? Code2;
            return (
              <article
                key={group.id}
                className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-600/10 text-blue-400">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{group.description}</p>
                  </div>
                </div>

                <ul className="mt-5 divide-y divide-slate-800/80 border-t border-slate-800/80">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <span className="font-medium text-slate-100">{skill.name}</span>
                      <span className="text-right text-xs text-slate-400 sm:text-sm">
                        {skill.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
