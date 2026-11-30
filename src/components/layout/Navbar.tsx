
import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Compass,
  Menu,
  Palette,
  Sliders,
  Sparkles,
  VolumeX,
  X,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { THEME_LIST } from '../../utils/themes';
import { AnimeAvatarRenderer } from '../avatar/AnimeAvatarRenderer';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/education', label: 'Education' },
  { to: '/avatar-studio', label: 'Avatar Studio' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { data, theme, setTheme, reducedMotion, setReducedMotion } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setThemeMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="holo-panel mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 sm:px-6"
      >
        {/* Brand Identity + Live Profile Avatar */}
        <Link to="/" className="group flex items-center gap-3 focus:outline-none">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-lavender/45 bg-space shadow-sm transition-transform duration-200 group-hover:scale-105">
            <AnimeAvatarRenderer
              config={data.avatar}
              showFrame={false}
              className="h-full w-full"
            />
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-display text-base font-bold tracking-wider text-stardust">
              <span>SAIBA</span>
              <span className="inline-block h-2 w-2 rounded-full bg-lavender animate-pulse" />
            </div>
            <p className="hidden font-mono text-[10px] uppercase tracking-widest text-muted sm:block">
              {data.profile.name}
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-lavender/20 text-stardust shadow-[inset_0_0_0_1px_rgba(var(--color-accent-primary),0.45)]'
                    : 'text-muted hover:bg-lavender/10 hover:text-stardust'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Theme, Motion, Dashboard & Mobile Controls */}
        <div className="flex items-center gap-2">
          {/* Theme Switcher */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setThemeMenuOpen((o) => !o)}
              aria-expanded={themeMenuOpen}
              aria-label="Switch visual theme"
              title="Switch Theme"
              className="flex items-center gap-1.5 rounded-xl border border-borderglow/30 bg-surface/60 px-3 py-2 text-xs font-medium text-stardust transition hover:border-lavender/60"
            >
              <Palette className="h-4 w-4 text-lavender" />
              <span className="hidden md:inline">Theme</span>
            </button>

            {themeMenuOpen && (
              <div
                role="menu"
                className="holo-panel absolute right-0 mt-2 w-64 rounded-2xl p-2 shadow-2xl"
              >
                <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-muted">
                  SAIBA Visual Theme
                </div>

                {THEME_LIST.map((item) => {
                  const active = item.id === theme;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setTheme(item.id);
                        setThemeMenuOpen(false);
                      }}
                      className={`mt-1 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                        active
                          ? 'bg-lavender/20 text-stardust ring-1 ring-lavender/50'
                          : 'text-muted hover:bg-lavender/10 hover:text-stardust'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold text-stardust">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-muted">
                          {item.subtitle}
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {item.swatches.slice(0, 3).map((hex, idx) => (
                          <span
                            key={idx}
                            className="h-3.5 w-3.5 rounded-full border border-white/25"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Reduced Motion Accessibility Toggle */}
          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            aria-pressed={reducedMotion}
            title={
              reducedMotion
                ? 'Reduced motion enabled (Click for full 3D motion)'
                : 'Enable reduced motion'
            }
            className={`rounded-xl border px-2.5 py-2 text-xs transition ${
              reducedMotion
                ? 'border-cosmic/60 bg-cosmic/15 text-stardust'
                : 'border-borderglow/30 bg-surface/60 text-muted hover:border-lavender/50 hover:text-stardust'
            }`}
          >
            {reducedMotion ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Sparkles className="h-4 w-4 text-lavender" />
            )}
          </button>

          {/* Owner Customization Dashboard */}
          <NavLink
            to="/dashboard"
            title="Customization Dashboard (Owner CMS)"
            className={({ isActive }) =>
              `hidden items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition sm:inline-flex ${
                isActive
                  ? 'border-lavender bg-lavender/20 text-stardust'
                  : 'border-borderglow/30 bg-surface/60 text-stardust hover:border-lavender/60'
              }`
            }
          >
            <Sliders className="h-3.5 w-3.5 text-lavender" />
            <span>Customize</span>
          </NavLink>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="rounded-xl border border-borderglow/30 bg-surface/60 p-2 text-stardust xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="holo-panel mx-auto mt-2 max-w-7xl rounded-2xl p-4 xl:hidden">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-lavender/25 text-stardust ring-1 ring-lavender/50'
                      : 'bg-surface/40 text-muted hover:text-stardust'
                  }`
                }
              >
                <Compass className="h-3.5 w-3.5 text-lavender" />
                <span>{link.label}</span>
              </NavLink>
            ))}

            <NavLink
              to="/dashboard"
              className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-lavender/40 bg-lavender/15 px-3.5 py-2.5 text-sm font-medium text-stardust sm:col-span-4"
            >
              <Sliders className="h-4 w-4 text-lavender" />
              <span>Owner Customization Dashboard</span>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};
