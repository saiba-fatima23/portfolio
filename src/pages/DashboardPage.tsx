
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  Lock,
  LogOut,
  Mail,
  Plus,
  RotateCcw,
  Save,
  Sliders,
  Trash2,
  Upload,
  Wand2,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import {
  PROJECT_CATEGORIES,
  SKILL_CATEGORIES,
  type AchievementItem,
  type EducationItem,
  type PortfolioData,
  type ProjectCategory,
  type ProjectItem,
  type SkillCategory,
} from '../types/portfolio';
import { THEME_LIST } from '../utils/themes';
import { createProjectBannerSvg } from '../utils/projectArtwork';
import { CertificateVaultSection } from '../components/common/CertificateModal';
import { AnimeAvatarRenderer } from '../components/avatar/AnimeAvatarRenderer';

type CmsTab =
  | 'profile'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'education'
  | 'certificates'
  | 'themes-backup'
  | 'inbox';

interface InboxMessage {
  id: string;
  name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
  receivedAt: string;
}

export const DashboardPage: React.FC = () => {
  const {
    data,
    theme,
    setTheme,
    ownerToken,
    isOwnerAuthenticated,
    loginOwner,
    logoutOwner,
    updatePortfolio,
    upsertProject,
    deleteProject,
    upsertSkill,
    deleteSkill,
    upsertAchievement,
    deleteAchievement,
    upsertEducation,
    deleteEducation,
    resetToDefaults,
    lastSavedStatus,
  } = usePortfolio();

  const [passphrase, setPassphrase] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<CmsTab>('profile');
  const [toast, setToast] = useState('');
  const [inbox, setInbox] = useState<InboxMessage[]>([]);

  // Profile form state synced from data
  const [profileForm, setProfileForm] = useState(() => ({
    name: data.profile.name,
    role: data.profile.role,
    headline: data.profile.headline,
    shortIntro: data.profile.shortIntro,
    location: data.profile.location,
    availability: data.profile.availability,
    aboutLead: data.profile.aboutLead,
    aboutStoryText: data.profile.aboutStory.join('\n\n'),
    email: data.socials.email,
    github: data.socials.github,
    linkedin: data.socials.linkedin,
    twitter: data.socials.twitter,
    huggingface: data.socials.huggingface,
    scholar: data.socials.scholar,
  }));

  // New Project quick builder state
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState<ProjectCategory>(
    'AI & Intelligent Systems'
  );
  const [projDesc, setProjDesc] = useState('');
  const [projProblem, setProjProblem] = useState('');
  const [projSolution, setProjSolution] = useState('');
  const [projTech, setProjTech] = useState('Python, TypeScript, React');
  const [projFeatures, setProjFeatures] = useState('');
  const [projGithub, setProjGithub] = useState('https://github.com/');
  const [projDemo, setProjDemo] = useState('https://');
  const [projImage, setProjImage] = useState('');

  // New Skill state
  const [skName, setSkName] = useState('');
  const [skCat, setSkCat] = useState<SkillCategory>('Artificial Intelligence');
  const [skBadge, setSkBadge] = useState('Applied Engineering');
  const [skSummary, setSkSummary] = useState('');
  const [skEco, setSkEco] = useState('');

  // New Achievement state
  const [achTitle, setAchTitle] = useState('');
  const [achOrg, setAchOrg] = useState('');
  const [achDate, setAchDate] = useState('2026');
  const [achType, setAchType] = useState<AchievementItem['type']>('Hackathon');
  const [achDesc, setAchDesc] = useState('');

  // New Education state
  const [eduInst, setEduInst] = useState('');
  const [eduDegree, setEduDegree] = useState('');
  const [eduPeriod, setEduPeriod] = useState('2022 – 2026');
  const [eduType, setEduType] = useState<EducationItem['type']>('University');
  const [eduDesc, setEduDesc] = useState('');
  const [eduTopics, setEduTopics] = useState('');

  useEffect(() => {
    if (activeTab === 'inbox' && ownerToken) {
      fetch('/api/messages', {
        headers: { Authorization: `Bearer ${ownerToken}` },
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((json) => {
          if (json?.ok && Array.isArray(json.messages)) {
            setInbox(json.messages);
          }
        })
        .catch(() => {});
    }
  }, [activeTab, ownerToken]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const res = await loginOwner(passphrase);
    if (!res.ok) {
      setAuthError(res.message || 'Authentication failed.');
    } else {
      setPassphrase('');
    }
  };

  if (!isOwnerAuthenticated) {
    return (
      <PageShell
        title="Owner Customization Lock"
        description="Owner-only administration portal for managing NEBULA portfolio content."
      >
        <div className="holo-panel mx-auto mt-12 max-w-md rounded-3xl p-8">
          <div className="inline-flex rounded-2xl bg-lavender/15 p-3 text-lavender">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-stardust">
            Owner Customization Dashboard
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Enter your server owner passphrase (<code className="text-lavender">ADMIN_PASSPHRASE</code> in{' '}
            <code>.env</code>; local dev default: <code className="text-cosmic">nebula-commander-2026</code>) to manage
            profile, projects, skills, education, certificates, resume, and themes.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="owner-pass" className="block text-xs font-medium text-muted">
                Owner Passphrase
              </label>
              <input
                id="owner-pass"
                type="password"
                required
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="Enter owner passphrase..."
                className="mt-1.5 w-full rounded-xl border border-borderglow/30 bg-space/80 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
              />
            </div>

            {authError && <p className="text-xs text-rose-400">{authError}</p>}

            <button type="submit" className="btn-primary-cosmic w-full text-sm">
              <span>Unlock Customization CMS</span>
            </button>
          </form>
        </div>
      </PageShell>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updatePortfolio((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name: profileForm.name,
        role: profileForm.role,
        headline: profileForm.headline,
        shortIntro: profileForm.shortIntro,
        location: profileForm.location,
        availability: profileForm.availability,
        aboutLead: profileForm.aboutLead,
        aboutStory: profileForm.aboutStoryText
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean),
      },
      socials: {
        email: profileForm.email,
        github: profileForm.github,
        linkedin: profileForm.linkedin,
        twitter: profileForm.twitter,
        huggingface: profileForm.huggingface,
        scholar: profileForm.scholar,
      },
    }));
    notify('Personal information & social links updated!');
  };

  const handlePhotoAssetUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      await updatePortfolio((prev) => ({
        ...prev,
        profile: { ...prev.profile, profilePhotoUrl: String(reader.result || '') },
      }));
      notify('Profile photo updated!');
    };
    reader.readAsDataURL(file);
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      await updatePortfolio((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          resumeFileName: file.name,
          resumeDataUrl: String(reader.result || ''),
        },
      }));
      notify(`Uploaded resume: ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim()) return;
    const slug = projTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const newProject: ProjectItem = {
      id: `proj-${Date.now()}`,
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      title: projTitle.trim(),
      tagline: projDesc.trim().slice(0, 110),
      category: projCategory,
      image: projImage || createProjectBannerSvg(projTitle.trim(), projCategory, '#A78BFA', '#60A5FA', Date.now() % 9),
      description: projDesc.trim(),
      problemStatement: projProblem.trim() || 'Addressed core scalability and security requirements.',
      proposedSolution: projSolution.trim() || 'Engineered a modular, tested architecture.',
      technologies: projTech
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      features: projFeatures
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      githubUrl: projGithub.trim() || 'https://github.com',
      liveDemoUrl: projDemo.trim() || 'https://example.com',
      year: new Date().getFullYear().toString(),
      status: 'Deployed',
      isSamplePlaceholder: false,
    };

    await upsertProject(newProject);
    setProjTitle('');
    setProjDesc('');
    setProjProblem('');
    setProjSolution('');
    setProjFeatures('');
    setProjImage('');
    notify('Project added to Mission Control!');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nebula-portfolio-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const imported = JSON.parse(String(reader.result || '')) as PortfolioData;
        if (imported.profile && Array.isArray(imported.projects)) {
          await updatePortfolio(() => imported);
          notify('Portfolio backup imported!');
        }
      } catch {
        notify('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <PageShell
      title="Customization Dashboard"
      description="Owner content management dashboard for NEBULA portfolio."
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-lavender">
            OWNER COMMAND // PERSISTENT CMS
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-stardust sm:text-4xl">
            Customization Dashboard
          </h1>
          <p className="mt-1 font-mono text-xs text-muted">STATUS: {lastSavedStatus}</p>
        </div>

        <div className="flex items-center gap-3">
          {toast && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs text-emerald-200">
              <CheckCircle2 className="h-4 w-4" />
              <span>{toast}</span>
            </span>
          )}
          <button type="button" onClick={logoutOwner} className="btn-secondary-cosmic text-xs">
            <LogOut className="h-3.5 w-3.5 text-rose-400" />
            <span>Lock Session</span>
          </button>
        </div>
      </div>

      {/* CMS Section Tabs */}
      <div className="mt-7 flex flex-wrap gap-2 border-b border-borderglow/20 pb-4">
        {(
          [
            { id: 'profile', label: 'Profile, Photo & Resume' },
            { id: 'projects', label: `Projects (${data.projects.length})` },
            { id: 'skills', label: `Skills (${data.skills.length})` },
            { id: 'achievements', label: `Achievements (${data.achievements.length})` },
            { id: 'education', label: `Education (${data.education.length})` },
            { id: 'certificates', label: `Certificates (${data.certificates.length})` },
            { id: 'themes-backup', label: 'Themes & Backup' },
            { id: 'inbox', label: 'Contact Inbox' },
          ] as Array<{ id: CmsTab; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium transition ${
              activeTab === tab.id
                ? 'bg-lavender text-white shadow-md shadow-lavender/30'
                : 'bg-surface/60 text-muted hover:text-stardust'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: PROFILE, PHOTO, AVATAR, SOCIALS & RESUME */}
      {activeTab === 'profile' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form onSubmit={handleSaveProfile} className="holo-panel space-y-4 rounded-3xl p-6 lg:col-span-8">
            <h2 className="font-display text-xl font-bold text-stardust">Personal Information &amp; Social Links</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-muted">Full Name</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
                />
              </div>
              <div>
                <label className="block text-xs text-muted">Professional Title</label>
                <input
                  type="text"
                  value={profileForm.role}
                  onChange={(e) => setProfileForm({ ...profileForm, role: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-muted">Hero Headline</label>
              <input
                type="text"
                value={profileForm.headline}
                onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
              />
            </div>

            <div>
              <label className="block text-xs text-muted">Short Homepage Introduction</label>
              <textarea
                rows={2}
                value={profileForm.shortIntro}
                onChange={(e) => setProfileForm({ ...profileForm, shortIntro: e.target.value })}
                className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-muted">Location</label>
                <input
                  type="text"
                  value={profileForm.location}
                  onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
                />
              </div>
              <div>
                <label className="block text-xs text-muted">Availability Status</label>
                <input
                  type="text"
                  value={profileForm.availability}
                  onChange={(e) => setProfileForm({ ...profileForm, availability: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-muted">About Page Narrative (separate paragraphs by blank line)</label>
              <textarea
                rows={5}
                value={profileForm.aboutStoryText}
                onChange={(e) => setProfileForm({ ...profileForm, aboutStoryText: e.target.value })}
                className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
              />
            </div>

            <div className="grid gap-4 border-t border-borderglow/15 pt-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-muted">Email</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
                />
              </div>
              <div>
                <label className="block text-xs text-muted">GitHub URL</label>
                <input
                  type="url"
                  value={profileForm.github}
                  onChange={(e) => setProfileForm({ ...profileForm, github: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
                />
              </div>
              <div>
                <label className="block text-xs text-muted">LinkedIn URL</label>
                <input
                  type="url"
                  value={profileForm.linkedin}
                  onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
                />
              </div>
              <div>
                <label className="block text-xs text-muted">Hugging Face URL</label>
                <input
                  type="url"
                  value={profileForm.huggingface}
                  onChange={(e) => setProfileForm({ ...profileForm, huggingface: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary-cosmic text-sm">
              <Save className="h-4 w-4" />
              <span>Save Profile &amp; Socials</span>
            </button>
          </form>

          {/* Right Column: Avatar, Profile Photo & Resume Upload */}
          <div className="space-y-5 lg:col-span-4">
            <div className="holo-panel rounded-3xl p-5">
              <h3 className="font-display text-base font-bold text-stardust">Active Anime Avatar</h3>
              <div className="mx-auto mt-3 max-w-[200px] overflow-hidden rounded-2xl border border-borderglow/25">
                <AnimeAvatarRenderer config={data.avatar} className="w-full h-auto" />
              </div>
              <Link to="/avatar-studio" className="btn-secondary-cosmic mt-4 w-full text-xs">
                <Wand2 className="h-3.5 w-3.5 text-lavender" />
                <span>Open Anime Avatar Studio</span>
              </Link>
            </div>

            <div className="holo-panel rounded-3xl p-5">
              <h3 className="font-display text-base font-bold text-stardust">Real Profile Photo (About Page)</h3>
              <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-lavender/45 bg-space/60 px-4 py-3 text-xs text-stardust hover:bg-lavender/10">
                <Upload className="h-4 w-4 text-lavender" />
                <span>{data.profile.profilePhotoUrl ? 'Replace Profile Photo' : 'Upload Profile Photo'}</span>
                <input type="file" accept="image/*" onChange={handlePhotoAssetUpload} className="hidden" />
              </label>
            </div>

            <div className="holo-panel rounded-3xl p-5">
              <h3 className="font-display text-base font-bold text-stardust">Resume File (PDF/HTML)</h3>
              <p className="mt-1 text-xs text-muted">
                {data.profile.resumeFileName
                  ? `Active custom resume: ${data.profile.resumeFileName}`
                  : 'Currently using auto-generated dynamic CV.'}
              </p>
              <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-cosmic/45 bg-space/60 px-4 py-3 text-xs text-stardust hover:bg-cosmic/10">
                <Upload className="h-4 w-4 text-cosmic" />
                <span>Upload Custom PDF Resume</span>
                <input type="file" accept=".pdf,.html,.doc,.docx" onChange={handleResumeUpload} className="hidden" />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PROJECTS MANAGER */}
      {activeTab === 'projects' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form onSubmit={handleCreateProject} className="holo-panel space-y-3.5 rounded-3xl p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-bold text-stardust">Add New Project</h2>
            <input
              type="text"
              required
              value={projTitle}
              onChange={(e) => setProjTitle(e.target.value)}
              placeholder="Project Title *"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <select
              value={projCategory}
              onChange={(e) => setProjCategory(e.target.value as ProjectCategory)}
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            >
              {PROJECT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <textarea
              rows={2}
              required
              value={projDesc}
              onChange={(e) => setProjDesc(e.target.value)}
              placeholder="Project Description *"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <textarea
              rows={2}
              value={projProblem}
              onChange={(e) => setProjProblem(e.target.value)}
              placeholder="Problem Statement"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <textarea
              rows={2}
              value={projSolution}
              onChange={(e) => setProjSolution(e.target.value)}
              placeholder="Proposed Solution"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <input
              type="text"
              value={projTech}
              onChange={(e) => setProjTech(e.target.value)}
              placeholder="Technologies (comma-separated)"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <textarea
              rows={3}
              value={projFeatures}
              onChange={(e) => setProjFeatures(e.target.value)}
              placeholder="Features (one per line)"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="url"
                value={projGithub}
                onChange={(e) => setProjGithub(e.target.value)}
                placeholder="GitHub URL"
                className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-xs text-stardust"
              />
              <input
                type="url"
                value={projDemo}
                onChange={(e) => setProjDemo(e.target.value)}
                placeholder="Live Demo URL"
                className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-xs text-stardust"
              />
            </div>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-lavender/40 bg-space/50 px-3 py-2 text-xs text-stardust">
              <Upload className="h-3.5 w-3.5 text-lavender" />
              <span>{projImage ? 'Screenshot Attached ✓' : 'Optional Screenshot (or auto-generate banner)'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const r = new FileReader();
                  r.onload = () => setProjImage(String(r.result || ''));
                  r.readAsDataURL(file);
                }}
                className="hidden"
              />
            </label>
            <button type="submit" className="btn-primary-cosmic w-full text-sm">
              <Plus className="h-4 w-4" />
              <span>Publish Project</span>
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {data.projects.map((p) => (
              <div
                key={p.id}
                className="holo-panel flex items-center justify-between gap-4 rounded-2xl p-4"
              >
                <div>
                  <span className="font-mono text-[10px] text-lavender">{p.category}</span>
                  <h3 className="font-display text-base font-bold text-stardust">{p.title}</h3>
                  <p className="text-xs text-muted line-clamp-1">{p.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    to={`/projects/${p.slug}`}
                    className="rounded-lg border border-borderglow/30 px-2.5 py-1.5 text-xs text-stardust"
                  >
                    View
                  </Link>
                  <button
                    type="button"
                    onClick={() => deleteProject(p.id)}
                    className="rounded-lg p-2 text-muted hover:bg-rose-500/15 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SKILLS MANAGER */}
      {activeTab === 'skills' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!skName.trim()) return;
              await upsertSkill({
                id: `sk-${Date.now()}`,
                name: skName.trim(),
                category: skCat,
                contextBadge: skBadge.trim() || 'Applied',
                summary: skSummary.trim(),
                ecosystem: skEco
                  .split(',')
                  .map((x) => x.trim())
                  .filter(Boolean),
              });
              setSkName('');
              setSkSummary('');
              setSkEco('');
              notify('Skill capability added!');
            }}
            className="holo-panel space-y-3.5 rounded-3xl p-6 lg:col-span-5"
          >
            <h2 className="font-display text-xl font-bold text-stardust">Add Skill Node</h2>
            <input
              type="text"
              required
              value={skName}
              onChange={(e) => setSkName(e.target.value)}
              placeholder="Skill / Domain Name *"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <select
              value={skCat}
              onChange={(e) => setSkCat(e.target.value as SkillCategory)}
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            >
              {SKILL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={skBadge}
              onChange={(e) => setSkBadge(e.target.value)}
              placeholder="Context Badge (e.g., Core Research)"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <textarea
              rows={3}
              value={skSummary}
              onChange={(e) => setSkSummary(e.target.value)}
              placeholder="Engineering summary (no fake percentages)"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <input
              type="text"
              value={skEco}
              onChange={(e) => setSkEco(e.target.value)}
              placeholder="Ecosystem tools (comma-separated)"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <button type="submit" className="btn-primary-cosmic w-full text-sm">
              <Plus className="h-4 w-4" />
              <span>Add Skill</span>
            </button>
          </form>

          <div className="space-y-2.5 lg:col-span-7">
            {data.skills.map((s) => (
              <div key={s.id} className="holo-panel flex items-center justify-between gap-3 rounded-2xl p-3.5">
                <div>
                  <span className="font-mono text-[10px] text-lavender">{s.category}</span>
                  <div className="font-display text-sm font-semibold text-stardust">{s.name}</div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteSkill(s.id)}
                  className="rounded-lg p-1.5 text-muted hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ACHIEVEMENTS MANAGER */}
      {activeTab === 'achievements' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!achTitle.trim()) return;
              await upsertAchievement({
                id: `ach-${Date.now()}`,
                title: achTitle.trim(),
                organization: achOrg.trim() || 'Organization',
                date: achDate.trim(),
                type: achType,
                location: 'Global',
                description: achDesc.trim(),
                highlights: [],
              });
              setAchTitle('');
              setAchOrg('');
              setAchDesc('');
              notify('Achievement added!');
            }}
            className="holo-panel space-y-3.5 rounded-3xl p-6 lg:col-span-5"
          >
            <h2 className="font-display text-xl font-bold text-stardust">Add Achievement / Internship</h2>
            <input
              type="text"
              required
              value={achTitle}
              onChange={(e) => setAchTitle(e.target.value)}
              placeholder="Title *"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <input
              type="text"
              value={achOrg}
              onChange={(e) => setAchOrg(e.target.value)}
              placeholder="Organization / Event"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={achType}
                onChange={(e) => setAchType(e.target.value as AchievementItem['type'])}
                className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
              >
                <option value="Hackathon">Hackathon</option>
                <option value="Internship">Internship</option>
                <option value="Award">Award</option>
                <option value="Certificate">Certificate</option>
              </select>
              <input
                type="text"
                value={achDate}
                onChange={(e) => setAchDate(e.target.value)}
                placeholder="Date (e.g., Aug 2026)"
                className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
              />
            </div>
            <textarea
              rows={3}
              value={achDesc}
              onChange={(e) => setAchDesc(e.target.value)}
              placeholder="Description"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <button type="submit" className="btn-primary-cosmic w-full text-sm">
              <Plus className="h-4 w-4" />
              <span>Save Milestone</span>
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {data.achievements.map((a) => (
              <div key={a.id} className="holo-panel flex items-center justify-between gap-3 rounded-2xl p-4">
                <div>
                  <span className="font-mono text-[10px] text-lavender">
                    {a.type} • {a.date}
                  </span>
                  <div className="font-display text-sm font-bold text-stardust">{a.title}</div>
                  <div className="text-xs text-muted">{a.organization}</div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteAchievement(a.id)}
                  className="rounded-lg p-1.5 text-muted hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: EDUCATION MANAGER */}
      {activeTab === 'education' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!eduDegree.trim() || !eduInst.trim()) return;
              await upsertEducation({
                id: `edu-${Date.now()}`,
                institution: eduInst.trim(),
                degreeOrTitle: eduDegree.trim(),
                period: eduPeriod.trim(),
                type: eduType,
                location: '',
                description: eduDesc.trim(),
                courseworkOrTopics: eduTopics
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean),
              });
              setEduInst('');
              setEduDegree('');
              setEduDesc('');
              setEduTopics('');
              notify('Education entry added!');
            }}
            className="holo-panel space-y-3.5 rounded-3xl p-6 lg:col-span-5"
          >
            <h2 className="font-display text-xl font-bold text-stardust">Add Education / Workshop</h2>
            <input
              type="text"
              required
              value={eduDegree}
              onChange={(e) => setEduDegree(e.target.value)}
              placeholder="Degree or Workshop Title *"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <input
              type="text"
              required
              value={eduInst}
              onChange={(e) => setEduInst(e.target.value)}
              placeholder="University / Institution *"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={eduType}
                onChange={(e) => setEduType(e.target.value as EducationItem['type'])}
                className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
              >
                <option value="University">University</option>
                <option value="Workshop">Workshop</option>
                <option value="Milestone">Milestone</option>
              </select>
              <input
                type="text"
                value={eduPeriod}
                onChange={(e) => setEduPeriod(e.target.value)}
                placeholder="Period (e.g., 2022 – 2026)"
                className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
              />
            </div>
            <textarea
              rows={3}
              value={eduDesc}
              onChange={(e) => setEduDesc(e.target.value)}
              placeholder="Description"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <input
              type="text"
              value={eduTopics}
              onChange={(e) => setEduTopics(e.target.value)}
              placeholder="Coursework / Topics (comma-separated)"
              className="w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-sm text-stardust"
            />
            <button type="submit" className="btn-primary-cosmic w-full text-sm">
              <Plus className="h-4 w-4" />
              <span>Save Education Entry</span>
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {data.education.map((ed) => (
              <div key={ed.id} className="holo-panel flex items-center justify-between gap-3 rounded-2xl p-4">
                <div>
                  <span className="font-mono text-[10px] text-cosmic">
                    {ed.type} • {ed.period}
                  </span>
                  <div className="font-display text-sm font-bold text-stardust">{ed.degreeOrTitle}</div>
                  <div className="text-xs text-muted">{ed.institution}</div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteEducation(ed.id)}
                  className="rounded-lg p-1.5 text-muted hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: CERTIFICATES */}
      {activeTab === 'certificates' && <CertificateVaultSection />}

      {/* TAB 7: THEMES & BACKUP */}
      {activeTab === 'themes-backup' && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="holo-panel rounded-3xl p-6">
            <div className="flex items-center gap-2">
              <Sliders className="h-5 w-5 text-lavender" />
              <h2 className="font-display text-xl font-bold text-stardust">Website Visual Themes</h2>
            </div>
            <p className="mt-1 text-xs text-muted">
              Select the active and default NEBULA universe palette across UI cards and 3D space.
            </p>

            <div className="mt-4 space-y-2.5">
              {THEME_LIST.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={async () => {
                    setTheme(item.id);
                    await updatePortfolio((prev) => ({ ...prev, defaultTheme: item.id }));
                    notify(`Default theme set to ${item.name}`);
                  }}
                  className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                    theme === item.id
                      ? 'border-lavender bg-lavender/20'
                      : 'border-borderglow/20 bg-space/55 hover:border-lavender/40'
                  }`}
                >
                  <div>
                    <div className="font-display text-sm font-bold text-stardust">{item.name}</div>
                    <div className="text-xs text-muted">{item.subtitle}</div>
                  </div>
                  <div className="flex gap-1.5">
                    {item.swatches.map((hex, i) => (
                      <span
                        key={i}
                        className="h-5 w-5 rounded-full border border-white/25"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="holo-panel flex flex-col justify-between rounded-3xl p-6">
            <div>
              <h2 className="font-display text-xl font-bold text-stardust">JSON Backup &amp; Reset</h2>
              <p className="mt-1 text-xs text-muted">
                Export your entire customized portfolio as a portable JSON file, import a previous snapshot, or restore
                factory NEBULA defaults.
              </p>

              <div className="mt-5 space-y-3">
                <button type="button" onClick={handleExportJson} className="btn-secondary-cosmic w-full text-xs">
                  <Download className="h-4 w-4 text-lavender" />
                  <span>Export Portfolio JSON Snapshot</span>
                </button>

                <label className="btn-secondary-cosmic flex w-full cursor-pointer text-xs">
                  <Upload className="h-4 w-4 text-cosmic" />
                  <span>Import Portfolio JSON Snapshot</span>
                  <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
                </label>
              </div>
            </div>

            <div className="mt-8 border-t border-borderglow/20 pt-4">
              <button
                type="button"
                onClick={async () => {
                  await resetToDefaults();
                  notify('Restored default NEBULA showcase data.');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset to Default Showcase Data</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: CONTACT FORM INBOX */}
      {activeTab === 'inbox' && (
        <div className="mt-8 space-y-4">
          <h2 className="font-display text-xl font-bold text-stardust">Received Contact Transmissions</h2>
          {inbox.length === 0 ? (
            <div className="holo-panel rounded-3xl p-10 text-center text-sm text-muted">
              <Mail className="mx-auto mb-2 h-8 w-8 text-lavender" />
              No transmissions archived yet. Test the form on the Contact page to see live entries here.
            </div>
          ) : (
            inbox.map((msg) => (
              <div key={msg.id} className="holo-panel rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-lavender">
                    {msg.category} • {new Date(msg.receivedAt).toLocaleString()}
                  </span>
                  <a href={`mailto:${msg.email}`} className="text-cosmic hover:underline">
                    {msg.name} &lt;{msg.email}&gt;
                  </a>
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-stardust">{msg.subject}</h3>
                <p className="mt-1 whitespace-pre-wrap text-sm text-muted">{msg.message}</p>
              </div>
            ))
          )}
        </div>
      )}
    </PageShell>
  );
};

export default DashboardPage;
