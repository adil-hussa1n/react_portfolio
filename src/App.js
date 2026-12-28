import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Home from './components/Home';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import AboutPage from './components/AboutPage';
import NotFound from './components/NotFound';
import { applyPageSEO, SEO_DEFAULTS } from './utils/seo';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function MainPortfolio() {
  useEffect(() => {
    applyPageSEO(SEO_DEFAULTS.home);
  }, []);

  return (
    <>
      <Home />
      <About />
      <Experience />
      <Skills />
      <Portfolio />
      <Contact />
    </>
  );
}

function App() {
  const [showPreloader, setShowPreloader] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0F172A] antialiased flex flex-col selection:bg-[#EFE7FF] selection:text-[#552BB0]">
      <AnimatePresence>
        {showPreloader && (
          <Preloader onComplete={() => setShowPreloader(false)} />
        )}
      </AnimatePresence>

      <ScrollHandler />

      <a
        href="#main-content"
        id="skip-to-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#7C4DE8] focus:text-white focus:rounded-xl focus:shadow-lg focus:outline-none font-medium text-sm transition-all"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 bg-white">
        <Routes>
          <Route path="/" element={<MainPortfolio />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
