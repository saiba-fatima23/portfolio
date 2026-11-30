import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Eye, Medal, Trophy } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import type { AchievementType, CertificateAsset } from '../types/portfolio';
import { CertificateVaultSection, CertificateViewerModal } from '../components/common/CertificateModal';

const TYPE_ICONS: Record<AchievementType, React.ComponentType<{ className?: string }>> = {
  Hackathon: Trophy,
  Award: Medal,
  Certificate: Award,
  Internship: Briefcase,
};

export const AchievementsPage: React.FC = () => {
  const { data, reducedMotion } = usePortfolio();
  const [filter, setFilter] = useState<'All' | AchievementType>('All');
  const [previewCert, setPreviewCert] = useState<CertificateAsset | null>(null);

  const visibleItems =
    filter === 'All' ? data.achievements : data.achievements.filter((a) => a.type === filter);

  return (
    <PageShell
      title="Achievements & Experience"
      description="Hackathons, awards, engineering internships, and verified professional certificates."
    >
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-lavender">
          ORB-04 // NOVA HONORS &amp; EXPERIENCE
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold text-stardust sm:text-5xl">
          Achievements, Internships &amp; Awards
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted">
          Milestones across competitive AI/security hackathons, industry software engineering internships, honors
          recognition, and verified technical certifications.
        </p>
      </div>

      {/* Category Filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {(['All', 'Hackathon', 'Internship', 'Award', 'Certificate'] as const).map((tab) => (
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
            {tab === 'All' ? 'All Milestones' : `${tab}s`}
          </button>
        ))}
      </div>

      {/* Animated Vertical Cosmic Timeline */}
      <div className="relative mt-10 space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-lavender before:via-cosmic before:to-transparent sm:before:left-7">
        {visibleItems.map((item, idx) => {
          const Icon = TYPE_ICONS[item.type] || Trophy;
          const attachedCert = item.certificateId
            ? data.certificates.find((c) => c.id === item.certificateId)
            : undefined;

          return (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.36, delay: idx * 0.06 }}
              className="relative pl-14 sm:pl-20"
            >
              {/* Timeline Node Icon */}
              <div className="absolute left-1.5 top-5 flex h-8 w-8 items-center justify-center rounded-xl border border-lavender/50 bg-space text-lavender shadow-[0_0_16px_rgba(var(--color-accent-primary),0.4)] sm:left-3 sm:h-9 sm:w-9">
                <Icon className="h-4 w-4" />
              </div>

              <div className="holo-panel holo-panel-interactive rounded-3xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-lavender/35 bg-lavender/15 px-3 py-0.5 font-mono text-[11px] uppercase text-stardust">
                    {item.type}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {item.date} • {item.location}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-xl font-bold text-stardust">{item.title}</h2>
                <p className="font-medium text-sm text-cosmic">{item.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>

                {item.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-borderglow/15 pt-3 text-xs text-stardust/90 sm:text-sm">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lavender" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {attachedCert && (
                  <div className="mt-4 pt-1">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(attachedCert)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-lavender/40 bg-lavender/15 px-3.5 py-2 text-xs font-medium text-stardust transition hover:bg-lavender/30"
                    >
                      <Eye className="h-3.5 w-3.5 text-lavender" />
                      <span>Preview Attached Certificate</span>
                    </button>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Certificate Upload & Preview Vault */}
      <CertificateVaultSection />

      <CertificateViewerModal certificate={previewCert} onClose={() => setPreviewCert(null)} />
    </PageShell>
  );
};

export default AchievementsPage;
