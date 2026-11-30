
import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Github, Linkedin, Mail, Globe, Sliders, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { downloadPortfolioResume } from '../../utils/resumeGenerator';
import { THEMES } from '../../utils/themes';

export const Footer: React.FC = () => {
  const { data, theme } = usePortfolio();

  return (
    <footer className="relative z-10 mt-20 border-t border-borderglow/20 bg-space/70 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-stardust">
              <Sparkles className="h-5 w-5 text-lavender" />
              <span>SAIBA // {data.profile.name}</span>
            </div>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              A Personal Universe Where Technology Meets Creativity. Exploring Artificial Intelligence,
              building digital experiences, and creating with purpose.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={data.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-xl border border-borderglow/25 bg-surface/60 p-2.5 text-muted transition hover:border-lavender/60 hover:text-stardust"
              >
                <Github className="h-4 w-4" />
              </a>

              <a
                href={data.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-xl border border-borderglow/25 bg-surface/60 p-2.5 text-muted transition hover:border-lavender/60 hover:text-stardust"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href="https://x.com/Bebo_SF"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="rounded-xl border border-borderglow/25 bg-surface/60 p-2.5 text-muted transition hover:border-lavender/60 hover:text-stardust"
              >
                <Globe className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${data.socials.email}`}
                aria-label="Email"
                className="rounded-xl border border-borderglow/25 bg-surface/60 p-2.5 text-muted transition hover:border-lavender/60 hover:text-stardust"
              >
                <Mail className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => downloadPortfolioResume(data)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-borderglow/30 bg-surface/60 px-3.5 py-2 text-xs font-medium text-stardust transition hover:border-lavender/60"
              >
                <Download className="h-3.5 w-3.5 text-lavender" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-lavender">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <Link to="/about" className="hover:text-stardust">
                  About Me
                </Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-stardust">
                  Skills
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-stardust">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/avatar-studio" className="hover:text-stardust">
                  Avatar Studio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-lavender">
              More
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <Link to="/achievements" className="hover:text-stardust">
                  Achievements &amp; Awards
                </Link>
              </li>
              <li>
                <Link to="/education" className="hover:text-stardust">
                  Education
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-stardust">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-lavender hover:underline">
                  <Sliders className="h-3.5 w-3.5" />
                  <span>Owner Customization CMS</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-borderglow/15 pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {data.profile.name}. SAIBA Portfolio.
          </p>
          <p className="font-mono">
            ACTIVE THEME: {THEMES[theme].name.toUpperCase()}
          </p>
        </div>
      </div>
    </footer>
  );
};
