// Every page of the site, for the build (one HTML file each, so search engines get its own title and
// description) and for the app (which page to show, and the title when the language changes).
export const pages = [
  {
    path: '/',
    en: {
      title: 'Yousef Elaraby | Backend Developer',
      description: 'Yousef Elaraby is a backend developer in Egypt who builds APIs, PostgreSQL databases, and web apps with Node.js, Express, and React. See live client projects, experience, and certificates.',
    },
    ar: {
      title: 'يوسف العربي | مطوّر Backend و Full-Stack',
      description: 'يوسف العربي مطوّر Backend في مصر، يبني واجهات برمجية وقواعد بيانات PostgreSQL وتطبيقات ويب باستخدام Node.js و Express و React. شاهد مشاريعه الحقيقية وخبراته وشهاداته.',
    },
  },
  {
    path: '/projects/elzukhrof',
    en: {
      title: 'El Zukhrof backend: API, database, and roles | Yousef Elaraby',
      description: 'How Yousef Elaraby built the backend of El Zukhrof, a live property management system: a REST API in Node.js and Express, a PostgreSQL schema, and role-based access.',
    },
    ar: {
      title: 'الواجهة الخلفية لموقع الزخرف | يوسف العربي',
      description: 'كيف بنى يوسف العربي الواجهة الخلفية لنظام الزخرف لإدارة العقارات: واجهة REST بـ Node.js و Express وقاعدة بيانات PostgreSQL وصلاحيات حسب الدور.',
    },
  },
];

// Arabic pages live under /ar
export const pathFor = (path, lang) => (lang === 'ar' ? `/ar${path === '/' ? '' : path}` : path);

export function readPath(pathname) {
  const clean = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
  const lang = /^\/ar(\/|$)/.test(clean) ? 'ar' : 'en';
  const path = (lang === 'ar' ? clean.slice(3) : clean) || '/';
  return { lang, page: pages.find((p) => p.path === path) ?? pages[0] };
}
