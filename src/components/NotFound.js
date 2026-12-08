import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaUser } from 'react-icons/fa';

const NotFound = () => {
  useEffect(() => {
    document.title = "404 - Page Not Found | Adil Hussain";

    // Set noindex meta tag for error page to prevent indexing
    let metaRobots = document.querySelector('meta[name="robots"]');
    const prevRobots = metaRobots ? metaRobots.getAttribute('content') : null;
    if (metaRobots) {
      metaRobots.setAttribute('content', 'noindex, nofollow');
    }

    return () => {
      document.title = "Adil Hussain (Adil) | Software Engineer • ML, AI & Data Science";
      if (metaRobots && prevRobots) {
        metaRobots.setAttribute('content', prevRobots);
      }
    };
  }, []);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 relative z-10 text-zinc-900 dark:text-white py-24">
      <div className="max-w-lg w-full text-center space-y-6 aurora-card spotlight-card animated-border-card rounded-3xl p-8 sm:p-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-500/20 via-cyan-500/20 to-violet-500/20 border border-cyan-500/30 text-3xl font-mono font-bold text-cyan-400">
          404
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Page Not <span className="aurora-text">Found</span>
        </h1>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
          The page or resource you are looking for doesn't exist, has been removed, or moved to a different URL.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link
            to="/"
            className="btn-aurora px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-cyan-500/20"
          >
            <FaHome /> Return to Home
          </Link>
          <Link
            to="/about"
            className="btn-aurora-outline px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 bg-white/50 dark:bg-zinc-900/40"
          >
            <FaUser /> About Adil
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

