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

// kind: 'work' or 'volunteer' decides which column an entry goes in
export const experience = [
  {
    kind: 'work',
    role: 'Backend Developer',
    org: 'Tricore Web Solutions',
    place: 'Cairo, Egypt (remote)',
    period: 'Jun 2026 – Present',
    current: true,
    points: [
      'Built the complete backend for El Zukhrof (elzukhrof.com) with Node.js and Express.',
      'Designed the REST API and database operations, and worked with the frontend developer and UI/UX designer to ship the live site.',
    ],
  },
  {
    kind: 'work',
    role: 'Odoo Developer',
    org: 'Integration Technology',
    place: 'Internship, remote',
    period: 'Jul 2026 – Oct 2026',
    points: [
      'Built and customized Odoo modules and business workflows in Python and the Odoo framework.',
      'Worked with PostgreSQL, XML views, and the Odoo ORM to ship backend features.',
      'Debugged, maintained, and improved production Odoo applications.',
    ],
  },
  {
    kind: 'work',
    role: 'AI Trainer for Teachers',
    org: 'STEM Zone',
    place: 'Egypt',
    period: '2026',
    points: [
      'Trained educators to use AI tools in lesson planning and classroom teaching, as part of a Training of Trainers program with Giza Systems Foundation.',
      'The program reached 120 educators serving rural schools in Fayoum and Sohag.',
    ],
  },
  {
    kind: 'volunteer',
    role: 'Event Organizer, DevFest Cairo',
    org: 'Google Developer Groups Cairo',
    place: 'Cairo, Egypt',
    period: 'December 2026',
    points: [
      'Helped organize DevFest Cairo 2026 as part of the GDG Cairo team.',
    ],
  },
  {
    kind: 'volunteer',
    role: 'Python Instructor',
    org: 'Minders',
    place: 'Egypt',
    period: 'Summer 2025',
    points: [
      'Taught Python to students in a multi-session workshop.',
      'Joined the ceremony where students received their certificates.',
    ],
  },
  {
    kind: 'volunteer',
    role: 'Python Programming Instructor',
    org: 'Akhbar El Youm Academy',
    place: 'Egypt',
    period: 'Student activities',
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
    image: '/certs/udemy-fullstack-bootcamp.webp',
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
    image: '/certs/iti-nvidia-genai.webp',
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
    image: '/certs/innovegypt-pharmafy.webp',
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
    image: '/certs/dsc-python-instructor.webp',
    description: 'DSC Akhbar El-youm Academy recognized my work as a Python instructor. I guided students through their first steps in programming and helped them apply Python fundamentals to solve problems.',
    skills: ['Python', 'Programming Fundamentals', 'Problem Solving', 'Teaching', 'Mentorship'],
  },
];

// Community events and teaching. kind: 'volunteer' or 'work' decides which group a card goes in;
// when: 'YYYY-MM' orders the cards (newest first) and puts the Recent mark on the newest one, for its first 6 months.
// To add one, append it here (and its Arabic text in the same position in portfolio.ar.js). Photos open in the full-screen viewer; the first one is the cover.
export const events = [
  {
    kind: 'volunteer',
    title: 'DevFest Cairo 2026',
    role: 'Organizer',
    host: 'Google Developer Groups Cairo',
    date: 'December 2026',
    when: '2026-12',
    description: 'I volunteered on the team that organized DevFest Cairo with Google Developer Groups Cairo. It was my first time helping run an event like this, and the next goal is to be on that stage as a speaker.',
    points: [
      'Worked alongside the GDG Cairo organizing team.',
      'Met and talked with people from across the tech community.',
      'Received a GDG Cairo award for my work on the organizing team.',
    ],
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7540448857080492032/',
    photos: [
      { image: '/events/devfest-stage.webp', width: 1265, height: 948, title: 'DevFest Cairo 2026', alt: 'Yousef in front of the DevFest Cairo 2026 stage', focus: '50% 74%', focusWide: '8% 50%' },
      { image: '/events/devfest-award.webp', width: 727, height: 974, title: 'Organizing team award', alt: 'Award from Google Developer Groups Cairo thanking Yousef Abdallah for helping organize DevFest Cairo 2026' },
    ],
  },
  {
    title: 'AI training for rural school teachers',
    kind: 'work',
    role: 'AI trainer',
    host: 'STEM Zone · Giza Systems Foundation',
    date: 'July 2026',
    when: '2026-07',
    description: 'With the STEM Zone team, I taught educators who support rural schools in Fayoum and Sohag how to use AI in their daily work.',
    points: [
      'Hands-on with ChatGPT, Gemini, Claude, Gamma, and Canva.',
      'Each one finished with a complete AI-assisted teaching kit for a lesson they found hard to prepare.',
    ],
    stats: [
      { value: '120', label: 'educators trained' },
      { value: '2', label: 'governorates: Fayoum and Sohag' },
    ],
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7481742758462881792/',
    photos: [
      { image: '/events/stemzone-session.webp', width: 1434, height: 836, title: 'Live AI session', alt: 'Yousef presenting an online session in Arabic about artificial intelligence in education', framed: true },
    ],
  },
  {
    title: 'Python workshop with Minders',
    kind: 'volunteer',
    role: 'Python instructor',
    host: 'Minders',
    date: 'Summer 2025',
    when: '2025-08',
    description: 'I volunteered as a Python instructor with Minders, teaching students through to the last session and the certificate ceremony.',
    points: [
      'Taught Python to students in a multi-session workshop.',
      'Celebrated with the students as they received their certificates.',
    ],
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7367311933877792770/',
    photos: [
      { image: '/events/minders-class.webp', width: 1265, height: 948, title: 'Last session', alt: 'Yousef taking a selfie with the students at the last Python workshop session', focus: '50% 62%' },
      { image: '/events/minders-certificates.webp', width: 770, height: 974, title: 'Certificates', alt: 'Yousef standing with Minders students holding their certificates', focus: '50% 62%' },
      { image: '/events/minders-speaking.webp', width: 751, height: 974, title: 'Ceremony', alt: 'Yousef speaking at the Minders certificate ceremony', focus: '50% 48%' },
    ],
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'events', label: 'Events' },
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
    team: [
      { name: 'Zak Khattab', role: 'Frontend', url: 'https://www.linkedin.com/in/zak-khattab-a518a9379/' },
    ],
    description: 'My largest backend project: a complete internal system that keeps a record for every client. The team manages clients, listings, and milestones from an admin dashboard, and clients sign in to follow their property’s progress.',
    highlights: [
      'REST API of about 40 endpoints in Node.js and Express 5, serving the admin dashboard, the client portal, and the public site.',
      'PostgreSQL schema that ties each client to their unit, its construction stages, and its daily logs, with JWT and bcrypt so clients reach only their own data.',
      'Server-rendered Open Graph tags so every listing shares with a rich preview, plus Multer uploads for daily progress photos.',
    ],
    tags: ['Node.js', 'Express 5', 'PostgreSQL', 'JWT & RBAC', 'REST APIs', 'Multer'],
    accent: ['#1e40af', '#059669'],
    featured: true,
    demo: 'https://elzukhrof.com/',
    caseStudy: '/projects/elzukhrof',
    image: '/projects/elzukhrof.webp',
    linkedinPost: {
      embed: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7505635084406865924?compact=1',
      url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7505635084406865924/',
    },
  },
  {
    title: 'Al Abed Digital Lock: Smart Lock Store',
    role: 'Frontend developer alongside Zak Khattab, with Tricore Web Solutions.',
    team: [
      { name: 'Zak Khattab', role: 'Frontend', url: 'https://www.linkedin.com/in/zak-khattab-a518a9379/' },
    ],
    description: 'The website of Egypt’s authorized Goodum smart lock distributor, covering home locks, hotel access systems, and safes, with quote requests going straight to sales.',
    highlights: [
      'Gathered the project details from the business owner and defined the requirements together with Zak.',
      'Multi-category product catalog for residential locks, hotel RFID systems, and commercial safes.',
      'Quote requests over WhatsApp and email that reach the sales team directly.',
      'Responsive layouts and optimized assets, deployed and running in production.',
    ],
    tags: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI', 'Deployment'],
    accent: ['#0284c7', '#0f766e'],
    demo: 'https://alabed-digitallock.com/',
    caseStudy: '/projects/alabed',
    image: '/projects/alabed.webp',
    linkedinPost: {
      embed: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7526704524154093568?compact=1',
      url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7526704524154093568/',
    },
  },
  {
    title: 'PICS Egypt: Industrial Product Catalog',
    role: 'Frontend developer alongside Zak Khattab, in a team of three.',
    team: [
      { name: 'Ahmed Esmat', role: 'UI/UX', url: 'https://www.linkedin.com/in/ahmedesmat8/' },
      { name: 'Zak Khattab', role: 'Frontend', url: 'https://www.linkedin.com/in/zak-khattab-a518a9379/' },
    ],
    description: 'PICS Egypt’s industrial product catalog turned into an interactive website, with a custom 3D intro and fast loading on mobile.',
    highlights: [
      'Gathered the project details from the business owner and defined the requirements together with Zak.',
      'Interactive catalog, custom sliders, and page transitions built with React and Framer Motion.',
      'A custom 3D CSS animation for the opening experience.',
      'Search indexing, Open Graph tags, and structured data so products show up well in search and when shared.',
    ],
    tags: ['React', 'Framer Motion', '3D CSS', 'Performance', 'SEO', 'Deployment'],
    accent: ['#d97706', '#92400e'],
    demo: 'https://www.pics-egypt.com/',
    caseStudy: '/projects/pics',
    image: '/projects/pics.webp',
    linkedinPost: {
      embed: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7529368016598290432?compact=1',
      url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7529368016598290432/',
    },
  },
];

// Interface text (headings, buttons, labels). The Arabic version lives in portfolio.ar.js.
export const ui = {
  hero: {
    badge: 'Available for new projects',
    badgeAria: 'Connect on WhatsApp: Available for new projects',
    hello: "Hi, I'm",
    viewWork: 'View my work',
    contactMe: 'Contact me',
    resume: 'Resume',
  },
  about: {
    eyebrow: 'About Me',
    title: 'From idea to production',
    highlight: 'production',
    leadStart: 'I’m Yousef, a final-year Computer Science student and ',
    education: { label: 'Education', degree: 'Bachelor of Computer Science', school: 'Akhbar El Youm Academy', period: '2023 – 2027', status: 'Final year' },
    languages: { label: 'Languages', items: [['Arabic', 'Native'], ['English', 'B1'], ['German', 'A1']] },
    leadHighlight: 'backend developer who builds web systems for real clients.',
    paragraphs: [
      'I’m a backend developer at Tricore Web Solutions, where I built the complete backend for El Zukhrof in Node.js and Express, and I build React frontends when a project needs one. I also interned as an Odoo developer at Integration Technology, building custom modules and business workflows with Python and PostgreSQL.',
      'Alongside my studies, I’ve taught Python fundamentals to other students at my academy. I also completed NVIDIA DLI’s Generative AI program at ITI and use n8n to automate everyday workflows.',
    ],
  },
  experience: { eyebrow: 'Experience', title: 'Work and volunteering', highlight: 'volunteering', current: 'Current', work: 'Work', volunteer: 'Volunteering' },
  skills: {
    eyebrow: 'Technical Focus',
    title: 'My technical toolbox',
    highlight: 'toolbox',
    subtitle: 'The backend stack and development tools featured in this portfolio.',
    filterAria: 'Filter skills',
  },
  projects: {
    eyebrow: 'Work',
    title: 'Featured projects',
    highlight: 'projects',
    subtitle: 'Real client projects, live in production.',
    team: 'Built with',
    liveDemo: 'Live demo',
    caseStudy: 'How it works',
    code: 'Code',
    linkedinPost: 'LinkedIn post',
    videoFailed: 'This video can’t be played here.',
    videoAria: (title) => `${title}: video walkthrough`,
    launchPost: (title) => `${title} launch post on LinkedIn`,
  },
  events: {
    eyebrow: 'Community',
    title: 'Beyond the code',
    highlight: 'code',
    subtitle: 'Events I’ve helped organize and people I’ve taught.',
    linkedinPost: 'LinkedIn post',
    kinds: { work: 'Work', volunteer: 'Volunteering' },
    recent: 'Recent',
    groups: { work: 'Work as an instructor', volunteer: 'Volunteering' },
    viewPhoto: (title) => `View photo: ${title}`,
  },
  certs: {
    eyebrow: 'Certifications',
    title: 'Always learning',
    highlight: 'learning',
    subtitle: 'Courses and credentials that sharpened my craft.',
    imageTab: 'Certificate Image',
    embedTab: 'LinkedIn Embed',
    viewFull: 'View full size',
    viewCert: 'View certificate',
    verify: 'Verify credential',
    linkedinPost: 'LinkedIn post',
    open: (name) => `Open ${name}`,
    viewAria: (title) => `View the ${title} certificate`,
    postTitle: (title) => `LinkedIn post for ${title}`,
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s build something together',
    highlight: 'together',
    subtitle: 'Send a message about a project or a backend development opportunity.',
    linkedin: 'LinkedIn',
    email: 'Email',
    whatsapp: 'WhatsApp',
    whatsappText: 'Chat with me on WhatsApp',
    resume: 'Resume',
    resumeText: 'Download my resume (PDF)',
    location: 'Location & Work',
    fields: { name: 'Your name', email: 'Your email', message: 'Tell me about your project' },
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Thanks! Your message has been sent. I’ll get back to you soon.',
    failed: 'The message could not be sent.',
    unavailable: 'The contact service is unavailable. Please try again or reach out on LinkedIn.',
  },
  footer: {
    talk: 'Let’s talk',
    talkAria: 'Message me on WhatsApp',
    rights: 'All rights reserved.',
  },
  nav: {
    main: 'Main',
    contact: 'Contact',
    close: 'Close navigation',
    open: 'Open navigation',
    portrait: 'View Yousef’s portrait',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    language: 'عربي',
    languageAria: 'Switch to Arabic',
    backToTop: 'Back to top',
  },
  tabs: { home: 'Home', about: 'About', work: 'Work', contact: 'Contact', dark: 'Dark', light: 'Light', language: 'Language', nav: 'Sections' },
  lightbox: {
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    full: 'Full screen',
    exitFull: 'Exit full screen',
    openTab: 'Open image in a new tab',
    close: 'Close',
    closeTitle: 'Close (Esc)',
    prev: 'Previous image',
    prevTitle: 'Previous (←)',
    next: 'Next image',
    nextTitle: 'Next (→)',
    hintZoomed: 'Drag to look around · click to zoom out',
    hintMany: 'Click to zoom · ← → or swipe to switch · Esc to close',
    hintOne: 'Click the image to zoom · Esc or click outside to close',
  },
};
