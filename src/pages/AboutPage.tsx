import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  MapPin,
  Radio,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Wand2,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import { AnimeAvatarRenderer } from '../components/avatar/AnimeAvatarRenderer';
import { downloadPortfolioResume } from '../utils/resumeGenerator';

export const AboutPage: React.FC = () => {
  const { data, reducedMotion } = usePortfolio();
  const [viewMode, setViewMode] = useState<'anime' | 'photo'>('anime');

  const pillarIcons = [BrainCircuit, ShieldAlert, Code2];

  return (
    <PageShell
      title="About Me"
      description={`Learn about ${data.profile.name} — Computer Science professional in AI, Agentic Systems, Machine Learning, and Cybersecurity.`}
    >
      {/* Top Header */}
      <div className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-widest text-lavender">
          ORB-01 // LYRA IDENTITY CORE
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold text-stardust sm:text-5xl">
          Architecting Trustworthy Intelligence
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{data.profile.aboutLead}</p>
      </div>

      {/* Main Identity Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left Portrait & Telemetry Card */}
        <div className="lg:col-span-5">
          <div className="holo-panel rounded-3xl p-5">
            <div className="flex items-center justify-between pb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-lavender">
                Identity Projection
              </span>
              {data.profile.profilePhotoUrl && (
                <div className="inline-flex rounded-xl border border-borderglow/30 bg-space/60 p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setViewMode('anime')}
                    className={`rounded-lg px-2.5 py-1 transition ${
                      viewMode === 'anime' ? 'bg-lavender text-white' : 'text-muted'
                    }`}
                  >
                    Anime Avatar
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('photo')}
                    className={`rounded-lg px-2.5 py-1 transition ${
                      viewMode === 'photo' ? 'bg-lavender text-white' : 'text-muted'
                    }`}
                  >
                    Photo
                  </button>
                </div>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-borderglow/25 bg-space/70">
              {viewMode === 'photo' && data.profile.profilePhotoUrl ? (
                <img
                  src={data.profile.profilePhotoUrl}
                  alt={data.profile.name}
                  className="aspect-square w-full object-cover"
                />
              ) : (
                <AnimeAvatarRenderer config={data.avatar} className="w-full h-auto" />
              )}
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-2.5 text-sm text-stardust">
                <UserCheck className="h-4 w-4 text-lavender" />
                <span className="font-semibold">{data.profile.name}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-muted">
                <MapPin className="h-4 w-4 text-cosmic" />
                <span>{data.profile.location}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-muted">
                <Radio className="h-4 w-4 text-emerald-400" />
                <span>{data.profile.availability}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-borderglow/20 pt-4">
              <Link to="/avatar-studio" className="btn-secondary-cosmic flex-1 text-xs">
                <Wand2 className="h-3.5 w-3.5 text-lavender" />
                <span>Customize Avatar</span>
              </Link>
              <button
                type="button"
                onClick={() => downloadPortfolioResume(data)}
                className="btn-primary-cosmic flex-1 text-xs"
              >
                <span>Download CV</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Narrative & Engineering Philosophy */}
        <div className="space-y-6 lg:col-span-7">
          <div className="holo-panel rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lavender">
              <Sparkles className="h-4 w-4" />
              <span>Origin &amp; Engineering Narrative</span>
            </div>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-stardust/90 sm:text-base">
              {data.profile.aboutStory.map((paragraph, index) => (
                <p key={index} className="text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Research & Engineering Pillars */}
          <div className="grid gap-4 sm:grid-cols-3">
            {data.profile.researchPillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="holo-panel holo-panel-interactive rounded-2xl p-5"
                >
                  <div className="inline-flex rounded-xl bg-lavender/15 p-2.5 text-lavender">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-stardust">{pillar.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{pillar.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Quick Warp Bar */}
          <div className="holo-panel flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-semibold text-stardust">
                Explore Technical Depth &amp; Applied Systems
              </h3>
              <p className="text-xs text-muted">
                Inspect my 10-domain technology matrix or dive into architecture case studies.
              </p>
            </div>
            <div className="flex gap-3">
              <Link to="/skills" className="btn-secondary-cosmic text-xs">
                <span>Skills Galaxy</span>
              </Link>
              <Link to="/projects" className="btn-primary-cosmic text-xs">
                <span>Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default AboutPage;
