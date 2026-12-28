import omnipos1 from '../img/omnipos/1.png';
import omnipos2 from '../img/omnipos/2.png';
import omnipos3 from '../img/omnipos/3.png';
import omnipos4 from '../img/omnipos/4.png';
import imgJobNest from '../img/jobnest.jpg';

import medify1 from '../img/medify_247/1.png';
import medify2 from '../img/medify_247/2.png';
import medify3 from '../img/medify_247/3.png';
import medify4 from '../img/medify_247/4.png';

import darunDonors1 from '../img/darun_donors/1.png';
import darunDonors2 from '../img/darun_donors/2.png';
import darunDonors3 from '../img/darun_donors/3.png';

import indoor1 from '../img/indoor_management_system/1.png';
import indoor2 from '../img/indoor_management_system/2.png';
import indoor3 from '../img/indoor_management_system/3.png';
import indoor4 from '../img/indoor_management_system/4.png';
import indoor5 from '../img/indoor_management_system/5.png';
import indoor6 from '../img/indoor_management_system/6.png';

import cardio1 from '../img/cardio_ai/1.png';
import cardio2 from '../img/cardio_ai/2.png';
import cardio3 from '../img/cardio_ai/3.png';
import cardio4 from '../img/cardio_ai/4.png';
import cardio5 from '../img/cardio_ai/5.png';

import hik1 from '../img/hik_ai/1.png';
import hik2 from '../img/hik_ai/2.png';
import hik3 from '../img/hik_ai/3.png';
import hik4 from '../img/hik_ai/4.png';
import hik5 from '../img/hik_ai/5.png';
import hik6 from '../img/hik_ai/6.png';
import hik7 from '../img/hik_ai/7.png';
import hik8 from '../img/hik_ai/8.png';
import hik9 from '../img/hik_ai/9.png';

import darunBusiness1 from '../img/darun_business/1.png';
import darunBusiness2 from '../img/darun_business/2.png';
import darunBusiness3 from '../img/darun_business/3.png';
import darunBusiness4 from '../img/darun_business/4.png';
import darunBusiness5 from '../img/darun_business/5.png';

export const PROFILE = {
  name: 'Adil Hussain',
  shortName: 'Adil',
  role: 'Software Engineer',
  company: 'Darun Tech Private Limited',
  companyShort: 'Darun Tech',
  location: 'Sylhet, Bangladesh',
  workEmail: 'adil@daruntech.com',
  personalEmail: 'hussainadil981@gmail.com',
  phone: '+8801715541267',
  resumeUrl: '/resume10.pdf',
  resumeDownloadName: 'adil-hussain_resume.pdf',
  portrait: '/images/adil-hussain.jpg',
};

export const SOCIAL_LINKS = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/adil-hussa1n' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/adil-hussa1n/' },
  { id: 'twitter', label: 'X (Twitter)', url: 'https://x.com/adil_hussa1n' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/AD1LHUSSA1N/' },
];

export const EXPERIENCE = [
  {
    id: 'darun-tech',
    company: 'Darun Tech Private Limited',
    role: 'Software Engineer',
    period: 'October 2026 – Present',
    location: 'Sylhet, Bangladesh',
    current: true,
    summary:
      'Architecting core SaaS services, multi-tenant POS platforms, and automated workflow engines.',
    highlights: [
      'Architect end-to-end features, scalable full-stack systems, and robust core services.',
      'Develop and maintain production-grade web applications using React.js, Node.js, Express.js, and MongoDB.',
      'Build responsive, high-performance interfaces and design RESTful APIs for seamless application workflows.',
      'Collaborate with cross-functional engineering teams using Agile methodologies, optimize system performance, and manage deployments.',
    ],
  },
  {
    id: 'ac-tech',
    company: 'AC Tech Institute',
    role: 'IT Instructor',
    period: 'January 2025 – July 2026',
    location: 'Sylhet, Bangladesh',
    current: false,
    summary:
      'Delivered engaging instruction in HTML, CSS, JavaScript, and responsive design, mentoring students through capstone web projects.',
    highlights: [
      'Delivered engaging and hands-on instruction in HTML, CSS, JavaScript, and responsive web design to diverse student populations.',
      'Developed and maintained up-to-date curriculum and instructional materials aligned with current web development trends.',
      'Mentored students through capstone projects resulting in portfolio-ready web applications.',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'leading-university',
    institution: 'Leading University',
    credential: 'B.Sc. in Computer Science & Engineering',
    period: 'Graduated May 2025',
    location: 'Sylhet, Bangladesh',
    description:
      'Focused on software architecture, algorithms, distributed databases, machine learning, and computer vision.',
  },
];

export const LEADERSHIP = [
  {
    id: 'lucc',
    organization: 'Leading University Computer Club (LUCC)',
    role: 'General Secretary, Steering Committee',
    period: '2024 – 2025',
    location: 'Sylhet, Bangladesh',
    description:
      'Directed tech symposiums, inter-university hackathons, programming workshops, and peer mentorship programs.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: ['React.js', 'Next.js', 'React Native', 'Tailwind CSS', 'Vite', 'Zustand', 'Redux'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'Laravel', 'RESTful APIs', 'Socket.io', 'JWT'],
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Mongoose', 'Sequelize', 'Supabase', 'Firebase'],
  },
  {
    id: 'ai-ml',
    title: 'Machine Learning & AI',
    skills: ['Scikit-Learn', 'YOLO26', 'Intel OpenVINO', 'OpenCV', 'PyTorch', 'SHAP'],
  },
  {
    id: 'data-cloud',
    title: 'Data Science, Cloud & Tools',
    skills: ['Pandas', 'NumPy', 'Plotly', 'Streamlit', 'AWS', 'Docker', 'Expo', 'Git & GitHub'],
  },
];

export const PROJECT_CATEGORIES = [
  { id: 'all', name: 'All Projects' },
  { id: 'fullstack', name: 'Full Stack' },
  { id: 'ai', name: 'AI, ML & Data Science' },
  { id: 'mobile', name: 'Mobile' },
];

export const CATEGORY_LABELS = {
  fullstack: 'Full Stack',
  ai: 'AI, ML & Data Science',
  mobile: 'Mobile',
};

export const PROJECTS = [
  {
    id: 1,
    featured: true,
    src: indoor1,
    screenshots: [indoor1, indoor2, indoor3, indoor4, indoor5, indoor6],
    title: 'Indoor Management System',
    description:
      'A full-stack multi-tenant SaaS platform for indoor sports businesses to manage venues, court bookings, schedules, customers, and daily operations.',
    longDescription:
      'A premium multi-tenant indoor sports management SaaS platform built with React 19, Node.js, Express, and MySQL. Designed for indoor sports businesses, the platform provides centralized management of courts, bookings, schedules, customers, transactions, and day-to-day venue operations. It features shift-based court pricing, real-time availability, transaction concurrency and slot-locking to prevent double bookings, real-time synchronization through Socket.IO, interactive booking workflows, custom alert dialogs, and an immersive Pannellum 360° virtual venue tour. The SaaS architecture is designed to support multiple indoor sports businesses through independent business environments while maintaining centralized platform administration.',
    technologies: ['React 19', 'Node.js', 'Express', 'MySQL', 'Sequelize', 'Socket.io', 'Pannellum'],
    category: 'fullstack',
    github: 'https://github.com/adil-hussa1n/Indoor-Management-System',
    demo: 'https://indoor.daruntech.com',
  },
  {
    id: 8,
    src: darunBusiness1,
    screenshots: [darunBusiness1, darunBusiness2, darunBusiness3, darunBusiness4, darunBusiness5],
    title: 'Business Management & POS SaaS',
    description:
      'A full-stack enterprise business management, inventory control, and multi-mode POS SaaS platform with an AI copilot.',
    longDescription:
      'A robust, enterprise-grade multi-tenant Business Management & POS SaaS platform engineered for modern commercial and retail businesses. It delivers complete operational control with real-time financial tracking (COGS, Gross/Net Profit, Dealer Payables, Customer Receivables), multi-mode sales creation (Quick Sale & Multi-Item Cart), catalog & batch inventory management, warranty & refund processing, multi-branch settings, multi-currency & bilingual localization (EN / বাংলা), and Darun Copilot — an intelligent conversational business assistant that automates expense logging, accounting entries, and custom reports through voice and chat.',
    technologies: ['React 19', 'Node.js', 'Express', 'MongoDB', 'AI Copilot', 'Tailwind CSS', 'RESTful APIs', 'Zustand'],
    category: 'fullstack',
    github: 'https://github.com/adil-hussa1n',
    demo: 'https://business.daruntech.com',
  },
  {
    id: 2,
    src: omnipos2,
    screenshots: [omnipos2, omnipos4, omnipos1, omnipos3],
    title: 'Restaurant POS & Management SaaS',
    description:
      'A full-stack multi-tenant SaaS platform for restaurant POS and business management.',
    longDescription:
      'A premium React 19 + Laravel multi-tenant SaaS platform designed to help restaurants and food service businesses manage point-of-sale operations, orders, tables, transactions, and business performance from a centralized system. It features multiple Zustand state stores, real-time transaction calculations, cart and order management, dynamic table and order state mapping for dine-in and takeaway workflows, print-ready receipt generation, dark mode, and an advanced sales analytics dashboard. The platform is designed with a scalable SaaS architecture to support multiple restaurant businesses within a centralized management environment.',
    technologies: ['React 19', 'Vite', 'Laravel', 'MySQL', 'Zustand', 'Tailwind CSS v4'],
    category: 'fullstack',
    github: 'https://github.com/adil-hussa1n',
    demo: 'https://restaurant.daruntech.com',
  },
  {
    id: 3,
    src: cardio1,
    screenshots: [cardio1, cardio2, cardio3, cardio4, cardio5],
    title: 'CardioAI — Heart Disease Prediction & Explainer',
    description:
      'End-to-end ML system predicting coronary heart disease risk with explainable AI insights using SHAP.',
    longDescription:
      'CardioAI is a production-ready machine learning system designed to predict coronary heart disease risk. By analyzing patient clinical attributes, it evaluates risk probability (86.88% accuracy, 94.91% ROC-AUC with Logistic Regression) and provides explainable AI insights using SHAP Waterfall and beeswarm plots. Features a modular Python ML pipeline, a FastAPI REST service with SQLite logging, and an interactive Streamlit diagnostic dashboard with Plotly visualizations and PDF report exporting.',
    technologies: ['Python', 'FastAPI', 'Streamlit', 'Scikit-Learn', 'SHAP', 'Plotly', 'Docker'],
    category: 'ai',
    github: 'https://github.com/adil-hussa1n/heart-disease-ai',
    demo: 'https://heart-disease-ai-production.up.railway.app',
  },
  {
    id: 4,
    src: hik1,
    screenshots: [hik1, hik2, hik3, hik4, hik5, hik6, hik7, hik8, hik9],
    title: 'Hik-AI — Local-First AI Surveillance for Hikvision CCTV',
    description:
      'Local-first AI surveillance system upgrading Hikvision DVR/NVR CCTV with real-time YOLO26 + Intel OpenVINO detection.',
    longDescription:
      'Hik-AI upgrades Hikvision DVR/NVR CCTV systems with real-time AI detection without replacing existing cameras or interrupting continuous DVR recording. It consumes read-only RTSP streams locally, runs Ultralytics YOLO26 accelerated with Intel OpenVINO (Iris Xe GPU & CPU), suppresses false alarms via temporal persistence and exclusion zones, enforces polygon intrusion, line-crossing, loitering, and threat rules, preserves SHA-256-verified evidence clips, and dispatches instant Telegram alerts.',
    technologies: ['Python', 'FastAPI', 'React 19', 'TypeScript', 'Intel OpenVINO', 'YOLO26', 'Computer Vision'],
    category: 'ai',
    github: 'https://github.com/adil-hussa1n/Hik-Ai',
    demo: null,
  },
  {
    id: 5,
    src: medify1,
    screenshots: [medify1, medify2, medify3, medify4],
    title: 'Medify_247',
    description:
      'A full-stack medical appointment scheduling and subscription management portal.',
    longDescription:
      'Medify_247 is a comprehensive healthcare system with doctor/patient authentication, online booking portals, home diagnostics requests, secure subscription plans, payment gateway integration, and a dedicated admin coordination dashboard.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Authentication', 'Tailwind CSS'],
    category: 'fullstack',
    github: 'https://github.com/adil-hussa1n/Medify_247',
    demo: null,
  },
  {
    id: 6,
    src: darunDonors1,
    screenshots: [darunDonors1, darunDonors2, darunDonors3],
    title: 'Darun Donors',
    description:
      'A full-stack real-time donor management platform empowering community blood seekers and donors.',
    longDescription:
      'Darun Donors is a dedicated full-stack community blood donation platform connecting emergency blood seekers and verified volunteer donors in real-time. Features include a dynamic Donor Control Center with Smart Donor Card privileges, donation event logs with a 90-day medical cooldown tracker, emergency request broadcast feeds, multi-criteria donor filtering across Sylhet, and a full-featured Administration Dashboard with system moderator controls, activity logs, blocked phone management, and audit records.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'RESTful APIs'],
    category: 'fullstack',
    github: 'https://github.com/adil-hussa1n/Blood-donation',
    demo: 'https://donors.daruntech.com',
  },
  {
    id: 7,
    isMobile: true,
    src: imgJobNest,
    screenshots: [imgJobNest],
    title: 'JobNest',
    description:
      'A cross-platform mobile job portal for job search and tracking.',
    longDescription:
      'JobNest is a cross-platform mobile application built using React Native and Expo. It enables candidates to search jobs with advanced filters, submit applications, track review status, and allows employers to post listings with real-time analytics dashboards.',
    technologies: ['React Native', 'Expo', 'Firebase', 'Redux Store', 'REST APIs'],
    category: 'mobile',
    github: 'https://github.com/adil-hussa1n/JobNest',
    demo: null,
  },
];
