
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Brain,
  Code2,
  Cpu,
  Database,
  Edit3,
  Globe,
  Layers,
  Palette,
  Plus,
  Server,
  Smartphone,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import { SKILL_CATEGORIES, type SkillCategory, type SkillItem } from '../types/portfolio';

const CATEGORY_ICONS: Record<SkillCategory, React.ComponentType<{ className?: string }>> = {
  'Artificial Intelligence': Brain,
  'Machine Learning': Cpu,
  'Agentic AI': Bot,
  Programming: Code2,
  'Frontend Development': Globe,
  'Backend Development': Server,
  'Mobile Development': Smartphone,
  Databases: Database,
  'Development Tools': Wrench,
  'Creative Design': Palette,
};

export const SkillsPage: React.FC = () => {
  const { data, upsertSkill, deleteSkill, reducedMotion } = usePortfolio();

  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const [editMode, setEditMode] = useState(false);
  const [editingSkill, setEditingSkill] = useState<SkillItem | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Artificial Intelligence');
  const [contextBadge, setContextBadge] = useState('');
  const [summary, setSummary] = useState('');
  const [ecosystemInput, setEcosystemInput] = useState('');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return data.skills;
    return data.skills.filter((s) => s.category === selectedCategory);
  }, [data.skills, selectedCategory]);

  const openEditor = (skill?: SkillItem) => {
    if (skill) {
      setEditingSkill(skill);
      setName(skill.name);
      setCategory(skill.category);
      setContextBadge(skill.contextBadge);
      setSummary(skill.summary);
      setEcosystemInput(skill.ecosystem.join(', '));
    } else {
      setEditingSkill({
        id: `sk-${Date.now()}`,
        name: '',
        category: selectedCategory === 'All' ? 'Artificial Intelligence' : selectedCategory,
        contextBadge: 'Production & Research',
        summary: '',
        ecosystem: [],
      });

      setName('');
      setCategory(selectedCategory === 'All' ? 'Artificial Intelligence' : selectedCategory);
      setContextBadge('Production & Research');
      setSummary('');
      setEcosystemInput('');
    }
  };

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editingSkill || !name.trim()) return;

    await upsertSkill({
      id: editingSkill.id,
      name: name.trim(),
      category,
      contextBadge: contextBadge.trim() || 'Applied Engineering',
      summary: summary.trim(),
      ecosystem: ecosystemInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });

    setEditingSkill(null);
  };

  return (
    <PageShell
      title="Skills Galaxy"
      description="Explore technical capabilities across AI, Machine Learning, Agentic AI, Software Development, Mobile Applications, Databases, Development Tools, and Creative Design."
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-lavender">
            ORB-02 // VORTEX TECHNOLOGY GALAXY
          </span>

          <h1 className="mt-2 font-display text-4xl font-bold text-stardust sm:text-5xl">
            Capabilities &amp; Technical Ecosystem
          </h1>

          <p className="mt-3 max-w-2xl text-base text-muted">
            Organized by engineering discipline, real-world architecture context, and applied
            toolchains — without arbitrary percentage gauges.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setEditMode((m) => !m)}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium transition ${
              editMode
                ? 'border-lavender bg-lavender/20 text-stardust'
                : 'border-borderglow/30 bg-surface/60 text-muted hover:text-stardust'
            }`}
          >
            <Edit3 className="h-3.5 w-3.5 text-lavender" />
            <span>{editMode ? 'Done Editing' : 'Edit Skills'}</span>
          </button>

          {editMode && (
            <button
              type="button"
              onClick={() => openEditor()}
              className="btn-primary-cosmic py-2.5 text-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Skill</span>
            </button>
          )}
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Filter skills by category"
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'All'}
          onClick={() => setSelectedCategory('All')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
            selectedCategory === 'All'
              ? 'bg-lavender text-white shadow-lg shadow-lavender/25'
              : 'border border-borderglow/25 bg-surface/55 text-muted hover:border-lavender/50 hover:text-stardust'
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          <span>All Domains ({data.skills.length})</span>
        </button>

        {SKILL_CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat] || Cpu;
          const count = data.skills.filter((s) => s.category === cat).length;
          const active = selectedCategory === cat;

          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                active
                  ? 'bg-lavender text-white shadow-lg shadow-lavender/25'
                  : 'border border-borderglow/25 bg-surface/55 text-muted hover:border-lavender/50 hover:text-stardust'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{cat}</span>
              <span className="rounded-full bg-black/20 px-1.5 py-0.2 font-mono text-[10px]">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSkills.map((skill, idx) => {
          const Icon = CATEGORY_ICONS[skill.category] || Cpu;

          return (
            <motion.article
              key={skill.id}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.32) }}
              whileHover={reducedMotion ? undefined : { y: -5, rotateX: 2, rotateY: -2 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="holo-panel holo-panel-interactive group relative flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex rounded-xl border border-lavender/35 bg-lavender/15 p-2.5 text-lavender shadow-[0_0_20px_rgba(var(--color-accent-primary),0.22)]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="rounded-full border border-cosmic/30 bg-cosmic/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cosmic">
                    {skill.contextBadge}
                  </span>
                </div>

                <div className="mt-4 font-mono text-[11px] uppercase tracking-wider text-lavender">
                  {skill.category}
                </div>

                <h2 className="mt-1 font-display text-lg font-bold text-stardust">
                  {skill.name}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">{skill.summary}</p>
              </div>

              <div className="mt-5 border-t border-borderglow/15 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {skill.ecosystem.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-borderglow/20 bg-space/65 px-2.5 py-1 font-mono text-[11px] text-stardust/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {editMode && (
                  <div className="mt-4 flex items-center justify-end gap-2 border-t border-borderglow/15 pt-3">
                    <button
                      type="button"
                      onClick={() => openEditor(skill)}
                      className="rounded-lg border border-borderglow/30 px-2.5 py-1 text-xs text-stardust hover:border-lavender"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteSkill(skill.id)}
                      className="rounded-lg border border-rose-500/30 px-2.5 py-1 text-xs text-rose-400 hover:bg-rose-500/15"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {editingSkill && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setEditingSkill(null)}
        >
          <form
            onSubmit={handleSaveSkill}
            onClick={(e) => e.stopPropagation()}
            className="holo-panel w-full max-w-lg rounded-3xl p-6"
          >
            <div className="flex items-center justify-between border-b border-borderglow/20 pb-3">
              <h3 className="font-display text-xl font-bold text-stardust">
                {name ? 'Update Capability Node' : 'Create Capability Node'}
              </h3>

              <button
                type="button"
                onClick={() => setEditingSkill(null)}
                className="rounded-lg p-1.5 text-muted hover:text-stardust"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted">
                  Skill / Domain Name *
                </label>

                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Autonomous Multi-Agent Systems"
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-muted">Category *</label>

                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as SkillCategory)}
                    className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
                  >
                    {SKILL_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted">
                    Experience Context Badge
                  </label>

                  <input
                    type="text"
                    value={contextBadge}
                    onChange={(e) => setContextBadge(e.target.value)}
                    placeholder="e.g., Core Research & Production"
                    className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted">
                  Capability Summary
                </label>

                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Describe real architectural applications without arbitrary percentages..."
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted">
                  Tools &amp; Ecosystem (comma-separated)
                </label>

                <input
                  type="text"
                  value={ecosystemInput}
                  onChange={(e) => setEcosystemInput(e.target.value)}
                  placeholder="PyTorch, LangGraph, FastAPI, Docker"
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingSkill(null)}
                className="btn-secondary-cosmic text-xs"
              >
                Cancel
              </button>

              <button type="submit" className="btn-primary-cosmic text-xs">
                Save Capability
              </button>
            </div>
          </form>
        </div>
      )}
    </PageShell>
  );
};

export default SkillsPage;
