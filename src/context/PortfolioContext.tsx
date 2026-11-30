import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AchievementItem,
  AvatarConfig,
  CertificateAsset,
  EducationItem,
  PortfolioData,
  ProjectItem,
  SkillItem,
  ThemeId,
} from '../types/portfolio';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolio';
import { THEMES } from '../utils/themes';

const STORAGE_KEY = 'nebula_portfolio_state_v1';
const THEME_STORAGE_KEY = 'nebula_active_theme_v1';
const MOTION_STORAGE_KEY = 'nebula_reduced_motion_v1';
const OWNER_TOKEN_KEY = 'nebula_owner_token_v1';

interface PortfolioContextValue {
  data: PortfolioData;
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
  ownerToken: string | null;
  isOwnerAuthenticated: boolean;
  loginOwner: (passphrase: string) => Promise<{ ok: boolean; message?: string }>;
  logoutOwner: () => void;
  updatePortfolio: (updater: (prev: PortfolioData) => PortfolioData) => Promise<void>;
  saveAvatarAsProfile: (config: AvatarConfig, label?: string, previewPng?: string) => Promise<void>;
  addCertificate: (cert: CertificateAsset) => Promise<void>;
  deleteCertificate: (id: string) => Promise<void>;
  upsertSkill: (skill: SkillItem) => Promise<void>;
  deleteSkill: (id: string) => Promise<void>;
  upsertProject: (project: ProjectItem) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  upsertAchievement: (item: AchievementItem) => Promise<void>;
  deleteAchievement: (id: string) => Promise<void>;
  upsertEducation: (item: EducationItem) => Promise<void>;
  deleteEducation: (id: string) => Promise<void>;
  resetToDefaults: () => Promise<void>;
  lastSavedStatus: string;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function loadInitialPortfolio(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile || {}) },
      avatar: { ...DEFAULT_PORTFOLIO_DATA.avatar, ...(parsed.avatar || {}) },
      socials: { ...DEFAULT_PORTFOLIO_DATA.socials, ...(parsed.socials || {}) },
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData>(loadInitialPortfolio);
  const [theme, setThemeState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
    if (saved && THEMES[saved]) return saved;
    return loadInitialPortfolio().defaultTheme || 'cosmic-violet';
  });

  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    const saved = localStorage.getItem(MOTION_STORAGE_KEY);
    if (saved !== null) return saved === 'true';
    return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });

  const [ownerToken, setOwnerToken] = useState<string | null>(() => sessionStorage.getItem(OWNER_TOKEN_KEY));
  const [lastSavedStatus, setLastSavedStatus] = useState<string>('Synced');

  // Hydrate from server /api/portfolio if owner previously saved server-side state
  useEffect(() => {
    let active = true;
    fetch('/api/portfolio')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!active || !json?.ok || !json?.data) return;
        const merged: PortfolioData = {
          ...DEFAULT_PORTFOLIO_DATA,
          ...json.data,
          profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(json.data.profile || {}) },
          avatar: { ...DEFAULT_PORTFOLIO_DATA.avatar, ...(json.data.avatar || {}) },
          socials: { ...DEFAULT_PORTFOLIO_DATA.socials, ...(json.data.socials || {}) },
        };
        setData(merged);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        } catch {
          // Ignore quota warnings on large base64 assets
        }
      })
      .catch(() => {
        // Static build fallback uses localStorage cleanly
      });

    return () => {
      active = false;
    };
  }, []);

  // Verify existing owner session token on mount
  useEffect(() => {
    if (!ownerToken) return;
    fetch('/api/auth/verify', {
      headers: { Authorization: `Bearer ${ownerToken}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json && json.authenticated === false) {
          sessionStorage.removeItem(OWNER_TOKEN_KEY);
          setOwnerToken(null);
        }
      })
      .catch(() => {
        // Keep local session if static offline preview
      });
  }, [ownerToken]);

  // Apply theme attribute & meta theme-color across entire document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', THEMES[theme].three.background);
    }
  }, [theme]);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
  }, []);

  const setReducedMotion = useCallback((val: boolean) => {
    setReducedMotionState(val);
    localStorage.setItem(MOTION_STORAGE_KEY, String(val));
  }, []);

  const persistData = useCallback(
    async (nextData: PortfolioData) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
        setLastSavedStatus(`Saved locally • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
      } catch {
        setLastSavedStatus('Saved in session memory (large media)');
      }

      if (ownerToken) {
        try {
          const res = await fetch('/api/portfolio', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${ownerToken}`,
            },
            body: JSON.stringify({ data: nextData }),
          });
          if (res.ok) {
            setLastSavedStatus(
              `Synced to server & browser • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
            );
          }
        } catch {
          // Graceful browser persistence fallback
        }
      }
    },
    [ownerToken]
  );

  const updatePortfolio = useCallback(
    async (updater: (prev: PortfolioData) => PortfolioData) => {
      let computed!: PortfolioData;
      setData((prev) => {
        computed = updater(prev);
        return computed;
      });
      if (computed) {
        await persistData(computed);
      }
    },
    [persistData]
  );

  const loginOwner = useCallback(async (passphrase: string): Promise<{ ok: boolean; message?: string }> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passphrase }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        return { ok: false, message: json.message || 'Invalid passphrase.' };
      }
      sessionStorage.setItem(OWNER_TOKEN_KEY, json.token);
      setOwnerToken(json.token);
      return { ok: true };
    } catch {
      // Fallback for purely static hosting without Node middleware
      if (passphrase === 'nebula-commander-2026') {
        const localTok = 'static-local-owner';
        sessionStorage.setItem(OWNER_TOKEN_KEY, localTok);
        setOwnerToken(localTok);
        return { ok: true };
      }
      return { ok: false, message: 'Invalid passphrase.' };
    }
  }, []);

  const logoutOwner = useCallback(() => {
    sessionStorage.removeItem(OWNER_TOKEN_KEY);
    setOwnerToken(null);
  }, []);

  const saveAvatarAsProfile = useCallback(
    async (config: AvatarConfig, label?: string, previewPng?: string) => {
      await updatePortfolio((prev) => ({
        ...prev,
        avatar: config,
        savedAvatars: [
          {
            id: `av-${Date.now()}`,
            label: label || `Studio Avatar • ${new Date().toLocaleDateString()}`,
            createdAt: new Date().toISOString(),
            config,
            previewPng,
          },
          ...prev.savedAvatars.slice(0, 11),
        ],
      }));
    },
    [updatePortfolio]
  );

  const addCertificate = useCallback(
    async (cert: CertificateAsset) => {
      await updatePortfolio((prev) => ({
        ...prev,
        certificates: [cert, ...prev.certificates],
      }));
    },
    [updatePortfolio]
  );

  const deleteCertificate = useCallback(
    async (id: string) => {
      await updatePortfolio((prev) => ({
        ...prev,
        certificates: prev.certificates.filter((c) => c.id !== id),
      }));
    },
    [updatePortfolio]
  );

  const upsertSkill = useCallback(
    async (skill: SkillItem) => {
      await updatePortfolio((prev) => {
        const exists = prev.skills.some((s) => s.id === skill.id);
        return {
          ...prev,
          skills: exists ? prev.skills.map((s) => (s.id === skill.id ? skill : s)) : [skill, ...prev.skills],
        };
      });
    },
    [updatePortfolio]
  );

  const deleteSkill = useCallback(
    async (id: string) => {
      await updatePortfolio((prev) => ({
        ...prev,
        skills: prev.skills.filter((s) => s.id !== id),
      }));
    },
    [updatePortfolio]
  );

  const upsertProject = useCallback(
    async (project: ProjectItem) => {
      await updatePortfolio((prev) => {
        const exists = prev.projects.some((p) => p.id === project.id);
        return {
          ...prev,
          projects: exists ? prev.projects.map((p) => (p.id === project.id ? project : p)) : [project, ...prev.projects],
        };
      });
    },
    [updatePortfolio]
  );

  const deleteProject = useCallback(
    async (id: string) => {
      await updatePortfolio((prev) => ({
        ...prev,
        projects: prev.projects.filter((p) => p.id !== id),
      }));
    },
    [updatePortfolio]
  );

  const upsertAchievement = useCallback(
    async (item: AchievementItem) => {
      await updatePortfolio((prev) => {
        const exists = prev.achievements.some((a) => a.id === item.id);
        return {
          ...prev,
          achievements: exists
            ? prev.achievements.map((a) => (a.id === item.id ? item : a))
            : [item, ...prev.achievements],
        };
      });
    },
    [updatePortfolio]
  );

  const deleteAchievement = useCallback(
    async (id: string) => {
      await updatePortfolio((prev) => ({
        ...prev,
        achievements: prev.achievements.filter((a) => a.id !== id),
      }));
    },
    [updatePortfolio]
  );

  const upsertEducation = useCallback(
    async (item: EducationItem) => {
      await updatePortfolio((prev) => {
        const exists = prev.education.some((e) => e.id === item.id);
        return {
          ...prev,
          education: exists ? prev.education.map((e) => (e.id === item.id ? item : e)) : [item, ...prev.education],
        };
      });
    },
    [updatePortfolio]
  );

  const deleteEducation = useCallback(
    async (id: string) => {
      await updatePortfolio((prev) => ({
        ...prev,
        education: prev.education.filter((e) => e.id !== id),
      }));
    },
    [updatePortfolio]
  );

  const resetToDefaults = useCallback(async () => {
    localStorage.removeItem(STORAGE_KEY);
    setData(DEFAULT_PORTFOLIO_DATA);
    setThemeState(DEFAULT_PORTFOLIO_DATA.defaultTheme);
    await persistData(DEFAULT_PORTFOLIO_DATA);
  }, [persistData]);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      data,
      theme,
      setTheme,
      reducedMotion,
      setReducedMotion,
      ownerToken,
      isOwnerAuthenticated: Boolean(ownerToken),
      loginOwner,
      logoutOwner,
      updatePortfolio,
      saveAvatarAsProfile,
      addCertificate,
      deleteCertificate,
      upsertSkill,
      deleteSkill,
      upsertProject,
      deleteProject,
      upsertAchievement,
      deleteAchievement,
      upsertEducation,
      deleteEducation,
      resetToDefaults,
      lastSavedStatus,
    }),
    [
      data,
      theme,
      setTheme,
      reducedMotion,
      setReducedMotion,
      ownerToken,
      loginOwner,
      logoutOwner,
      updatePortfolio,
      saveAvatarAsProfile,
      addCertificate,
      deleteCertificate,
      upsertSkill,
      deleteSkill,
      upsertProject,
      deleteProject,
      upsertAchievement,
      deleteAchievement,
      upsertEducation,
      deleteEducation,
      resetToDefaults,
      lastSavedStatus,
    ]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
