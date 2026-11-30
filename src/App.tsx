import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { PortfolioProvider } from './context/PortfolioContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

const CosmicBackgroundCanvas = lazy(() => import('./components/three/CosmicBackgroundCanvas'));
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const EducationPage = lazy(() => import('./pages/EducationPage'));
const AvatarStudioPage = lazy(() => import('./pages/AvatarStudioPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const RouteViewport: React.FC = () => {
  const location = useLocation();

  return (
    <Suspense
      fallback={
        <div className="flex min-h-[65vh] items-center justify-center">
          <div className="holo-panel flex items-center gap-3 rounded-2xl px-5 py-3 font-mono text-xs text-lavender">
            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-lavender" />
            <span>Warping to Sector...</span>
          </div>
        </div>
      }
    >
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/avatar-studio" element={<AvatarStudioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
};

export const App: React.FC = () => {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <div className="relative flex min-h-screen flex-col overflow-x-hidden">
          <Suspense fallback={null}>
            <CosmicBackgroundCanvas />
          </Suspense>

          <Navbar />

          <div className="flex-1">
            <RouteViewport />
          </div>

          <Footer />
        </div>
      </BrowserRouter>
    </PortfolioProvider>
  );
};

export default App;
