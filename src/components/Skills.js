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
  FiGrid,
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

  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, category) => sum + category.skills.length,
    0
  );

  const filterOptions = [
    { id: 'all', label: 'All', count: totalSkills, icon: FiGrid },
    ...SKILL_CATEGORIES.map((c) => ({
      id: c.id,
      label: SHORT_LABELS[c.id] || c.title,
      count: c.skills.length,
      icon: CATEGORY_ICONS[c.id] || FiCode,
    })),
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#060608] border-t border-white/[0.07] py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="ds-pill">Capabilities</p>
              <h2
                id="skills-heading"
                className="font-display section-title font-bold text-[#F4F5F7] mt-4"
              >
                Technical <span className="text-[#818CF8]">Skills</span>
              </h2>
              <p className="mt-3.5 text-[16px] sm:text-[17px] text-[#A1A6B4] leading-[1.7]">
                Technologies and tools I use across production full-stack software
                and independent machine learning projects.
              </p>
            </div>

            <div className="self-start sm:self-end shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#0C0D11] border border-white/[0.08] px-3.5 py-2 font-mono text-[12px] text-[#A1A6B4] tabular-nums">
              <span className="text-[#F4F5F7] font-medium">{totalSkills}</span>
              <span>technologies</span>
              <span className="text-white/20" aria-hidden="true">&middot;</span>
              <span className="text-[#F4F5F7] font-medium">
                {SKILL_CATEGORIES.length}
              </span>
              <span>domains</span>
            </div>
          </div>

          {/* Responsive Grid on Mobile/Tablet, Single-Row Bar on Desktop */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="mt-7 sm:mt-8 w-full bg-[#0C0D11] border border-white/[0.09] p-1.5 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_40px_-20px_rgba(0,0,0,0.9)] grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-nowrap lg:items-center gap-1.5 lg:gap-1"
          >
            {filterOptions.map((option) => {
              const active = selectedCategory === option.id;
              const isAll = option.id === 'all';
              const OptionIcon = option.icon;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(option.id)}
                  className={`relative inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 min-h-10 rounded-xl text-[12px] sm:text-[13px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isAll
                      ? 'col-span-2 sm:col-span-3 lg:col-span-1 justify-center lg:flex-auto'
                      : 'justify-between lg:justify-center lg:flex-auto'
                  } ${
                    active
                      ? 'text-[#060608] font-semibold'
                      : 'text-[#A1A6B4] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-[#F4F5F7] shadow-[0_2px_10px_rgba(0,0,0,0.28)] z-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <OptionIcon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active ? 'text-[#060608]/80' : 'text-[#6C7282]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{option.label}</span>
                  </span>
                  <span
                    className={`relative z-10 font-mono text-[10.5px] px-1.5 py-0.5 rounded-md tabular-nums leading-none shrink-0 ${
                      active
                        ? 'bg-black/10 text-[#060608]'
                        : 'bg-white/[0.06] text-[#A1A6B4]'
                    }`}
                  >
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Elevated Obsidian Bento Grid */}
        <div
          className={`mt-10 sm:mt-12 grid gap-5 sm:gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1'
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
                      <h3 className="font-display text-[15.5px] sm:text-[16px] font-semibold tracking-[-0.015em] text-[#F4F5F7] truncate">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] font-medium text-[#A5B4FC] bg-[#818CF8]/10 border border-[#818CF8]/25 px-2 py-0.5 rounded-md tabular-nums shrink-0">
                      {String(category.skills.length).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const Icon = SKILL_ICONS[skill];
                      return (
                        <li
                          key={skill}
                          className="group/chip inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#12141A] border border-white/[0.08] text-[13px] sm:text-[13.5px] font-medium text-[#D4D8E3] transition-all duration-150 hover:border-[#818CF8]/45 hover:bg-[#181B24] hover:text-white hover:-translate-y-[1px]"
                        >
                          {Icon && (
                            <Icon
                              className="w-4 h-4 text-[#A1A6B4] group-hover/chip:text-[#A5B4FC] transition-colors duration-150 shrink-0"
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
