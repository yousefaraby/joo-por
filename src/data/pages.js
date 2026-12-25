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
  {
    path: '/projects/alabed',
    en: {
      title: 'Al Abed Digital Lock: a smart lock catalog | Yousef Elaraby',
      description: 'How Yousef Elaraby and Zak Khattab built the frontend of Al Abed Digital Lock: a smart lock catalog in Arabic and English with filters and quote requests over WhatsApp.',
    },
    ar: {
      title: 'موقع العابد للأقفال الذكية | يوسف العربي',
      description: 'كيف بنى يوسف العربي وZak Khattab واجهة موقع العابد: كتالوج للأقفال الذكية بالعربية والإنجليزية، مع تصفية للمنتجات وطلب عروض الأسعار عبر واتساب.',
    },
  },
  {
    path: '/projects/pics',
    en: {
      title: 'PICS Egypt: an industrial product catalog | Yousef Elaraby',
      description: 'How Yousef Elaraby and Zak Khattab built the frontend of PICS Egypt with React and Framer Motion: a custom 3D CSS intro and six product categories.',
    },
    ar: {
      title: 'موقع PICS Egypt للمنتجات الصناعية | يوسف العربي',
      description: 'كيف بنى يوسف العربي وZak Khattab واجهة موقع PICS Egypt بـ React و Framer Motion: مقدمة ثلاثية الأبعاد وست فئات من المنتجات الصناعية.',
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
