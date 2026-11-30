
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  Award,
  BookOpen,
  Eye,
  X,
  Sparkles,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';

type AchievementCategory = 'Challenge' | 'Award' | 'Course';

interface Achievement {
  id: number;
  title: string;
  organization: string;
  category: AchievementCategory;
  description: string;
  certificate: string;
  certificateName: string;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 1,
    title: 'NASA Space Apps Challenge',
    organization: 'NASA Space Apps',
    category: 'Challenge',
    description:
      'Participated in an international space and technology innovation challenge.',
    certificate: '/certificates/NASA Space Challange 2026.jpeg',
    certificateName: 'NASA Space Apps Certificate',
  },
  {
    id: 2,
    title: 'HackerRank Orchestrate',
    organization: 'HackerRank',
    category: 'Challenge',
    description:
      'Participated in an AI-focused hackathon experience.',
    certificate: '/certificates/HackerRank Orchestrate .jpeg',
    certificateName: 'HackerRank Orchestrate Certificate',
  },
  {
    id: 3,
    title: 'Alibaba Cloud AI Hackathon',
    organization: 'Alibaba Cloud',
    category: 'Challenge',
    description:
      'Certificate of Participation | Lahore Regional Technical Evaluation.',
    certificate: '/certificates/Alibaba Cloud AI Hackathon.jpeg',
    certificateName: 'Alibaba Cloud AI Hackathon Certificate',
  },
  {
    id: 4,
    title: 'NYLP × AI Hackathon',
    organization: 'NYLP',
    category: 'Challenge',
    description:
      'Participated in an AI-focused hackathon.',
     certificate: '/certificates/NYLP%20X%20AI%20Hackathon%20.jpeg',
    certificateName: 'NYLP AI Hackathon Certificate',
  },
  {
    id: 5,
    title: 'Agentic AI Top Performer Award',
    organization: 'PakAngels',
    category: 'Award',
    description:
      'Recognized as a Top Performer in the Agentic AI programme.',
    certificate: '/certificates/PakAngels Agentic AI .jpeg',
    certificateName: 'Agentic AI Top Performer Certificate',
  },
  {
    id: 6,
    title: 'Generative AI Top Performer Award',
    organization: 'PakAngels',
    category: 'Award',
    description:
      'Recognized as a Top Performer in the Generative AI programme.',
    certificate: '/certificates/PakAngels Gen AI.jpeg',
    certificateName: 'Generative AI Top Performer Certificate',
  },
  {
    id: 7,
    title: 'National AI Training Programme',
    organization: 'ACT AI | AI SkillBridge',
    category: 'Course',
    description:
      'AI training through the National AI Training Programme.',
    certificate: '/certificates/ACT AI- National Training.jpg',
    certificateName: 'ACT AI SkillBridge Certificate',
  },
];

const CATEGORY_ICONS = {
  Challenge: Trophy,
  Award: Award,
  Course: BookOpen,
};

export const AchievementsPage: React.FC = () => {
  const { reducedMotion } = usePortfolio();

  const [filter, setFilter] = useState<
    'All' | AchievementCategory
  >('All');

  const [selectedCertificate, setSelectedCertificate] =
    useState<Achievement | null>(null);

  const visibleItems =
    filter === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter(
          (item) => item.category === filter,
        );

  return (
    <PageShell
      title="Achievements & Experience"
      description="Hackathons, awards, AI training programmes, and professional certifications."
    >
      {/* Page Heading */}
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-lavender">
          ORB-04 // NOVA HONORS & RECOGNITION
        </span>

        <h1 className="mt-2 font-display text-4xl font-bold text-stardust sm:text-5xl">
          Achievements & Milestones
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          A collection of my hackathon experiences, AI achievements,
          professional recognition, and continuous learning journey.
        </p>
      </div>

      {/* Category Filters */}
      <div className="mt-8 flex flex-wrap gap-2">
        {(['All', 'Challenge', 'Award', 'Course'] as const).map(
          (tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-medium transition ${
                filter === tab
                  ? 'bg-lavender text-white shadow-md shadow-lavender/30'
                  : 'border border-borderglow/25 bg-surface/55 text-muted hover:text-stardust'
              }`}
            >
              {tab === 'All'
                ? 'All Milestones'
                : tab === 'Challenge'
                  ? 'Challenges'
                  : tab === 'Award'
                    ? 'Awards'
                    : 'Courses'}
            </button>
          ),
        )}
      </div>

      {/* Achievements */}
      <div className="relative mt-10 space-y-8 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-lavender before:via-cosmic before:to-transparent sm:before:left-7">
        {visibleItems.map((item, idx) => {
          const Icon = CATEGORY_ICONS[item.category];

          return (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.36, delay: idx * 0.06 }}
              className="relative pl-14 sm:pl-20"
            >
              {/* Timeline Icon */}
              <div className="absolute left-1.5 top-5 flex h-8 w-8 items-center justify-center rounded-xl border border-lavender/50 bg-space text-lavender shadow-[0_0_16px_rgba(var(--color-accent-primary),0.4)] sm:left-3 sm:h-9 sm:w-9">
                <Icon className="h-4 w-4" />
              </div>

              <div className="holo-panel holo-panel-interactive rounded-3xl p-5 sm:p-6">
                {/* Achievement Details */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-lavender/35 bg-lavender/15 px-3 py-1 font-mono text-[11px] uppercase text-stardust">
                    {item.category}
                  </span>

                  <Sparkles className="h-4 w-4 text-lavender" />
                </div>

                <h2 className="mt-3 font-display text-xl font-bold text-stardust">
                  {item.title}
                </h2>

                <p className="text-sm font-medium text-cosmic">
                  {item.organization}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                {/* Certificate Section */}
                <div className="mt-6 border-t border-borderglow/20 pt-5">
                  <div className="mb-3 flex items-center gap-2">
                    <Award className="h-4 w-4 text-lavender" />
                    <h3 className="text-sm font-semibold text-stardust">
                      Certificate / Proof
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(item)}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-lavender/25 bg-space/70 text-left transition hover:border-lavender/60"
                  >
                    <div className="relative flex min-h-40 items-center justify-center bg-space/80">
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
                        <Award className="h-8 w-8 text-lavender" />
                        <span className="text-xs text-muted">
                          Add certificate image here
                        </span>
                      </div>

                      <img
                        src={item.certificate}
                        alt={item.certificateName}
                        className="relative z-[1] max-h-72 w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none';
                        }}
                      />

                      <div className="absolute inset-0 z-[2] flex items-center justify-center bg-space/60 opacity-0 transition group-hover:opacity-100">
                        <span className="flex items-center gap-2 rounded-xl border border-lavender/50 bg-space/90 px-4 py-2 text-xs text-stardust">
                          <Eye className="h-4 w-4 text-lavender" />
                          View Certificate
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-borderglow/15 px-4 py-3">
                      <span className="text-xs text-muted">
                        {item.certificateName}
                      </span>
                      <Eye className="h-4 w-4 shrink-0 text-lavender" />
                    </div>
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Certificate Preview Modal */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl border border-lavender/30 bg-space p-3 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate preview"
              className="absolute -right-3 -top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-lavender/40 bg-space text-stardust hover:bg-lavender"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="mb-3 pr-8 text-sm font-semibold text-stardust">
              {selectedCertificate.certificateName}
            </h3>

            <img
              src={selectedCertificate.certificate}
              alt={selectedCertificate.certificateName}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />

            <p className="mt-3 text-center text-xs text-muted">
              {selectedCertificate.organization}
            </p>
          </div>
        </div>
      )}
    </PageShell>
  );
};

export default AchievementsPage;
