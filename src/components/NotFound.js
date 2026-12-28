import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiUser } from 'react-icons/fi';

const NotFound = () => {
  useEffect(() => {
    document.title = '404 - Page Not Found | Adil Hussain';

    const metaRobots = document.querySelector('meta[name="robots"]');
    const prevRobots = metaRobots ? metaRobots.getAttribute('content') : null;
    if (metaRobots) {
      metaRobots.setAttribute('content', 'noindex, nofollow');
    }

    return () => {
      document.title = 'Adil Hussain (Adil) | Software Engineer';
      if (metaRobots && prevRobots) {
        metaRobots.setAttribute('content', prevRobots);
      }
    };
  }, []);

  return (
    <section className="min-h-[75vh] hero-bg-glow flex items-center justify-center px-5 sm:px-6 pt-28 pb-20">
      <div className="ds-card max-w-md w-full text-center sm:p-10">
        <span className="ds-pill">Error 404</span>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#0F172A]">
          Page <span className="text-[#7C3AED]">not found</span>
        </h1>
        <p className="mt-3 text-[15px] leading-[1.68] text-[#475569]">
          The page you are looking for does not exist, has been removed, or has
          moved to a different address.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="ds-btn-primary min-h-11 px-5 text-sm">
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link to="/about" className="ds-btn-outline min-h-11 px-4 text-sm">
            <FiUser className="w-4 h-4" aria-hidden="true" />
            About Adil
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
