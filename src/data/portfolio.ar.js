// Arabic (Modern Standard Arabic) version of the site content.
// Icons, links, colours and images come from the English data; only the words change here.
import * as en from './portfolio';

const whatsappMessage = encodeURIComponent(
  'مرحبًا يوسف، اطّلعت على معرض أعمالك وأودّ التعاون معك في مشروع. متى يناسبك أن نتحدث؟'
);
const emailSubject = encodeURIComponent('استفسار عن مشروع من معرض أعمالك');
const emailBody = encodeURIComponent(
  'مرحبًا يوسف،\n\nاطّلعت على معرض أعمالك وأودّ التحدث معك بشأن مشروع.\n\nنبذة سريعة:\n- المطلوب:\n- المدة الزمنية:\n- الميزانية:\n\nمع خالص التحية،\n'
);

export const profile = {
  ...en.profile,
  firstName: 'يوسف',
  lastName: 'العربي',
  role: 'مطوّر Backend و Full-Stack',
  location: 'مصر',
  workPreference: 'متاح للعمل عن بُعد',
  whatsapp: `https://wa.me/201142377138?text=${whatsappMessage}`,
  mailto: `mailto:${en.profile.email}?subject=${emailSubject}&body=${emailBody}`,
  intro: 'أبني واجهات برمجية وقواعد بيانات ولوحات تحكم لشركات حقيقية. أحدث أعمالي نظام إدارة العقارات الذي يقوم عليه موقع الزخرف، إلى جانب مواقع تعمل فعليًا لكلٍّ من العابد للأقفال الذكية و PICS Egypt.',
};

const socialLabels = ['لينكدإن', 'جيت هب', 'واتساب', 'البريد الإلكتروني'];
export const socials = en.socials.map((s, i) => ({
  ...s,
  label: socialLabels[i],
  href: s.label === 'WhatsApp' ? profile.whatsapp : s.label === 'Email' ? profile.mailto : s.href,
}));

const experienceAr = [
  {
    role: 'مطوّر Backend',
    org: 'Tricore Web Solutions',
    place: 'القاهرة، مصر (عن بُعد)',
    period: 'يونيو 2026 – حتى الآن',
    points: [
      'بناء الواجهة الخلفية الكاملة لموقع الزخرف (elzukhrof.com) باستخدام Node.js و Express.',
      'تصميم واجهة REST وعمليات قاعدة البيانات، والعمل مع مطوّر الواجهة الأمامية ومصمّم UI/UX لإطلاق الموقع.',
    ],
  },
  {
    role: 'مطوّر Odoo',
    org: 'Integration Technology',
    place: 'تدريب عملي عن بُعد',
    period: 'يوليو 2026 – أكتوبر 2026',
    points: [
      'بناء وحدات Odoo وتخصيصها وتطوير سير العمل للشركات باستخدام Python وإطار عمل Odoo.',
      'العمل مع PostgreSQL وواجهات XML و Odoo ORM لتسليم خصائص الواجهة الخلفية.',
      'تتبّع الأخطاء وصيانة تطبيقات Odoo العاملة وتحسينها.',
    ],
  },
  {
    role: 'مدرّب ذكاء اصطناعي للمعلمين',
    org: 'STEM Zone',
    place: 'مصر',
    period: '2026',
    points: [
      'تدريب العاملين في التعليم على استخدام أدوات الذكاء الاصطناعي في تحضير الدروس والتدريس، ضمن برنامج تدريب المدربين بالتعاون مع Giza Systems Foundation.',
      'شمل البرنامج 120 ميسّرة يخدمن المدارس الريفية في محافظتي الفيوم وسوهاج.',
    ],
  },
  {
    role: 'منظّم فعالية DevFest Cairo',
    org: 'Google Developer Groups Cairo',
    place: 'القاهرة، مصر',
    period: 'ديسمبر 2026',
    points: [
      'المشاركة في تنظيم DevFest Cairo 2026 ضمن فريق GDG Cairo.',
    ],
  },
  {
    role: 'مدرّب Python',
    org: 'Minders',
    place: 'مصر',
    period: 'صيف 2025',
    points: [
      'تدريس Python للطلاب في ورشة من عدة جلسات.',
      'المشاركة في حفل تسلّم الطلاب لشهاداتهم.',
    ],
  },
  {
    role: 'مدرّب برمجة Python',
    org: 'أكاديمية أخبار اليوم',
    place: 'مصر',
    period: 'الأنشطة الطلابية',
    points: [
      'تدريس أساسيات البرمجة ولغة Python لمجموعة كبيرة من الطلاب، ومتابعتهم في تصحيح أخطاء برامجهم الأولى.',
    ],
  },
];
export const experience = en.experience.map((job, i) => ({ ...job, ...experienceAr[i] }));

const certsAr = [
  {
    title: 'المعسكر الشامل لتطوير الويب Full-Stack',
    issuer: 'Udemy · د. أنجيلا يو',
    role: '62 ساعة · أبريل 2026',
    date: '30 أبريل 2026',
    description: 'برنامج شامل في تطوير الويب يغطي الواجهة الأمامية والخلفية وقواعد البيانات والنشر، بنيت خلاله تطبيقات متكاملة باستخدام HTML و CSS و JavaScript و Node.js و Express و PostgreSQL و React.',
    skills: ['تطوير Full-Stack', 'React', 'Node.js', 'Express', 'PostgreSQL', 'JavaScript', 'REST APIs', 'Git'],
  },
  {
    title: 'NVIDIA DLI: الذكاء الاصطناعي التوليدي (المستوى المبتدئ)',
    issuer: 'معهد تكنولوجيا المعلومات (ITI) · NVIDIA DLI',
    role: '35 ساعة · ديسمبر 2025',
    date: '3 ديسمبر 2025',
    description: 'أتممت البرنامج التدريبي الصيفي لمعهد NVIDIA للتعلم العميق في ITI، وشمل أساسيات Python وتطبيقات الذكاء الاصطناعي والذكاء التوليدي وهندسة الأوامر للنماذج اللغوية الكبيرة والتوليد المعزّز بالاسترجاع (RAG).',
    skills: ['الذكاء الاصطناعي التوليدي', 'تطبيقات LLM', 'هندسة الأوامر', 'RAG', 'Python', 'البحث المتجهي'],
  },
  {
    title: 'شهادة تقدير من InnovEgypt',
    issuer: 'ITIDA · TIEC',
    role: '45 ساعة · تقدير جيد جدًا',
    description: 'حوّلت في مشروعي الختامي فكرة شركتي الناشئة إلى PharmaFy، وهو تطبيق ويب يساعد المستخدمين على إيجاد الأدوية والاطلاع على بيانات الصيدليات. صمّمت وظائف التطبيق ومسار المستخدم وبنيت الواجهة الأمامية.',
    skills: ['تطوير الشركات الناشئة', 'تصميم المنتج', 'مسارات المستخدم', 'تطوير الواجهات الأمامية'],
  },
  {
    title: 'مدرّب: أساسيات البرمجة وحل المشكلات باستخدام Python',
    issuer: 'DSC أكاديمية أخبار اليوم',
    role: 'شهادة إنجاز',
    description: 'كرّمت DSC أكاديمية أخبار اليوم عملي مدرّبًا للغة Python، إذ رافقت الطلاب في خطواتهم الأولى في البرمجة وساعدتهم على توظيف أساسيات Python في حل المشكلات.',
    skills: ['Python', 'أساسيات البرمجة', 'حل المشكلات', 'التدريس', 'الإرشاد'],
  },
];
export const certifications = en.certifications.map((c, i) => ({ ...c, ...certsAr[i] }));

const eventsAr = [
  {
    role: 'منظِّم',
    date: 'ديسمبر 2026',
    description: 'تطوّعت ضمن الفريق الذي نظّم DevFest Cairo مع Google Developer Groups Cairo. كانت أول مرة أشارك فيها في تنظيم فعالية كهذه، وهدفي القادم أن أقف على ذلك المسرح متحدثًا.',
    points: [
      'العمل جنبًا إلى جنب مع فريق تنظيم GDG Cairo.',
      'لقاء أشخاص من مختلف أنحاء المجتمع التقني والتحدث معهم.',
      'الحصول على درع تكريم من GDG Cairo تقديرًا لعملي ضمن فريق التنظيم.',
    ],
    photos: [
      { title: 'DevFest Cairo 2026', alt: 'يوسف أمام مسرح DevFest Cairo 2026' },
      { title: 'درع فريق التنظيم', alt: 'درع من Google Developer Groups Cairo لشكر يوسف على المشاركة في تنظيم DevFest Cairo 2026' },
    ],
  },
  {
    title: 'تدريب معلمات المدارس الريفية على الذكاء الاصطناعي',
    role: 'مدرّب ذكاء اصطناعي',
    date: 'يوليو 2026',
    description: 'مع فريق STEM Zone، درّبت ميسّرات يدعمن المدارس الريفية في الفيوم وسوهاج على استخدام الذكاء الاصطناعي في عملهن اليومي.',
    points: [
      'تطبيق عملي على ChatGPT و Gemini و Claude و Gamma و Canva.',
      'أنهت كل ميسّرة البرنامج بحقيبة تعليمية متكاملة أعدّتها بالذكاء الاصطناعي لدرس كان تحضيره صعبًا عليها.',
    ],
    stats: [
      { value: '120', label: 'ميسّرة تدرّبت في البرنامج' },
      { value: '2', label: 'محافظتان: الفيوم وسوهاج' },
    ],
    photos: [
      { title: 'جلسة تدريب مباشرة', alt: 'يوسف يقدّم جلسة عبر الإنترنت عن الذكاء الاصطناعي في التعليم' },
    ],
  },
  {
    title: 'ورشة Python مع Minders',
    role: 'مدرّب Python',
    date: 'صيف 2025',
    description: 'تطوّعت مدرّبًا للغة Python مع Minders، ورافقت الطلاب حتى الجلسة الأخيرة وحفل تسليم الشهادات.',
    points: [
      'تدريس Python للطلاب في ورشة من عدة جلسات.',
      'الاحتفال مع الطلاب بتسلّم شهاداتهم.',
    ],
    photos: [
      { title: 'الجلسة الأخيرة', alt: 'يوسف يلتقط صورة مع الطلاب في الجلسة الأخيرة من ورشة Python' },
      { title: 'تسليم الشهادات', alt: 'يوسف مع طلاب Minders وهم يحملون شهاداتهم' },
      { title: 'الحفل', alt: 'يوسف يتحدث في حفل تسليم شهادات Minders' },
    ],
  },
];
export const events = en.events.map((e, i) => ({
  ...e,
  ...eventsAr[i],
  photos: e.photos.map((p, j) => ({ ...p, ...eventsAr[i]?.photos[j] })),
}));

const navAr = {
  home: 'الرئيسية',
  about: 'نبذة عني',
  experience: 'الخبرات',
  skills: 'المهارات',
  projects: 'المشاريع',
  events: 'الفعاليات',
  certifications: 'الشهادات',
  contact: 'تواصل',
};
export const navLinks = en.navLinks.map((l) => ({ ...l, label: navAr[l.id] ?? l.label }));

const categoriesAr = {
  all: 'الكل',
  backend: 'الواجهة الخلفية',
  frontend: 'الواجهة الأمامية',
  languages: 'اللغات',
  ai: 'الذكاء الاصطناعي والأتمتة',
  general: 'عام وعلوم الحاسب',
};
export const skillCategories = en.skillCategories.map((c) => ({ ...c, label: categoriesAr[c.id] }));

// Technology names stay in English: that is how they are written in Arabic tech writing too.
export const skills = en.skills;
export const marqueeTech = en.marqueeTech;

const stackAr = [
  { name: 'الواجهات البرمجية والخوادم', desc: 'واجهات برمجية بـ Node.js و Express تشمل المصادقة والصلاحيات ورفع الملفات، وتعمل فعليًا في بيئة الإنتاج.' },
  { name: 'قواعد البيانات', desc: 'مخططات PostgreSQL لتطبيقات متعددة الأدوار: المستخدمون والعقارات ومراحل الإنجاز.' },
  { name: 'تطبيقات الويب والذكاء الاصطناعي', desc: 'واجهات React متجاوبة، وأتمتة بـ n8n، وخصائص مبنية على النماذج اللغوية حيث تفيد.' },
];
export const featuredStack = en.featuredStack.map((s, i) => ({ ...s, ...stackAr[i] }));

const projectsAr = [
  {
    title: 'الزخرف: نظام إدارة العقارات',
    role: 'مطوّر الواجهة الخلفية مع Tricore Web Solutions: الواجهات البرمجية وقاعدة البيانات والمصادقة.',
    team: [
      { name: 'Zak Khattab', role: 'الواجهة الأمامية', url: 'https://www.linkedin.com/in/zak-khattab-a518a9379/' },
    ],
    description: 'أكبر مشروع Backend بنيته: نظام داخلي كامل يحفظ سجلًا لكل عميل. يدير الفريق العملاء والعقارات ومراحل الإنجاز من لوحة تحكم للإدارة، ويسجّل العملاء الدخول لمتابعة تقدّم عقاراتهم.',
    highlights: [
      'واجهة REST بنحو 40 مسارًا بـ Node.js و Express 5 تخدم لوحة التحكم وبوابة العملاء والموقع العام.',
      'مخطط PostgreSQL يربط كل عميل بوحدته ومراحل بنائها وسجلاتها اليومية، مع JWT و bcrypt كي يصل كل عميل إلى بياناته فقط.',
      'وسوم Open Graph تُولَّد على الخادم لتظهر كل وحدة بمعاينة غنية عند مشاركتها، ورفع صور التقدّم اليومي عبر Multer.',
    ],
  },
  {
    title: 'العابد للأقفال الذكية: متجر الأقفال الذكية',
    role: 'مطوّر الواجهة الأمامية بالاشتراك مع Zak Khattab، ضمن Tricore Web Solutions.',
    team: [
      { name: 'Zak Khattab', role: 'الواجهة الأمامية', url: 'https://www.linkedin.com/in/zak-khattab-a518a9379/' },
    ],
    description: 'موقع الموزّع المعتمد لأقفال Goodum الذكية في مصر، ويضم أقفال المنازل وأنظمة دخول الفنادق والخزائن، مع طلبات عروض أسعار تصل مباشرة إلى فريق المبيعات.',
    highlights: [
      'جمع تفاصيل المشروع من صاحب العمل وتحديد متطلباته بالاشتراك مع Zak.',
      'كتالوج منتجات متعدد الفئات للأقفال المنزلية وأنظمة RFID للفنادق والخزائن التجارية.',
      'طلبات عروض الأسعار عبر واتساب والبريد الإلكتروني تصل إلى فريق المبيعات مباشرة.',
      'تصميم متجاوب وملفات محسّنة، والموقع منشور ويعمل فعليًا.',
    ],
  },
  {
    title: 'PICS Egypt: كتالوج المنتجات الصناعية',
    team: [
      { name: 'Ahmed Esmat', role: 'تصميم UI/UX', url: 'https://www.linkedin.com/in/ahmedesmat8/' },
      { name: 'Zak Khattab', role: 'الواجهة الأمامية', url: 'https://www.linkedin.com/in/zak-khattab-a518a9379/' },
    ],
    role: 'مطوّر الواجهة الأمامية بالاشتراك مع Zak Khattab، ضمن فريق من ثلاثة.',
    description: 'تحويل كتالوج المنتجات الصناعية لشركة PICS Egypt إلى موقع تفاعلي، بمقدمة ثلاثية الأبعاد مخصّصة وتحميل سريع على الهاتف.',
    highlights: [
      'جمع تفاصيل المشروع من صاحب العمل وتحديد متطلباته بالاشتراك مع Zak.',
      'كتالوج تفاعلي وشرائح عرض مخصّصة وانتقالات بين الصفحات مبنية بـ React و Framer Motion.',
      'حركة CSS ثلاثية الأبعاد مخصّصة لتجربة الافتتاح.',
      'فهرسة لمحركات البحث ووسوم Open Graph وبيانات منظّمة لتظهر المنتجات جيدًا في البحث وعند المشاركة.',
    ],
  },
];
export const projects = en.projects.map((p, i) => ({ ...p, ...projectsAr[i] }));

export const ui = {
  hero: {
    badge: 'متاح لمشاريع جديدة',
    badgeAria: 'تواصل عبر واتساب: متاح لمشاريع جديدة',
    hello: 'مرحبًا، أنا',
    viewWork: 'شاهد أعمالي',
    contactMe: 'تواصل معي',
    resume: 'السيرة الذاتية',
  },
  about: {
    eyebrow: 'نبذة عني',
    title: 'من الفكرة إلى الإطلاق',
    highlight: 'الإطلاق',
    leadStart: 'أنا يوسف، طالب علوم حاسب في السنة النهائية و',
    education: { label: 'التعليم', degree: 'بكالوريوس علوم الحاسب', school: 'أكاديمية أخبار اليوم', period: '2023 – 2027', status: 'السنة النهائية' },
    languages: { label: 'اللغات', items: [['العربية', 'اللغة الأم'], ['الإنجليزية', 'B1'], ['الألمانية', 'A1']] },
    leadHighlight: 'مطوّر واجهات خلفية أبني أنظمة ويب لعملاء حقيقيين.',
    paragraphs: [
      'أعمل مطوّر Backend في Tricore Web Solutions، حيث بنيت الواجهة الخلفية الكاملة لموقع الزخرف بـ Node.js و Express، وأبني واجهات React حين يحتاج المشروع إلى ذلك. وتدرّبت أيضًا مطوّرًا لـ Odoo في شركة Integration Technology، حيث بنيت وحدات مخصّصة وسير عمل للشركات باستخدام Python و PostgreSQL.',
      'إلى جانب دراستي، درّست أساسيات Python لزملائي الطلاب في الأكاديمية. وأتممت أيضًا برنامج الذكاء الاصطناعي التوليدي من NVIDIA DLI في ITI، وأستخدم n8n لأتمتة المهام اليومية.',
    ],
  },
  experience: { eyebrow: 'الخبرات', title: 'العمل والتطوّع', highlight: 'والتطوّع', current: 'حاليًا', work: 'العمل', volunteer: 'التطوّع' },
  skills: {
    eyebrow: 'التركيز التقني',
    title: 'أدواتي التقنية',
    highlight: 'التقنية',
    subtitle: 'التقنيات والأدوات التي استخدمتها في المشاريع المعروضة هنا.',
    filterAria: 'تصفية المهارات',
  },
  projects: {
    eyebrow: 'أعمالي',
    title: 'مشاريع مختارة',
    highlight: 'مختارة',
    subtitle: 'مشاريع حقيقية لعملاء، تعمل فعليًا الآن.',
    team: 'بالتعاون مع',
    liveDemo: 'زيارة الموقع',
    caseStudy: 'كيف يعمل',
    code: 'الكود',
    linkedinPost: 'منشور لينكدإن',
    videoFailed: 'لا يمكن تشغيل هذا الفيديو هنا.',
    videoAria: (title) => `${title}: جولة بالفيديو`,
    launchPost: (title) => `منشور إطلاق ${title} على لينكدإن`,
  },
  events: {
    eyebrow: 'المجتمع التقني',
    title: 'ما وراء الكود',
    highlight: 'الكود',
    subtitle: 'فعاليات شاركت في تنظيمها وأشخاص درّبتهم.',
    linkedinPost: 'منشور لينكدإن',
    kinds: { work: 'عمل', volunteer: 'تطوّع' },
    recent: 'حديثًا',
    groups: { work: 'العمل مدرّبًا', volunteer: 'التطوّع' },
    viewPhoto: (title) => `عرض الصورة: ${title}`,
  },
  certs: {
    eyebrow: 'الشهادات',
    title: 'تعلّم مستمر',
    highlight: 'مستمر',
    subtitle: 'دورات وشهادات صقلت مهاراتي.',
    imageTab: 'صورة الشهادة',
    embedTab: 'منشور لينكدإن',
    viewFull: 'عرض بالحجم الكامل',
    viewCert: 'عرض الشهادة',
    verify: 'التحقق من الشهادة',
    linkedinPost: 'منشور لينكدإن',
    open: (name) => `فتح ${name}`,
    viewAria: (title) => `عرض شهادة ${title}`,
    postTitle: (title) => `منشور لينكدإن عن ${title}`,
  },
  contact: {
    eyebrow: 'تواصل',
    title: 'لنتواصل معًا',
    highlight: 'معًا',
    subtitle: 'أرسل رسالة بشأن مشروع أو فرصة عمل في تطوير الواجهات الخلفية.',
    linkedin: 'لينكدإن',
    email: 'البريد الإلكتروني',
    whatsapp: 'واتساب',
    whatsappText: 'تحدّث معي عبر واتساب',
    resume: 'السيرة الذاتية',
    resumeText: 'تنزيل سيرتي الذاتية (PDF)',
    location: 'الموقع والعمل',
    fields: { name: 'اسمك', email: 'بريدك الإلكتروني', message: 'حدّثني عن مشروعك' },
    send: 'إرسال الرسالة',
    sending: 'جارٍ الإرسال…',
    sent: 'شكرًا لك! وصلتني رسالتك وسأردّ عليك قريبًا.',
    failed: 'تعذّر إرسال الرسالة.',
    unavailable: 'خدمة التواصل غير متاحة حاليًا. يُرجى المحاولة مرة أخرى أو التواصل عبر لينكدإن.',
  },
  footer: {
    talk: 'لنتحدّث',
    talkAria: 'راسلني عبر واتساب',
    rights: 'جميع الحقوق محفوظة.',
  },
  nav: {
    main: 'القائمة الرئيسية',
    contact: 'تواصل',
    close: 'إغلاق القائمة',
    open: 'فتح القائمة',
    portrait: 'عرض صورة يوسف',
    toLight: 'التبديل إلى الوضع الفاتح',
    toDark: 'التبديل إلى الوضع الداكن',
    language: 'EN',
    languageAria: 'Switch to English',
    backToTop: 'العودة إلى الأعلى',
  },
  tabs: { home: 'الرئيسية', about: 'عنّي', work: 'أعمالي', contact: 'تواصل', dark: 'داكن', light: 'فاتح', language: 'اللغة', nav: 'الأقسام' },
  lightbox: {
    zoomIn: 'تكبير',
    zoomOut: 'تصغير',
    full: 'ملء الشاشة',
    exitFull: 'الخروج من ملء الشاشة',
    openTab: 'فتح الصورة في علامة تبويب جديدة',
    close: 'إغلاق',
    closeTitle: 'إغلاق (Esc)',
    prev: 'الصورة السابقة',
    prevTitle: 'السابق',
    next: 'الصورة التالية',
    nextTitle: 'التالي',
    hintZoomed: 'اسحب للتنقل · انقر للتصغير',
    hintMany: 'انقر للتكبير · استخدم الأسهم أو اسحب للتبديل · Esc للإغلاق',
    hintOne: 'انقر على الصورة للتكبير · Esc أو انقر خارجها للإغلاق',
  },
};
