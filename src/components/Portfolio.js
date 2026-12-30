import React, { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiCpu,
  FiGrid,
  FiImage,
  FiLayers,
  FiMaximize2,
  FiSmartphone,
  FiX,
} from 'react-icons/fi';
import Reveal from './Reveal';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  CATEGORY_LABELS,
} from '../data/portfolioData';

const PROJECT_CATEGORY_ICONS = {
  all: FiGrid,
  fullstack: FiLayers,
  ai: FiCpu,
  mobile: FiSmartphone,
};

const PROJECT_MOBILE_LABELS = {
  ai: 'AI & ML',
};

const ProjectFallback = ({ project }) => (
  <div className="absolute inset-0 bg-[#12141A] flex flex-col justify-between p-5 text-left">
    <div className="flex items-center justify-between gap-2">
      <span className="ds-badge-indigo">
        {CATEGORY_LABELS[project.category] || project.category}
      </span>
      <FiImage className="w-4 h-4 text-[#6C7282] shrink-0" aria-hidden="true" />
    </div>

    <div className="space-y-2.5">
      <p className="font-display text-base font-semibold tracking-[-0.015em] text-[#F4F5F7] line-clamp-2">
        {project.title}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11.5px] font-mono text-[#A1A6B4]"
          >
            {tech}
          </span>
        ))}
      </div>
      <p className="text-xs font-mono text-[#6C7282]">Preview unavailable</p>
    </div>
  </div>
);

const ProjectPreviewImage = ({ project, onClick }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [project.src]);

  const showFallback = !project.src || hasError;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Inspect screenshots of ${project.title}`}
      className="relative block w-full aspect-[16/10] overflow-hidden rounded-[12px] border border-white/[0.10] bg-[#090A0F] shadow-[0_14px_34px_-16px_rgba(0,0,0,0.85)] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8] focus-visible:ring-inset cursor-pointer"
    >
      {showFallback ? (
        <ProjectFallback project={project} />
      ) : project.isMobile ? (
        <div className="absolute inset-0 bg-[#090A0F] flex items-center justify-center p-3 sm:p-4">
          <div className="h-full aspect-[9/19] rounded-[18px] border-[3px] border-white/20 bg-black overflow-hidden shadow-[0_18px_36px_-12px_rgba(0,0,0,0.9)] transition-transform duration-300 ease-out group-hover:scale-[1.03]">
            <img
              src={project.src}
              alt={`${project.title} mobile application interface`}
              loading="eager"
              decoding="sync"
              onError={() => setHasError(true)}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col bg-[#090A0F]">
          {/* Dark Studio Browser Chrome Strip */}
          <div
            className="h-5 bg-[#151720] border-b border-white/[0.08] px-2.5 flex items-center justify-between shrink-0"
            aria-hidden="true"
          >
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-rose-400 transition-colors" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-amber-400 transition-colors" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-emerald-400 transition-colors" />
            </div>
            <span className="w-12 h-1.5 rounded-full bg-white/[0.06]" />
          </div>

          <div className="relative flex-1 overflow-hidden">
            <img
              src={project.src}
              alt={`${project.title} — ${CATEGORY_LABELS[project.category] || project.category} project by Adil Hussain`}
              loading="eager"
              decoding="sync"
              onError={() => setHasError(true)}
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>
      )}

      {/* Subtle Floating Inspect Cue */}
      {!showFallback && (
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1 rounded-lg bg-[#060608]/85 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[11px] font-mono font-medium text-[#F4F5F7] shadow-sm transition-transform duration-200 group-hover:-translate-x-0.5"
        >
          Inspect
          <FiArrowRight className="w-3 h-3" />
        </span>
      )}
    </button>
  );
};

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeScreenshot, setActiveScreenshot] = useState(null);
  const [modalImageError, setModalImageError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxImageIndex, setLightboxImageIndex] = useState(0);

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const featuredProject =
    filter === 'all' ? filteredProjects.find((p) => p.featured) : null;
  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;
  const hasUnpairedLast = gridProjects.length % 2 === 1;

  const getCategoryCount = (catId) =>
    catId === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === catId).length;

  const openLightbox = useCallback((projectIndex, imageIndex = 0) => {
    setLightboxIndex(projectIndex);
    setLightboxImageIndex(imageIndex);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setLightboxImageIndex(0);
    if (!isModalOpen) {
      document.body.style.overflow = '';
    }
  }, [isModalOpen]);

  const openProjectDetails = useCallback((project) => {
    setSelectedProject(project);
    setActiveScreenshot(project.src);
    setModalImageError(false);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeProjectDetails = useCallback(() => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedProject(null);
      setActiveScreenshot(null);
      setModalImageError(false);
      if (lightboxIndex === null) {
        document.body.style.overflow = '';
      }
    }, 200);
  }, [lightboxIndex]);

  useEffect(() => {
    setModalImageError(false);
  }, [activeScreenshot]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          closeLightbox();
        } else if (isModalOpen) {
          closeProjectDetails();
        }
      } else if (lightboxIndex !== null && filteredProjects[lightboxIndex]) {
        const count = (
          filteredProjects[lightboxIndex].screenshots || [
            filteredProjects[lightboxIndex].src,
          ]
        ).length;
        if (e.key === 'ArrowLeft') {
          setLightboxImageIndex((prev) => (prev > 0 ? prev - 1 : prev));
        } else if (e.key === 'ArrowRight') {
          setLightboxImageIndex((prev) => (prev < count - 1 ? prev + 1 : prev));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeProjectDetails, closeLightbox, isModalOpen, lightboxIndex, filteredProjects]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const getFilteredIndex = (projectId) =>
    filteredProjects.findIndex((p) => p.id === projectId);

  return (
    <>
      <section
        id="portfolio"
        aria-labelledby="portfolio-heading"
        className="bg-[#060608] border-t border-white/[0.07] py-14 sm:py-20 lg:py-24"
      >
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Single-Row Aligned Segmented Filter Tabs */}
          <Reveal className="mb-10 sm:mb-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="ds-pill">Selected Work</p>
                <h2
                  id="portfolio-heading"
                  className="font-display section-title font-bold text-[#F4F5F7] mt-4"
                >
                  Featured <span className="text-[#818CF8]">Projects</span>
                </h2>
                <p className="mt-3.5 text-[16px] sm:text-[17px] text-[#A1A6B4] leading-[1.7]">
                  Production SaaS platforms, full-stack web products, mobile
                  applications, and independent machine learning systems.
                </p>
              </div>

              <div className="self-start sm:self-end shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#0C0D11] border border-white/[0.08] px-3.5 py-2 font-mono text-[12px] text-[#A1A6B4] tabular-nums">
                <span className="text-[#F4F5F7] font-medium">
                  {PROJECTS.length}
                </span>
                <span>projects</span>
                <span className="text-white/20" aria-hidden="true">
                  &middot;
                </span>
                <span className="text-[#F4F5F7] font-medium">
                  {PROJECT_CATEGORIES.length - 1}
                </span>
                <span>tracks</span>
              </div>
            </div>

            {/* Responsive 2x2 Grid on Mobile, Single-Row Bar on Desktop */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="mt-7 sm:mt-8 w-full bg-[#0C0D11] border border-white/[0.09] p-1.5 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_40px_-20px_rgba(0,0,0,0.9)] grid grid-cols-2 md:flex md:flex-nowrap md:items-center gap-1.5 md:gap-1"
            >
              {PROJECT_CATEGORIES.map((cat) => {
                const active = filter === cat.id;
                const count = getCategoryCount(cat.id);
                const CatIcon = PROJECT_CATEGORY_ICONS[cat.id] || FiGrid;
                const mobileLabel = PROJECT_MOBILE_LABELS[cat.id];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    id={`portfolio-filter-${cat.id}`}
                    onClick={() => setFilter(cat.id)}
                    className={`relative inline-flex items-center justify-between md:justify-center md:flex-auto gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 min-h-10 rounded-xl text-[12px] sm:text-[13px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'text-[#060608] font-semibold'
                        : 'text-[#A1A6B4] hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="portfolio-active-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-xl bg-[#F4F5F7] shadow-[0_2px_10px_rgba(0,0,0,0.28)] z-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
                      <CatIcon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          active ? 'text-[#060608]/80' : 'text-[#6C7282]'
                        }`}
                        aria-hidden="true"
                      />
                      {mobileLabel ? (
                        <>
                          <span aria-hidden="true" className="sm:hidden truncate">
                            {mobileLabel}
                          </span>
                          <span className="sr-only sm:not-sr-only sm:inline truncate">
                            {cat.name}
                          </span>
                        </>
                      ) : (
                        <span className="truncate">{cat.name}</span>
                      )}
                    </span>
                    <span
                      className={`relative z-10 font-mono text-[10.5px] px-1.5 py-0.5 rounded-md tabular-nums leading-none shrink-0 ${
                        active
                          ? 'bg-black/10 text-[#060608]'
                          : 'bg-white/[0.06] text-[#A1A6B4]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Featured Editorial Card */}
          {featuredProject && (
            <Reveal className="mb-7">
              <article className="ds-card-flush card-elevate group grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 bg-[#090A0F] p-5 sm:p-7 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/[0.07]">
                  <ProjectPreviewImage
                    project={featuredProject}
                    onClick={() => openProjectDetails(featuredProject)}
                  />
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2.5">
                        <span className="font-mono text-[12px] text-[#6C7282] tabular-nums">
                          01
                        </span>
                        <span className="ds-badge-indigo">
                          Featured &middot;{' '}
                          {CATEGORY_LABELS[featuredProject.category]}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium uppercase tracking-[0.06em] text-emerald-300">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"
                          aria-hidden="true"
                        />
                        Live SaaS
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#F4F5F7] leading-tight group-hover:text-white transition-colors">
                      <button
                        type="button"
                        onClick={() => openProjectDetails(featuredProject)}
                        className="text-left focus:outline-none focus-visible:underline"
                      >
                        {featuredProject.title}
                      </button>
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.72] text-[#A1A6B4]">
                      {featuredProject.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {featuredProject.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[12px] font-mono text-[#D4D8E3]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      id={`portfolio-details-btn-${featuredProject.id}`}
                      onClick={() => openProjectDetails(featuredProject)}
                      className="ds-btn-primary min-h-10 px-4 text-sm group/btn"
                    >
                      View Details
                      <FiArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    {featuredProject.demo && (
                      <a
                        id={`portfolio-card-demo-btn-${featuredProject.id}`}
                        href={featuredProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#A5B4FC] hover:text-white hover:underline transition-colors group/link"
                      >
                        Live Demo
                        <FiArrowUpRight
                          className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}

                    {featuredProject.github && (
                      <a
                        id={`portfolio-github-link-${featuredProject.id}`}
                        href={featuredProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${featuredProject.title} source code on GitHub`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A1A6B4] hover:text-white transition-colors ml-auto"
                      >
                        <FaGithub className="w-4 h-4" aria-hidden="true" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* 2-Column Exhibition Grid (Unpaired Final Item Spans Both Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {gridProjects.map((project, idx) => {
              const isLastUnpaired =
                hasUnpairedLast && idx === gridProjects.length - 1;
              const displayIndex = featuredProject ? idx + 2 : idx + 1;

              return (
                <Reveal
                  key={project.id}
                  delay={Math.min(idx * 0.03, 0.15)}
                  className={isLastUnpaired ? 'md:col-span-2' : 'h-full'}
                >
                  <article
                    className={`ds-card-flush card-elevate group h-full ${
                      isLastUnpaired
                        ? 'grid grid-cols-1 md:grid-cols-12'
                        : 'flex flex-col'
                    }`}
                  >
                    <div
                      className={`bg-[#090A0F] p-4 sm:p-5 flex items-center justify-center border-b border-white/[0.07] ${
                        isLastUnpaired
                          ? 'md:col-span-6 md:border-b-0 md:border-r'
                          : ''
                      }`}
                    >
                      <ProjectPreviewImage
                        project={project}
                        onClick={() => openProjectDetails(project)}
                      />
                    </div>

                    <div
                      className={`p-5 sm:p-7 flex-1 flex flex-col justify-between ${
                        isLastUnpaired ? 'md:col-span-6' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2.5">
                            <span className="font-mono text-[12px] text-[#6C7282] tabular-nums">
                              {String(displayIndex).padStart(2, '0')}
                            </span>
                            <span className="ds-badge-indigo">
                              {CATEGORY_LABELS[project.category]}
                            </span>
                          </div>
                          <span className="font-mono text-[12px] text-[#6C7282] tabular-nums">
                            {project.screenshots.length}{' '}
                            {project.screenshots.length === 1
                              ? 'screen'
                              : 'screens'}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.015em] text-[#F4F5F7] leading-snug group-hover:text-white transition-colors">
                          <button
                            type="button"
                            onClick={() => openProjectDetails(project)}
                            className="text-left focus:outline-none focus-visible:underline"
                          >
                            {project.title}
                          </button>
                        </h3>

                        <p
                          className={`mt-2.5 text-[14.5px] leading-[1.7] text-[#A1A6B4] ${
                            isLastUnpaired ? '' : 'line-clamp-3'
                          }`}
                        >
                          {project.description}
                        </p>

                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies
                            .slice(0, isLastUnpaired ? project.technologies.length : 5)
                            .map((tech) => (
                              <li
                                key={tech}
                                className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[12px] font-mono text-[#D4D8E3]"
                              >
                                {tech}
                              </li>
                            ))}
                          {!isLastUnpaired && project.technologies.length > 5 && (
                            <li className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[12px] font-mono text-[#6C7282]">
                              +{project.technologies.length - 5}
                            </li>
                          )}
                        </ul>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          id={`portfolio-details-btn-${project.id}`}
                          aria-label={`View full details of ${project.title}`}
                          onClick={() => openProjectDetails(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F5F7] hover:text-[#A5B4FC] transition-colors group/btn"
                        >
                          Details
                          <FiArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>

                        <div className="flex items-center gap-4">
                          {project.demo && (
                            <a
                              id={`portfolio-card-demo-btn-${project.id}`}
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open live demo of ${project.title}`}
                              className="inline-flex items-center gap-1 text-sm font-medium text-[#A5B4FC] hover:text-white hover:underline transition-colors group/link"
                            >
                              Live Demo
                              <FiArrowUpRight
                                className="w-3.5 h-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                          {project.github && (
                            <a
                              id={`portfolio-github-link-${project.id}`}
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} source code on GitHub`}
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A1A6B4] hover:text-white transition-colors"
                            >
                              <FaGithub
                                className="w-4 h-4"
                                aria-hidden="true"
                              />
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {filteredProjects.length === 0 && (
            <div className="ds-card text-center py-16">
              <p className="text-base text-[#A1A6B4]">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ===== Lightbox Portal ===== */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxIndex !== null && filteredProjects[lightboxIndex] && (
              <div
                className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-6"
                onClick={closeLightbox}
                role="dialog"
                aria-modal="true"
                aria-label={`${filteredProjects[lightboxIndex].title} screenshot viewer`}
              >
                <button
                  type="button"
                  id="lightbox-close-btn"
                  onClick={closeLightbox}
                  className="absolute top-3 right-3 sm:top-6 sm:right-6 z-[100000] w-11 h-11 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 inline-flex items-center justify-center transition-colors"
                  aria-label="Close screenshot viewer"
                >
                  <FiX className="w-5 h-5" />
                </button>

                {lightboxImageIndex > 0 && (
                  <button
                    type="button"
                    id="lightbox-prev-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxImageIndex((prev) => prev - 1);
                    }}
                    className="absolute left-2 sm:left-6 z-[100000] w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 inline-flex items-center justify-center transition-colors"
                    aria-label="Previous screenshot"
                  >
                    <FiChevronLeft className="w-5 h-5" />
                  </button>
                )}

                {filteredProjects[lightboxIndex].screenshots &&
                  lightboxImageIndex <
                    filteredProjects[lightboxIndex].screenshots.length - 1 && (
                    <button
                      type="button"
                      id="lightbox-next-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxImageIndex((prev) => prev + 1);
                      }}
                      className="absolute right-2 sm:right-6 z-[100000] w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 inline-flex items-center justify-center transition-colors"
                      aria-label="Next screenshot"
                    >
                      <FiChevronRight className="w-5 h-5" />
                    </button>
                  )}

                <div
                  className="relative max-w-5xl w-full flex flex-col items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <motion.img
                    key={`${lightboxIndex}-${lightboxImageIndex}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    src={
                      filteredProjects[lightboxIndex].screenshots[
                        lightboxImageIndex
                      ] || filteredProjects[lightboxIndex].src
                    }
                    alt={`${filteredProjects[lightboxIndex].title} — screenshot ${lightboxImageIndex + 1}`}
                    className="max-w-full max-h-[68dvh] sm:max-h-[76vh] w-auto h-auto object-contain rounded-xl border border-white/10 shadow-2xl select-none"
                  />

                  <div className="mt-4 text-center">
                    <p className="text-base font-medium text-white">
                      {filteredProjects[lightboxIndex].title}
                    </p>
                    <p className="text-xs font-mono text-white/60 mt-1 tabular-nums">
                      {lightboxImageIndex + 1} /{' '}
                      {filteredProjects[lightboxIndex].screenshots.length}
                    </p>

                    {filteredProjects[lightboxIndex].screenshots.length > 1 && (
                      <div className="flex items-center justify-center gap-2 mt-3 overflow-x-auto max-w-full py-1 px-2">
                        {filteredProjects[lightboxIndex].screenshots.map(
                          (imgSrc, sIdx) => (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() => setLightboxImageIndex(sIdx)}
                              aria-label={`View screenshot ${sIdx + 1}`}
                              className={`flex-shrink-0 w-14 h-9 rounded-lg overflow-hidden border transition-all ${
                                lightboxImageIndex === sIdx
                                  ? 'border-white opacity-100 ring-1 ring-white'
                                  : 'border-white/25 opacity-50 hover:opacity-90'
                              }`}
                            >
                              <img
                                src={imgSrc}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            </button>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* ===== Project Details Modal Portal ===== */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isModalOpen && selectedProject && (
              <div
                className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-project-title"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="fixed inset-0 bg-black/75 backdrop-blur-sm"
                  onClick={closeProjectDetails}
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.98, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: 8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="ds-card-flush relative z-10 border-white/[0.12] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] max-w-5xl w-full max-h-[90dvh] flex flex-col"
                >
                  {/* Modal Header */}
                  <div className="px-5 sm:px-7 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4 flex-shrink-0 bg-[#0A0B0F]">
                    <div className="min-w-0">
                      <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#A5B4FC]">
                        {CATEGORY_LABELS[selectedProject.category]}
                      </span>
                      <h3
                        id="modal-project-title"
                        className="font-display text-lg font-semibold tracking-[-0.015em] text-[#F4F5F7] truncate"
                      >
                        {selectedProject.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      id="modal-close-btn"
                      onClick={closeProjectDetails}
                      aria-label="Close project details"
                      className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-[#A1A6B4] hover:text-white hover:bg-white/[0.08] transition-colors flex-shrink-0"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Modal Body */}
                  <div className="p-4 sm:p-7 overflow-y-auto flex-1 bg-[#0C0D11]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                      <div className="lg:col-span-7 space-y-4">
                        <div className="rounded-xl border border-white/[0.08] bg-[#07080C] p-3 sm:p-4">
                          {modalImageError || !(activeScreenshot || selectedProject.src) ? (
                            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#12141A]">
                              <ProjectFallback project={selectedProject} />
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                const pIdx = getFilteredIndex(selectedProject.id);
                                const sIdx = selectedProject.screenshots.findIndex(
                                  (s) => s === activeScreenshot
                                );
                                closeProjectDetails();
                                openLightbox(
                                  pIdx >= 0 ? pIdx : 0,
                                  sIdx >= 0 ? sIdx : 0
                                );
                              }}
                              aria-label="Open screenshot in fullscreen viewer"
                              className="group relative w-full flex items-center justify-center rounded-xl overflow-hidden bg-[#090A0F] border border-white/[0.08] cursor-zoom-in"
                            >
                              <img
                                src={activeScreenshot || selectedProject.src}
                                alt={selectedProject.title}
                                onError={() => setModalImageError(true)}
                                className="w-full h-auto max-h-[380px] object-contain"
                              />
                              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/80 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity border border-white/15">
                                <FiMaximize2 className="w-3.5 h-3.5" />
                                Expand
                              </span>
                            </button>
                          )}
                        </div>

                        {selectedProject.screenshots.length > 1 && (
                          <div>
                            <p className="ds-label mb-2 tabular-nums">
                              Gallery ({selectedProject.screenshots.length}{' '}
                              screenshots)
                            </p>
                            <div className="flex items-center gap-2 overflow-x-auto pb-1">
                              {selectedProject.screenshots.map(
                                (imgSrc, idx) => {
                                  const isSelected =
                                    activeScreenshot === imgSrc ||
                                    (!activeScreenshot && idx === 0);
                                  return (
                                    <button
                                      key={idx}
                                      type="button"
                                      onClick={() => setActiveScreenshot(imgSrc)}
                                      aria-label={`Preview screenshot ${idx + 1}`}
                                      className={`flex-shrink-0 w-16 h-11 rounded-lg overflow-hidden border-2 transition-all ${
                                        isSelected
                                          ? 'border-[#818CF8] opacity-100'
                                          : 'border-white/10 opacity-55 hover:opacity-100'
                                      }`}
                                    >
                                      <img
                                        src={imgSrc}
                                        alt={`Screenshot ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                      />
                                    </button>
                                  );
                                }
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                        <div className="space-y-5">
                          <div>
                            <h4 className="ds-label mb-2">Overview</h4>
                            <p className="text-[15px] leading-[1.72] text-[#A1A6B4]">
                              {selectedProject.longDescription}
                            </p>
                          </div>

                          <div>
                            <h4 className="ds-label mb-2.5">Technologies</h4>
                            <ul className="flex flex-wrap gap-1.5">
                              {selectedProject.technologies.map((tech) => (
                                <li
                                  key={tech}
                                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.10] text-[12px] font-mono text-[#F4F5F7]"
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="pt-5 border-t border-white/[0.08] flex flex-wrap gap-2.5">
                          {selectedProject.demo && (
                            <a
                              id="modal-project-demo-btn"
                              href={selectedProject.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ds-btn-primary min-h-11 px-4 text-sm group/link"
                            >
                              Live Demo
                              <FiArrowUpRight
                                className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                          {selectedProject.github && (
                            <a
                              id="modal-project-github-btn"
                              href={selectedProject.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ds-btn-outline min-h-11 px-4 text-sm"
                            >
                              <FaGithub className="w-4 h-4" />
                              Source Code
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};

export default Portfolio;
