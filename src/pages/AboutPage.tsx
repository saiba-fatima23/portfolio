
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  MapPin,
  Radio,
  Sparkles,
  UserCheck,
  Wand2,
  Palette,
  GraduationCap,
  Lightbulb,
} from 'lucide-react';

import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import { AnimeAvatarRenderer } from '../components/avatar/AnimeAvatarRenderer';
import { downloadPortfolioResume } from '../utils/resumeGenerator';

export const AboutPage: React.FC = () => {
  const { data, reducedMotion } = usePortfolio();
  const [viewMode, setViewMode] = useState<'anime' | 'photo'>('anime');

  const pillars = [
    {
      title: 'AI & Intelligent Systems',
      description:
        'Exploring the world of Artificial Intelligence through Agentic AI, Generative AI, and Machine Learning. Passionate about building intelligent solutions that can automate tasks, solve problems, and create meaningful experiences.',
      icon: BrainCircuit,
    },
    {
      title: 'Software Development',
      description:
        'Interested in designing and developing modern web and mobile applications. I enjoy turning ideas into functional, user-friendly digital products through creative thinking and programming.',
      icon: Code2,
    },
    {
      title: 'Creative Design',
      description:
        'A Canva enthusiast with an eye for visual storytelling, creative layouts, and aesthetic designs. I enjoy combining technology with creativity to communicate ideas effectively.',
      icon: Palette,
    },
  ];

  const aboutStory = [
    "Hello! I'm Saiba Fatima, an aspiring AI Engineer and Canva Expert based in Multan, Pakistan. I am currently pursuing my Bachelor's degree in Computer Science at The Women University Multan.",

    'My passion lies in exploring Artificial Intelligence, especially Agentic AI, Generative AI, and Machine Learning. I am fascinated by how intelligent systems can transform ideas into practical solutions and make technology more useful in everyday life.',

    'Alongside AI, I enjoy developing web and mobile applications, experimenting with new technologies, and creating visually appealing designs using Canva. I believe that great digital experiences come from combining technical knowledge with creativity.',

    'I am continuously learning, experimenting, and improving my skills with the goal of becoming an innovative AI professional who builds meaningful technology and impactful digital experiences.',
  ];

  return (
    <PageShell
      title="About Me"
      description="Meet Saiba Fatima, AI Engineer and Canva Expert, passionate about Agentic AI, Generative AI, Machine Learning, and Software Development."
    >
      {/* Page Header */}
      <div className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-widest text-lavender">
          ORB-01 // SAIBA'S IDENTITY
        </span>

        <h1 className="mt-2 font-display text-4xl font-bold text-stardust sm:text-5xl">
          Creating Intelligence. Designing Possibilities.
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-muted">
          An aspiring AI Engineer and creative thinker passionate about
          building intelligent solutions and meaningful digital experiences.
        </p>
      </div>

      {/* Main Identity Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">

        {/* Profile Card */}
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
                      viewMode === 'anime'
                        ? 'bg-lavender text-white'
                        : 'text-muted'
                    }`}
                  >
                    Anime Avatar
                  </button>

                  <button
                    type="button"
                    onClick={() => setViewMode('photo')}
                    className={`rounded-lg px-2.5 py-1 transition ${
                      viewMode === 'photo'
                        ? 'bg-lavender text-white'
                        : 'text-muted'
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
                  alt="Saiba Fatima"
                  className="aspect-square w-full object-cover"
                />
              ) : (
                <AnimeAvatarRenderer
                  config={data.avatar}
                  className="w-full h-auto"
                />
              )}

            </div>

            {/* Personal Information */}
            <div className="mt-5 space-y-3">

              <div className="flex items-center gap-2.5 text-sm text-stardust">
                <UserCheck className="h-4 w-4 text-lavender" />
                <span className="font-semibold">Saiba Fatima</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-muted">
                <MapPin className="h-4 w-4 text-cosmic" />
                <span>Multan, Pakistan</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-muted">
                <Radio className="h-4 w-4 text-emerald-400" />
                <span>{data.profile.availability}</span>
              </div>

            </div>

            {/* Professional Title */}
            <div className="mt-5 rounded-xl border border-borderglow/20 bg-space/50 p-4">
              <p className="font-mono text-xs uppercase tracking-wider text-lavender">
                Professional Identity
              </p>

              <h3 className="mt-2 font-display text-lg font-semibold text-stardust">
                AI Engineer & Canva Expert
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-muted">
                Artificial Intelligence | Software Development | Creative Design
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap gap-3 border-t border-borderglow/20 pt-4">

              <Link
                to="/avatar-studio"
                className="btn-secondary-cosmic flex-1 text-xs"
              >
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

        {/* Right Side */}
        <div className="space-y-6 lg:col-span-7">

          {/* Bio Section */}
          <div className="holo-panel rounded-3xl p-6 sm:p-8">

            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lavender">
              <Sparkles className="h-4 w-4" />
              <span>My Story & Personal Journey</span>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-base">

              {aboutStory.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}

            </div>
          </div>

          {/* Education Section */}
          <div className="holo-panel rounded-2xl p-6">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-lavender/15 p-3 text-lavender">
                <GraduationCap className="h-6 w-6" />
              </div>

              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-lavender">
                  Academic Journey
                </span>

                <h3 className="mt-1 font-display text-lg font-semibold text-stardust">
                  Bachelor of Science in Computer Science
                </h3>
              </div>
            </div>

            <div className="mt-5 space-y-2 border-l-2 border-lavender/40 pl-4">

              <p className="text-sm font-semibold text-stardust">
                The Women University Multan
              </p>

              <p className="text-xs text-muted">
                Main Campus, Multan, Pakistan
              </p>

              <div className="inline-flex items-center gap-2 rounded-full bg-lavender/10 px-3 py-1.5 text-xs text-lavender">
                <Lightbulb className="h-3.5 w-3.5" />
                Session: 2023 – 2027
              </div>

            </div>
          </div>

          {/* Professional Pillars */}
          <div>
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lavender">
              <Sparkles className="h-4 w-4" />
              <span>My Areas of Interest</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">

              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;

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

                    <h3 className="mt-3 font-display text-base font-semibold text-stardust">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {pillar.description}
                    </p>

                  </motion.div>
                );
              })}

            </div>
          </div>

          {/* Skills & Projects Navigation */}
          <div className="holo-panel flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">

            <div>
              <h3 className="font-display text-lg font-semibold text-stardust">
                Explore My Technical Universe
              </h3>

              <p className="text-xs text-muted">
                Discover my skills, technologies, and creative projects.
              </p>
            </div>

            <div className="flex gap-3">

              <Link
                to="/skills"
                className="btn-secondary-cosmic text-xs"
              >
                <span>Skills Galaxy</span>
              </Link>

              <Link
                to="/projects"
                className="btn-primary-cosmic text-xs"
              >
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
