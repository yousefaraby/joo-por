import { elzukhrof } from './elzukhrof';
import { alabed } from './alabed';
import { pics } from './pics';

// One page per project, keyed by its path in pages.js. The site link, main picture and team come from
// the project with the same `caseStudy` path in portfolio.js.
export const caseStudies = {
  '/projects/elzukhrof': elzukhrof,
  '/projects/alabed': alabed,
  '/projects/pics': pics,
};

export const common = {
  en: { back: 'Back to portfolio', visit: 'Visit the site', screensTitle: 'On the live site', cta: 'Contact me' },
  ar: { back: 'العودة إلى الموقع', visit: 'زيارة الموقع', screensTitle: 'من الموقع الحالي', cta: 'تواصل معي' },
};
