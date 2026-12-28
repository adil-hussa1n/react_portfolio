import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiVite,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiLaravel,
  SiSocketdotio,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiMongoose,
  SiSequelize,
  SiSupabase,
  SiFirebase,
  SiScikitlearn,
  SiIntel,
  SiOpencv,
  SiPytorch,
  SiPandas,
  SiNumpy,
  SiPlotly,
  SiStreamlit,
  SiAmazonwebservices,
  SiDocker,
  SiExpo,
  SiGit,
} from 'react-icons/si';
import {
  FiBarChart2,
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiEye,
  FiLayers,
  FiLayout,
  FiServer,
} from 'react-icons/fi';
import Reveal from './Reveal';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  languages: FiCode,
  frontend: FiLayout,
  backend: FiServer,
  databases: FiDatabase,
  'ai-ml': FiCpu,
  'data-cloud': FiCloud,
};

const SKILL_ICONS = {
  'JavaScript (ES6+)': SiJavascript,
  TypeScript: SiTypescript,
  Python: SiPython,
  HTML5: SiHtml5,
  CSS3: SiCss3,
  'React.js': SiReact,
  'Next.js': SiNextdotjs,
  'React Native': SiReact,
  'Tailwind CSS': SiTailwindcss,
  Vite: SiVite,
  Zustand: FiLayers,
  Redux: SiRedux,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  FastAPI: SiFastapi,
  Laravel: SiLaravel,
  'RESTful APIs': FiServer,
  'Socket.io': SiSocketdotio,
  JWT: SiJsonwebtokens,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  Mongoose: SiMongoose,
  Sequelize: SiSequelize,
  Supabase: SiSupabase,
  Firebase: SiFirebase,
  'Scikit-Learn': SiScikitlearn,
  YOLO26: FiEye,
  'Intel OpenVINO': SiIntel,
  OpenCV: SiOpencv,
  PyTorch: SiPytorch,
  SHAP: FiBarChart2,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  Plotly: SiPlotly,
  Streamlit: SiStreamlit,
  AWS: SiAmazonwebservices,
  Docker: SiDocker,
  Expo: SiExpo,
  'Git & GitHub': SiGit,
};

const SHORT_LABELS = {
  languages: 'Languages',
  frontend: 'Frontend',
  backend: 'Backend',
  databases: 'Databases',
  'ai-ml': 'AI & ML',
  'data-cloud': 'Data & Cloud',
};

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  const filterOptions = [
    { id: 'all', label: 'All' },
    ...SKILL_CATEGORIES.map((c) => ({
      id: c.id,
      label: SHORT_LABELS[c.id] || c.title,
    })),
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#FAF9FF] border-t border-slate-200/75 py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="ds-pill">Capabilities</p>
            <h2
              id="skills-heading"
              className="font-display section-title font-extrabold text-[#0F172A] mt-3.5"
            >
              Technical <span className="text-[#7C3AED]">Skills</span>
            </h2>
            <p className="mt-3.5 text-[16px] sm:text-[17px] text-[#475569] leading-[1.7]">
              Technologies and tools I use across production full-stack software
              and independent machine learning projects.
            </p>
          </div>

          {/* Interactive Category Focus Filter */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="bg-white border border-slate-200/85 p-1 rounded-xl inline-flex flex-wrap gap-1 w-full lg:w-auto self-start lg:self-auto shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)]"
          >
            {filterOptions.map((option) => {
              const active = selectedCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(option.id)}
                  className={`relative px-3 py-1.5 rounded-lg text-[12.5px] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-b from-[#8658F0] to-[#7442E3] shadow-sm -z-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Elevated White Bento Grid */}
        <div
          className={`mt-10 sm:mt-12 grid gap-5 sm:gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const CatIcon = CATEGORY_ICONS[category.id] || FiCode;
            return (
              <Reveal key={category.id} delay={idx * 0.03} className="h-full">
                <div className="ds-card card-elevate h-full p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="ds-tile w-10 h-10">
                        <CatIcon
                          className="w-[18px] h-[18px]"
                          aria-hidden="true"
                        />
                      </span>
                      <h3 className="font-display text-[15.5px] sm:text-[16px] font-bold tracking-[-0.015em] text-[#0F172A] truncate">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#6938D6] bg-[#F7F3FF] border border-[#EFE7FF] px-2 py-0.5 rounded-md tabular-nums shrink-0">
                      {String(category.skills.length).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const Icon = SKILL_ICONS[skill];
                      return (
                        <li
                          key={skill}
                          className="group/chip inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#FAF9FF] border border-slate-200/85 text-[13px] sm:text-[13.5px] font-medium text-[#0F172A] transition-all duration-150 hover:border-[#C4A5FF] hover:bg-[#F7F3FF] hover:-translate-y-[1px]"
                        >
                          {Icon && (
                            <Icon
                              className="w-4 h-4 text-[#475569] group-hover/chip:text-[#7C4DE8] transition-colors duration-150 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>{skill}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
