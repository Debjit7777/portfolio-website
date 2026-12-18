import { ExternalLink, Eye, FolderCode, Github, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  PORTFOLIO_PROFILE,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';
import { useScrollReveal } from '../hooks/usePortfolioMotion';

interface ProjectsSectionProps {
  reducedMotion: boolean;
}

export function ProjectsSection({ reducedMotion }: ProjectsSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>(reducedMotion);
  const [filter, setFilter] = useState<'all' | 'html-css' | 'javascript'>('all');
  const [activeProject, setActiveProject] = useState<{
    project: ProjectItem;
    intent: 'overview' | 'demo' | 'github';
  } | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'javascript') {
      return project.technologies.includes('JavaScript');
    }
    return !project.technologies.includes('JavaScript');
  });

  const handleLinkAction = (
    project: ProjectItem,
    intent: 'demo' | 'github'
  ) => {
    const targetUrl = intent === 'demo' ? project.liveDemoUrl : project.githubUrl;
    if (targetUrl) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setActiveProject({ project, intent });
  };

  return (
    <section
      id="projects"
      ref={ref}
      data-visible={visible}
      className="reveal-section border-t border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
              Selected Projects
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Web applications and interface builds.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by technology"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1120] p-1 self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All ({PROJECTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'html-css'}
              onClick={() => setFilter('html-css')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'html-css'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              HTML &amp; CSS
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'javascript'}
              onClick={() => setFilter('javascript')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'javascript'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              JavaScript
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const isBroken = Boolean(brokenImages[project.id]);
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0B1120] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40"
              >
                {/* Project Visual Preview */}
                <button
                  type="button"
                  onClick={() => setActiveProject({ project, intent: 'overview' })}
                  aria-label={`Inspect ${project.title} preview`}
                  className="relative aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-[#070B17] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  {!isBroken ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] to-[#172554] p-6 text-center">
                      <FolderCode className="h-8 w-8 text-blue-400" aria-hidden="true" />
                      <p className="mt-3 font-display text-base font-semibold text-white">
                        {project.title}
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/65 via-transparent to-transparent"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-[#050814]/85 px-2.5 py-1 text-xs font-medium text-slate-200 border border-slate-700/80 opacity-90 transition-opacity group-hover:opacity-100">
                    <Eye className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>Preview</span>
                  </span>
                </button>

                {/* Project Body */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Unboxed Typographic Metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-blue-400">
                    <span>{project.technologies.join(' · ')}</span>
                    {project.teamInfo && (
                      <>
                        <span aria-hidden="true" className="text-slate-600">
                          /
                        </span>
                        <span className="text-slate-400">{project.teamInfo}</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-xl font-semibold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleLinkAction(project, 'demo')}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </button>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#070B17] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub Source Code</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleLinkAction(project, 'github')}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#070B17] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub Source Code</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Lightbox & Link Configuration Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0B1120] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 p-5 sm:p-6">
              <div>
                <p className="font-mono text-xs text-blue-400">
                  {activeProject.project.technologies.join(' · ')}
                  {activeProject.project.teamInfo
                    ? ` / ${activeProject.project.teamInfo}`
                    : ''}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-bold text-white sm:text-2xl"
                >
                  {activeProject.project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#050814]">
                <img
                  src={activeProject.project.image}
                  alt={activeProject.project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-video w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeProject.project.description}
              </p>

              <div className="mt-5 border-t border-slate-800/80 pt-5">
                <h4 className="text-sm font-semibold text-white">Key Highlights</h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {activeProject.project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Transparent Editable Placeholder Link Notice */}
              <div className="mt-6 rounded-xl border border-slate-800 bg-[#070B17] p-4">
                <p className="text-xs font-semibold text-blue-400">
                  {activeProject.intent === 'github'
                    ? 'GitHub Repository Link Placeholder'
                    : activeProject.intent === 'demo'
                      ? 'Live Demo Link Placeholder'
                      : 'Project Links'}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  The direct URL for this project has not been attached yet. You can add
                  the live URL or repository link in{' '}
                  <code className="font-mono text-slate-200">
                    src/data/portfolioData.ts
                  </code>{' '}
                  (<code className="font-mono text-slate-200">liveDemoUrl</code> /{' '}
                  <code className="font-mono text-slate-200">githubUrl</code>).
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={PORTFOLIO_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Visit Debjit&apos;s GitHub Profile</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
