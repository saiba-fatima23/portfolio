
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Info,
  Search,
  Sliders,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import { PROJECT_CATEGORIES, type ProjectCategory } from '../types/portfolio';

export const ProjectsPage: React.FC = () => {
  const { data, reducedMotion } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return data.projects.filter((project) => {
      const matchesCat =
        selectedCategory === 'All' || project.category === selectedCategory;

      const q = query.trim().toLowerCase();

      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(q));

      return matchesCat && matchesQuery;
    });
  }, [data.projects, selectedCategory, query]);

  const hasSampleProjects = data.projects.some(
    (project) => project.isSamplePlaceholder
  );

  return (
    <PageShell
      title="Projects — Mission Control"
      description="Explore Saiba Fatima's projects in AI, Agentic AI, Machine Learning, Web Development, and Mobile Applications."
    >
      {/* Mission Control Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-lavender">
            ORB-03 // AEGIS MISSION CONTROL
          </span>

          <h1 className="mt-2 font-display text-4xl font-bold text-stardust sm:text-5xl">
            Systems &amp; Research Missions
          </h1>

          <p className="mt-3 max-w-2xl text-base text-muted">
            Explore my software and AI projects. Open any project to discover
            its problem statement, proposed solution, key features, and
            technology stack.
          </p>
        </div>

        <Link
          to="/dashboard"
          className="btn-secondary-cosmic self-start text-xs lg:self-auto"
        >
          <Sliders className="h-3.5 w-3.5 text-lavender" />
          <span>Manage Projects in CMS</span>
        </Link>
      </div>

      {/* Sample Data Notice */}
      {hasSampleProjects && (
        <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-cosmic/30 bg-cosmic/10 px-4 py-3 text-xs text-stardust">
          <div className="flex items-center gap-2.5">
            <Info className="h-4 w-4 shrink-0 text-cosmic" />
            <span>
              Reference showcase missions are currently displayed. Replace or
              add your own repositories anytime in the{' '}
              <Link
                to="/dashboard"
                className="font-semibold text-lavender underline"
              >
                Customization Dashboard
              </Link>
              .
            </span>
          </div>
        </div>
      )}

      {/* Category Filters and Search */}
      <div className="holo-panel mt-7 flex flex-col justify-between gap-4 rounded-2xl p-4 lg:flex-row lg:items-center">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Project domain filter"
        >
          {(['All', ...PROJECT_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                  active
                    ? 'bg-lavender text-white shadow-md shadow-lavender/30'
                    : 'bg-space/60 text-muted hover:text-stardust'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter by title or stack..."
            aria-label="Filter projects"
            className="w-full rounded-xl border border-borderglow/25 bg-space/70 py-2 pl-10 pr-3.5 text-xs text-stardust placeholder:text-muted focus:border-lavender focus:outline-none"
          />
        </div>
      </div>

      {/* Mission Cards Grid */}
      {filteredProjects.length === 0 ? (
        <div className="holo-panel mt-8 rounded-3xl p-12 text-center">
          <FolderGit2 className="mx-auto h-10 w-10 text-lavender" />

          <h2 className="mt-3 font-display text-xl font-semibold text-stardust">
            No Matching Missions Found
          </h2>

          <p className="mt-1 text-sm text-muted">
            Try clearing your search query or selecting another domain filter.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="holo-panel holo-panel-interactive group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Clickable Project Banner */}
              <Link
                to={`/projects/${project.slug}`}
                className="relative block aspect-[16/9] overflow-hidden border-b border-borderglow/20 bg-space"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-lavender/45 bg-space/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-stardust backdrop-blur-md">
                    {project.category}
                  </span>

                  <span className="rounded-full border border-cosmic/40 bg-space/85 px-2.5 py-1 font-mono text-[10px] text-cosmic backdrop-blur-md">
                    {project.status}
                  </span>
                </div>
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted">
                    <span>PROJECT // {project.year}</span>

                    {project.isSamplePlaceholder && (
                      <span className="text-[10px] text-lavender/80">
                        SAMPLE CASE STUDY
                      </span>
                    )}
                  </div>

                  <Link to={`/projects/${project.slug}`} className="mt-1.5 block">
                    <h2 className="font-display text-xl font-bold text-stardust transition group-hover:text-lavender">
                      {project.title}
                    </h2>
                  </Link>

                  <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-borderglow/20 bg-space/65 px-2.5 py-1 font-mono text-[11px] text-stardust/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-borderglow/15 pt-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-lavender hover:underline"
                  >
                    <span>Open Project Details</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-borderglow/25 bg-space/60 px-3 py-1.5 text-xs text-stardust transition hover:border-lavender/60"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    )}

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-borderglow/25 bg-space/60 px-3 py-1.5 text-xs text-stardust transition hover:border-cosmic/60"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-cosmic" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </PageShell>
  );
};

export default ProjectsPage;
