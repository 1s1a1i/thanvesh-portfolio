import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, FolderGit2 } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { BrandIcon } from '../components/BrandIcon';
import { Modal } from '../components/Modal';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { projectCategories, projects } from '../data/projects';
import type { Project, ProjectCategory } from '../data/types';

const statusStyles: Record<Project['status'], string> = {
  Application: 'border-violet/40 text-lavender',
  Project: 'border-white/15 text-white/80',
  Research: 'border-purple/60 text-violet',
  'Research concept': 'border-purple/60 text-violet',
};

function StatusBadge({ status }: { status: Project['status'] }) {
  return (
    <span className={`rounded-full border bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${statusStyles[status]}`}>
      {status}
    </span>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35 }}
      className="glass glow-border group flex h-full flex-col overflow-hidden rounded-3xl bg-card/70 transition-all duration-500 hover:-translate-y-1.5"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative block aspect-[16/10] w-full overflow-hidden text-left"
        aria-label={`Open details for ${project.name}`}
      >
        <img
          src={project.cover}
          alt=""
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" aria-hidden="true" />
        <span className="display absolute left-5 top-4 text-5xl font-bold text-white/15 transition-colors group-hover:text-violet/50">
          {project.number}
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="text-xs text-muted">{project.category}</span>
        </div>
        <h3 className="display text-2xl font-bold text-white">{project.name}</h3>
        <p className="text-sm leading-relaxed text-muted">{project.summary}</p>

        {project.stack && (
          <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Technology stack">
            {project.stack.map((t) => (
              <li key={t} className="rounded-md bg-purple/10 px-2 py-1 text-xs text-lavender">
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-purple px-5 text-sm font-semibold text-white shadow-[0_0_24px_-8px_rgba(155,92,255,0.9)] transition-transform hover:-translate-y-0.5"
          >
            View Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-muted hover:border-violet/50 hover:text-white transition-colors"
            >
              <BrandIcon name="siGithub" className="h-4 w-4" /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const titleId = `project-title-${project.id}`;
  return (
    <div className="flex flex-col">
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <img src={project.cover} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" aria-hidden="true" />
        <span className="absolute bottom-4 left-6 display text-sm text-lavender/80">
          Original illustration, not a product screenshot
        </span>
      </div>

      <div className="flex flex-col gap-6 p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="display text-sm font-bold text-violet">Project {project.number}</span>
          <StatusBadge status={project.status} />
        </div>
        <h2 id={titleId} className="display text-3xl sm:text-4xl font-bold text-white">
          {project.name}
        </h2>
        <p className="text-lg leading-relaxed text-white/90">{project.summary}</p>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/5 bg-bg/50 p-5">
            <h3 className="eyebrow mb-2">Problem</h3>
            <p className="text-sm leading-relaxed text-muted">{project.problem}</p>
          </div>
          <div className="rounded-2xl border border-white/5 bg-bg/50 p-5">
            <h3 className="eyebrow mb-2">Proposed solution</h3>
            <p className="text-sm leading-relaxed text-muted">{project.solution}</p>
          </div>
        </div>

        <div>
          <h3 className="eyebrow mb-3">Key features</h3>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-white/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {project.stack && (
          <div>
            <h3 className="eyebrow mb-3">Technology stack</h3>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t} className="rounded-full border border-violet/25 bg-purple/10 px-3 py-1 text-sm text-lavender">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}

        {(project.github || project.liveDemo) && (
          <div className="flex flex-wrap gap-3 pt-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-violet/40 px-5 text-sm font-semibold text-white hover:bg-purple/15 transition-colors"
              >
                <BrandIcon name="siGithub" className="h-4 w-4" /> View on GitHub
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-purple px-5 text-sm font-semibold text-white hover:bg-violet/90 transition-colors"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" /> Live demo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Selected Works."
          subtitle="AI systems, platforms and research concepts. Each project lists only verified features and links."
        />

        <Reveal className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectCategories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={isActive}
                className={`relative min-h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-violet/60 bg-purple/25 text-white'
                    : 'border-white/10 text-muted hover:border-violet/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
          <span className="ml-auto hidden items-center gap-2 text-sm text-muted sm:flex" aria-live="polite">
            <FolderGit2 className="h-4 w-4 text-violet" aria-hidden="true" />
            {visible.length} {visible.length === 1 ? 'project' : 'projects'}
          </span>
        </Reveal>

        <LayoutGroup>
          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} onOpen={setSelected} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <Modal open={selected !== null} onClose={close} labelledBy={selected ? `project-title-${selected.id}` : 'project-title'}>
        {selected && <ProjectDetails project={selected} />}
      </Modal>
    </section>
  );
}
