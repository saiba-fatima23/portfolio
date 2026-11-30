
import React, { Suspense, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  Orbit,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import { AnimeAvatarRenderer } from '../components/avatar/AnimeAvatarRenderer';
import { downloadPortfolioResume } from '../utils/resumeGenerator';
import { PLANET_NAV_ITEMS, type PlanetNavSpec } from '../components/three/planetData';
import { PlanetSystemScene } from '../components/three/PlanetSystemScene';

export const HomePage: React.FC = () => {
  const { data, reducedMotion } = usePortfolio();
  const navigate = useNavigate();
  const [activePlanet, setActivePlanet] = useState<PlanetNavSpec | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 10 });
  };

  return (
    <PageShell
      title="Home — Saiba Fatima"
      description="SAIBA — AI Engineer & Canva Expert. Exploring Artificial Intelligence, Building Digital Experiences, and Creating Beyond Limits."
    >
      {/* HERO COMMAND DECK */}
      <section className="grid min-h-[calc(100vh-8.5rem)] items-center gap-10 py-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-lavender/35 bg-lavender/10 px-4 py-1.5 text-xs font-medium text-stardust backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-lavender" />
            <span>A Personal Universe Where Technology Meets Creativity</span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.06 }}
            className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-stardust sm:text-5xl xl:text-6xl"
          >
            <span className="text-gradient-cosmic">{data.profile.headline}</span>
          </motion.h1>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-5"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h2 className="font-display text-xl font-semibold text-stardust sm:text-2xl">
                {data.profile.name}
              </h2>
              <span className="hidden text-lavender sm:inline">•</span>
              <p className="font-mono text-xs uppercase tracking-wider text-lavender sm:text-sm">
                {data.profile.role}
              </p>
            </div>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {data.profile.shortIntro}
            </p>
          </motion.div>

          {/* Primary Actions */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link to="/projects" className="btn-primary-cosmic">
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => downloadPortfolioResume(data)}
              className="btn-secondary-cosmic"
            >
              <Download className="h-4 w-4 text-lavender" />
              <span>Download Resume</span>
            </button>

            <a
              href="#orbital-navigation"
              className="inline-flex items-center gap-2 rounded-xl border border-borderglow/25 bg-space/45 px-4 py-3 text-sm font-medium text-muted transition hover:border-lavender/50 hover:text-stardust"
            >
              <Orbit className="h-4 w-4 text-cosmic" />
              <span>Explore 3D Universe</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3 border-t border-borderglow/20 pt-6"
          >
            <a
              href={data.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-borderglow/25 bg-surface/55 px-3.5 py-2 text-xs font-medium text-stardust transition hover:border-lavender/60"
            >
              <Github className="h-4 w-4 text-lavender" />
              <span>GitHub</span>
            </a>

            <a
              href={data.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-borderglow/25 bg-surface/55 px-3.5 py-2 text-xs font-medium text-stardust transition hover:border-lavender/60"
            >
              <Linkedin className="h-4 w-4 text-cosmic" />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://x.com/Bebo_SF"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-borderglow/25 bg-surface/55 px-3.5 py-2 text-xs font-medium text-stardust transition hover:border-lavender/60"
            >
              <Globe className="h-4 w-4 text-lavender" />
              <span>X</span>
            </a>

            <a
              href={`mailto:${data.socials.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-borderglow/25 bg-surface/55 px-3.5 py-2 text-xs font-medium text-stardust transition hover:border-lavender/60"
            >
              <Mail className="h-4 w-4 text-cosmic" />
              <span>Email</span>
            </a>
          </motion.div>

          {/* Professional Focus Areas */}
          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="holo-panel rounded-2xl p-3.5">
              <div className="flex items-center gap-2 text-lavender">
                <Cpu className="h-4 w-4" />
                <span className="font-mono text-[11px] uppercase">Agentic AI</span>
              </div>
              <p className="mt-1 text-xs text-muted">
                Intelligent agents, automation &amp; AI workflows
              </p>
            </div>

            <div className="holo-panel rounded-2xl p-3.5">
              <div className="flex items-center gap-2 text-cosmic">
                <Globe className="h-4 w-4" />
                <span className="font-mono text-[11px] uppercase">Generative AI</span>
              </div>
              <p className="mt-1 text-xs text-muted">
                Generative models, LLMs &amp; prompt engineering
              </p>
            </div>

            <div className="holo-panel rounded-2xl p-3.5">
              <div className="flex items-center gap-2 text-lavender">
                <Sparkles className="h-4 w-4" />
                <span className="font-mono text-[11px] uppercase">Creative Design</span>
              </div>
              <p className="mt-1 text-xs text-muted">
                Canva, visual storytelling &amp; digital design
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Avatar */}
        <div className="lg:col-span-5">
          <div
            onMouseMove={handleCardMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 0.18s ease-out',
            }}
            className="holo-panel relative mx-auto max-w-md rounded-[2rem] p-5"
          >
            <div className="flex items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  AVATAR // ONLINE
                </span>
              </div>
              <Link
                to="/avatar-studio"
                className="inline-flex items-center gap-1.5 rounded-full border border-lavender/40 bg-lavender/15 px-3 py-1 font-mono text-[11px] text-stardust transition hover:bg-lavender/30"
              >
                <Wand2 className="h-3 w-3 text-lavender" />
                <span>Avatar Studio</span>
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-borderglow/25 bg-space/75 shadow-inner">
              <AnimeAvatarRenderer config={data.avatar} className="w-full h-auto" />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-borderglow/20 bg-space/55 px-4 py-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-lavender">
                  Current Status
                </div>
                <div className="mt-0.5 text-xs font-medium text-stardust">
                  {data.profile.availability}
                </div>
              </div>
              <Link
                to="/contact"
                className="shrink-0 rounded-xl bg-lavender/20 p-2 text-stardust transition hover:bg-lavender/35"
                title="Open Contact Uplink"
              >
                <ExternalLink className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 3D UNIVERSE NAVIGATION */}
      <section id="orbital-navigation" className="mt-12 scroll-mt-24 pt-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-lavender">
              Interactive Orbital Navigation
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-stardust sm:text-4xl">
              Explore the SAIBA Universe
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
              Hover over any orbiting planet to inspect its telemetry and description, drag to orbit the camera, or
              click any world to navigate to its dedicated page.
            </p>
          </div>
          <div className="font-mono text-xs text-muted">
            DRAG TO ROTATE • SCROLL TO ZOOM • CLICK PLANET TO EXPLORE
          </div>
        </div>

        <div className="holo-panel mt-6 overflow-hidden rounded-3xl p-3 sm:p-5">
          <Suspense
            fallback={
              <div className="flex h-[460px] items-center justify-center font-mono text-sm text-lavender">
                Initializing 3D Orbital Mechanics...
              </div>
            }
          >
            <PlanetSystemScene
              onNavigate={(route) => navigate(route)}
              activePlanet={activePlanet}
              setActivePlanet={setActivePlanet}
            />
          </Suspense>

          {/* Live Orbital Telemetry */}
          <div className="mt-3 flex flex-col justify-between gap-3 rounded-2xl border border-borderglow/20 bg-space/70 px-4 py-3 sm:flex-row sm:items-center">
            {activePlanet ? (
              <>
                <div>
                  <span className="font-mono text-xs text-lavender">
                    {activePlanet.telemetryCode} // {activePlanet.planetTitle}
                  </span>
                  <p className="text-sm font-medium text-stardust">
                    {activePlanet.name}:{' '}
                    <span className="font-normal text-muted">
                      {activePlanet.shortDescription}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(activePlanet.route)}
                  className="btn-primary-cosmic shrink-0 py-2 text-xs"
                >
                  <span>Explore {activePlanet.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </>
            ) : (
              <div className="flex w-full items-center justify-between text-xs text-muted">
                <span>
                  Hover over an orbiting planet in 3D space or select from the accessible directory below.
                </span>
                <span className="hidden font-mono text-lavender sm:inline">
                  6 SECTORS ONLINE
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Accessible Planet Directory */}
        <div
          aria-label="Accessible Planet Sector Directory"
          className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PLANET_NAV_ITEMS.map((planet) => (
            <button
              key={planet.id}
              type="button"
              onMouseEnter={() => setActivePlanet(planet)}
              onMouseLeave={() => setActivePlanet(null)}
              onFocus={() => setActivePlanet(planet)}
              onClick={() => navigate(planet.route)}
              className="holo-panel holo-panel-interactive group flex items-start justify-between gap-3 rounded-2xl p-4 text-left"
            >
              <div className="flex items-start gap-3">
                <span
                  className="mt-1 h-4 w-4 shrink-0 rounded-full shadow-lg transition-transform duration-200 group-hover:scale-125"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, #ffffff, ${planet.colorPrimary}, ${planet.colorSecondary})`,
                  }}
                />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-lavender">
                    {planet.planetTitle}
                  </div>
                  <div className="mt-0.5 font-display text-base font-semibold text-stardust">
                    {planet.name}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {planet.shortDescription}
                  </p>
                </div>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-lavender" />
            </button>
          ))}
        </div>
      </section>
    </PageShell>
  );
};

export default HomePage;
