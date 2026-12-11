import { FiAward, FiGithub, FiLayers, FiLinkedin, FiMail } from 'react-icons/fi';
import {
  SiBootstrap, SiCss3, SiDocker, SiExpress, SiGit, SiHtml5, SiJavascript, SiN8N, SiNodedotjs, SiNvidia, SiOdoo, SiOpenai, SiPostgresql, SiPostman, SiPython, SiReact, SiTypescript, SiUdemy, SiWhatsapp,
} from 'react-icons/si';

const defaultWhatsappMessage = encodeURIComponent(
  "Hi Yousef! I saw your portfolio and I'd like to start working with you on a project. When are you free to talk?"
);

const emailSubject = encodeURIComponent('Project inquiry from your portfolio');
const emailBody = encodeURIComponent(
  "Hi Yousef,\n\nI saw your portfolio and I'd like to talk with you about a project.\n\nHere's a quick overview:\n- What I need:\n- Timeline:\n- Budget:\n\nBest,\n"
);

export const profile = {
  firstName: 'Yousef',
  lastName: 'Elaraby',
  role: 'Backend & Full-Stack Developer',
  email: 'yousefaraby399@gmail.com',
  phone: '01142377138',
  location: 'Egypt',
  workPreference: 'Open to remote',
  whatsapp: `https://wa.me/201142377138?text=${defaultWhatsappMessage}`,
  mailto: `mailto:yousefaraby399@gmail.com?subject=${emailSubject}&body=${emailBody}`,
  linkedin: 'https://www.linkedin.com/in/yousef-elaraby-3a30592b5/',
  github: 'https://github.com/yousefaraby',
  resume: '/Yousef-Elaraby-Resume.pdf',
  // Formspree form ID (the part after /f/ in the form's endpoint). Contact messages are emailed through it.
  formspreeId: 'xrpkpkpr',
  intro: 'APIs, databases, and admin dashboards for real businesses. My latest work is the property management system behind El Zukhrof, plus production websites for Al Abed Digital Lock and PICS Egypt.',
};

export const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: FiLinkedin },
  { label: 'GitHub', href: profile.github, icon: FiGithub },
  { label: 'WhatsApp', href: profile.whatsapp, icon: SiWhatsapp },
  { label: 'Email', href: profile.mailto, icon: FiMail },
];

export const experience = [
  {
    role: 'Odoo Developer',
    org: 'Integration Technology',
    place: 'Jeddah, Saudi Arabia',
    period: '2026 – Present',
    current: true,
    points: [
      'Build and customize Odoo modules and business workflows in Python and the Odoo framework.',
      'Work with PostgreSQL, XML views, and the Odoo ORM to ship backend features.',
      'Debug, maintain, and improve production Odoo applications.',
    ],
  },
  {
    role: 'Backend Developer',
    org: 'Tricore Web Solutions',
    place: 'Remote',
    period: '2026',
    points: [
      'Built the complete backend for El Zukhrof (elzukhrof.com) with Node.js and Express.',
      'Designed the REST API and database operations, and worked with the frontend developer and UI/UX designer to ship the live site.',
    ],
  },
  {
    role: 'Python Programming Instructor',
    org: 'Akhbar El Youm Academy · Student Activities',
    place: 'Egypt',
    period: 'Volunteer',
    points: [
      'Taught programming fundamentals and Python to a large group of students, and mentored them through debugging their first programs.',
    ],
  },
];

export const certifications = [
  {
    title: 'The Complete Full-Stack Web Development Bootcamp',
    issuer: 'Udemy · Dr. Angela Yu',
    role: '62 hours · April 2026',
    date: 'April 30, 2026',
    icon: SiUdemy,
    color: '#a435f0',
    image: '/certs/udemy-fullstack-bootcamp.jpg',
    description: 'Comprehensive full-stack development covering frontend, backend, databases, and deployment. Built end-to-end applications using HTML, CSS, JavaScript, Node.js, Express, PostgreSQL, and React.',
    skills: ['Full-Stack Development', 'React', 'Node.js', 'Express', 'PostgreSQL', 'JavaScript', 'REST APIs', 'Git'],
    url: 'https://ude.my/UC-902a046b-14e4-4c84-a320-a57a7ae66b46',
    embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:share:7455561743579197442?collapsed=1',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:share:7455561743579197442/',
  },
  {
    title: 'NVIDIA DLI: Generative AI (Beginner Level)',
    issuer: 'Information Technology Institute (ITI) · NVIDIA DLI',
    role: '35 hours · December 2025',
    date: 'December 3, 2025',
    icon: SiNvidia,
    color: '#76b900',
    image: '/certs/iti-nvidia-genai.jpg',
    description: 'Completed the NVIDIA Deep Learning Institute summer training program at ITI covering Python fundamentals, AI and GenAI practice, Prompt Engineering for LLMs, and Retrieval-Augmented Generation (RAG).',
    skills: ['Generative AI', 'LLM Applications', 'Prompt Engineering', 'RAG', 'Python', 'Vector Search'],
    embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7417915316762206208?collapsed=1',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7417915316762206208/',
  },
  {
    title: 'InnovEgypt Certificate of Acknowledgement',
    issuer: 'ITIDA · TIEC',
    role: '45 hours · Grade B',
    icon: FiAward,
    color: '#b32631',
    image: '/certs/innovegypt-pharmafy.png',
    description: 'For my final project, I turned my own startup idea into PharmaFy, a web app that helps users find medicines and view pharmacy details. I designed the application’s functionality and user flow and built the frontend.',
    skills: ['Startup Development', 'Product Design', 'User Flows', 'Frontend Development'],
    project: { name: 'PharmaFy', url: 'https://lnkd.in/daYKgbyU' },
  },
  {
    title: 'Instructor — Programming Fundamentals and Problem Solving Using Python',
    issuer: 'DSC Akhbar El-youm Academy',
    role: 'Certificate of Achievement',
    icon: SiPython,
    color: '#17196b',
    image: '/certs/dsc-python-instructor.jpg',
    description: 'DSC Akhbar El-youm Academy recognized my work as a Python instructor. I guided students through their first steps in programming and helped them apply Python fundamentals to solve problems.',
    skills: ['Python', 'Programming Fundamentals', 'Problem Solving', 'Teaching', 'Mentorship'],
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  ...(certifications.length ? [{ id: 'certifications', label: 'Certs' }] : []),
  { id: 'contact', label: 'Contact' },
];

export const skillCategories = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'languages', label: 'Languages' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'general', label: 'General & CS' },
];

export const skills = [
  { name: 'Node.js', icon: SiNodedotjs, color: '#509941', category: 'backend' },
  { name: 'Express.js', icon: SiExpress, category: 'backend' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#5587b7', category: 'backend' },
  { name: 'Odoo', icon: SiOdoo, color: '#714B67', category: 'backend' },
  { name: 'Python', icon: SiPython, color: '#3776AB', category: ['backend', 'languages'] },
  { name: 'React', icon: SiReact, color: '#61DAFB', category: 'frontend' },
  { name: 'JavaScript', icon: SiJavascript, color: '#e9bc18', category: ['frontend', 'languages'] },
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26', category: 'frontend' },
  { name: 'CSS3', icon: SiCss3, color: '#1572B6', category: 'frontend' },
  { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3', category: 'frontend' },
  { name: 'LLM Integration & RAG', icon: SiOpenai, color: '#10A37F', category: ['ai', 'general'] },
  { name: 'n8n Automation', icon: SiN8N, color: '#EA4B71', category: 'ai' },
  { name: 'REST APIs', icon: FiLayers, color: '#0ea5e9', category: ['backend', 'general'] },
  { name: 'Git', icon: SiGit, color: '#f05032', category: 'general' },
  { name: 'Docker', icon: SiDocker, color: '#2496ed', category: ['backend', 'general'] },
];

export const featuredStack = [
  { name: 'APIs & Backends', icon: SiNodedotjs, color: '#509941', desc: 'Node.js and Express APIs with auth, roles, and file uploads, running in production.' },
  { name: 'Databases', icon: SiPostgresql, color: '#5587b7', desc: 'PostgreSQL schemas for multi-role apps: users, listings, and progress milestones.' },
  { name: 'Web Apps & AI', icon: SiReact, color: '#61DAFB', desc: 'Responsive React frontends, n8n automations, and LLM features where they help.' },
];
export const marqueeTech = skills;

export const projects = [
  {
    title: 'El Zukhrof: Property Management System',
    role: 'Backend developer with Tricore Web Solutions: APIs, database, and auth.',
    description: 'A real estate platform where clients follow their property’s construction progress and the team manages listings, clients, and milestones from one dashboard.',
    highlights: [
      'REST API in Node.js and Express 5 serving both the admin dashboard and the client portal.',
      'PostgreSQL schema for multi-role users, property listings, and milestone tracking, with JWT and bcrypt for role-based access.',
      'Server-rendered Open Graph tags so every listing shares with a rich preview, plus Multer uploads for daily progress photos.',
    ],
    tags: ['Node.js', 'Express 5', 'PostgreSQL', 'JWT & RBAC', 'REST APIs', 'Multer'],
    accent: ['#1e40af', '#059669'],
    featured: true,
    demo: 'https://elzukhrof.com/',
    image: '/projects/elzukhrof.webp',
    linkedinPost: {
      embed: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7505635084406865924?compact=1',
      url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7505635084406865924/',
    },
  },
  {
    title: 'Al Abed Digital Lock: Smart Lock Store',
    role: 'Frontend developer: React build and production deployment.',
    description: 'The website of Egypt’s authorized Goodum smart lock distributor, covering home locks, hotel access systems, and safes, with quote requests going straight to sales.',
    highlights: [
      'Multi-category product catalog for residential locks, hotel RFID systems, and commercial safes.',
      'Quote requests over WhatsApp and email that reach the sales team directly.',
      'Responsive layouts and optimized assets, deployed and running in production.',
    ],
    tags: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI', 'Deployment'],
    accent: ['#0284c7', '#0f766e'],
    demo: 'https://alabed-digitallock.com/',
    image: '/projects/alabed.webp',
    linkedinPost: {
      embed: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7526704524154093568?compact=1',
      url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7526704524154093568/',
    },
  },
  {
    title: 'PICS Egypt: Industrial Product Catalog',
    role: 'Frontend developer: UI, animation, SEO, and deployment.',
    description: 'PICS Egypt’s industrial product catalog turned into an interactive website, with a custom 3D intro and fast loading on mobile.',
    highlights: [
      'Interactive catalog, custom sliders, and page transitions built with React and Framer Motion.',
      'A custom 3D CSS animation for the opening experience.',
      'Search indexing, Open Graph tags, and structured data so products show up well in search and when shared.',
    ],
    tags: ['React', 'Framer Motion', '3D CSS', 'Performance', 'SEO', 'Deployment'],
    accent: ['#d97706', '#92400e'],
    demo: 'https://www.pics-egypt.com/',
    image: '/projects/pics.webp',
    linkedinPost: {
      embed: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7529368016598290432?compact=1',
      url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7529368016598290432/',
    },
  },
];
