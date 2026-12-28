import React from 'react';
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
  FiEye,
  FiLayers,
  FiServer,
} from 'react-icons/fi';
import Reveal from './Reveal';
import { SKILL_CATEGORIES } from '../data/portfolioData';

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

const Skills = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#FAF9FF] border-t border-slate-200/75 py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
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
        </Reveal>

        {/* Architectural Specification Grid */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 lg:gap-x-8 gap-y-9 sm:gap-y-11">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.03}>
              <div className="border-t-2 border-[#7C4DE8]/20 pt-5">
                <div className="flex items-baseline justify-between gap-3 mb-5">
                  <h3 className="font-display text-[16.5px] font-bold tracking-[-0.015em] text-[#0F172A]">
                    {category.title}
                  </h3>
                  <span className="font-mono text-[11px] font-medium text-[#6938D6] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const Icon = SKILL_ICONS[skill];
                    return (
                      <li
                        key={skill}
                        className="group/chip inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-white border border-slate-200/85 text-[13px] sm:text-[14px] font-medium text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-150 hover:border-[#7C4DE8]/45 hover:bg-[#F7F3FF]/60 hover:-translate-y-[1px]"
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
