// Text of the PICS page. Facts come from the project card and the public site.
export const pics = {
  en: {
    eyebrow: 'Frontend project',
    title: 'PICS Egypt',
    lead: 'An industrial product catalog turned into an interactive website, opening with a custom 3D intro. I built the frontend together with Zak Khattab, on a UI/UX design by Ahmed Esmat.',
    facts: [
      ['My role', 'Frontend developer'],
      ['Team', 'Three people'],
      ['Built with', 'React, Framer Motion'],
      ['Status', 'Live'],
    ],
    shotAlt: 'PICS Egypt home page',
    needTitle: 'What a visitor does',
    needs: [
      ['Arrive', 'A short 3D intro sets the industrial theme while the site loads.'],
      ['Find', 'Products are grouped by category, and each list opens in place.'],
      ['Get in touch', 'A contact button waits in the top bar of the page.'],
    ],
    maps: [
      {
        title: 'How the catalog is organized',
        text: 'PICS represents four manufacturers with long product lists. Six categories bring them into one catalog.',
        sources: ['Honeywell', 'IMI Critical Engineering', 'Isoil Impianti', 'SOR'],
        hub: ['Product catalog', 'Six categories'],
        hubParts: ['Tank gauging and terminals', 'Gas measurement', 'Process instrumentation', 'Control and safety systems', 'Valves and flow control', 'Liquid metering'],
        targets: [['mail', 'Contact PICS']],
      },
    ],
    builtTitle: 'What we built',
    built: [
      ['Requirements first', 'Zak and I collected the details from the business owner and turned them into the project’s requirements.'],
      ['A 3D opening', 'The intro is custom CSS 3D animation, made for this site.'],
      ['Lists that open in place', 'Product groups expand on the page and split into short pages, so long lists stay readable.'],
      ['Movement between pages', 'Page transitions and custom sliders are built with React and Framer Motion.'],
      ['Search and sharing', 'Open Graph tags and structured data describe the company to search engines and link previews.'],
    ],
    screens: [
      { image: '/projects/pics-products.webp', alt: 'Products page headed “Parts & systems, engineered for every stage of the plant”', caption: 'The products page' },
      { image: '/projects/pics-list.webp', alt: 'A product group with five expandable rows beside a photo of pressure regulators', caption: 'A product group that opens in place' },
    ],
    screensNote: 'Ahmed designed the interface. Zak and I shared the frontend work and the meetings with the business owner.',
    ctaTitle: 'Have a catalog to bring online?',
  },
  ar: {
    eyebrow: 'مشروع Frontend',
    title: 'PICS Egypt',
    lead: 'كتالوج منتجات صناعية تحوّل إلى موقع تفاعلي يبدأ بمقدمة ثلاثية الأبعاد. بنيتُ الواجهة الأمامية بالاشتراك مع Zak Khattab، على تصميم UI/UX من Ahmed Esmat.',
    facts: [
      ['دوري', 'مطوّر Frontend'],
      ['الفريق', 'ثلاثة أشخاص'],
      ['التقنيات', 'React و Framer Motion'],
      ['الحالة', 'يعمل الآن'],
    ],
    shotAlt: 'الصفحة الرئيسية لموقع PICS Egypt',
    needTitle: 'ماذا يفعل الزائر',
    needs: [
      ['يصل', 'تقدّم مقدمة قصيرة ثلاثية الأبعاد الطابع الصناعي للموقع أثناء التحميل.'],
      ['يجد المنتج', 'المنتجات مجمّعة حسب الفئة، وتُفتح كل قائمة في مكانها.'],
      ['يتواصل', 'يجد زر التواصل في الشريط العلوي للصفحة.'],
    ],
    maps: [
      {
        title: 'كيف نُظّم الكتالوج',
        text: 'تمثّل PICS أربع شركات مصنّعة لها قوائم منتجات طويلة، وتجمعها ست فئات في كتالوج واحد.',
        sources: ['Honeywell', 'IMI Critical Engineering', 'Isoil Impianti', 'SOR'],
        hub: ['كتالوج المنتجات', 'ست فئات'],
        hubParts: ['قياس الخزانات والمحطات', 'قياس الغاز', 'أجهزة قياس العمليات', 'أنظمة التحكم والسلامة', 'الصمامات والتحكم في التدفق', 'قياس السوائل'],
        targets: [['mail', 'التواصل مع PICS']],
      },
    ],
    builtTitle: 'ما الذي بنيناه',
    built: [
      ['المتطلبات أولًا', 'جمعتُ مع Zak التفاصيل من صاحب العمل، وحوّلناها إلى متطلبات المشروع.'],
      ['افتتاحية ثلاثية الأبعاد', 'المقدمة حركة CSS ثلاثية الأبعاد صُمّمت خصيصًا لهذا الموقع.'],
      ['قوائم تُفتح في مكانها', 'تتوسّع مجموعات المنتجات داخل الصفحة وتنقسم إلى صفحات قصيرة، فتبقى القوائم الطويلة سهلة القراءة.'],
      ['الحركة بين الصفحات', 'الانتقالات وشرائح العرض المخصّصة مبنية بـ React و Framer Motion.'],
      ['البحث والمشاركة', 'تعرّف وسوم Open Graph والبيانات المنظّمة محركات البحث ومعاينات الروابط بالشركة.'],
    ],
    screens: [
      { image: '/projects/pics-products.webp', alt: 'صفحة المنتجات في موقع PICS Egypt', caption: 'صفحة المنتجات' },
      { image: '/projects/pics-list.webp', alt: 'مجموعة منتجات من خمسة صفوف قابلة للفتح بجانب صورة لمنظّمات الضغط', caption: 'مجموعة منتجات تُفتح في مكانها' },
    ],
    screensNote: 'صمّم Ahmed الواجهة، وتقاسمتُ مع Zak العمل على الواجهة الأمامية والاجتماعات مع صاحب العمل.',
    ctaTitle: 'لديك كتالوج تريد نقله إلى الويب؟',
  },
};
