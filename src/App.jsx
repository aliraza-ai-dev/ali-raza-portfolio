import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useHashRoute } from './hooks/useHashRoute';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Navbar } from './components/Navbar';
import { CursorGlow } from './components/CursorGlow';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './sections/Footer';
import { HomePage } from './pages/HomePage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CVPage } from './pages/CVPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const { route, slug, navigate } = useHashRoute();
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Global Cmd/Ctrl + K listener
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectDomainFromHome = useCallback(
    (categoryId) => {
      setActiveCategory(categoryId);
      navigate('/projects');
    },
    [navigate]
  );

  const pageKey = route === 'project-detail' ? `project-${slug}` : route;

  return (
    <div className="flex min-h-screen flex-col bg-void-950 text-hud-text">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-hud-cyan focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-void-950"
      >
        Skip to content
      </a>

      <CursorGlow />
      <Navbar
        currentRoute={route}
        navigate={navigate}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pageKey}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? false : { opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {route === '/' && (
              <HomePage
                navigate={navigate}
                onSelectCategory={handleSelectDomainFromHome}
              />
            )}
            {route === '/skills' && (
              <SkillsPage
                hoveredSkill={hoveredSkill}
                setHoveredSkill={setHoveredSkill}
              />
            )}
            {route === '/projects' && (
              <ProjectsPage
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                hoveredSkill={hoveredSkill}
                navigate={navigate}
              />
            )}
            {route === '/projects' && slug && (
              <ProjectDetailPage slug={slug} navigate={navigate} />
            )}
            {route === 'project-detail' && (
              <ProjectDetailPage slug={slug} navigate={navigate} />
            )}
            {route === '/cv' && <CVPage />}
            {route === '/contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer navigate={navigate} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        navigate={navigate}
      />
    </div>
  );
}