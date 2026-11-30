
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Lightbulb,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data } = usePortfolio();

  const index = data.projects.findIndex((project) => project.slug === slug);
  const project = index >= 0 ? data.projects[index] : undefined;

  if (!project) {
    return (
      <PageShell
        title="Project Not Found"
        description="Requested project details could not be located."
      >
        <div className="holo-panel mx-auto mt-12 max-w-xl rounded-3xl p-10 text-center">
          <h1 className="font-display text-2xl font-bold text-stardust">
            Project Details Not Found
          </h1>

          <p className="mt-2 text-sm text-muted">
            The project URL may have changed or been removed from the projects
            section.
          </p>

          <Link to="/projects" className="btn-primary-cosmic mt-6 text-sm">
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Projects</span>
          </Link>
        </div>
      </PageShell>
    );
  }

  const nextProject =
    data.projects.length > 1
      ? data.projects[(index + 1) % data.projects.length]
      : undefined;

  return (
    <PageShell
      title={project.title}
      description={project.tagline || project.description}
    >
      {/* Back Navigation */}
      <div className="mb-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-lavender hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Hero Header */}
      <div className="holo-panel overflow-hidden rounded-3xl">
        <div className="grid lg:grid-cols-12">
          <div className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-lavender/45 bg-lavender/15 px-3 py-1 font-mono text-xs text-stardust">
                {project.category}
              </span>

              <span className="rounded-full border border-cosmic/40 bg-cosmic/10 px-3 py-1 font-mono text-xs text-cosmic">
                {project.status} • {project.year}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold text-stardust sm:text-4xl">
              {project.title}
            </h1>

            {project.tagline && (
              <p className="mt-2 font-medium text-lavender">
                {project.tagline}
              </p>
            )}

            <p className="mt-3 text-base leading-relaxed text-muted">
              {project.description}
            </p>

            {/* Only show links when URLs exist */}
            {(project.liveDemoUrl || project.githubUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary-cosmic text-sm"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Launch Live Demo</span>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary-cosmic text-sm"
                  >
                    <Github className="h-4 w-4 text-lavender" />
                    <span>View GitHub Repository</span>
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="border-t border-borderglow/20 bg-space lg:col-span-5 lg:border-l lg:border-t-0">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Problem Statement & Proposed Solution */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="holo-panel rounded-3xl p-6 sm:p-7">
          <div className="inline-flex items-center gap-2 rounded-xl bg-amber-500/15 px-3 py-1.5 font-mono text-xs uppercase text-amber-300">
            <AlertTriangle className="h-4 w-4" />
            <span>Problem Statement</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {project.problemStatement}
          </p>
        </section>

        <section className="holo-panel rounded-3xl p-6 sm:p-7">
          <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-3 py-1.5 font-mono text-xs uppercase text-emerald-300">
            <Lightbulb className="h-4 w-4" />
            <span>Proposed Solution</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {project.proposedSolution}
          </p>
        </section>
      </div>

      {/* Features & Technology Stack */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <section className="holo-panel rounded-3xl p-6 sm:p-7 lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-stardust">
            Key Features
          </h2>

          {project.features.length > 0 ? (
            <ul className="mt-4 space-y-3">
              {project.features.map((feature, featureIndex) => (
                <li
                  key={featureIndex}
                  className="flex items-start gap-3 text-sm text-muted sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lavender" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted">
              Project features will be added soon.
            </p>
          )}
        </section>

        <section className="holo-panel rounded-3xl p-6 sm:p-7 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-cosmic" />

            <h2 className="font-display text-xl font-bold text-stardust">
              Technologies &amp; Stack
            </h2>
          </div>

          {project.technologies.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-lavender/30 bg-space/70 px-3.5 py-2 font-mono text-xs font-medium text-stardust"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted">
              Technology details will be added soon.
            </p>
          )}
        </section>
      </div>

      {/* Next Project */}
      {nextProject && nextProject.slug !== project.slug && (
        <div className="holo-panel mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              Next Project
            </span>

            <div className="mt-1 font-display text-lg font-bold text-stardust">
              {nextProject.title}
            </div>
          </div>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="btn-secondary-cosmic text-xs"
          >
            <span>Explore Next Project</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </PageShell>
  );
};

export default ProjectDetailPage;
