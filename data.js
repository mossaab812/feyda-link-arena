/* =====================================================
   FeydaLink — Données localisées (FR / EN / AR)
   ===================================================== */

const CATEGORIES = {
  emballage: { fr: 'Emballage', en: 'Packaging', ar: 'التغليف' },
  livraison: { fr: 'Livraison', en: 'Delivery', ar: 'التوصيل' },
  impression: { fr: 'Impression', en: 'Printing', ar: 'الطباعة' },
  it: { fr: 'IT & Matériel', en: 'IT & Equipment', ar: 'IT والعتاد' },
  textile: { fr: 'Textile', en: 'Textile', ar: 'النسيج' },
  marketing: { fr: 'Marketing Digital', en: 'Digital Marketing', ar: 'التسويق الرقمي' },
  design: { fr: 'Design UI/UX', en: 'UI/UX Design', ar: 'التصميم UI/UX' },
  dev: { fr: 'Développement Web', en: 'Web Development', ar: 'تطوير الويب' },
  contenu: { fr: 'Contenu & Vidéo', en: 'Content & Video', ar: 'المحتوى والفيديو' },
};

const LEVELS = {
  debutant: { fr: 'Débutant', en: 'Beginner', ar: 'مبتدئ' },
  intermediaire: { fr: 'Intermédiaire', en: 'Intermediate', ar: 'متوسط' },
  confirme: { fr: 'Confirmé', en: 'Confirmed', ar: 'مؤكد' },
  junior: { fr: 'Junior accepté', en: 'Junior accepted', ar: 'مبتدئ مقبول' },
  tous: { fr: 'Tous niveaux', en: 'All levels', ar: 'كل المستويات' },
  debutant_pro: { fr: 'Débutant → Pro', en: 'Beginner → Pro', ar: 'مبتدئ ← محترف' },
};

const ROLES = {
  entreprise: {
    name: 'Atlas Bio Cosmétiques',
    user: { fr: 'Mossaab K. — Fondateur', en: 'Mossaab K. — Founder', ar: 'Mossaab K. — المؤسس' },
    badge: { fr: 'CNRC Vérifié · 16/00-284192B24', en: 'CNRC Verified · 16/00-284192B24', ar: 'موثّق CNRC · 16/00-284192B24' },
    kpis: [
      { label: { fr: 'Mises en relation actives', en: 'Active connections', ar: 'اتصالات نشطة' }, value: '4', sub: { fr: '2 fournisseurs · 2 freelances', en: '2 suppliers · 2 freelancers', ar: '2 مورّدين · 2 مستقلين' }, highlight: true },
      { label: { fr: 'Devis fournisseurs reçus', en: 'Supplier quotes received', ar: 'عروض أسعار مستلمة' }, value: '7', sub: { fr: 'Délai moyen : 14h (démo)', en: 'Avg. delay: 14h (demo)', ar: 'متوسط الأجل: 14 ساعة (عرض)' } },
      { label: { fr: 'Candidatures missions', en: 'Mission applications', ar: 'ترشحات المهام' }, value: '19', sub: { fr: 'Profils testés & filtrés', en: 'Tested & filtered profiles', ar: 'ملفات مختبرة ومصفّاة' } },
      { label: { fr: 'Offre active', en: 'Active plan', ar: 'الباقة النشطة' }, value: { fr: 'Essai', en: 'Trial', ar: 'تجريبي' }, sub: { fr: 'Starter B2B · Phase 1', en: 'Starter B2B · Phase 1', ar: 'Starter B2B · المرحلة 1' } },
    ],
    quickAction: { label: { fr: 'Demander un devis fournisseur', en: 'Request a supplier quote', ar: 'اطلب عرض سعر من مورّد' }, tab: 'suppliers' },
  },
  freelance: {
    name: 'Yasmine Benali',
    user: { fr: 'Media Buyer & Stratégie CRO', en: 'Media Buyer & CRO Strategy', ar: 'مشتري إعلانات واستراتيجية CRO' },
    badge: { fr: 'Auto-Entrepreneur · Vérifié', en: 'Auto-Entrepreneur · Verified', ar: 'مقاول ذاتي · موثّق' },
    kpis: [
      { label: { fr: 'Statut offre lancement', en: 'Launch offer status', ar: 'حالة عرض الإطلاق' }, value: { fr: '3 Mois', en: '3 Months', ar: '3 أشهر' }, sub: { fr: 'Accès Pro offert (BMC)', en: 'Pro access free (BMC)', ar: 'وصول Pro مجاني (BMC)' }, highlight: true },
      { label: { fr: 'Missions réalisées', en: 'Completed missions', ar: 'مهام منجزة' }, value: '6', sub: { fr: 'Ajoutées au portfolio vérifié', en: 'Added to verified portfolio', ar: 'أُضيفت إلى المعرض الموثّق' } },
      { label: { fr: 'Complétion du profil', en: 'Profile completion', ar: 'اكتمال الملف' }, value: '88%', sub: { fr: 'Micro-KPI d’activation', en: 'Activation micro-KPI', ar: 'مؤشر تفعيل Micro' } },
      { label: { fr: 'Score test compétences', en: 'Skills test score', ar: 'نتيجة اختبار المهارات' }, value: '—', sub: { fr: 'Passez le quiz Academy', en: 'Take the Academy quiz', ar: 'اجتز اختبار Academy' } },
    ],
    quickAction: { label: { fr: 'Explorer les missions ouvertes', en: 'Browse open missions', ar: 'تصفح المهام المفتوحة' }, tab: 'missions' },
  },
  fournisseur: {
    name: 'Maghreb Pack Solutions',
    user: { fr: 'Karim H. — Dir. Commercial', en: 'Karim H. — Sales Director', ar: 'Karim H. — مدير تجاري' },
    badge: { fr: 'CNRC + NIF Vérifiés · Alger', en: 'CNRC + NIF Verified · Algiers', ar: 'موثّق CNRC + NIF · الجزائر' },
    kpis: [
      { label: { fr: 'Demandes de devis / mois', en: 'Quote requests / month', ar: 'طلبات عروض / شهر' }, value: '14', sub: { fr: '+28% profil vérifié (démo)', en: '+28% verified profile (demo)', ar: '+28% ملف موثّق (عرض)' }, highlight: true },
      { label: { fr: 'Note clients B2B', en: 'B2B client rating', ar: 'تقييم الزبائن B2B' }, value: '4.8/5', sub: { fr: 'Basée sur 12 livraisons', en: 'Based on 12 deliveries', ar: 'بناءً على 12 عملية توصيل' } },
      { label: { fr: 'Vues fiche catalogue', en: 'Catalog views', ar: 'مشاهدات الكتالوج' }, value: '312', sub: { fr: 'Intent : Emballage e-com', en: 'Intent: E-com packaging', ar: 'النية: تغليف التجارة الإلكترونية' } },
      { label: { fr: 'Formule active', en: 'Active plan', ar: 'الباقة النشطة' }, value: 'Pro B2B', sub: { fr: '7 900 DZD/mois (indicatif)', en: '7,900 DZD/month (indicative)', ar: '7 900 دج/شهر (استرشادي)' } },
    ],
    quickAction: { label: { fr: 'Répondre aux messages B2B', en: 'Reply to B2B messages', ar: 'ردّ على رسائل B2B' }, tab: 'messages' },
  },
  formateur: {
    name: 'DZ Digital Lab',
    user: { fr: 'Dr. Amine S. — Formateur', en: 'Dr. Amine S. — Trainer', ar: 'Dr. Amine S. — مكوّن' },
    badge: { fr: 'Organisme partenaire agréé', en: 'Approved partner organization', ar: 'هيئة شريكة معتمدة' },
    kpis: [
      { label: { fr: 'Apprenants orientés', en: 'Learners guided', ar: 'متعلمون موجّهون' }, value: '26', sub: { fr: 'Via diagnostic compétences', en: 'Via skills diagnostic', ar: 'عبر تشخيص المهارات' }, highlight: true },
      { label: { fr: 'Programmes actifs', en: 'Active programs', ar: 'برامج نشطة' }, value: '3', sub: { fr: 'Marketing · Data · E-com', en: 'Marketing · Data · E-com', ar: 'تسويق · بيانات · تجارة إلكترونية' } },
      { label: { fr: 'Taux de complétion', en: 'Completion rate', ar: 'معدل الإكمال' }, value: '82%', sub: { fr: 'Sessions hybrides Alger', en: 'Hybrid sessions Algiers', ar: 'جلسات هجينة الجزائر' } },
      { label: { fr: 'Statut partenariat', en: 'Partnership status', ar: 'حالة الشراكة' }, value: { fr: 'Actif', en: 'Active', ar: 'نشطة' }, sub: { fr: 'Convention Phase 1', en: 'Phase 1 agreement', ar: 'اتفاقية المرحلة 1' } },
    ],
    quickAction: { label: { fr: 'Voir le catalogue Academy', en: 'View the Academy catalog', ar: 'عرض كتالوج Academy' }, tab: 'academy' },
  },
};

const SUPPLIERS = [
  {
    id: 'sup-1', name: 'Maghreb Pack Solutions', initials: 'MP', category: 'emballage', wilaya: 'Alger',
    rc: '16/00-441029B21', verified: true, rating: 4.8, reviews: 12, moq: '200 unités', delay: '48–72h',
    priceRange: '45 – 190 DZD / boîte*',
    desc: {
      fr: 'Cartons kraft renforcés, boîtes e-commerce personnalisées 1 à 4 couleurs et rubans de sécurité pour marques locales.',
      en: 'Reinforced kraft boxes, custom e-commerce boxes (1–4 colors) and security tape for local brands.',
      ar: 'علب كرافت مقوّاة، علب تجارة إلكترونية مخصصة من 1 إلى 4 ألوان وأشرطة أمان للعلامات المحلية.',
    },
    tags: [
      { fr: 'Kraft sur-mesure', en: 'Custom kraft', ar: 'كرافت مخصص' },
      { fr: 'E-commerce', en: 'E-commerce', ar: 'تجارة إلكترونية' },
      { fr: 'Facture NIF', en: 'NIF invoice', ar: 'فاتورة NIF' },
    ],
  },
  {
    id: 'sup-2', name: 'SwiftWilaya Express', initials: 'SW', category: 'livraison', wilaya: 'Alger',
    rc: '16/00-883210B22', verified: true, rating: 4.6, reviews: 27, moq: '10 colis / sem.', delay: '24–72h (58 wilayas)',
    priceRange: '400 – 950 DZD / colis*',
    desc: {
      fr: 'Réseau stop-desk et domicile couvrant 58 wilayas, suivi API, encaissement COD et versements hebdomadaires BaridiMob/virement.',
      en: 'Stop-desk and home delivery network covering 58 wilayas, API tracking, COD collection and weekly BaridiMob/transfer payouts.',
      ar: 'شبكة توصيل للمكاتب والمنازل تغطي 58 ولاية، تتبع عبر API، تحصيل عند الاستلام وتحويلات أسبوعية BaridiMob/تحويل بنكي.',
    },
    tags: [
      { fr: '58 Wilayas', en: '58 Wilayas', ar: '58 ولاية' },
      { fr: 'COD', en: 'COD', ar: 'COD' },
      { fr: 'Intégration API', en: 'API integration', ar: 'ربط API' },
    ],
  },
  {
    id: 'sup-3', name: 'Oran Print Studio', initials: 'OP', category: 'impression', wilaya: 'Oran',
    rc: '31/00-192844B20', verified: true, rating: 4.9, reviews: 15, moq: '100 exemplaires', delay: '3–5 jours',
    priceRange: 'Sur devis DZD*',
    desc: {
      fr: 'Étiquettes cosmétiques waterproof, stickers découpés, flyers, cartes de visite vernis sélectif et PLV salons.',
      en: 'Waterproof cosmetic labels, die-cut stickers, flyers, spot-UV business cards and retail displays.',
      ar: 'ملصقات مستحضرات تجميل مقاومة للماء، ملصقات مقصوصة، منشورات، بطاقات أعمال بلمسة UV وحوامل عرض للصالونات.',
    },
    tags: [
      { fr: 'Étiquettes Bio', en: 'Bio labels', ar: 'ملصقات Bio' },
      { fr: 'Offset', en: 'Offset', ar: 'Offset' },
      { fr: 'Livraison nationale', en: 'Nationwide delivery', ar: 'توصيل وطني' },
    ],
  },
  {
    id: 'sup-4', name: 'Mitidja Agro Condit', initials: 'MA', category: 'emballage', wilaya: 'Blida',
    rc: '09/00-512008B19', verified: true, rating: 4.5, reviews: 9, moq: '500 flacons', delay: '4 jours',
    priceRange: '60 – 240 DZD / unité*',
    desc: {
      fr: 'Flacons en verre ambré, bocaux hermétiques alimentaires et sachets doypack zip pour startups agro & cosmétique.',
      en: 'Amber glass bottles, airtight food jars and zip doypack pouches for agri & cosmetics startups.',
      ar: 'قارورات زجاجية كهرمانية، برطمانات محكمة للمواد الغذائية وأكياس doypack بسحّاب للشركات الناشئة الفلاحية والتجميلية.',
    },
    tags: [
      { fr: 'Verre ambré', en: 'Amber glass', ar: 'زجاج كهرماني' },
      { fr: 'Doypack', en: 'Doypack', ar: 'Doypack' },
      { fr: 'Norme alimentaire', en: 'Food standard', ar: 'معيار غذائي' },
    ],
  },
  {
    id: 'sup-5', name: 'Cirta Cloud & IT', initials: 'CC', category: 'it', wilaya: 'Constantine',
    rc: '25/00-709412B23', verified: false, rating: 4.4, reviews: 5, moq: '1 poste', delay: '72h',
    priceRange: 'Dès 12 000 DZD*',
    desc: {
      fr: 'Équipement caisses TPE, lecteurs codes-barres, imprimantes thermiques étiquettes livraison et maintenance PME.',
      en: 'POS terminals, barcode scanners, thermal label printers for delivery and SME maintenance.',
      ar: 'عتاد صناديق TPE، قارئات رموز شريطية، طابعات حرارية لملصقات التوصيل وصيانة الشركات الصغيرة والمتوسطة.',
    },
    tags: [
      { fr: 'Imprimante thermique', en: 'Thermal printer', ar: 'طابعة حرارية' },
      { fr: 'SAV DZ', en: 'DZ support', ar: 'دعم جزائري' },
      { fr: 'Devis rapide', en: 'Fast quote', ar: 'عرض سريع' },
    ],
  },
  {
    id: 'sup-6', name: 'Kabylie Textile Pro', initials: 'KT', category: 'textile', wilaya: 'Béjaïa',
    rc: '06/00-334901B21', verified: true, rating: 4.7, reviews: 11, moq: '50 pièces', delay: '7–10 jours',
    priceRange: '950 – 2 800 DZD / pièce*',
    desc: {
      fr: 'Atelier de confection et broderie pour marques streetwear algériennes, tote bags événementiels et tenues d’équipe.',
      en: 'Sewing and embroidery workshop for Algerian streetwear brands, event tote bags and team uniforms.',
      ar: 'ورشة خياطة وتطريز للعلامات الجزائرية للملابس العصرية، أكياس قماش للفعاليات وبدلات فرق.',
    },
    tags: [
      { fr: 'Broderie', en: 'Embroidery', ar: 'تطريز' },
      { fr: 'Tote bags', en: 'Tote bags', ar: 'أكياس قماش' },
      { fr: 'Petite série', en: 'Small batch', ar: 'دفعات صغيرة' },
    ],
  },
];

const MISSIONS = [
  {
    id: 'mis-1', company: 'Atlas Bio Cosmétiques', wilaya: 'Alger (Remote)', category: 'marketing',
    budget: '35 000 DZD', duration: '10 jours', level: 'intermediaire', verified: true,
    title: {
      fr: 'Setup GA4, Pixel Meta & Plan de marquage e-commerce',
      en: 'GA4, Meta Pixel & E-commerce Tagging Plan Setup',
      ar: 'إعداد GA4 وPixel Meta وخطة تتبع التجارة الإلكترونية',
    },
    desc: {
      fr: 'Configurer Google Tag Manager, événements e-commerce GA4 (view_item, add_to_cart, purchase) et suivi conversions Meta sur boutique WooCommerce.',
      en: 'Configure Google Tag Manager, GA4 e-commerce events (view_item, add_to_cart, purchase) and Meta conversion tracking on a WooCommerce store.',
      ar: 'إعداد Google Tag Manager وأحداث GA4 للتجارة الإلكترونية (view_item، add_to_cart، purchase) وتتبع تحويلات Meta على متجر WooCommerce.',
    },
    tags: [
      { fr: 'GA4', en: 'GA4', ar: 'GA4' }, { fr: 'GTM', en: 'GTM', ar: 'GTM' },
      { fr: 'CRO', en: 'CRO', ar: 'CRO' }, { fr: 'Meta Pixel', en: 'Meta Pixel', ar: 'Meta Pixel' },
    ],
  },
  {
    id: 'mis-2', company: 'Natura DZ Lab', wilaya: 'Blida (Remote)', category: 'design',
    budget: '55 000 DZD', duration: '2 semaines', level: 'confirme', verified: true,
    title: {
      fr: 'Identité packaging 4 produits (sérums & crèmes)',
      en: 'Packaging identity for 4 products (serums & creams)',
      ar: 'هوية تغليف لـ4 منتجات (سيروم وكريمات)',
    },
    desc: {
      fr: 'Concevoir les étiquettes prêtes à l’impression (CMJN, fonds perdus) + mockups 3D réalistes pour fiches produits et campagnes Instagram.',
      en: 'Design print-ready labels (CMYK, bleed) + realistic 3D mockups for product pages and Instagram campaigns.',
      ar: 'تصميم ملصقات جاهزة للطباعة (CMYK، هوامش النزيف) + نماذج 3D واقعية لصفحات المنتجات وحملات Instagram.',
    },
    tags: [
      { fr: 'Packaging', en: 'Packaging', ar: 'تغليف' },
      { fr: 'Illustrator', en: 'Illustrator', ar: 'Illustrator' },
      { fr: 'Mockup 3D', en: '3D mockup', ar: 'نموذج 3D' },
    ],
  },
  {
    id: 'mis-3', company: 'SwiftWilaya Express', wilaya: 'Alger (Hybride)', category: 'dev',
    budget: '65 000 DZD', duration: '3 semaines', level: 'confirme', verified: true,
    title: {
      fr: 'Landing page orientée conversion + test A/B Hero',
      en: 'Conversion-focused landing page + Hero A/B test',
      ar: 'صفحة هبوط موجهة للتحويل + اختبار A/B للواجهة',
    },
    desc: {
      fr: 'Développer une page d’acquisition B2B rapide (score Lighthouse >90) avec calculateur de tarifs 58 wilayas et formulaire de capture leads.',
      en: 'Build a fast B2B acquisition page (Lighthouse score >90) with a 58-wilaya pricing calculator and lead capture form.',
      ar: 'تطوير صفحة استقطاب B2B سريعة (نتيجة Lighthouse أكبر من 90) مع حاسبة أسعار لـ58 ولاية ونموذج التقاط فرص.',
    },
    tags: [
      { fr: 'Next.js', en: 'Next.js', ar: 'Next.js' }, { fr: 'Tailwind', en: 'Tailwind', ar: 'Tailwind' },
      { fr: 'SEO', en: 'SEO', ar: 'SEO' }, { fr: 'CRO', en: 'CRO', ar: 'CRO' },
    ],
  },
  {
    id: 'mis-4', company: 'Sétif Home Deco', wilaya: 'Sétif (Remote)', category: 'contenu',
    budget: '24 000 DZD', duration: '12 jours', level: 'junior', verified: true,
    title: {
      fr: 'Montage 8 Reels courts démonstration produit',
      en: 'Editing 8 short product demo Reels',
      ar: 'مونتاج 8 Reels قصيرة لعرض المنتج',
    },
    desc: {
      fr: 'Monter 8 vidéos verticales dynamiques (15–30s) en darija algérienne sous-titrée arabe/français à partir de rushs bruts fournis.',
      en: 'Edit 8 dynamic vertical videos (15–30s) in Algerian Darija with Arabic/French subtitles from raw footage provided.',
      ar: 'مونتاج 8 فيديوهات عمودية ديناميكية (15–30 ثانية) بالدارجة الجزائرية مع ترجمة عربية/فرنسية من لقطات خام مقدّمة.',
    },
    tags: [
      { fr: 'Reels', en: 'Reels', ar: 'Reels' }, { fr: 'TikTok', en: 'TikTok', ar: 'TikTok' },
      { fr: 'Sous-titrage DZ', en: 'DZ subtitles', ar: 'ترجمة DZ' },
    ],
  },
  {
    id: 'mis-5', company: 'Maghreb Pack Solutions', wilaya: 'Alger (Remote)', category: 'marketing',
    budget: '30 000 DZD', duration: '2 semaines', level: 'junior', verified: true,
    title: {
      fr: 'Audit SEO local & 6 articles optimisés B2B',
      en: 'Local SEO audit & 6 optimized B2B articles',
      ar: 'تدقيق SEO محلي و6 مقالات B2B محسّنة',
    },
    desc: {
      fr: 'Cibler les requêtes à forte intention commerciale (ex : « fournisseur carton e-commerce Alger ») et optimiser la fiche Google Business.',
      en: 'Target high commercial-intent queries (e.g. "e-commerce cardboard supplier Algiers") and optimize the Google Business profile.',
      ar: 'استهداف استعلامات ذات نية شرائية قوية (مثال: «مورّد كرتون تجارة إلكترونية الجزائر») وتحسين ملف Google Business.',
    },
    tags: [
      { fr: 'SEO Local', en: 'Local SEO', ar: 'SEO محلي' },
      { fr: 'Search Console', en: 'Search Console', ar: 'Search Console' },
      { fr: 'Rédaction FR', en: 'FR writing', ar: 'تحرير FR' },
    ],
  },
];

const FREELANCES = [
  {
    id: 'fr-1', name: 'Yasmine Benali', initials: 'YB', wilaya: 'Alger',
    title: { fr: 'Spécialiste Marketing Digital & GA4', en: 'Digital Marketing & GA4 Specialist', ar: 'أخصائية تسويق رقمي وGA4' },
    status: { fr: 'Auto-Entrepreneur', en: 'Auto-Entrepreneur', ar: 'مقاول ذاتي' },
    score: { fr: '92% · Test CRO validé', en: '92% · CRO test passed', ar: '92% · اختبار CRO ناجح' },
    rate: '4 500 DZD / j*', missionsDone: 6,
    skills: ['GA4', 'Meta Ads', 'CRO', 'A/B Testing'],
    portfolio: [
      { title: { fr: 'Refonte funnel boutique skincare DZ', en: 'DZ skincare store funnel redesign', ar: 'إعادة تصميم قمع متجر عناية بالبشرة جزائري' },
        result: { fr: '+34% taux d’ajout au panier (projet test)', en: '+34% add-to-cart rate (test project)', ar: '+34% معدل الإضافة إلى السلة (مشروع تجريبي)' } },
      { title: { fr: 'Plan de marquage GTM — Startup EdTech', en: 'GTM tagging plan — EdTech startup', ar: 'خطة تتبع GTM — شركة EdTech ناشئة' },
        result: { fr: '12 micro/macro événements suivis', en: '12 micro/macro events tracked', ar: '12 حدث Micro/Macro متتبّع' } },
    ],
  },
  {
    id: 'fr-2', name: 'Rami Boudiaf', initials: 'RB', wilaya: 'Oran',
    title: { fr: 'Designer UI/UX & Identité de Marque', en: 'UI/UX Designer & Brand Identity', ar: 'مصمم UI/UX وهوية علامة' },
    status: { fr: 'Auto-Entrepreneur', en: 'Auto-Entrepreneur', ar: 'مقاول ذاتي' },
    score: { fr: '88% · Test UI validé', en: '88% · UI test passed', ar: '88% · اختبار UI ناجح' },
    rate: '5 000 DZD / j*', missionsDone: 9,
    skills: ['Figma', 'Design System', 'Packaging', 'Branding'],
    portfolio: [
      { title: { fr: 'App mobile suivi colis B2B', en: 'B2B parcel tracking mobile app', ar: 'تطبيق جوال لتتبع الطرود B2B' },
        result: { fr: 'Maquette 28 écrans + kit composants', en: '28-screen mockup + component kit', ar: 'نموذج 28 شاشة + مجموعة مكوّنات' } },
      { title: { fr: 'Gamme packaging café artisanal', en: 'Artisan coffee packaging range', ar: 'مجموعة تغليف قهوة حرفية' },
        result: { fr: 'Prêt impression offset 3 références', en: 'Offset print-ready, 3 SKUs', ar: 'جاهز لطباعة Offset، 3 مراجع' } },
    ],
  },
  {
    id: 'fr-3', name: 'Inès Khelifi', initials: 'IK', wilaya: 'Constantine',
    title: { fr: 'Développeuse Full-Stack (React / Node)', en: 'Full-Stack Developer (React / Node)', ar: 'مطوّرة Full-Stack (React / Node)' },
    status: { fr: 'Jeune diplômée M2', en: 'Young M2 graduate', ar: 'خريجة ماستر 2 شابة' },
    score: { fr: '95% · Test Web validé', en: '95% · Web test passed', ar: '95% · اختبار الويب ناجح' },
    rate: '6 000 DZD / j*', missionsDone: 4,
    skills: ['React', 'PostgreSQL', 'API Chargily', 'SEO Tech'],
    portfolio: [
      { title: { fr: 'Intégration paiement Edahabia/CIB', en: 'Edahabia/CIB payment integration', ar: 'دمج الدفع Edahabia/CIB' },
        result: { fr: 'Checkout Chargily Pay V2 en production', en: 'Chargily Pay V2 checkout in production', ar: 'دفع Chargily Pay V2 في الإنتاج' } },
      { title: { fr: 'Tableau de bord stock PME', en: 'SME stock dashboard', ar: 'لوحة مخزون للشركات الصغيرة' },
        result: { fr: 'Temps de reporting divisé par 3', en: 'Reporting time divided by 3', ar: 'وقت التقارير قسّم على 3' } },
    ],
  },
  {
    id: 'fr-4', name: 'Sofiane Merabet', initials: 'SM', wilaya: 'Alger',
    title: { fr: 'Vidéaste UGC & Monteur Social Media', en: 'UGC Videographer & Social Media Editor', ar: 'مصوّر UGC ومونتير سوشيال ميديا' },
    status: { fr: 'Étudiant M1', en: 'M1 student', ar: 'طالب ماستر 1' },
    score: { fr: '80% · Test Contenu', en: '80% · Content test', ar: '80% · اختبار المحتوى' },
    rate: '3 000 DZD / vidéo*', missionsDone: 5,
    skills: ['Premiere Pro', 'CapCut Pro', 'Hooks', 'Darija Copy'],
    portfolio: [
      { title: { fr: 'Série 10 Reels lancement marque textile', en: '10-Reel series for a textile brand launch', ar: 'سلسلة 10 Reels لإطلاق علامة نسيج' },
        result: { fr: 'Taux de rétention 3s optimisé', en: 'Optimized 3s retention rate', ar: 'معدل احتفاظ 3 ثوانٍ محسّن' } },
      { title: { fr: 'Teaser présentation incubateur universitaire', en: 'University incubator presentation teaser', ar: 'إعلان تشويقي لحاضنة جامعية' },
        result: { fr: 'Format 16:9 + 9:16', en: '16:9 + 9:16 formats', ar: 'صيغتان 16:9 و9:16' } },
    ],
  },
];

const COURSES = [
  {
    id: 'crs-1', trainer: 'DZ Digital Lab · Dr. Amine S.', price: '6 500 DZD*', gap: 'analytics',
    title: { fr: 'GA4, Tag Manager & Attribution pour Startups DZ', en: 'GA4, Tag Manager & Attribution for DZ Startups', ar: 'GA4 وTag Manager والإسناد للشركات الناشئة الجزائرية' },
    format: { fr: 'En ligne + Atelier live (8h)', en: 'Online + live workshop (8h)', ar: 'عبر الإنترنت + ورشة حية (8 ساعات)' },
    level: 'intermediaire',
    desc: { fr: 'Mettre en place un plan de marquage propre, suivre les entonnoirs de conversion et bâtir un dashboard Looker Studio.',
      en: 'Set up a clean tagging plan, track conversion funnels and build a Looker Studio dashboard.',
      ar: 'أعدّ خطة تتبع نظيفة، تتبّع أقماع التحويل وابنِ لوحة Looker Studio.' },
  },
  {
    id: 'crs-2', trainer: 'M. Khelil · Consultant Growth', price: '7 900 DZD*', gap: 'cro',
    title: { fr: 'CRO & Tests A/B : Transformer le trafic en clients', en: 'CRO & A/B Testing: Turn traffic into customers', ar: 'CRO واختبارات A/B: حوّل الزيارات إلى زبائن' },
    format: { fr: 'Hybride Alger / Zoom (10h)', en: 'Hybrid Algiers / Zoom (10h)', ar: 'هجين الجزائر / Zoom (10 ساعات)' },
    level: 'intermediaire',
    desc: { fr: 'Auditer une landing page, aligner l’offre sur l’intention utilisateur et concevoir des tests A/B fiables.',
      en: 'Audit a landing page, align the offer with user intent and design reliable A/B tests.',
      ar: 'دقّق صفحة هبوط، واءم العرض مع نية المستخدم وصمّم اختبارات A/B موثوقة.' },
  },
  {
    id: 'crs-3', trainer: 'Nadia B. · Stratège SEO', price: '4 900 DZD*', gap: 'seo',
    title: { fr: 'SEO Local & Acquisition B2B en Algérie', en: 'Local SEO & B2B Acquisition in Algeria', ar: 'SEO المحلي والاستقطاب B2B في الجزائر' },
    format: { fr: 'En ligne (6h)', en: 'Online (6h)', ar: 'عبر الإنترنت (6 ساعات)' },
    level: 'debutant_pro',
    desc: { fr: 'Capter les recherches à forte intention (FR/AR) sur Google Search Console et LinkedIn sans dépendre de la pub.',
      en: 'Capture high-intent searches (FR/AR) on Google Search Console and LinkedIn without relying on ads.',
      ar: 'التقط عمليات البحث ذات النية القوية (FR/AR) على Google Search Console وLinkedIn دون الاعتماد على الإعلانات.' },
  },
  {
    id: 'crs-4', trainer: 'Cabinet Juridique Partenaire', price: 'Gratuit (membres)*', gap: 'strategie',
    title: { fr: 'Lancer son activité avec la carte Auto-Entrepreneur', en: 'Launch your activity with the Auto-Entrepreneur card', ar: 'أطلق نشاطك ببطاقة المقاول الذاتي' },
    format: { fr: 'Webinaire pratique (4h)', en: 'Practical webinar (4h)', ar: 'ندوة عملية (4 ساعات)' },
    level: 'tous',
    desc: { fr: 'Facturation légale, fiscalité IFU, contrat de mission freelance et conformité Loi 18-07 (ANPDP).',
      en: 'Legal invoicing, IFU taxation, freelance mission contracts and Law 18-07 compliance (ANPDP).',
      ar: 'الفوترة القانونية، الضريبة IFU، عقد مهمة مستقل والمطابقة للقانون 18-07 (ANPDP).' },
  },
];

const GAPS = {
  analytics: { fr: 'Analytics & KPIs', en: 'Analytics & KPIs', ar: 'التحليلات والمؤشرات' },
  cro: { fr: 'Acquisition & CRO', en: 'Acquisition & CRO', ar: 'الاستقطاب وCRO' },
  seo: { fr: 'SEO & Intention', en: 'SEO & Intent', ar: 'SEO والنية' },
  strategie: { fr: 'Stratégie Digitale', en: 'Digital Strategy', ar: 'الاستراتيجية الرقمية' },
  design: { fr: 'Design & Branding', en: 'Design & Branding', ar: 'التصميم والهوية' },
  ecom: { fr: 'E-commerce', en: 'E-commerce', ar: 'التجارة الإلكترونية' },
  dev: { fr: 'Développement Web', en: 'Web Development', ar: 'تطوير الويب' },
  contenu: { fr: 'Contenu & Vidéo', en: 'Content & Video', ar: 'المحتوى والفيديو' },
};

const THREADS = [
  {
    id: 0, partner: 'Maghreb Pack Solutions', initials: 'MP',
    role: { fr: 'Fournisseur B2B · CNRC Vérifié', en: 'B2B Supplier · CNRC Verified', ar: 'مورّد B2B · موثّق CNRC' },
    messages: [
      { dir: 'in', time: '10:14', text: { fr: 'Bonjour, nous avons bien reçu votre demande pour 300 boîtes kraft personnalisées (20×15×8 cm).', en: 'Hello, we have received your request for 300 custom kraft boxes (20×15×8 cm).', ar: 'مرحباً، استلمنا طلبك لـ300 علبة كرافت مخصصة (20×15×8 سم).' } },
      { dir: 'out', time: '10:18', text: { fr: 'Parfait, pouvez-vous confirmer le délai de livraison sur Alger Centre et la facture NIF ?', en: 'Perfect, can you confirm the delivery time to Algiers Centre and the NIF invoice?', ar: 'ممتاز، هل يمكنك تأكيد أجل التوصيل إلى وسط الجزائر والفاتورة NIF؟' } },
      { dir: 'in', time: '10:25', text: { fr: 'Livraison sous 72h après validation BAT. Facturation NIF/RC incluse. Tarif indicatif : 95 DZD HT/unité.', en: 'Delivery within 72h after artwork approval. NIF/RC invoicing included. Indicative price: 95 DZD excl. tax/unit.', ar: 'التوصيل خلال 72 ساعة بعد الموافقة على التصميم. الفوترة NIF/RC مرفقة. السعر الاسترشادي: 95 دج بدون ضريبة/وحدة.' } },
    ],
  },
  {
    id: 1, partner: 'Yasmine Benali', initials: 'YB',
    role: { fr: 'Freelance · Auto-Entrepreneur Vérifié', en: 'Freelancer · Verified Auto-Entrepreneur', ar: 'مستقل · مقاول ذاتي موثّق' },
    messages: [
      { dir: 'in', time: 'Hier', text: { fr: 'Bonjour, je postule à votre mission Setup GA4 & GTM. J’ai déjà configuré 4 boutiques WooCommerce en Algérie.', en: 'Hello, I am applying to your GA4 & GTM setup mission. I have already configured 4 WooCommerce stores in Algeria.', ar: 'مرحباً، أترشّح لمهمة إعداد GA4 وGTM. لقد أعددت مسبقاً 4 متاجر WooCommerce في الجزائر.' } },
      { dir: 'out', time: 'Hier', text: { fr: 'Merci Yasmine ! Votre badge test CRO à 92% nous rassure. Êtes-vous disponible pour un appel de 15 min demain ?', en: 'Thanks Yasmine! Your 92% CRO test badge reassures us. Are you available for a 15-min call tomorrow?', ar: 'شكراً Yasmine! شارة اختبار CRO بنسبة 92% تطمئننا. هل أنت متاحة لمكالمة 15 دقيقة غداً؟' } },
    ],
  },
];

/* ================= BPP — valeurs par défaut / exemple ================= */
const BPP_DEFAULT = {
  fr: { name: 'Atlas Bio Cosmétiques', sector: 'E-commerce & Cosmétique naturelle', wilaya: 'Alger (16)', target: 'Femmes 22–40 ans urbaines, actives sur Instagram & TikTok', problem: 'Difficulté à trouver des soins locaux certifiés, emballages professionnels et livraison fiable hors Alger.', solution: 'Gamme courte de 4 soins à base d’huiles algériennes avec packaging éco-responsable et livraison 58 wilayas.', budget: '450 000 DZD', model: 'Vente directe D2C (COD + Edahabia/CIB) + packs fidélité' },
  en: { name: 'Atlas Bio Cosmétiques', sector: 'E-commerce & Natural cosmetics', wilaya: 'Algiers (16)', target: 'Urban women 22–40, active on Instagram & TikTok', problem: 'Difficulty finding certified local skincare, professional packaging and reliable delivery outside Algiers.', solution: 'Short range of 4 skincare products based on Algerian oils with eco-responsible packaging and 58-wilaya delivery.', budget: '450,000 DZD', model: 'Direct D2C sales (COD + Edahabia/CIB) + loyalty packs' },
  ar: { name: 'Atlas Bio Cosmétiques', sector: 'التجارة الإلكترونية ومستحضرات التجميل الطبيعية', wilaya: 'الجزائر (16)', target: 'نساء حضريات 22–40 سنة، نشطات على Instagram وTikTok', problem: 'صعوبة إيجاد منتجات عناية محلية معتمدة، تغليف احترافي وتوصيل موثوق خارج الجزائر.', solution: 'مجموعة قصيرة من 4 منتجات عناية بزيوت جزائرية مع تغليف مسؤول بيئياً وتوصيل لـ58 ولاية.', budget: '450 000 دج', model: 'بيع مباشر D2C (COD + Edahabia/CIB) + حزم ولاء' },
};
const BPP_EXAMPLE = {
  fr: { name: 'Oran Cloud Menu', sector: 'SaaS Restauration (QR & Commandes)', wilaya: 'Oran (31)', target: 'Cafés, fast-foods et restaurants indépendants (10–80 couverts)', problem: 'Coût élevé de réimpression des menus papier et erreurs de prise de commande aux heures de pointe.', solution: 'Menu digital multilingue AR/FR modifiable en 1 clic + statistiques plats les plus consultés.', budget: '280 000 DZD', model: 'Abonnement mensuel SaaS B2B (2 500 – 5 500 DZD/mois indicatif)' },
  en: { name: 'Oran Cloud Menu', sector: 'Restaurant SaaS (QR & Orders)', wilaya: 'Oran (31)', target: 'Cafés, fast-foods and independent restaurants (10–80 seats)', problem: 'High cost of reprinting paper menus and order-taking errors at peak hours.', solution: 'Multilingual AR/FR digital menu editable in 1 click + most-viewed dishes statistics.', budget: '280,000 DZD', model: 'Monthly B2B SaaS subscription (2,500 – 5,500 DZD/month indicative)' },
  ar: { name: 'Oran Cloud Menu', sector: 'SaaS للمطاعم (QR والطلبات)', wilaya: 'وهران (31)', target: 'مقاهي ووجبات سريعة ومطاعم مستقلة (10–80 مقعداً)', problem: 'تكلفة عالية لإعادة طباعة القوائم الورقية وأخطاء أخذ الطلبات في أوقات الذروة.', solution: 'قائمة رقمية متعددة اللغات AR/FR قابلة للتعديل بنقرة واحدة + إحصاءات الأطباق الأكثر مشاهدة.', budget: '280 000 دج', model: 'اشتراك شهري SaaS B2B (2 500 – 5 500 دج/شهر استرشادي)' },
};

/* ================= PLANS TARIFAIRES ================= */
const PLANS = [
  {
    name: { fr: 'Talents & Étudiants', en: 'Talents & Students', ar: 'الكفاءات والطلبة' },
    segment: { fr: 'Freelances · Jeunes diplômés', en: 'Freelancers · Young graduates', ar: 'مستقلون · خريجون شباب' },
    price: '0', featured: false,
    tag: { fr: '3 mois Pro offerts au lancement', en: '3 months of Pro free at launch', ar: '3 أشهر Pro مجاناً عند الإطلاق' },
    features: [
      { fr: 'Accès gratuit permanent aux fonctions de base', en: 'Permanent free access to core features', ar: 'وصول مجاني دائم للميزات الأساسية' },
      { fr: 'Création profil + portfolio vérifié', en: 'Profile + verified portfolio creation', ar: 'إنشاء ملف + معرض موثّق' },
      { fr: 'Test de compétences & badge', en: 'Skills test & badge', ar: 'اختبار المهارات والشارة' },
      { fr: 'Générateur BPP illimité', en: 'Unlimited BPP generator', ar: 'مولّد BPP غير محدود' },
      { fr: 'Option Pro : 1 200 DZD/mois* après M3', en: 'Pro option: 1,200 DZD/month* after M3', ar: 'خيار Pro: 1 200 دج/شهر* بعد M3' },
    ],
    cta: { fr: 'Activer 3 mois gratuits', en: 'Activate 3 free months', ar: 'تفعيل 3 أشهر مجانية' },
  },
  {
    name: { fr: 'Starter Entreprise', en: 'Starter Business', ar: 'بداية الشركات' },
    segment: { fr: 'Commerces & Startups', en: 'Shops & Startups', ar: 'تجّار وشركات ناشئة' },
    price: 4500, featured: true,
    tag: { fr: 'Recommandé Phase 1', en: 'Recommended Phase 1', ar: 'موصى به للمرحلة 1' },
    features: [
      { fr: 'Accès annuaire fournisseurs vérifiés CNRC', en: 'CNRC-verified supplier directory access', ar: 'الوصول إلى دليل مورّدين موثّقين CNRC' },
      { fr: 'Jusqu’à 5 missions publiées / mois', en: 'Up to 5 missions posted / month', ar: 'حتى 5 مهام منشورة / شهر' },
      { fr: 'Demandes de devis illimitées', en: 'Unlimited quote requests', ar: 'طلبات عروض غير محدودة' },
      { fr: '0% de commission sur les prestations', en: '0% commission on services', ar: 'عمولة 0% على الخدمات' },
      { fr: 'Facture conforme NIF / RC incluse', en: 'Compliant NIF / RC invoice included', ar: 'فاتورة مطابقة NIF / RC مرفقة' },
    ],
    cta: { fr: 'Choisir Starter', en: 'Choose Starter', ar: 'اختيار Starter' },
  },
  {
    name: { fr: 'Pro Fournisseur', en: 'Pro Supplier', ar: 'مورّد Pro' },
    segment: { fr: 'Fournisseurs & Prestataires B2B', en: 'B2B suppliers & service providers', ar: 'مورّدون ومقدّمو خدمات B2B' },
    price: 7900, featured: false,
    tag: { fr: 'Visibilité B2B', en: 'B2B visibility', ar: 'ظهور B2B' },
    features: [
      { fr: 'Badge « Fournisseur Vérifié CNRC »', en: '"CNRC Verified Supplier" badge', ar: 'شارة «مورّد موثّق CNRC»' },
      { fr: 'Catalogue jusqu’à 50 références produits', en: 'Catalog up to 50 product references', ar: 'كتالوج حتى 50 مرجع منتج' },
      { fr: 'Réception directe de leads & devis ciblés', en: 'Direct leads & targeted quote requests', ar: 'استقبال مباشر للفرص وطلبات العروض' },
      { fr: 'Statistiques de vues et taux de réponse', en: 'View & response-rate statistics', ar: 'إحصاءات المشاهدات ومعدل الرد' },
      { fr: 'Support commercial prioritaire', en: 'Priority sales support', ar: 'دعم تجاري ذو أولوية' },
    ],
    cta: { fr: 'Choisir Pro Fournisseur', en: 'Choose Pro Supplier', ar: 'اختيار Pro Fournisseur' },
  },
  {
    name: { fr: 'Partenaire Écosystème', en: 'Ecosystem Partner', ar: 'شريك المنظومة' },
    segment: { fr: 'Grandes PME · Formateurs · Incubateurs', en: 'Large SMEs · Trainers · Incubators', ar: 'شركات كبرى · مكوّنون · حاضنات' },
    price: 14900, featured: false,
    tag: { fr: 'Sur-mesure', en: 'Tailored', ar: 'حسب الطلب' },
    features: [
      { fr: 'Multi-comptes équipe (jusqu’à 5 accès)', en: 'Team multi-accounts (up to 5 seats)', ar: 'حسابات فريق متعددة (حتى 5 وصولات)' },
      { fr: 'Missions & catalogue illimités', en: 'Unlimited missions & catalog', ar: 'مهام وكتالوج غير محدودة' },
      { fr: 'Diffusion de formations ciblées (Academy)', en: 'Targeted training distribution (Academy)', ar: 'نشر تكوينات مستهدفة (Academy)' },
      { fr: 'Mise en avant prioritaire (Phase 2)', en: 'Priority featuring (Phase 2)', ar: 'إبراز ذو أولوية (المرحلة 2)' },
      { fr: 'Accompagnement dédié & reporting trimestriel', en: 'Dedicated support & quarterly reporting', ar: 'مرافقة مخصصة وتقارير فصلية' },
    ],
    cta: { fr: 'Contacter / Souscrire', en: 'Contact / Subscribe', ar: 'اتصل / اشترك' },
  },
];

const PAY_METHODS = [
  { name: 'Edahabia (Chargily Pay)', sub: { fr: 'Algérie Poste · Confirmation instantanée', en: 'Algérie Poste · Instant confirmation', ar: 'البريد الجزائري · تأكيد فوري' } },
  { name: 'Carte CIB (SATIM / Chargily)', sub: { fr: 'Cartes interbancaires algériennes', en: 'Algerian interbank cards', ar: 'بطاقات بنكية جزائرية' } },
  { name: 'BaridiMob (RIP)', sub: { fr: 'Validation reçu sous 24h ouvrées', en: 'Receipt validated within 24 business hours', ar: 'التحقق من الإيصال خلال 24 ساعة عمل' } },
  { name: 'Virement bancaire B2B', sub: { fr: 'Avec facture proforma & NIF / RC', en: 'With proforma invoice & NIF / RC', ar: 'مع فاتورة شكلية وNIF / RC' } },
];

/* =====================================================
   DOMAINES DE COMPÉTENCES — Banques de questions + Formations
   ===================================================== */
const DOMAINS = [
  {
    id: 'design', icon: '🎨',
    name: { fr: 'Design Graphique & UI/UX', en: 'Graphic Design & UI/UX', ar: 'التصميم الغرافيكي وUI/UX' },
    tagline: { fr: 'Figma · Branding · Packaging', en: 'Figma · Branding · Packaging', ar: 'Figma · الهوية · التغليف' },
    questions: [
      { q: { fr: 'Pour l’impression, quel mode couleur utiliser ?', en: 'For print, which color mode should you use?', ar: 'للطباعة، ما هو وضع الألوان الذي يجب استعماله؟' },
        options: [
          { fr: 'CMJN (quadrichromie) pour des couleurs fidèles à l’impression.', en: 'CMYK for accurate print colors.', ar: 'CMYK (رباعية الألوان) لألوان دقيقة في الطباعة.' },
          { fr: 'RVB (écran) — les couleurs seront plus vives à l’impression.', en: 'RGB (screen) — colors will be brighter in print.', ar: 'RGB (الشاشة) — الألوان ستكون أفتح في الطباعة.' },
          { fr: 'Noir et blanc uniquement.', en: 'Black and white only.', ar: 'الأسود والأبيض فقط.' },
        ], correct: 0 },
      { q: { fr: 'Qu’est-ce qu’un « design system » ?', en: 'What is a "design system"?', ar: 'ما هو «نظام التصميم»؟' },
        options: [
          { fr: 'Un ensemble de composants et de règles réutilisables pour garder une interface cohérente.', en: 'A set of reusable components and rules to keep an interface consistent.', ar: 'مجموعة مكوّنات وقواعد قابلة لإعادة الاستعمال للحفاظ على واجهة متناسقة.' },
          { fr: 'Un logiciel de montage vidéo.', en: 'Video editing software.', ar: 'برنامج مونتاج فيديو.' },
          { fr: 'Un type de papier pour l’impression.', en: 'A type of print paper.', ar: 'نوع من ورق الطباعة.' },
        ], correct: 0 },
      { q: { fr: 'À quoi sert un mockup 3D dans le packaging ?', en: 'What is a 3D mockup used for in packaging?', ar: 'ما فائدة النموذج ثلاثي الأبعاد (Mockup) في التغليف؟' },
        options: [
          { fr: 'À visualiser le produit final en contexte avant l’impression.', en: 'To visualize the final product in context before printing.', ar: 'لتصوّر المنتج النهائي في سياقه قبل الطباعة.' },
          { fr: 'À calculer le prix de revient.', en: 'To calculate the cost price.', ar: 'لحساب سعر التكلفة.' },
          { fr: 'À rédiger la notice d’utilisation.', en: 'To write the user manual.', ar: 'لكتابة دليل الاستعمال.' },
        ], correct: 0 },
      { q: { fr: 'Qu’est-ce que le « kerning » en typographie ?', en: 'What is "kerning" in typography?', ar: 'ما هو «التباعد بين الحروف» (Kerning) في الطباعة؟' },
        options: [
          { fr: 'L’ajustement de l’espacement entre deux lettres.', en: 'Adjusting the spacing between two letters.', ar: 'ضبط المسافة بين حرفين.' },
          { fr: 'La taille de la police.', en: 'The font size.', ar: 'حجم الخط.' },
          { fr: 'L’alignement d’un paragraphe.', en: 'Paragraph alignment.', ar: 'محاذاة الفقرة.' },
        ], correct: 0 },
      { q: { fr: 'Pour l’accessibilité (WCAG), quel est le contraste minimum recommandé pour le texte courant ?', en: 'For accessibility (WCAG), what is the minimum recommended contrast for body text?', ar: 'لإمكانية الوصول (WCAG)، ما هو الحد الأدنى الموصى به للتباين في النص العادي؟' },
        options: [
          { fr: '4,5:1 entre le texte et le fond.', en: '4.5:1 between text and background.', ar: '4.5:1 بين النص والخلفية.' },
          { fr: '1,5:1 suffit.', en: '1.5:1 is enough.', ar: '1.5:1 يكفي.' },
          { fr: 'Le contraste n’a pas d’importance.', en: 'Contrast doesn’t matter.', ar: 'التباين غير مهم.' },
        ], correct: 0 },
    ],
    formations: [
      { id: 'f-design-1', trainer: 'DZ Digital Lab', price: '4 900 DZD*', level: 'debutant',
        title: { fr: 'Figma & Design System pour débutants', en: 'Figma & Design Systems for beginners', ar: 'Figma وأنظمة التصميم للمبتدئين' },
        format: { fr: 'En ligne (8h)', en: 'Online (8h)', ar: 'عبر الإنترنت (8 ساعات)' },
        desc: { fr: 'Créer une interface cohérente avec des composants réutilisables et des prototypes cliquables.', en: 'Build a consistent interface with reusable components and clickable prototypes.', ar: 'ابنِ واجهة متناسقة بمكوّنات قابلة لإعادة الاستعمال ونماذج قابلة للنقر.' } },
      { id: 'f-design-2', trainer: 'Studio Oran', price: '7 900 DZD*', level: 'intermediaire',
        title: { fr: 'Identité de marque & Packaging DZ', en: 'Brand identity & DZ packaging', ar: 'هوية العلامة والتغليف الجزائري' },
        format: { fr: 'Hybride Oran (12h)', en: 'Hybrid Oran (12h)', ar: 'هجين وهران (12 ساعة)' },
        desc: { fr: 'Construire une identité complète et préparer des fichiers prêts à imprimer (CMJN, fonds perdus).', en: 'Build a complete identity and prepare print-ready files (CMYK, bleed).', ar: 'ابنِ هوية كاملة وجهّز ملفات جاهزة للطباعة (CMYK، هوامش النزيف).' } },
      { id: 'f-design-3', trainer: 'M. Khelil', price: '9 500 DZD*', level: 'confirme',
        title: { fr: 'UI/UX Avancé : Recherche utilisateur & Tests', en: 'Advanced UI/UX: user research & testing', ar: 'UI/UX متقدم: بحث المستخدم والاختبار' },
        format: { fr: 'En ligne (10h)', en: 'Online (10h)', ar: 'عبر الإنترنت (10 ساعات)' },
        desc: { fr: 'Mener des tests d’utilisabilité et transformer les retours en décisions design mesurables.', en: 'Run usability tests and turn feedback into measurable design decisions.', ar: 'أجرِ اختبارات قابلية الاستعمال وحوّل الملاحظات إلى قرارات تصميم قابلة للقياس.' } },
    ],
  },
  {
    id: 'ecommerce', icon: '🛒',
    name: { fr: 'E-commerce & Vente en ligne', en: 'E-commerce & Online Selling', ar: 'التجارة الإلكترونية والبيع عبر الإنترنت' },
    tagline: { fr: 'WooCommerce · COD · Logistique', en: 'WooCommerce · COD · Logistics', ar: 'WooCommerce · COD · اللوجستيك' },
    questions: [
      { q: { fr: 'Que signifie « COD » dans le e-commerce algérien ?', en: 'What does "COD" mean in Algerian e-commerce?', ar: 'ماذا يعني «COD» في التجارة الإلكترونية الجزائرية؟' },
        options: [
          { fr: 'Paiement à la livraison (cash on delivery).', en: 'Cash on delivery.', ar: 'الدفع عند الاستلام.' },
          { fr: 'Code de réduction.', en: 'Discount code.', ar: 'رمز تخفيض.' },
          { fr: 'Frais de port offerts.', en: 'Free shipping.', ar: 'توصيل مجاني.' },
        ], correct: 0 },
      { q: { fr: 'Quelle métrique signale le mieux un problème au moment du paiement ?', en: 'Which metric best signals a problem at checkout?', ar: 'ما المؤشر الذي يدلّ أفضل على مشكلة عند الدفع؟' },
        options: [
          { fr: 'Le taux d’abandon de panier (cart abandonment rate).', en: 'The cart abandonment rate.', ar: 'معدل التخلي عن السلة.' },
          { fr: 'Le nombre de likes Instagram.', en: 'The number of Instagram likes.', ar: 'عدد إعجابات Instagram.' },
          { fr: 'Le nombre de pages vues.', en: 'The number of page views.', ar: 'عدد مشاهدات الصفحات.' },
        ], correct: 0 },
      { q: { fr: 'Pourquoi les photos produits de qualité augmentent-elles les ventes ?', en: 'Why do quality product photos increase sales?', ar: 'لماذا تزيد صور المنتجات الجيدة المبيعات؟' },
        options: [
          { fr: 'Elles réduisent l’incertitude et augmentent la confiance avant l’achat.', en: 'They reduce uncertainty and build trust before purchase.', ar: 'لأنها تقلّل عدم اليقين وتبني الثقة قبل الشراء.' },
          { fr: 'Elles remplacent la description du produit.', en: 'They replace the product description.', ar: 'لأنها تعوّض وصف المنتج.' },
          { fr: 'Elles n’ont aucun impact mesurable.', en: 'They have no measurable impact.', ar: 'لأنها لا تؤثر بشكل قابل للقياس.' },
        ], correct: 0 },
      { q: { fr: 'Qu’est-ce qu’un « tunnel de conversion » (funnel) ?', en: 'What is a conversion funnel?', ar: 'ما هو «قمع التحويل»؟' },
        options: [
          { fr: 'Le parcours d’un visiteur jusqu’à l’achat : visite → panier → paiement.', en: 'The visitor’s journey to purchase: visit → cart → payment.', ar: 'مسار الزائر حتى الشراء: زيارة ← سلة ← دفع.' },
          { fr: 'Un outil de livraison.', en: 'A delivery tool.', ar: 'أداة توصيل.' },
          { fr: 'Un type de publicité.', en: 'A type of advertising.', ar: 'نوع من الإعلانات.' },
        ], correct: 0 },
      { q: { fr: 'Pourquoi la gestion du stock est-elle critique en e-commerce ?', en: 'Why is stock management critical in e-commerce?', ar: 'لماذا تُعدّ إدارة المخزون حاسمة في التجارة الإلكترونية؟' },
        options: [
          { fr: 'Pour éviter les ruptures (ventes perdues) et le surstock (trésorerie bloquée).', en: 'To avoid stockouts (lost sales) and overstock (blocked cash).', ar: 'لتجّنب نفاد المخزون (مبيعات ضائعة) والتخزين الزائد (سيولة محجوزة).' },
          { fr: 'Elle n’est utile qu’en boutique physique.', en: 'It only matters for physical shops.', ar: 'تهمّ المتاجر الفعلية فقط.' },
          { fr: 'Elle concerne uniquement les fournisseurs.', en: 'It only concerns suppliers.', ar: 'تهمّ المورّدين فقط.' },
        ], correct: 0 },
    ],
    formations: [
      { id: 'f-ecom-1', trainer: 'DZ Digital Lab', price: '5 900 DZD*', level: 'debutant',
        title: { fr: 'Lancer sa boutique en ligne (WooCommerce)', en: 'Launch your online store (WooCommerce)', ar: 'إطلاق متجرك الإلكتروني (WooCommerce)' },
        format: { fr: 'En ligne (8h)', en: 'Online (8h)', ar: 'عبر الإنترنت (8 ساعات)' },
        desc: { fr: 'Créer une boutique prête à vendre avec paiement COD, Edahabia/CIB et livraison 58 wilayas.', en: 'Create a store ready to sell with COD, Edahabia/CIB payment and 58-wilaya delivery.', ar: 'أنشئ متجراً جاهزاً للبيع مع الدفع عند الاستلام وEdahabia/CIB والتوصيل لـ58 ولاية.' } },
      { id: 'f-ecom-2', trainer: 'Nadia B.', price: '8 900 DZD*', level: 'intermediaire',
        title: { fr: 'Publicité Meta & TikTok pour e-commerçants', en: 'Meta & TikTok ads for e-commerce', ar: 'إعلانات Meta وTikTok للتجار الإلكترونيين' },
        format: { fr: 'Hybride Alger (10h)', en: 'Hybrid Algiers (10h)', ar: 'هجين الجزائر (10 ساعات)' },
        desc: { fr: 'Construire des campagnes rentables avec un budget test maîtrisé et un suivi ROAS.', en: 'Build profitable campaigns with a controlled test budget and ROAS tracking.', ar: 'ابنِ حملات مربحة بميزانية اختبار مضبوطة وتتبع ROAS.' } },
      { id: 'f-ecom-3', trainer: 'SwiftWilaya Partner', price: '6 500 DZD*', level: 'confirme',
        title: { fr: 'Logistique e-commerce & COD : optimiser la marge', en: 'E-commerce logistics & COD: optimize margins', ar: 'لوجستيك التجارة الإلكترونية وCOD: تحسين الهوامش' },
        format: { fr: 'En ligne (6h)', en: 'Online (6h)', ar: 'عبر الإنترنت (6 ساعات)' },
        desc: { fr: 'Réduire les retours, négocier les tarifs de livraison et suivre la marge par wilaya.', en: 'Reduce returns, negotiate delivery rates and track margin per wilaya.', ar: 'قلّل المرتجعات، تفاوض على أسعار التوصيل وتتبّع الهامش حسب الولاية.' } },
    ],
  },
  {
    id: 'dev', icon: '💻',
    name: { fr: 'Développement Web', en: 'Web Development', ar: 'تطوير الويب' },
    tagline: { fr: 'React · Node.js · Chargily', en: 'React · Node.js · Chargily', ar: 'React · Node.js · Chargily' },
    questions: [
      { q: { fr: 'Quel est le rôle du HTML dans une page web ?', en: 'What is the role of HTML in a web page?', ar: 'ما دور HTML في صفحة الويب؟' },
        options: [
          { fr: 'Définir la structure et le contenu de la page.', en: 'Defining the page structure and content.', ar: 'تحديد بنية الصفحة ومحتواها.' },
          { fr: 'Gérer les couleurs et animations.', en: 'Handling colors and animations.', ar: 'إدارة الألوان والحركات.' },
          { fr: 'Stocker les données utilisateurs.', en: 'Storing user data.', ar: 'تخزين بيانات المستخدمين.' },
        ], correct: 0 },
      { q: { fr: 'À quoi sert l’API Chargily dans une application algérienne ?', en: 'What is the Chargily API used for in an Algerian app?', ar: 'ما فائدة API Chargily في تطبيق جزائري؟' },
        options: [
          { fr: 'À accepter les paiements en ligne (CIB / Edahabia).', en: 'Accepting online payments (CIB / Edahabia).', ar: 'قبول الدفع عبر الإنترنت (CIB / Edahabia).' },
          { fr: 'À envoyer des SMS uniquement.', en: 'Sending SMS only.', ar: 'إرسال الرسائل النصية فقط.' },
          { fr: 'À héberger les images.', en: 'Hosting images.', ar: 'استضافة الصور.' },
        ], correct: 0 },
      { q: { fr: 'Qu’est-ce qu’un site « responsive » ?', en: 'What is a "responsive" website?', ar: 'ما هو الموقع «المتجاوب»؟' },
        options: [
          { fr: 'Un site qui s’adapte automatiquement aux écrans mobiles et desktop.', en: 'A site that automatically adapts to mobile and desktop screens.', ar: 'موقع يتكيّف تلقائياً مع شاشات الهاتف والحاسوب.' },
          { fr: 'Un site uniquement pour ordinateur.', en: 'A desktop-only site.', ar: 'موقع للحاسوب فقط.' },
          { fr: 'Un site qui charge plus lentement.', en: 'A slower-loading site.', ar: 'موقع أبطأ في التحميل.' },
        ], correct: 0 },
      { q: { fr: 'Qu’est-ce qu’une base de données (ex : PostgreSQL) ?', en: 'What is a database (e.g. PostgreSQL)?', ar: 'ما هي قاعدة البيانات (مثل PostgreSQL)؟' },
        options: [
          { fr: 'Un système organisé pour stocker et retrouver les données.', en: 'An organized system for storing and retrieving data.', ar: 'نظام منظّم لتخزين البيانات واسترجاعها.' },
          { fr: 'Un langage de style.', en: 'A styling language.', ar: 'لغة تنسيق.' },
          { fr: 'Un navigateur web.', en: 'A web browser.', ar: 'متصفح ويب.' },
        ], correct: 0 },
      { q: { fr: 'Pourquoi le HTTPS est-il indispensable pour un site e-commerce ?', en: 'Why is HTTPS essential for an e-commerce site?', ar: 'لماذا يُعدّ HTTPS ضرورياً لموقع تجارة إلكترونية؟' },
        options: [
          { fr: 'Il chiffre les échanges et sécurise les paiements des clients.', en: 'It encrypts data and secures customer payments.', ar: 'لأنه يشفّر التبادلات ويؤمّن دفع الزبائن.' },
          { fr: 'Il rend le site plus rapide uniquement.', en: 'It only makes the site faster.', ar: 'لأنه يجعل الموقع أسرع فقط.' },
          { fr: 'Il n’a aucune importance légale.', en: 'It has no legal importance.', ar: 'لأنه لا أهمية قانونية له.' },
        ], correct: 0 },
    ],
    formations: [
      { id: 'f-dev-1', trainer: 'Cirta Cloud', price: '7 900 DZD*', level: 'debutant',
        title: { fr: 'HTML, CSS & JavaScript : les bases', en: 'HTML, CSS & JavaScript: the basics', ar: 'HTML وCSS وJavaScript: الأساسيات' },
        format: { fr: 'En ligne (14h)', en: 'Online (14h)', ar: 'عبر الإنترنت (14 ساعة)' },
        desc: { fr: 'Construire des pages modernes et interactives pas à pas, sans prérequis.', en: 'Build modern, interactive pages step by step, no prerequisites.', ar: 'ابنِ صفحات عصرية وتفاعلية خطوة بخطوة، بدون متطلبات مسبقة.' } },
      { id: 'f-dev-2', trainer: 'Inès K.', price: '14 900 DZD*', level: 'intermediaire',
        title: { fr: 'React & Node.js : applications full-stack', en: 'React & Node.js: full-stack apps', ar: 'React وNode.js: تطبيقات Full-Stack' },
        format: { fr: 'En ligne (20h)', en: 'Online (20h)', ar: 'عبر الإنترنت (20 ساعة)' },
        desc: { fr: 'Développer une API, connecter PostgreSQL et intégrer le paiement Chargily.', en: 'Build an API, connect PostgreSQL and integrate Chargily payments.', ar: 'طوّر API، اربط PostgreSQL وادمج الدفع عبر Chargily.' } },
      { id: 'f-dev-3', trainer: 'DZ Digital Lab', price: '6 900 DZD*', level: 'confirme',
        title: { fr: 'SEO technique & performance web', en: 'Technical SEO & web performance', ar: 'SEO التقني وأداء الويب' },
        format: { fr: 'Hybride (8h)', en: 'Hybrid (8h)', ar: 'هجين (8 ساعات)' },
        desc: { fr: 'Atteindre un score Lighthouse >90 et corriger les erreurs d’indexation Search Console.', en: 'Reach a Lighthouse score >90 and fix Search Console indexing errors.', ar: 'حقّق نتيجة Lighthouse أكبر من 90 وصحّح أخطاء الفهرسة في Search Console.' } },
    ],
  },
  {
    id: 'marketing', icon: '📈',
    name: { fr: 'Marketing Digital & CRO', en: 'Digital Marketing & CRO', ar: 'التسويق الرقمي وCRO' },
    tagline: { fr: 'GA4 · Meta Ads · SEO', en: 'GA4 · Meta Ads · SEO', ar: 'GA4 · Meta Ads · SEO' },
    questions: [
      { q: { fr: 'Quelle est la différence clé entre une Micro Conversion et une Macro Conversion sur FeydaLink ?', en: 'What is the key difference between a Micro Conversion and a Macro Conversion on FeydaLink?', ar: 'ما الفرق الجوهري بين التحويل Micro والتحويل Macro على FeydaLink؟' },
        options: [
          { fr: 'La Micro concerne uniquement le trafic payant, la Macro le trafic organique.', en: 'Micro only concerns paid traffic, Macro organic traffic.', ar: 'الـ Micro يخصّ الزيارات المدفوعة فقط، والـ Macro الزيارات العضوية.' },
          { fr: 'La Micro est une étape intermédiaire (profil complété, test passé), la Macro est l’objectif final (mise en relation validée, abonnement payant).', en: 'Micro is an intermediate step (profile completed, test passed), Macro is the final goal (validated connection, paid subscription).', ar: 'الـ Micro خطوة وسيطة (ملف مكتمل، اختبار ناجح)، والـ Macro هو الهدف النهائي (اتصال موثّق، اشتراك مدفوع).' },
          { fr: 'Il n’y a aucune différence, les deux mesurent le nombre de pages vues.', en: 'There is no difference, both measure page views.', ar: 'لا فرق، كلاهما يقيس عدد مشاهدات الصفحات.' },
        ], correct: 1 },
      { q: { fr: 'Avant de lancer une campagne publicitaire Meta Ads / LinkedIn Ads, quelle action est prioritaire ?', en: 'Before launching a Meta Ads / LinkedIn Ads campaign, what is the priority action?', ar: 'قبل إطلاق حملة إعلانية Meta Ads / LinkedIn Ads، ما هو الإجراء ذو الأولوية؟' },
        options: [
          { fr: 'Doubler le budget pour maximiser les impressions.', en: 'Double the budget to maximize impressions.', ar: 'مضاعفة الميزانية لتعظيم الانطباعات.' },
          { fr: 'Vérifier le tracking (GA4 / Pixel), aligner la landing page avec l’intention et définir le KPI cible.', en: 'Check tracking (GA4 / Pixel), align the landing page with intent and define the target KPI.', ar: 'التحقق من التتبع (GA4 / Pixel)، مواءمة صفحة الهبوط مع النية وتحديد المؤشر المستهدف.' },
          { fr: 'Publier le même visuel sur tous les réseaux sans adaptation.', en: 'Post the same creative everywhere without adaptation.', ar: 'نشر نفس التصميم في كل الشبكات دون تكييف.' },
        ], correct: 1 },
      { q: { fr: 'Quelle métrique permet le mieux d’évaluer la viabilité réelle après une offre de 3 mois gratuits ?', en: 'Which metric best assesses real viability after a 3-month free offer?', ar: 'ما المؤشر الأفضل لتقييم الجدوى الحقيقية بعد عرض 3 أشهر مجانية؟' },
        options: [
          { fr: 'Le nombre total de likes sur Instagram.', en: 'The total number of Instagram likes.', ar: 'العدد الإجمالي لإعجابات Instagram.' },
          { fr: 'Le taux de conversion en abonnement payant au Mois 4 et la rétention active.', en: 'The conversion rate to a paid subscription at Month 4 and active retention.', ar: 'معدل التحويل إلى اشتراك مدفوع في الشهر 4 والاحتفاظ النشط.' },
          { fr: 'Le nombre brut de clics sur le lien d’inscription.', en: 'The raw number of clicks on the signup link.', ar: 'العدد الخام للنقرات على رابط التسجيل.' },
        ], correct: 1 },
      { q: { fr: 'Dans l’analyse des 5 forces de Porter pour une plateforme numérique, qui représente le « pouvoir des fournisseurs » ?', en: 'In Porter’s Five Forces analysis for a digital platform, who represents "supplier power"?', ar: 'في تحليل قوى بورتر الخمس لمنصة رقمية، من يمثّل «قوة المورّدين»؟' },
        options: [
          { fr: 'Les prestataires dont dépend techniquement la plateforme (hébergeurs, paiement Chargily/SATIM, API).', en: 'The providers the platform technically depends on (hosting, Chargily/SATIM payments, APIs).', ar: 'المقدّمون الذين تعتمد عليهم المنصة تقنياً (الاستضافة، الدفع Chargily/SATIM، الـ API).' },
          { fr: 'Les étudiants qui cherchent une formation.', en: 'Students looking for training.', ar: 'الطلبة الذين يبحثون عن تكوين.' },
          { fr: 'Les concurrents directs uniquement.', en: 'Direct competitors only.', ar: 'المنافسون المباشرون فقط.' },
        ], correct: 0 },
      { q: { fr: 'Quelle requête SEO reflète l’intention commerciale (Transactional Intent) la plus forte ?', en: 'Which SEO query reflects the strongest transactional intent?', ar: 'ما استعلام SEO الذي يعكس أقوى نية شرائية؟' },
        options: [
          { fr: '« Définition e-commerce Wikipédia »', en: '"E-commerce definition Wikipedia"', ar: '«تعريف التجارة الإلكترونية ويكيبيديا»' },
          { fr: '« Fournisseur carton emballage personnalisé Alger devis »', en: '"Custom cardboard packaging supplier Algiers quote"', ar: '«مورّد كرتون تغليف مخصص الجزائر عرض سعر»' },
          { fr: '« Histoire de la logistique »', en: '"History of logistics"', ar: '«تاريخ اللوجستيك»' },
        ], correct: 1 },
    ],
    formations: [
      { id: 'f-mkt-1', trainer: 'DZ Digital Lab · Dr. Amine S.', price: '6 500 DZD*', level: 'intermediaire',
        title: { fr: 'GA4, Tag Manager & Attribution pour Startups DZ', en: 'GA4, Tag Manager & Attribution for DZ Startups', ar: 'GA4 وTag Manager والإسناد للشركات الناشئة الجزائرية' },
        format: { fr: 'En ligne + Atelier live (8h)', en: 'Online + live workshop (8h)', ar: 'عبر الإنترنت + ورشة حية (8 ساعات)' },
        desc: { fr: 'Mettre en place un plan de marquage propre, suivre les entonnoirs de conversion et bâtir un dashboard Looker Studio.', en: 'Set up a clean tagging plan, track conversion funnels and build a Looker Studio dashboard.', ar: 'أعدّ خطة تتبع نظيفة، تتبّع أقماع التحويل وابنِ لوحة Looker Studio.' } },
      { id: 'f-mkt-2', trainer: 'M. Khelil · Consultant Growth', price: '7 900 DZD*', level: 'intermediaire',
        title: { fr: 'CRO & Tests A/B : Transformer le trafic en clients', en: 'CRO & A/B Testing: Turn traffic into customers', ar: 'CRO واختبارات A/B: حوّل الزيارات إلى زبائن' },
        format: { fr: 'Hybride Alger / Zoom (10h)', en: 'Hybrid Algiers / Zoom (10h)', ar: 'هجين الجزائر / Zoom (10 ساعات)' },
        desc: { fr: 'Auditer une landing page, aligner l’offre sur l’intention utilisateur et concevoir des tests A/B fiables.', en: 'Audit a landing page, align the offer with user intent and design reliable A/B tests.', ar: 'دقّق صفحة هبوط، واءم العرض مع نية المستخدم وصمّم اختبارات A/B موثوقة.' } },
      { id: 'f-mkt-3', trainer: 'Nadia B. · Stratège SEO', price: '4 900 DZD*', level: 'debutant_pro',
        title: { fr: 'SEO Local & Acquisition B2B en Algérie', en: 'Local SEO & B2B Acquisition in Algeria', ar: 'SEO المحلي والاستقطاب B2B في الجزائر' },
        format: { fr: 'En ligne (6h)', en: 'Online (6h)', ar: 'عبر الإنترنت (6 ساعات)' },
        desc: { fr: 'Capter les recherches à forte intention (FR/AR) sur Google Search Console et LinkedIn sans dépendre de la pub.', en: 'Capture high-intent searches (FR/AR) on Google Search Console and LinkedIn without relying on ads.', ar: 'التقط عمليات البحث ذات النية القوية (FR/AR) على Google Search Console وLinkedIn دون الاعتماد على الإعلانات.' } },
    ],
  },
  {
    id: 'contenu', icon: '🎬',
    name: { fr: 'Rédaction & Contenu Vidéo', en: 'Writing & Video Content', ar: 'التحرير ومحتوى الفيديو' },
    tagline: { fr: 'SEO · Reels · TikTok', en: 'SEO · Reels · TikTok', ar: 'SEO · Reels · TikTok' },
    questions: [
      { q: { fr: 'Qu’est-ce qu’un « hook » dans une vidéo courte (Reels / TikTok) ?', en: 'What is a "hook" in a short video (Reels / TikTok)?', ar: 'ما هو «الخطّاف» (Hook) في فيديو قصير (Reels / TikTok)؟' },
        options: [
          { fr: 'L’accroche des 3 premières secondes qui retient l’attention.', en: 'The first-3-seconds hook that grabs attention.', ar: 'الجملة الافتتاحية في الثواني الثلاث الأولى التي تجذب الانتباه.' },
          { fr: 'Le logo de la marque.', en: 'The brand logo.', ar: 'شعار العلامة.' },
          { fr: 'La description sous la vidéo.', en: 'The caption under the video.', ar: 'الوصف أسفل الفيديو.' },
        ], correct: 0 },
      { q: { fr: 'Quel est l’objectif principal d’une rédaction SEO ?', en: 'What is the main goal of SEO writing?', ar: 'ما الهدف الرئيسي للتحرير SEO؟' },
        options: [
          { fr: 'Répondre précisément à l’intention de recherche de l’utilisateur.', en: 'Precisely answering the user’s search intent.', ar: 'الإجابة بدقة على نية بحث المستخدم.' },
          { fr: 'Remplir la page de mots-clés.', en: 'Stuffing the page with keywords.', ar: 'حشو الصفحة بالكلمات المفتاحية.' },
          { fr: 'Copier les concurrents.', en: 'Copying competitors.', ar: 'نسخ المنافسين.' },
        ], correct: 0 },
      { q: { fr: 'Quel est le rôle d’un CTA (Call To Action) ?', en: 'What is the role of a CTA (Call To Action)?', ar: 'ما دور CTA (دعوة لاتخاذ إجراء)؟' },
        options: [
          { fr: 'Inciter l’utilisateur à passer à l’action (acheter, s’inscrire, contacter).', en: 'Encouraging the user to take action (buy, sign up, contact).', ar: 'تشجيع المستخدم على اتخاذ إجراء (شراء، تسجيل، اتصال).' },
          { fr: 'Décorer la page.', en: 'Decorating the page.', ar: 'تزيين الصفحة.' },
          { fr: 'Remplacer le titre.', en: 'Replacing the title.', ar: 'تعويض العنوان.' },
        ], correct: 0 },
      { q: { fr: 'Pourquoi sous-titrer les vidéos en darija algérienne ?', en: 'Why subtitle videos in Algerian Darija?', ar: 'لماذا تُضاف ترجمة بالدارجة الجزائرية للفيديوهات؟' },
        options: [
          { fr: 'Pour l’accessibilité et la rétention (beaucoup regardent sans le son).', en: 'For accessibility and retention (many watch without sound).', ar: 'لإمكانية الوصول والاحتفاظ (الكثير يشاهدون بدون صوت).' },
          { fr: 'Pour allonger la vidéo.', en: 'To make the video longer.', ar: 'لإطالة الفيديو.' },
          { fr: 'Ce n’est pas utile.', en: 'It’s not useful.', ar: 'غير مفيدة.' },
        ], correct: 0 },
      { q: { fr: 'À quoi sert un calendrier éditorial ?', en: 'What is an editorial calendar for?', ar: 'ما فائدة التقويم التحريري؟' },
        options: [
          { fr: 'À planifier les publications pour garder une présence régulière et mesurable.', en: 'Planning posts to keep a regular, measurable presence.', ar: 'تخطيط المنشورات للحفاظ على حضور منتظم وقابل للقياس.' },
          { fr: 'À stocker les vidéos.', en: 'Storing videos.', ar: 'تخزين الفيديوهات.' },
          { fr: 'À payer les créateurs.', en: 'Paying creators.', ar: 'دفع أجور صنّاع المحتوى.' },
        ], correct: 0 },
    ],
    formations: [
      { id: 'f-con-1', trainer: 'Nadia B.', price: '4 500 DZD*', level: 'debutant',
        title: { fr: 'Rédaction SEO FR/AR pour e-commerçants', en: 'SEO writing FR/AR for e-commerce', ar: 'التحرير SEO بالفرنسية/العربية للتجار الإلكترونيين' },
        format: { fr: 'En ligne (6h)', en: 'Online (6h)', ar: 'عبر الإنترنت (6 ساعات)' },
        desc: { fr: 'Écrire des fiches produits et articles qui répondent aux recherches réelles des clients algériens.', en: 'Write product pages and articles that answer real Algerian customer searches.', ar: 'اكتب صفحات منتجات ومقالات تجيب على عمليات البحث الحقيقية للزبائن الجزائريين.' } },
      { id: 'f-con-2', trainer: 'Sofiane M.', price: '5 900 DZD*', level: 'intermediaire',
        title: { fr: 'Montage Reels & TikTok qui convertit', en: 'Reels & TikTok editing that converts', ar: 'مونتاج Reels وTikTok الذي يحوّل' },
        format: { fr: 'En ligne (8h)', en: 'Online (8h)', ar: 'عبر الإنترنت (8 ساعات)' },
        desc: { fr: 'Hooks, rythme, sous-titrage darija et formats verticaux optimisés pour la rétention.', en: 'Hooks, pacing, Darija subtitles and vertical formats optimized for retention.', ar: 'الخطّافات، الإيقاع، الترجمة بالدارجة والصيغ العمودية المحسّنة للاحتفاظ.' } },
      { id: 'f-con-3', trainer: 'DZ Digital Lab', price: '8 500 DZD*', level: 'confirme',
        title: { fr: 'Stratégie de contenu & Personal Branding DZ', en: 'Content strategy & DZ personal branding', ar: 'استراتيجية المحتوى والعلامة الشخصية الجزائرية' },
        format: { fr: 'Hybride Alger (10h)', en: 'Hybrid Algiers (10h)', ar: 'هجين الجزائر (10 ساعات)' },
        desc: { fr: 'Construire une ligne éditoriale, un calendrier et des KPI de contenu alignés sur les ventes.', en: 'Build an editorial line, a calendar and content KPIs aligned with sales.', ar: 'ابنِ خطاً تحريرياً وتقويماً ومؤشرات محتوى مرتبطة بالمبيعات.' } },
    ],
  },
];
