import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Eye, GraduationCap, Milestone, Sparkles } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import type { CertificateAsset, EducationType } from '../types/portfolio';
import { CertificateVaultSection, CertificateViewerModal } from '../components/common/CertificateModal';

const EDU_ICONS: Record<EducationType, React.ComponentType<{ className?: string }>> = {
  University: GraduationCap,
  Workshop: BookOpen,
  Milestone: Milestone,
};

export const EducationPage: React.FC = () => {
  const { data, reducedMotion } = usePortfolio();
  const [previewCert, setPreviewCert] = useState<CertificateAsset | null>(null);

  return (
    <PageShell
      title="Education & Academic Milestones"
      description="Computer Science university education, honors thesis research, technical workshops, and academic credentials."
    >
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-lavender">
          ORB-05 // ATHENA ACADEMIC SANCTUARY
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold text-stardust sm:text-5xl">
          Education, Research &amp; Workshops
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted">
          Academic foundation in Computer Science, mathematical machine learning, cryptographic security, and intensive
          research symposiums.
        </p>
      </div>

      {/* Animated Education Timeline */}
      <div className="relative mt-10 space-y-7 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-cosmic before:via-lavender before:to-transparent sm:before:left-7">
        {data.education.map((edu, idx) => {
          const Icon = EDU_ICONS[edu.type] || GraduationCap;
          const attachedCert = edu.certificateId
            ? data.certificates.find((c) => c.id === edu.certificateId)
            : undefined;

          return (
            <motion.article
              key={edu.id}
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.36, delay: idx * 0.08 }}
              className="relative pl-14 sm:pl-20"
            >
              <div className="absolute left-1.5 top-5 flex h-8 w-8 items-center justify-center rounded-xl border border-cosmic/50 bg-space text-cosmic shadow-[0_0_16px_rgba(var(--color-accent-secondary),0.38)] sm:left-3 sm:h-9 sm:w-9">
                <Icon className="h-4 w-4" />
              </div>

              <div className="holo-panel holo-panel-interactive rounded-3xl p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-cosmic/35 bg-cosmic/15 px-3 py-0.5 font-mono text-[11px] uppercase text-stardust">
                    {edu.type}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {edu.period} • {edu.location}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-xl font-bold text-stardust sm:text-2xl">
                  {edu.degreeOrTitle}
                </h2>
                <p className="text-sm font-semibold text-lavender">{edu.institution}</p>

                {edu.honors && (
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-lavender/10 px-3 py-1 text-xs font-medium text-stardust">
                    <Sparkles className="h-3.5 w-3.5 text-lavender" />
                    <span>{edu.honors}</span>
                  </div>
                )}

                <p className="mt-3 text-sm leading-relaxed text-muted">{edu.description}</p>

                {edu.courseworkOrTopics.length > 0 && (
                  <div className="mt-5 border-t border-borderglow/15 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                      Core Coursework &amp; Research Focus
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {edu.courseworkOrTopics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-lg border border-borderglow/20 bg-space/65 px-2.5 py-1 font-mono text-xs text-stardust/90"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {attachedCert && (
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(attachedCert)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-cosmic/40 bg-cosmic/15 px-3.5 py-2 text-xs font-medium text-stardust transition hover:bg-cosmic/30"
                    >
                      <Eye className="h-3.5 w-3.5 text-cosmic" />
                      <span>Preview Academic Credential</span>
                    </button>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Academic Certificates Vault */}
      <CertificateVaultSection filterDomain="Education" />

      <CertificateViewerModal certificate={previewCert} onClose={() => setPreviewCert(null)} />
    </PageShell>
  );
};

export default EducationPage;
