import { FiAward, FiLayers, FiLinkedin, FiMail } from 'react-icons/fi';
import {
  SiBootstrap, SiCss3, SiDocker, SiExpress, SiGit, SiHtml5, SiJavascript, SiN8N, SiNodedotjs, SiNvidia, SiOdoo, SiOpenai, SiPostgresql, SiPostman, SiPython, SiReact, SiTypescript, SiUdemy, SiWhatsapp,
} from 'react-icons/si';

const defaultWhatsappMessage = encodeURIComponent(
  "Hi Yousef! I saw your portfolio and I'd like to start working with you on a project. When are you free to talk?"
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
  linkedin: 'https://www.linkedin.com/in/yousef-elaraby-3a30592b5/',
  cv: '/Yousef-Elaraby-CV.pdf',
  // Formspree form ID (the part after /f/ in the form's endpoint). Contact messages are emailed through it.
  formspreeId: 'xrpkpkpr',
  roles: ['websites that help businesses scale.', 'robust business & management systems.', 'automated workflows & APIs.'],
  intro: 'I engineer modern web applications and scalable backend systems designed to help businesses streamline operations, manage assets effectively, and grow with confidence.',
};

export const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: FiLinkedin },
  { label: 'WhatsApp', href: profile.whatsapp, icon: SiWhatsapp },
  { label: 'Email', href: `mailto:${profile.email}`, icon: FiMail },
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
  { name: 'Express.js (Advanced)', icon: SiExpress, category: 'backend' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#5587b7', category: 'backend' },
  { name: 'Odoo', icon: SiOdoo, color: '#714B67', category: 'backend' },
  { name: 'Python', icon: SiPython, color: '#3776AB', category: ['backend', 'languages'] },
  { name: 'React', icon: SiReact, color: '#61DAFB', category: 'frontend' },
  { name: 'JavaScript', icon: SiJavascript, color: '#e9bc18', category: ['frontend', 'languages'] },
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26', category: 'frontend' },
  { name: 'CSS3', icon: SiCss3, color: '#1572B6', category: 'frontend' },
  { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3', category: 'frontend' },
  { name: 'Building LLMs & Models', icon: SiOpenai, color: '#10A37F', category: ['ai', 'general'] },
  { name: 'n8n Automation', icon: SiN8N, color: '#EA4B71', category: 'ai' },
  { name: 'REST APIs', icon: FiLayers, color: '#0ea5e9', category: ['backend', 'general'] },
  { name: 'Git', icon: SiGit, color: '#f05032', category: 'general' },
  { name: 'Docker', icon: SiDocker, color: '#2496ed', category: ['backend', 'general'] },
];

export const featuredStack = [
  { name: 'Scalable Systems', icon: SiNodedotjs, color: '#509941', desc: 'High-performance Node.js & Express architectures built to handle growing business operations.' },
  { name: 'Data Engineering', icon: SiPostgresql, color: '#5587b7', desc: 'Optimized PostgreSQL schemas for complex multi-role workflows, assets, and transactions.' },
  { name: 'Web Apps & AI', icon: SiReact, color: '#61DAFB', desc: 'Responsive interfaces combined with workflow automation and intelligent model integration.' },
];
export const marqueeTech = skills;

export const projects = [
  {
    title: 'El Zukhrof — Real Estate & Property Management System',
    description: 'A comprehensive backend system built with Tricore Web Solutions powering a platform to simplify property management, improve client communication, and track real-time construction progress.',
    highlights: [
      'Scalable Architecture & API Design: Built robust RESTful APIs with Express 5 & Node.js to serve administrative and client-facing dashboards.',
      'Relational Database Engineering: Designed and optimized a PostgreSQL schema handling complex multi-role data structures, property listings, and milestone tracking.',
      'Role-Based Access Control (RBAC) & Security: Implemented secure authentication and authorization flows using JWT and bcrypt.',
      'Dynamic Social Previews: Developed server-side Open Graph meta tag rendering for rich visual previews across social platforms.',
      'File & Asset Handling: Integrated Multer for efficient media uploads and daily milestone updates.',
    ],
    tags: ['Node.js', 'Express 5', 'PostgreSQL', 'JWT & RBAC', 'REST APIs', 'Multer'],
    accent: ['#1e40af', '#059669'],
    featured: true,
    demo: 'https://elzukhrof.com/',
    linkedinPost: {
      embed: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7505635084406865924?compact=1',
      url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7505635084406865924/',
    },
  },
  {
    title: 'Al Abed Digital Lock — Smart Access & Security Platform',
    description: 'A commercial web platform developed with React and deployed to production for Egypt’s authorized Goodum smart locks distributor, featuring smart residential locks, hotel access systems, and direct quotation workflows.',
    highlights: [
      'Frontend Engineering with React: Built modern product showcases, multi-category security catalogs, and responsive user flows.',
      'Comprehensive Solution Showcases: Structured accessible catalogs for residential smart locks, hotel RFID systems, and commercial safes.',
      'Direct Business Pipelines: Integrated direct WhatsApp and email quotation request flows connecting customers to sales.',
      'Production Deployment: Configured end-to-end production deployment with optimized assets and fast delivery.',
    ],
    tags: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Web Deployment', 'UI/UX'],
    accent: ['#0284c7', '#0f766e'],
    demo: 'https://alabed-digitallock.com/',
    linkedinPost: {
      embed: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7526704524154093568?compact=1',
      url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7526704524154093568/',
    },
  },
  {
    title: 'PICS Egypt — Industrial Product Catalog & Web Experience',
    description: 'A modern, high-performance web platform transforming PICS Egypt’s industrial product catalog into an interactive, digital experience with custom 3D animations and asset optimization.',
    highlights: [
      'Frontend Engineering & UI Architecture: Built interactive product catalog, custom sliders, and smooth transitions using React and Framer Motion.',
      '3D Interactive Visuals: Designed and developed a custom 3D CSS animation for engaging user onboarding.',
      'Asset Optimization: Optimized media assets for fast mobile loading and responsive browsing.',
      'SEO & Metadata Engineering: Implemented full search indexing, Open Graph tags, and structured schema for social sharing.',
      'Production Deployment: Configured fast and reliable production deployment with optimized asset delivery.',
    ],
    tags: ['React', 'Framer Motion', '3D CSS', 'Performance Optimization', 'SEO', 'Deployment'],
    accent: ['#d97706', '#92400e'],
    demo: 'https://www.pics-egypt.com/',
    linkedinPost: {
      embed: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7529368016598290432?compact=1',
      url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7529368016598290432/',
    },
  },
];

