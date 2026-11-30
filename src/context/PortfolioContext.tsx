
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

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
  saveAvatarAsProfile: (
    config: AvatarConfig,
    label?: string,
    previewPng?: string
  ) => Promise<void>;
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

/**
 * Detects the old sample portfolio.
 */
function containsLegacyPortfolio(data: Partial<PortfolioData>): boolean {
  const oldName =
    data.profile?.name?.toLowerCase() === 'nadia al-mansoor';

  const hasSampleProjects = Array.isArray(data.projects)
    ? data.projects.some(
        (project) => project.isSamplePlaceholder === true
      )
    : false;

  const hasLegacyGithub =
    data.socials?.github?.includes('nadia-nebula') ?? false;

  return oldName || hasSampleProjects || hasLegacyGithub;
}

/**
 * Uses the latest default content for original projects.
 * Preserves saved external links and additional dashboard projects.
 */
function mergeProjects(
  incomingProjects?: ProjectItem[] | null
): ProjectItem[] {
  const savedProjects = Array.isArray(incomingProjects)
    ? incomingProjects.filter(
        (project) => project.isSamplePlaceholder !== true
      )
    : [];

  const savedProjectsById = new Map(
    savedProjects.map((project) => [project.id, project])
  );

  const defaultProjectIds = new Set(
    DEFAULT_PORTFOLIO_DATA.projects.map(
      (project) => project.id
    )
  );

  const defaultProjects = DEFAULT_PORTFOLIO_DATA.projects.map(
    (defaultProject) => {
      const savedProject = savedProjectsById.get(
        defaultProject.id
      );

      if (!savedProject) {
        return defaultProject;
      }

      return {
        ...savedProject,
        ...defaultProject,

        githubUrl:
          savedProject.githubUrl || defaultProject.githubUrl,

        liveDemoUrl:
          savedProject.liveDemoUrl || defaultProject.liveDemoUrl,
      };
    }
  );

  const customProjects = savedProjects.filter(
    (project) => !defaultProjectIds.has(project.id)
  );

  return [...defaultProjects, ...customProjects];
}

/**
 * Normalizes data from localStorage and the server.
 */
function normalizePortfolioData(
  incoming?: Partial<PortfolioData> | null
): PortfolioData {
  if (!incoming || containsLegacyPortfolio(incoming)) {
    return DEFAULT_PORTFOLIO_DATA;
  }

  const merged: PortfolioData = {
    ...DEFAULT_PORTFOLIO_DATA,
    ...incoming,

    profile: {
      ...DEFAULT_PORTFOLIO_DATA.profile,
      ...(incoming.profile || {}),
      name: 'Saiba Fatima',
    },

    avatar: {
      ...DEFAULT_PORTFOLIO_DATA.avatar,
      ...(incoming.avatar || {}),
    },

    socials: {
      ...DEFAULT_PORTFOLIO_DATA.socials,
      ...(incoming.socials || {}),
      email: DEFAULT_PORTFOLIO_DATA.socials.email,
      github: DEFAULT_PORTFOLIO_DATA.socials.github,
      linkedin: DEFAULT_PORTFOLIO_DATA.socials.linkedin,
      twitter: DEFAULT_PORTFOLIO_DATA.socials.twitter,
    },

    skills: Array.isArray(incoming.skills)
      ? incoming.skills.filter(
          (skill) => (skill.category as string) !== 'Cybersecurity'
        )
      : DEFAULT_PORTFOLIO_DATA.skills,

    projects: mergeProjects(incoming.projects),

    certificates: Array.isArray(incoming.certificates)
      ? incoming.certificates.filter(
          (certificate) =>
            (certificate.domain as string) !== 'Cybersecurity'
        )
      : DEFAULT_PORTFOLIO_DATA.certificates,

    achievements: Array.isArray(incoming.achievements)
      ? incoming.achievements
      : DEFAULT_PORTFOLIO_DATA.achievements,

    education: Array.isArray(incoming.education)
      ? incoming.education
      : DEFAULT_PORTFOLIO_DATA.education,

    savedAvatars: Array.isArray(incoming.savedAvatars)
      ? incoming.savedAvatars
      : DEFAULT_PORTFOLIO_DATA.savedAvatars,
  };

  return merged;
}

/**
 * Loads the initial portfolio from browser storage.
 */
function loadInitialPortfolio(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return DEFAULT_PORTFOLIO_DATA;
    }

    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const normalized = normalizePortfolioData(parsed);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalized)
    );

    return normalized;
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export const PortfolioProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [data, setData] = useState<PortfolioData>(
    loadInitialPortfolio
  );

  const [theme, setThemeState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem(
      THEME_STORAGE_KEY
    ) as ThemeId | null;

    if (saved && THEMES[saved]) {
      return saved;
    }

    return (
      loadInitialPortfolio().defaultTheme || 'cosmic-violet'
    );
  });

  const [reducedMotion, setReducedMotionState] =
    useState<boolean>(() => {
      const saved = localStorage.getItem(MOTION_STORAGE_KEY);

      if (saved !== null) {
        return saved === 'true';
      }

      return (
        typeof window !== 'undefined' &&
        window.matchMedia?.(
          '(prefers-reduced-motion: reduce)'
        ).matches
      );
    });

  const [ownerToken, setOwnerToken] = useState<string | null>(
    () => sessionStorage.getItem(OWNER_TOKEN_KEY)
  );

  const [lastSavedStatus, setLastSavedStatus] =
    useState<string>('Synced');

  // Load and normalize portfolio data from the server.
  useEffect(() => {
    let active = true;

    fetch('/api/portfolio')
      .then((response) =>
        response.ok ? response.json() : null
      )
      .then((json) => {
        if (!active || !json?.ok || !json?.data) {
          return;
        }

        const normalized = normalizePortfolioData(json.data);

        setData(normalized);

        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(normalized)
          );
        } catch {
          // Ignore storage quota warnings.
        }
      })
      .catch(() => {
        // Keep local portfolio if the server is unavailable.
      });

    return () => {
      active = false;
    };
  }, []);

  // Verify an existing owner session.
  useEffect(() => {
    if (!ownerToken) {
      return;
    }

    fetch('/api/auth/verify', {
      headers: {
        Authorization: `Bearer ${ownerToken}`,
      },
    })
      .then((response) =>
        response.ok ? response.json() : null
      )
      .then((json) => {
        if (json && json.authenticated === false) {
          sessionStorage.removeItem(OWNER_TOKEN_KEY);
          setOwnerToken(null);
        }
      })
      .catch(() => {
        // Keep local session for static previews.
      });
  }, [ownerToken]);

  // Apply theme to the document.
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      theme
    );

    localStorage.setItem(THEME_STORAGE_KEY, theme);

    const metaTheme = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (metaTheme && THEMES[theme]) {
      metaTheme.setAttribute(
        'content',
        THEMES[theme].three.background
      );
    }
  }, [theme]);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
  }, []);

  const setReducedMotion = useCallback((value: boolean) => {
    setReducedMotionState(value);
    localStorage.setItem(
      MOTION_STORAGE_KEY,
      String(value)
    );
  }, []);

  // Save normalized data locally and on the server.
  const persistData = useCallback(
    async (nextData: PortfolioData) => {
      const normalized = normalizePortfolioData(nextData);

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(normalized)
        );

        setLastSavedStatus(
          `Saved locally • ${new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}`
        );
      } catch {
        setLastSavedStatus(
          'Saved in session memory (large media)'
        );
      }

      if (ownerToken) {
        try {
          const response = await fetch('/api/portfolio', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${ownerToken}`,
            },
            body: JSON.stringify({
              data: normalized,
            }),
          });

          if (response.ok) {
            setLastSavedStatus(
              `Synced to server & browser • ${new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}`
            );
          }
        } catch {
          // Browser persistence remains available.
        }
      }
    },
    [ownerToken]
  );

  const updatePortfolio = useCallback(
    async (
      updater: (prev: PortfolioData) => PortfolioData
    ) => {
      let computed!: PortfolioData;

      setData((previous) => {
        computed = normalizePortfolioData(
          updater(previous)
        );

        return computed;
      });

      if (computed) {
        await persistData(computed);
      }
    },
    [persistData]
  );

  const loginOwner = useCallback(
    async (
      passphrase: string
    ): Promise<{ ok: boolean; message?: string }> => {
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ passphrase }),
        });

        const json = await response.json();

        if (!response.ok || !json.ok) {
          return {
            ok: false,
            message: json.message || 'Invalid passphrase.',
          };
        }

        sessionStorage.setItem(
          OWNER_TOKEN_KEY,
          json.token
        );

        setOwnerToken(json.token);

        return { ok: true };
      } catch {
        // Fallback for static hosting.
        if (passphrase === 'nebula-commander-2026') {
          const localToken = 'static-local-owner';

          sessionStorage.setItem(
            OWNER_TOKEN_KEY,
            localToken
          );

          setOwnerToken(localToken);

          return { ok: true };
        }

        return {
          ok: false,
          message: 'Invalid passphrase.',
        };
      }
    },
    []
  );

  const logoutOwner = useCallback(() => {
    sessionStorage.removeItem(OWNER_TOKEN_KEY);
    setOwnerToken(null);
  }, []);

  const saveAvatarAsProfile = useCallback(
    async (
      config: AvatarConfig,
      label?: string,
      previewPng?: string
    ) => {
      await updatePortfolio((previous) => ({
        ...previous,
        avatar: config,
        savedAvatars: [
          {
            id: `av-${Date.now()}`,
            label:
              label ||
              `Studio Avatar • ${new Date().toLocaleDateString()}`,
            createdAt: new Date().toISOString(),
            config,
            previewPng,
          },
          ...previous.savedAvatars.slice(0, 11),
        ],
      }));
    },
    [updatePortfolio]
  );

  const addCertificate = useCallback(
    async (certificate: CertificateAsset) => {
      await updatePortfolio((previous) => ({
        ...previous,
        certificates: [
          certificate,
          ...previous.certificates,
        ],
      }));
    },
    [updatePortfolio]
  );

  const deleteCertificate = useCallback(
    async (id: string) => {
      await updatePortfolio((previous) => ({
        ...previous,
        certificates: previous.certificates.filter(
          (certificate) => certificate.id !== id
        ),
      }));
    },
    [updatePortfolio]
  );

  const upsertSkill = useCallback(
    async (skill: SkillItem) => {
      await updatePortfolio((previous) => {
        const exists = previous.skills.some(
          (item) => item.id === skill.id
        );

        return {
          ...previous,
          skills: exists
            ? previous.skills.map((item) =>
                item.id === skill.id ? skill : item
              )
            : [skill, ...previous.skills],
        };
      });
    },
    [updatePortfolio]
  );

  const deleteSkill = useCallback(
    async (id: string) => {
      await updatePortfolio((previous) => ({
        ...previous,
        skills: previous.skills.filter(
          (skill) => skill.id !== id
        ),
      }));
    },
    [updatePortfolio]
  );

  const upsertProject = useCallback(
    async (project: ProjectItem) => {
      await updatePortfolio((previous) => {
        const exists = previous.projects.some(
          (item) => item.id === project.id
        );

        return {
          ...previous,
          projects: exists
            ? previous.projects.map((item) =>
                item.id === project.id ? project : item
              )
            : [project, ...previous.projects],
        };
      });
    },
    [updatePortfolio]
  );

  const deleteProject = useCallback(
    async (id: string) => {
      await updatePortfolio((previous) => ({
        ...previous,
        projects: previous.projects.filter(
          (project) => project.id !== id
        ),
      }));
    },
    [updatePortfolio]
  );

  const upsertAchievement = useCallback(
    async (item: AchievementItem) => {
      await updatePortfolio((previous) => {
        const exists = previous.achievements.some(
          (achievement) => achievement.id === item.id
        );

        return {
          ...previous,
          achievements: exists
            ? previous.achievements.map((achievement) =>
                achievement.id === item.id ? item : achievement
              )
            : [item, ...previous.achievements],
        };
      });
    },
    [updatePortfolio]
  );

  const deleteAchievement = useCallback(
    async (id: string) => {
      await updatePortfolio((previous) => ({
        ...previous,
        achievements: previous.achievements.filter(
          (achievement) => achievement.id !== id
        ),
      }));
    },
    [updatePortfolio]
  );

  const upsertEducation = useCallback(
    async (item: EducationItem) => {
      await updatePortfolio((previous) => {
        const exists = previous.education.some(
          (education) => education.id === item.id
        );

        return {
          ...previous,
          education: exists
            ? previous.education.map((education) =>
                education.id === item.id ? item : education
              )
            : [item, ...previous.education],
        };
      });
    },
    [updatePortfolio]
  );

  const deleteEducation = useCallback(
    async (id: string) => {
      await updatePortfolio((previous) => ({
        ...previous,
        education: previous.education.filter(
          (education) => education.id !== id
        ),
      }));
    },
    [updatePortfolio]
  );

  // Restore Saiba's default portfolio.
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

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const context = useContext(PortfolioContext);

  if (!context) {
    throw new Error(
      'usePortfolio must be used within a PortfolioProvider'
    );
  }

  return context;
}
