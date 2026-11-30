
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Search,
  Sliders,
  Sparkles,
} from 'lucide-react';

import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from '../types/portfolio';

export const ProjectsPage: React.FC = () => {
  const { data, reducedMotion } = usePortfolio();

  const [selectedCategory, setSelectedCategory] =
    useState<'All' | ProjectCategory>('All');

  const [query, setQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    return data.projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        project.category === selectedCategory;

      const matchesSearch =
        !searchTerm ||
        project.title.toLowerCase().includes(searchTerm) ||
        project.description.toLowerCase().includes(searchTerm) ||
        project.technologies.some((tech) =>
          tech.toLowerCase().includes(searchTerm)
        );

      return matchesCategory && matchesSearch;
    });
  }, [data.projects, selectedCategory, query]);

  return (
    <PageShell
      title="Projects | Saiba Fatima"
      description="Explore Saiba Fatima's AI, software development, and creative technology projects."
    >
      {/* Page Header */}
      <section className="relative">
        <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-lavender/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-lavender" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-lavender">
                MY CREATIVE UNIVERSE
              </span>
            </div>

            <h1 className="mt-3 font-display text-4xl font-bold text-stardust sm:text-5xl">
              Projects &amp; Innovations
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
              A collection of my work in Artificial Intelligence,
              Agentic AI, Machine Learning, and Software Development.
              Each project represents an idea transformed into
              something meaningful.
            </p>
          </div>

          <Link
            to="/dashboard"
            className="btn-secondary-cosmic self-start text-xs lg:self-auto"
          >
            <Sliders className="h-3.5 w-3.5 text-lavender" />
            <span>Manage Projects</span>
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <div className="rounded-xl border border-borderglow/20 bg-space/60 px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
              Total Projects
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-stardust">
              {data.projects.length}
            </p>
          </div>

          <div className="rounded-xl border border-borderglow/20 bg-space/60 px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
              Current View
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-lavender">
              {filteredProjects.length}
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters and Search */}
      <section className="holo-panel mt-8 flex flex-col justify-between gap-4 rounded-2xl p-4 lg:flex-row lg:items-center">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Project category filter"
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
            placeholder="Search projects or technologies..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-borderglow/25 bg-space/70 py-2.5 pl-10 pr-3.5 text-xs text-stardust placeholder:text-muted focus:border-lavender focus:outline-none"
          />
        </div>
      </section>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="holo-panel mt-8 rounded-3xl p-12 text-center">
          <FolderGit2 className="mx-auto h-10 w-10 text-lavender" />

          <h2 className="mt-4 font-display text-xl font-semibold text-stardust">
            No Projects Found
          </h2>

          <p className="mt-2 text-sm text-muted">
            Try another category or search term.
          </p>

          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-5 text-sm font-semibold text-lavender hover:underline"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: reducedMotion ? 0 : index * 0.06,
              }}
              className="holo-panel holo-panel-interactive group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Project Image */}
              <Link
                to={`/projects/${project.slug}`}
                aria-label={`View ${project.title} details`}
                className="relative block aspect-[16/9] overflow-hidden border-b border-borderglow/20 bg-space"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-space/70 via-transparent to-transparent" />

                <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-lavender/45 bg-space/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-stardust backdrop-blur-md">
                    {project.category}
                  </span>

                  <span className="rounded-full border border-cosmic/40 bg-space/85 px-2.5 py-1 font-mono text-[10px] text-cosmic backdrop-blur-md">
                    {project.status}
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 rounded-full border border-white/20 bg-space/70 p-2 text-stardust opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>

              {/* Project Information */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted">
                    <span>PROJECT // {project.year}</span>
                  </div>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="mt-2 block"
                  >
                    <h2 className="font-display text-xl font-bold text-stardust transition group-hover:text-lavender">
                      {project.title}
                    </h2>
                  </Link>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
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

                {/* Project Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-borderglow/15 pt-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-lavender hover:underline"
                  >
                    <span>Explore Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <div className="flex items-center gap-2">
                    {project.githubUrl?.trim() && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-borderglow/25 bg-space/60 px-3 py-1.5 text-xs text-stardust transition hover:border-lavender/60"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    )}

                    {project.liveDemoUrl?.trim() && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-borderglow/25 bg-space/60 px-3 py-1.5 text-xs text-stardust transition hover:border-cosmic/60"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-cosmic" />
                        <span>Live Demo</span>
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
