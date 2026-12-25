import { pages, pathFor, readPath } from '../src/data/pages.js';

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

// Who the site is about, in the form search engines read (schema.org)
const person = (site) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yousef Elaraby',
  alternateName: ['Yousef Abdallah Elaraby', 'يوسف العربي'],
  jobTitle: 'Backend Developer',
  url: `${site}/`,
  image: `${site}/og-avatar.jpg`,
  worksFor: { '@type': 'Organization', name: 'Tricore Web Solutions' },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Akhbar El Youm Academy' },
  knowsLanguage: ['ar', 'en', 'de'],
  knowsAbout: ['Node.js', 'Express', 'PostgreSQL', 'REST APIs', 'React', 'Python'],
  sameAs: ['https://www.linkedin.com/in/yousef-elaraby-3a30592b5/', 'https://github.com/yousefaraby'],
});

function fill(html, site, page, lang) {
  const { title, description } = page[lang];
  const seo = [
    ...['en', 'ar'].map((l) => `<link rel="alternate" hreflang="${l}" href="${site}${pathFor(page.path, l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${site}${page.path}" />`,
    page.path === '/' && `<script type="application/ld+json">${JSON.stringify(person(site))}</script>`,
  ].filter(Boolean).join('\n    ');
  return html
    .replaceAll('%SITE_URL%', site)
    .replaceAll('%PATH%', pathFor(page.path, lang))
    .replaceAll('%LANG%', lang)
    .replaceAll('%DIR%', lang === 'ar' ? 'rtl' : 'ltr')
    .replaceAll('%TITLE%', escape(title))
    .replaceAll('%DESCRIPTION%', escape(description))
    .replace('%SEO%', seo);
}

// Builds one HTML file per page and language from index.html, plus robots.txt and sitemap.xml
export function pagesPlugin(site) {
  let building = false;
  return {
    name: 'portfolio-pages',
    enforce: 'post',
    configResolved(config) { building = config.command === 'build'; },
    transformIndexHtml(html, ctx) {
      if (building) return html;
      const { page, lang } = readPath((ctx.originalUrl ?? '/').split(/[?#]/)[0]);
      return fill(html, site, page, lang);
    },
    generateBundle(_, bundle) {
      const template = bundle['index.html'].source;
      const urls = pages.flatMap((page) => ['en', 'ar'].map((lang) => ({ page, lang, path: pathFor(page.path, lang) })));
      for (const { page, lang, path } of urls) {
        const source = fill(template, site, page, lang);
        if (path === '/') bundle['index.html'].source = source;
        else this.emitFile({ type: 'asset', fileName: `${path.slice(1)}/index.html`, source });
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${site && `Sitemap: ${site}/sitemap.xml\n`}` });
      if (!site) return;
      const entries = urls.map(({ path }) => `  <url><loc>${site}${path}</loc></url>`).join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      });
    },
  };
}
