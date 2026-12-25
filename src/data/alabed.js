// Text of the Al Abed page. Facts come from the project card and the public site.
export const alabed = {
  en: {
    eyebrow: 'Frontend project',
    title: 'Al Abed Digital Lock',
    lead: 'The website of Egypt’s authorized Goodum smart lock distributor. Hotels and homeowners find the right lock and ask for a price over WhatsApp. I built the frontend together with Zak Khattab.',
    facts: [
      ['My role', 'Frontend developer'],
      ['With', 'Tricore Web Solutions'],
      ['Languages', 'Arabic and English'],
      ['Status', 'Live'],
    ],
    shotAlt: 'Al Abed Digital Lock home page',
    needTitle: 'What a visitor does',
    needs: [
      ['Narrow it down', 'Pick a category, then filter by lock type, place, and way of unlocking.'],
      ['Check the model', 'Each product page shows the finishes, how the lock opens, and where it fits.'],
      ['Ask for a price', 'Add models to a quote list and send it to the sales team.'],
    ],
    maps: [
      {
        title: 'How a quote request travels',
        text: 'Prices depend on the model and quantity, so the site has no checkout. A quote list takes its place.',
        sources: ['Shop and filters', 'Product search', 'Product pages'],
        hub: ['Quote list', 'Instead of a shopping cart'],
        hubParts: ['Holds several models', 'Works across categories', 'Sent in one message'],
        targets: [['chat', 'Sales team on WhatsApp']],
      },
    ],
    builtTitle: 'What we built',
    built: [
      ['Requirements first', 'Zak and I collected the details from the business owner and turned them into the project’s requirements.'],
      ['A catalog with filters', 'Smart locks, safes, power savers, doorbells, and accessories share one shop page, with a live count of matching products.'],
      ['Product pages', 'Each model has its own page with a choice of finish, its unlock methods, and related products.'],
      ['Two languages', 'The site runs in Arabic, right to left, and in English, left to right.'],
      ['Phone and desktop', 'Layouts adapt to the screen, and images are optimized to load quickly.'],
    ],
    screens: [
      { image: '/projects/alabed-shop.webp', alt: 'Shop page with categories, filters, and three hotel locks', caption: 'The shop, with categories, filters, and search' },
      { image: '/projects/alabed-product.webp', alt: 'Product page of the GM6S Pro lock with its unlock methods', caption: 'A product page with its unlock methods' },
    ],
    screensNote: 'Zak and I shared the frontend work and the meetings with the business owner.',
    ctaTitle: 'Need a catalog like this?',
  },
  ar: {
    eyebrow: 'مشروع Frontend',
    title: 'العابد للأقفال الذكية',
    lead: 'موقع الموزّع المعتمد لأقفال Goodum الذكية في مصر. تجد فيه الفنادق وأصحاب المنازل القفل المناسب وتطلب سعره عبر واتساب. بنيتُ الواجهة الأمامية بالاشتراك مع Zak Khattab.',
    facts: [
      ['دوري', 'مطوّر Frontend'],
      ['مع', 'Tricore Web Solutions'],
      ['اللغات', 'العربية والإنجليزية'],
      ['الحالة', 'يعمل الآن'],
    ],
    shotAlt: 'الصفحة الرئيسية لموقع العابد للأقفال الذكية',
    needTitle: 'ماذا يفعل الزائر',
    needs: [
      ['يحدّد ما يناسبه', 'يختار الفئة، ثم يصفّي حسب نوع القفل والمكان وطريقة الفتح.'],
      ['يراجع الموديل', 'تعرض صفحة كل منتج ألوانه وطرق فتحه والأماكن التي تناسبه.'],
      ['يطلب السعر', 'يضيف الموديلات إلى قائمة عرض السعر ويرسلها إلى فريق المبيعات.'],
    ],
    maps: [
      {
        title: 'كيف يصل طلب عرض السعر',
        text: 'يختلف السعر حسب الموديل والكمية، لذلك لا يوجد دفع على الموقع، وتحلّ قائمة عرض السعر محلّه.',
        sources: ['المتجر والتصفية', 'البحث عن المنتجات', 'صفحات المنتجات'],
        hub: ['قائمة عرض السعر', 'بدلًا من سلة الشراء'],
        hubParts: ['تجمع أكثر من موديل', 'تشمل كل الفئات', 'تُرسل في رسالة واحدة'],
        targets: [['chat', 'فريق المبيعات على واتساب']],
      },
    ],
    builtTitle: 'ما الذي بنيناه',
    built: [
      ['المتطلبات أولًا', 'جمعتُ مع Zak التفاصيل من صاحب العمل، وحوّلناها إلى متطلبات المشروع.'],
      ['كتالوج مع تصفية', 'تجتمع الأقفال الذكية والخزائن وموفّرات الطاقة وأجراس الغرف والملحقات في صفحة متجر واحدة، مع عدد المنتجات المطابقة.'],
      ['صفحات المنتجات', 'لكل موديل صفحة فيها اختيار اللون وطرق الفتح ومنتجات مشابهة.'],
      ['لغتان', 'يعمل الموقع بالعربية من اليمين إلى اليسار، وبالإنجليزية من اليسار إلى اليمين.'],
      ['الهاتف والحاسوب', 'يتكيّف التصميم مع حجم الشاشة، والصور محسّنة لتُحمّل بسرعة.'],
    ],
    screens: [
      { image: '/projects/alabed-shop.webp', alt: 'صفحة المتجر وفيها الفئات والتصفية وثلاثة أقفال فندقية', caption: 'المتجر مع الفئات والتصفية والبحث' },
      { image: '/projects/alabed-product.webp', alt: 'صفحة قفل GM6S Pro وفيها طرق الفتح', caption: 'صفحة منتج مع طرق فتحه' },
    ],
    screensNote: 'تقاسمتُ مع Zak العمل على الواجهة الأمامية والاجتماعات مع صاحب العمل.',
    ctaTitle: 'تحتاج إلى كتالوج مثل هذا؟',
  },
};
