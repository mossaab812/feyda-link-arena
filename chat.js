/* =====================================================
   FeydaLink — Assistant général + Assistant Compétences
   ===================================================== */

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function norm(s) {
  return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, '');
}

function detectLang(text) {
  if (/[\u0600-\u06FF]/.test(text) || /\b(chhal|salam|nheb|n7eb|kifah|wach|win|wesh|nqleb)\b/i.test(text)) return 'ar';
  const n = ' ' + norm(text) + ' ';
  const fr = ['bonjour', 'merci', 'prix', 'fournisseur', 'mission', 'test', 'formation', 'paiement', 'comment', 'je ', 'vous', 'les ', 'des ', 'une ', 'est ', 'que ', 'pour', 'avec', 'dans', 'sur ', 'devis', 'inscription', 'wilaya', 'alger', 'oran', 'blida', 'constantine', 'bejaia', 'setif', 'salut', 'aide', 'generer', 'abonnement', 'tarif', 'combien', 'je veux', 'je cherche', 'cherche', 'trouver', 'veuillez'];
  const en = ['hello', 'thanks', 'price', 'supplier', 'mission', 'test', 'training', 'payment', 'how', 'the ', 'and ', 'you', 'for', 'with', 'what', 'please', 'i want', 'find', 'search', 'help', 'generate', 'subscription', 'cost', 'register', 'learn'];
  let fs = 0, es = 0;
  fr.forEach(w => { if (n.includes(w)) fs++; });
  en.forEach(w => { if (n.includes(w)) es++; });
  if (fs === 0 && es === 0) return LANG;
  return fs >= es ? 'fr' : 'en';
}

function hasAny(n, words) { return words.some(w => n.includes(w)); }

const WILAYA_ALIASES = {
  'alger': 'Alger', 'algiers': 'Alger', 'الجزائر': 'Alger', 'العاصمة': 'Alger',
  'oran': 'Oran', 'وهران': 'Oran',
  'blida': 'Blida', 'البليدة': 'Blida',
  'constantine': 'Constantine', 'قسنطينة': 'Constantine',
  'bejaia': 'Béjaïa', 'بجاية': 'Béjaïa',
  'setif': 'Sétif', 'سطيف': 'Sétif',
  'annaba': 'Annaba', 'عنابة': 'Annaba', 'tlemcen': 'Tlemcen', 'تلمسان': 'Tlemcen',
  'batna': 'Batna', 'باتنة': 'Batna', 'djelfa': 'Djelfa', 'الجلفة': 'Djelfa',
  'tizi ouzou': 'Tizi Ouzou', 'تيزي وزو': 'Tizi Ouzou', 'ouargla': 'Ouargla', 'ورقلة': 'Ouargla',
  'mostaganem': 'Mostaganem', 'مستغانم': 'Mostaganem', 'boumerdes': 'Boumerdès', 'بومرداس': 'Boumerdès',
};

/* ================= TEXTES DU BOT ================= */
const BOT_TEXT = {
  fr: {
    name: 'Assistant FeydaLink',
    online: 'En ligne · FR / EN / عربي',
    ph: 'Écrivez votre message...',
    typing: 'L’assistant écrit...',
    greeting: 'Bonjour 👋 Je suis l’assistant FeydaLink. Je peux chercher un fournisseur ou une mission pour vous, expliquer les tarifs, vous lancer dans le test de compétences ou générer un BPP. Par quoi on commence ?',
    pricing: 'Voici l’essentiel : les talents et étudiants ont un accès gratuit permanent + 3 mois Pro offerts au lancement. Les entreprises B2B démarrent à 4 500 DZD/mois (Starter), les fournisseurs à 7 900 DZD/mois (Pro). Paiement local : CIB, Edahabia, BaridiMob ou virement. 0% de commission en Phase 1.',
    register: 'Pour vous inscrire : choisissez d’abord votre profil (Entreprise, Freelance, Fournisseur ou Formateur) dans le menu latéral, puis complétez la vérification CNRC/NIF dans « Messages & KYC ». Si vous êtes freelance, passez d’abord le test de compétences pour débloquer le badge vérifié.',
    test: 'Parfait ! Le test de compétences se fait avec l’assistant : vous choisissez un domaine (Design, E-commerce, Dev, Marketing, Contenu), puis soit vous passez l’examen de qualification pour vous inscrire comme freelance, soit un test de niveau pour recevoir des formations adaptées. On y va ?',
    learn: 'Bonne décision ! Faites le test de niveau dans l’assistant Compétences : il détecte votre niveau (Débutant / Intermédiaire / Avancé) et vous propose les formations adaptées à votre domaine, avec prix et format. C’est la façon la plus rapide de devenir employable.',
    payment: 'FeydaLink accepte les paiements locaux via Chargily Pay : carte CIB, Edahabia, BaridiMob (RIP) et virement bancaire B2B avec facture NIF/RC. Tout se simule dans « Abonnements » sans aucun débit réel (mode démo).',
    suppliers: 'Voici les fournisseurs vérifiés CNRC de la plateforme. Dites-moi une wilaya (ex : « fournisseur à Oran ») ou une catégorie (emballage, livraison, impression…) et je cherche pour vous.',
    missions: 'Voici les missions ouvertes en ce moment. Dites-moi un domaine (marketing, design, dev, contenu) et je filtre les opportunités pour vous.',
    bpp: 'Le générateur BPP (Business Project Plan) est gratuit et illimité : en 60 secondes, il structure votre fiche projet (problème, valeur, cible, modèle, budget, checklist CNRC & KPIs). C’est notre lead magnet pour attirer les porteurs de projet. Je vous y emmène ?',
    kyc: 'La vérification KYC protège tout l’écosystème : entreprises et fournisseurs via le registre de commerce CNRC + NIF, freelances via la carte Auto-Entrepreneur ou l’attestation étudiant. Vos données restent conformes à la Loi 18-07 (ANPDP) : consentement explicite et droit de suppression.',
    help: 'Je peux : chercher un fournisseur (par wilaya ou catégorie), trouver une mission (par domaine), expliquer les tarifs et paiements, lancer le test de compétences, générer un BPP ou expliquer la vérification KYC. Essayez par exemple : « fournisseur à Alger » ou « mission design ».',
    thanks: 'Avec plaisir ! Si vous avez besoin d’autre chose, je suis là. Bonne chance avec votre projet 🚀',
    fallback: 'Je n’ai pas tout compris, mais je peux vous aider sur : fournisseurs, missions, tarifs, paiement, test de compétences, formations ou BPP. Reformulez ou touchez un bouton ci-dessous 👇',
    sup_found: 'J’ai trouvé {n} fournisseur(s) pour « {q} » :',
    sup_none: 'Aucun fournisseur ne correspond à « {q} » pour le moment. Essayez une autre wilaya ou catégorie.',
    mis_found: 'J’ai trouvé {n} mission(s) dans le domaine « {q} » :',
    mis_none: 'Aucune mission dans « {q} » pour le moment. Essayez un autre domaine.',
    quote_btn: 'Demander un devis',
    apply_btn: 'Postuler',
    chips: [
      { label: 'Voir les fournisseurs', action: 'nav:suppliers' },
      { label: 'Voir les missions', action: 'nav:missions' },
      { label: 'Tarifs', action: 'bot:pricing' },
      { label: 'Test de compétences', action: 'start_comp' },
      { label: 'Générateur BPP', action: 'nav:bpp' },
      { label: 'Aide', action: 'bot:help' },
    ],
  },
  en: {
    name: 'FeydaLink Assistant',
    online: 'Online · FR / EN / AR',
    ph: 'Type your message...',
    typing: 'The assistant is typing...',
    greeting: 'Hello 👋 I’m the FeydaLink assistant. I can search for a supplier or a mission for you, explain pricing, start the skills test, or generate a BPP. What shall we start with?',
    pricing: 'Here’s the essentials: talents and students get permanent free access + 3 months of Pro free at launch. B2B businesses start at 4,500 DZD/month (Starter), suppliers at 7,900 DZD/month (Pro). Local payment: CIB, Edahabia, BaridiMob or bank transfer. 0% commission in Phase 1.',
    register: 'To sign up: first choose your profile (Business, Freelancer, Supplier or Trainer) in the sidebar, then complete CNRC/NIF verification in "Messages & KYC". If you’re a freelancer, take the skills test first to unlock the verified badge.',
    test: 'Great! The skills test works with the assistant: you choose a field (Design, E-commerce, Dev, Marketing, Content), then either take the qualification exam to register as a freelancer, or a level test to get tailored training. Shall we go?',
    learn: 'Good decision! Take the level test in the Skills assistant: it detects your level (Beginner / Intermediate / Advanced) and suggests training tailored to your field, with prices and formats. It’s the fastest way to become hireable.',
    payment: 'FeydaLink accepts local payments via Chargily Pay: CIB card, Edahabia, BaridiMob (RIP) and B2B bank transfer with NIF/RC invoice. Everything can be simulated in "Subscriptions" with no real charge (demo mode).',
    suppliers: 'Here are the CNRC-verified suppliers on the platform. Tell me a wilaya (e.g. "supplier in Oran") or a category (packaging, delivery, printing…) and I’ll search for you.',
    missions: 'Here are the currently open missions. Tell me a field (marketing, design, dev, content) and I’ll filter the opportunities for you.',
    bpp: 'The BPP generator (Business Project Plan) is free and unlimited: in 60 seconds it structures your project sheet (problem, value, target, model, budget, CNRC checklist & KPIs). It’s our lead magnet to attract project owners. Shall I take you there?',
    kyc: 'KYC verification protects the whole ecosystem: businesses and suppliers via the CNRC trade register + NIF, freelancers via the Auto-Entrepreneur card or student certificate. Your data stays compliant with Law 18-07 (ANPDP): explicit consent and deletion rights.',
    help: 'I can: search for a supplier (by wilaya or category), find a mission (by field), explain pricing and payments, start the skills test, generate a BPP, or explain KYC verification. Try for example: "supplier in Algiers" or "design mission".',
    thanks: 'You’re welcome! If you need anything else, I’m here. Good luck with your project 🚀',
    fallback: 'I didn’t quite get that, but I can help with: suppliers, missions, pricing, payment, skills test, training or BPP. Rephrase or tap a button below 👇',
    sup_found: 'I found {n} supplier(s) for "{q}":',
    sup_none: 'No supplier matches "{q}" for now. Try another wilaya or category.',
    mis_found: 'I found {n} mission(s) in the "{q}" field:',
    mis_none: 'No mission in "{q}" for now. Try another field.',
    quote_btn: 'Request a quote',
    apply_btn: 'Apply',
    chips: [
      { label: 'View suppliers', action: 'nav:suppliers' },
      { label: 'View missions', action: 'nav:missions' },
      { label: 'Pricing', action: 'bot:pricing' },
      { label: 'Skills test', action: 'start_comp' },
      { label: 'BPP generator', action: 'nav:bpp' },
      { label: 'Help', action: 'bot:help' },
    ],
  },
  ar: {
    name: 'مساعد FeydaLink',
    online: 'متصل · FR / EN / عربي',
    ph: 'اكتب رسالتك...',
    typing: 'المساعد يكتب...',
    greeting: 'مرحباً 👋 أنا مساعد FeydaLink. نقدر نبحث لك على مورّد أو مهمة، نشرح لك الأسعار، نبدا لك اختبار المهارات أو نولّد لك BPP. منين نبداو؟',
    pricing: 'الخلاصة: الكفاءات والطلبة عندهم وصول مجاني دائم + 3 أشهر Pro مجاناً عند الإطلاق. الشركات B2B تبدا من 4 500 دج/شهر (Starter)، والمورّدون من 7 900 دج/شهر (Pro). الدفع محلي: CIB، Edahabia، BaridiMob أو تحويل بنكي. عمولة 0% في المرحلة 1.',
    register: 'باش تسجّل: اختر أولاً الدور تاعك (شركة، مستقل، مورّد أو مكوّن) من القائمة الجانبية، ثم كمّل التحقق CNRC/NIF في «الرسائل والتحقق». إذا كنت مستقل، اجتز اختبار المهارات أولاً باش تفتح الشارة الموثّقة.',
    test: 'ممتاز! اختبار المهارات يتم مع المساعد: تختار مجال (تصميم، تجارة إلكترونية، تطوير، تسويق، محتوى)، ثم إما تجتاز امتحان التأهيل باش تسجّل كمستقل، أو اختبار مستوى باش تستقبل تكوينات مناسبة. نبداو؟',
    learn: 'قرار مليح! اجتز اختبار المستوى في مساعد المهارات: يكتشف مستواك (مبتدئ / متوسط / متقدم) ويقترح عليك تكوينات مناسبة لمجالك، بالأسعار والصيغ. هذي أسرع طريقة باش تولي قابل للتوظيف.',
    payment: 'FeydaLink يقبل الدفع المحلي عبر Chargily Pay: بطاقة CIB، Edahabia، BaridiMob (RIP) وتحويل بنكي B2B مع فاتورة NIF/RC. كلش يتجرب في «الاشتراكات» بدون أي خصم حقيقي (وضع العرض).',
    suppliers: 'هاذو المورّدون الموثّقون CNRC في المنصة. قلّي ولاية (مثال: «مورّد في وهران») أو فئة (تغليف، توصيل، طباعة…) ونبحث لك.',
    missions: 'هاذو المهام المفتوحة حالياً. قلّي مجال (تسويق، تصميم، تطوير، محتوى) ونفلتر لك الفرص.',
    bpp: 'مولّد BPP (خطة مشروع) مجاني وغير محدود: في 60 ثانية يهيكل ورقة مشروعك (المشكلة، القيمة، الهدف، النموذج، الميزانية، قائمة CNRC والمؤشرات). هو أداة الجذب تاعنا لأصحاب المشاريع. نديك ليه؟',
    kyc: 'التحقق KYC يحمي المنظومة كاملة: الشركات والمورّدون عبر السجل التجاري CNRC + NIF، والمستقلون عبر بطاقة المقاول الذاتي أو شهادة طالب. بياناتك تبقى مطابقة للقانون 18-07 (ANPDP): موافقة صريحة وحق الحذف.',
    help: 'نقدر: نبحث على مورّد (بولاية أو فئة)، نلقى لك مهمة (بمجال)، نشرح الأسعار والدفع، نبدا اختبار المهارات، نولّد BPP أو نشرح التحقق KYC. جرّب مثلاً: «مورّد في الجزائر» أو «مهمة تصميم».',
    thanks: 'العفو! إذا احتجت حاجة أخرى، أنا هنا. بالتوفيق في مشروعك 🚀',
    fallback: 'ما فهمتكش مليح، بصح نقدر نعاونك في: المورّدين، المهام، الأسعار، الدفع، اختبار المهارات، التكوين أو BPP. عاود الصياغة أو اضغط على زر من تحت 👇',
    sup_found: 'لقيت {n} مورّد(ين) لـ«{q}»:',
    sup_none: 'ما كاش مورّد يطابق «{q}» حالياً. جرّب ولاية أو فئة أخرى.',
    mis_found: 'لقيت {n} مهمة في مجال «{q}»:',
    mis_none: 'ما كاش مهمة في «{q}» حالياً. جرّب مجال آخر.',
    quote_btn: 'اطلب عرض سعر',
    apply_btn: 'ترشّح',
    chips: [
      { label: 'شوف المورّدين', action: 'nav:suppliers' },
      { label: 'شوف المهام', action: 'nav:missions' },
      { label: 'الأسعار', action: 'bot:pricing' },
      { label: 'اختبار المهارات', action: 'start_comp' },
      { label: 'مولّد BPP', action: 'nav:bpp' },
      { label: 'مساعدة', action: 'bot:help' },
    ],
  },
};

/* Intent detection uses explicit phrases and token boundaries, not arbitrary substrings.
   We prefer a clarification over an ungrounded guess. */
function normalizedText(s) {
  return norm(s).replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ')
    .split(' ').map(w => /^ال[\u0621-\u064a]{3,}$/.test(w) ? w.slice(2) : w).join(' ');
}
function matches(s, phrase) {
  const x = normalizedText(s), y = normalizedText(phrase);
  return !!y && (` ${x} `).includes(` ${y} `);
}
function anyMatch(text, terms) { return terms.some(t => matches(text, t)); }
const INTENTS = {
  suppliers: ['fournisseur','fournisseurs','supplier','suppliers','vendor','vendors','مورّد','مورد','موردين','الموردين','مورّدين','مزود','مزودين','fournisseurat','mouwared'],
  missions: ['mission','missions','job','jobs','task','tasks','opportunite','opportunity','مهام','مهمة','مهمه','فرصة عمل','فرص عمل','خدمة','خدمات','خدمه','نخدم','نلقى خدمة','نقلب على خدمة','freelance job'],
  pricing: ['prix','tarif','tarifs','price','prices','pricing','cost','combien','شحال','chhal','سعر','اسعار','ثمن','تكلفة','تكلفه','abonnement','subscription','اشتراك','باقات'],
  payment: ['paiement','payement','payment','pay','payer','الدفع','دفع','نخلص','خلص','ندفع','خلاص','chargily','cib','edahabia','baridimob','virement'],
  test: ['test','quiz','examen','exam','skills test','skill test','اختبار','امتحان','تقييم','تست','كفاءات','competences','compétences','تحديد المستوى'],
  learn: ['formation','formations','training','course','courses','learn','learning','apprendre','تعلم','نتعلم','تعليم','دورة','دورات','تكوين','تكوينات','فورماسيون','نتكون','netaalem','nt3alem'],
  register: ['inscription','inscrire','inscris','register','registration','sign up','create account','creer un compte','تسجيل','نسجل','نسجل روحي','نسجل نفسي','انشاء حساب','حساب','اشترك','انضم'],
  bpp: ['bpp','business plan','business project plan','خطة مشروع','خطة عمل','plan d affaires','plan projet','مولد المشروع'],
  kyc: ['kyc','cnrc','nif','verification identite','identity verification','تحقق الهوية','التحقق من الهوية','وثائق','وثيقة'],
  greeting: ['salam','bonjour','hello','hi','hey','salut','azul','مرحبا','السلام عليكم','سلام','اهلا','واش راك','لاباس','صباح الخير','مساء الخير'],
  thanks: ['merci','thanks','thank you','شكرا','صحيت','يعطيك الصحة','بارك الله فيك'],
  help: ['aide','help','مساعدة','مساعده','عاون','عاوني','what can you do','واش تقدر تدير','كيف تستخدم المنصة']
};
const SUP_CATS = {
  emballage:['emballage','packaging','carton','boxes','box','تغليف','علب','كرتون','امبالاج'],
  livraison:['livraison','delivery','shipping','توصيل','تسليم','ليفريزون'],
  impression:['impression','printing','print','طباعة','طباعه'], textile:['textile','fabric','نسيج','قماش'],
  it:['materiel informatique','informatique','equipment','عتاد','معدات']
};
const MISSION_DOMAINS = {
  marketing:['marketing','تسويق','ماركتينغ'], design:['design','designer','تصميم','ديزاين'],
  dev:['developpement','developer','development','web','dev','تطوير','برمجة','برمجه','ديفلوبمون'],
  contenu:['contenu','content','video','reels','محتوى','فيديو','مونتاج']
};
function findAlias(text, map) {
  return Object.entries(map).find(([key, words]) => anyMatch(text, [key, ...words]))?.[0] || null;
}
function findWilaya(text) {
  return Object.entries(WILAYA_ALIASES).find(([alias]) => matches(text, alias))?.[1] || null;
}
function botIntent(text) {
  const found = Object.keys(INTENTS).filter(key => anyMatch(text, INTENTS[key]));
  const substantive = found.filter(x => !['greeting','thanks','help'].includes(x));
  if (!substantive.length) return found[0] || 'fallback';
  // A search is distinct from requests about registration, testing, pricing or payment.
  if (substantive.includes('payment')) return 'payment';
  if (substantive.includes('pricing') && (substantive.includes('suppliers') || findAlias(text, SUP_CATS) || substantive.includes('learn'))) return 'price_clarify';
  if (substantive.includes('pricing')) return 'pricing';
  if (substantive.includes('register')) return 'register';
  if (substantive.includes('test')) return 'test';
  if (substantive.includes('learn')) return 'learn';
  if (substantive.includes('bpp')) return 'bpp';
  if (substantive.includes('kyc')) return 'kyc';
  if (substantive.includes('suppliers') && substantive.includes('missions')) return 'ambiguous';
  return substantive[0];
}
function botSearch(text, intent, lang) {
  const n = norm(text);
  const BT = BOT_TEXT[lang];
  const local = obj => typeof obj === 'object' && obj !== null ? (obj[lang] || obj.fr || '') : (obj || '');
  if (intent === 'suppliers') {
    const wilaya = findWilaya(text), cat = findAlias(text, SUP_CATS);
    if (!wilaya && !cat) return null;
    const list = SUPPLIERS.filter(s => (!wilaya || s.wilaya === wilaya) && (!cat || s.category === cat));
    const q = [wilaya, cat ? local(CATEGORIES[cat]) : ''].filter(Boolean).join(' · ');
    if (!list.length) return { html: BT.sup_none.replace('{q}', q), chips: BT.chips };
    const cards = list.map(s => `
      <div class="bot-card">
        <div class="bot-card-head">
          <div class="avatar" style="width:34px;height:34px;font-size:11px;">${s.initials}</div>
          <div style="min-width:0;"><strong style="font-size:13px;">${s.name}</strong>
          <div class="text-muted" style="font-size:11px;">${local(CATEGORIES[s.category])} · ${s.wilaya} · ★ ${s.rating}</div></div>
          ${s.verified ? '<span class="badge badge-neutral">CNRC · DEMO</span>' : ''}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;gap:8px;">
          <strong class="text-orange mono" style="font-size:12px;">${s.priceRange}</strong>
          <button class="btn btn-primary btn-sm" onclick="openQuoteModal('${s.id}')">${BT.quote_btn}</button>
        </div>
      </div>`).join('');
    return { html: BT.sup_found.replace('{n}', list.length).replace('{q}', q) + `<div class="comp-cards">${cards}</div>`, chips: BT.chips };
  }
  if (intent === 'missions') {
    const dom = findAlias(text, MISSION_DOMAINS);
    if (!dom) return null;
    const list = MISSIONS.filter(m => m.category === dom);
    if (!list.length) return { html: BT.mis_none.replace('{q}', local(CATEGORIES[dom])), chips: BT.chips };
    const cards = list.map(m => `
      <div class="bot-card">
        <span class="badge badge-orange" style="margin-bottom:6px;">${local(CATEGORIES[m.category])}</span>
        <strong style="font-size:13px;display:block;">${local(m.title)}</strong>
        <div class="text-muted" style="font-size:11px;margin:3px 0 8px;">${m.company} · ${m.budget}</div>
        <div style="display:flex;justify-content:flex-end;">
          <button class="btn btn-primary btn-sm" onclick="openApplyModal('${m.id}')">${BT.apply_btn} →</button>
        </div>
      </div>`).join('');
    return { html: BT.mis_found.replace('{n}', list.length).replace('{q}', local(CATEGORIES[dom])) + `<div class="comp-cards">${cards}</div>`, chips: BT.chips };
  }
  return null;
}

// All advice below explicitly describes the current demo, not a real service.
const SAFE_REPLIES = {
  fr: {
    register: 'Pour un profil freelance de démonstration : ouvrez Compétences & Test, choisissez un domaine, puis « proposer mes services ». À 80 % ou plus, un formulaire démo apparaît. Aucun compte réel ni vérification d’identité n’est créé.',
    payment: 'Dans Abonnements, le paiement est simulé : aucun débit ni connexion à Chargily. Les moyens affichés sont des options envisagées, à vérifier avant lancement.',
    kyc: 'Les badges et contrôles KYC sont fictifs dans cette démo. Aucun document ni identité n’est vérifié, et la conformité légale reste à valider.',
    learn: 'Pour découvrir les formations fictives, ouvrez Compétences & Test et choisissez « apprendre ». Un test de 5 questions propose un niveau indicatif ; ce n’est ni une certification ni une évaluation validée.',
    test: 'Dans Compétences & Test, choisissez un domaine puis qualification freelance ou diagnostic de niveau. Le seuil de 80 % et les résultats sont uniquement indicatifs.',
    pricing: 'Tarifs hypothétiques mensuels : talents gratuits avec 3 mois Pro offerts ; entreprise Starter 4 500 DZD ; fournisseur Pro 7 900 DZD. Ils sont à valider et aucun paiement réel n’est effectué.',
    suppliers: 'Je peux filtrer les fournisseurs fictifs par wilaya ou catégorie. Par exemple : « fournisseur emballage à Alger ». Quelle catégorie ou wilaya recherchez-vous ?',
    missions: 'Je peux filtrer les missions fictives par domaine. Par exemple : « mission design ». Quel domaine recherchez-vous ?',
    ambiguous: 'Vous cherchez un fournisseur ou une mission freelance ? Précisez votre choix pour que je recherche au bon endroit.',
    fallback: 'Je ne suis pas sûr d’avoir compris. Je peux aider sur les fournisseurs, missions, tarifs, paiement, BPP et tests. Essayez « fournisseur à Oran » ou précisez votre besoin.',
    price_clarify: 'Vous demandez le prix d’un fournisseur ou d’une formation, pas celui de l’abonnement ? Précisez la catégorie et la wilaya, ou le nom de la formation.',
    scope: 'Résultats de démonstration, pas de recherche sur Internet. ',
  },
  en: {
    register: 'To create a demo freelancer profile, open Skills & Test, choose a field and “offer services”. A demo form appears at 80% or more. No real account or identity verification is created.',
    payment: 'Payments under Subscriptions are simulations: no charge and no connection to Chargily. Displayed methods are proposed options to validate before launch.',
    kyc: 'KYC checks and badges in this demo are fictional. No documents or identity are verified, and legal compliance needs validation.',
    learn: 'Open Skills & Test and choose “learn” to see sample training. The five-question assessment gives an indicative level, not a validated assessment or certification.',
    test: 'In Skills & Test, choose a field and then freelance qualification or a level diagnostic. The 80% threshold and results are indicative only.',
    pricing: 'Hypothetical monthly prices: talents free with three months of Pro; business Starter 4,500 DZD; supplier Pro 7,900 DZD. Prices require validation and no real payment is made.',
    suppliers: 'I can filter fictional suppliers by wilaya or category. For example: “packaging supplier in Algiers”. What category or wilaya do you want?',
    missions: 'I can filter fictional missions by field. For example: “design mission”. What field do you want?',
    ambiguous: 'Are you looking for a supplier or a freelance mission? Please choose so I can search the right list.',
    fallback: 'I’m not sure what you mean. I can help with suppliers, missions, pricing, payments, BPP and tests. Try “supplier in Oran” or clarify your request.',
    price_clarify: 'Are you asking for a supplier or training price rather than a subscription? Please specify the category and wilaya, or the training name.',
    scope: 'Demo results only; no internet search. ',
  },
  ar: {
    register: 'باش تدير ملف مستقل تجريبي: ادخل لاختبار المهارات، اختار المجال ثم «نقدم خدماتي». إذا جبت 80% أو أكثر يظهر فورم تجريبي. ما كاش حساب حقيقي ولا تحقق من الهوية.',
    payment: 'الدفع في صفحة الاشتراكات مجرد محاكاة: ما كاش خصم ولا ربط حقيقي بـChargily. طرق الدفع المقترحة لازم التحقق منها قبل الإطلاق.',
    kyc: 'شارات وخطوات التحقق KYC في هذا العرض خيالية، ما يتم التحقق من حتى وثيقة أو هوية، والامتثال القانوني يحتاج مراجعة.',
    learn: 'باش تشوف تكوينات تجريبية، ادخل لاختبار المهارات واختار «نتعلم». اختبار 5 أسئلة يعطي مستوى استرشادي فقط، ماشي شهادة أو تقييم مهني معتمد.',
    test: 'في اختبار المهارات تختار المجال ثم امتحان مستقل أو اختبار مستوى. العتبة 80% والنتائج تجريبية واستـرشادية فقط.',
    pricing: 'الأسعار الشهرية افتراضية: الكفاءات مجاناً مع 3 أشهر Pro؛ الشركات Starter بـ4,500 دج؛ المورد Pro بـ7,900 دج. الأسعار لازم تتأكد قبل الإطلاق، والدفع غير حقيقي.',
    suppliers: 'نقدر نفلتر الموردين التجريبيين حسب الولاية أو النوع. مثال: «مورد تغليف في الجزائر». واش هي الولاية أو الفئة اللي تبحث عليها؟',
    missions: 'نقدر نفلتر المهام التجريبية حسب المجال. مثال: «مهمة تصميم». واش هو المجال اللي تبحث عليه؟',
    ambiguous: 'راك تبحث على مورد ولا على مهمة فريلانس؟ حدّد لي باش نبحث في القائمة المناسبة.',
    fallback: 'ما فهمتش قصدك مليح. نقدر نعاونك في الموردين، المهام، الأسعار، الدفع، BPP والاختبارات. جرّب مثلاً «مورد في وهران» أو وضّح طلبك.',
    price_clarify: 'راك تسقسي على سعر مورد أو تكوين، ماشي سعر اشتراك؟ حدد الفئة والولاية أو اسم التكوين باش نعاونك.',
    scope: 'هذه نتائج تجريبية من التطبيق، ماشي بحث في الإنترنت. ',
  }
};
function botReply(text) {
  const lang = detectLang(text), bt = BOT_TEXT[lang], safe = SAFE_REPLIES[lang];
  BOT.lastLang = lang;
  const isExplicitTest = anyMatch(text, ['test','quiz','exam','examen','اختبار','امتحان']);
  if (!isExplicitTest) {
    const training = trainingReply(text, lang);
    if (training) return training;
  }
  const article = kbKnowledgeReply(text, lang);
  if (article) { BOT.flow = null; return article; }
  let intent = botIntent(text);
  const wilaya = findWilaya(text), cat = findAlias(text, SUP_CATS), dom = findAlias(text, MISSION_DOMAINS);
  // A short follow-up such as “Oran” or “design” refines the preceding search.
  if (['fallback','greeting'].includes(intent) && BOT.context && (wilaya || cat || dom)) intent = BOT.context;
  if (intent === 'suppliers' || intent === 'missions') {
    if (BOT.context !== intent) BOT.filters = {};
    BOT.context = intent;
    if (wilaya) BOT.filters.wilaya = wilaya;
    if (cat && intent === 'suppliers') BOT.filters.cat = cat;
    if (dom && intent === 'missions') BOT.filters.dom = dom;
    const filters = BOT.filters;
    const query = intent === 'suppliers' ? [filters.wilaya, filters.cat].filter(Boolean).join(' ') : (filters.dom || '');
    const res = query ? botSearch(query, intent, lang) : null;
    if (res) { res.html = safe.scope + res.html; return res; }
  } else if (!['greeting','thanks','help','fallback','ambiguous'].includes(intent)) {
    BOT.context = null; BOT.filters = {};
  }
  return { html: safe[intent] || bt[intent] || safe.fallback, chips: bt.chips };
}

/* ================= UI DU BOT GÉNÉRAL ================= */
const BOT = { open: false, greeted: false, context: null, filters: {}, flow: null, training: null, lastLang: null };

function toggleBot() {
  BOT.open = !BOT.open;
  document.getElementById('botPanel').classList.toggle('hidden', !BOT.open);
  if (BOT.open && !BOT.greeted) {
    BOT.greeted = true;
    botPush('bot', BOT_TEXT[LANG].greeting, BOT_TEXT[LANG].chips);
  }
  if (BOT.open) setTimeout(() => { const i = document.getElementById('botInput'); if (i) i.focus(); }, 60);
}

function botPush(from, html, chips) {
  const box = document.getElementById('botMessages');
  if (!box) return;
  const div = document.createElement('div');
  div.className = 'bot-msg ' + from;
  div.innerHTML = html;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  if (chips !== undefined) {
    document.getElementById('botChips').innerHTML = chips.map(c =>
      `<button class="bot-chip" onclick="botChip(this)" data-action="${c.action}">${c.label}</button>`).join('');
  }
}

function botChip(btn) {
  const action = btn.dataset.action;
  const label = btn.textContent;
  if (action.startsWith('query:')) {
    const lang = BOT.lastLang || LANG;
    const prompts = {ar:{learn:'نتعلم',teach:'نقدم تكوين'},fr:{learn:'apprendre',teach:'proposer une formation'},en:{learn:'learn',teach:'teach a course'}};
    botPush('user', escapeHtml(label)); botThink(prompts[lang][action.slice(6)]); return;
  }
  if (action.startsWith('domain:')) {
    const id = action.slice(7), lang = BOT.lastLang || LANG;
    const d = DOMAINS.find(x => x.id === id);
    if (d) { botPush('user', escapeHtml(label)); botThink(d.name[lang]); }
    return;
  }
  if (action.startsWith('comp:')) {
    const [, id, goal] = action.split(':');
    if (!DOMAINS.some(d => d.id === id) || goal !== 'learn') return;
    if (STATE.view === 'landing') openApp('academy'); else navigate('academy');
    compStart(); compPickDomain(id); compPickGoal(goal); toggleBot(); return;
  }
  if (action.startsWith('nav:')) { if (STATE.view === 'landing') openApp(action.slice(4)); else navigate(action.slice(4)); toggleBot(); return; }
  if (action === 'start_comp') { if (STATE.view === 'landing') openApp('academy'); else navigate('academy'); compStart(); toggleBot(); return; }
  if (action.startsWith('bot:')) {
    botPush('user', escapeHtml(label));
    const key = action.slice(4); botPush('bot', SAFE_REPLIES[LANG][key] || BOT_TEXT[LANG][key] || SAFE_REPLIES[LANG].fallback, BOT_TEXT[LANG].chips);
    return;
  }
}

function botSend(e) {
  e.preventDefault();
  const inp = document.getElementById('botInput');
  const text = inp.value.trim();
  if (!text) return;
  inp.value = '';
  botPush('user', escapeHtml(text));
  botThink(text);
}

function botThink(text) {
  const r = botReply(text);
  botPush('bot', r.html, r.chips);
}

/* =====================================================
   ASSISTANT COMPÉTENCES — Flux conversationnel
   ===================================================== */
const COMP_TEXT = {
  fr: {
    welcome: 'Bienvenue dans l’assistant Compétences 👋 Je vais vous aider à progresser ou à vous lancer comme freelance. D’abord, choisissez votre domaine :',
    goal: 'Parfait, domaine « {d} ». Que voulez-vous faire ?',
    offer: '🎯 Proposer mes services (examen de qualification)',
    learn: '📚 Apprendre le domaine (test de niveau)',
    back: '← Changer de domaine',
    q: 'Question {n}/{total}',
    correct: '✅ Bonne réponse !',
    wrong: '❌ Pas tout à fait. La bonne réponse était : {a}',
    use_buttons: 'Répondez en cliquant sur une option ci-dessus 👆',
    hint_start: 'Choisissez un domaine ci-dessus pour commencer 👆',
    hint_goal: 'Choisissez « Proposer mes services » ou « Apprendre le domaine » ci-dessus 👆',
    hint_done: 'Parcours terminé ! Touchez « Recommencer » pour un nouveau domaine, ou parcourez les formations ci-dessous.',
    qualified: '🎉 Félicitations ! Vous avez obtenu {s}% — vous êtes <strong>qualifié</strong> pour proposer vos services en {d}. Complétez votre inscription freelance ci-dessous pour apparaître dans « Freelances & Portfolios » avec un score de test démo (identité non vérifiée).',
    not_qualified: 'Vous avez obtenu {s}%. Pour protéger la qualité de la plateforme, le seuil de qualification est de 80%. Pas de panique : c’est exactement pour ça que FeydaLink existe. Faites le test de niveau pour recevoir un parcours de formation adapté, puis repassez l’examen.',
    level: 'Votre niveau estimé en {d} : <strong>{lvl}</strong>. Voici les formations recommandées pour progresser efficacement :',
    levels: { debutant: 'Débutant', intermediaire: 'Intermédiaire', confirme: 'Avancé' },
    enroll: 'S’inscrire',
    enrolled: '✓ Pré-inscrit',
    enroll_done: 'Inscription demandée pour « {t} ». Simulation uniquement : aucune demande réelle n’est envoyée. 📚',
    reg_title: 'Inscription freelance — {d}',
    reg_name: 'Nom complet',
    reg_email: 'Email professionnel',
    reg_wilaya: 'Wilaya',
    reg_rate: 'Tarif journalier indicatif (DZD)',
    reg_submit: 'Valider mon inscription',
    reg_done: '🎉 Inscription validée ! Bienvenue {name} — votre profil freelance « {d} » est maintenant visible dans « Freelances & Portfolios » avec le badge {s}%. Vous pouvez postuler aux missions dès maintenant.',
    view_profile: 'Voir mon profil',
    restart: '↺ Recommencer',
    level_test: 'Faire le test de niveau',
    see_formations: 'Voir les formations',
  },
  en: {
    welcome: 'Welcome to the Skills assistant 👋 I’ll help you progress or launch as a freelancer. First, choose your field:',
    goal: 'Perfect, "{d}" field. What would you like to do?',
    offer: '🎯 Offer my services (qualification exam)',
    learn: '📚 Learn the field (level test)',
    back: '← Change field',
    q: 'Question {n}/{total}',
    correct: '✅ Correct!',
    wrong: '❌ Not quite. The correct answer was: {a}',
    use_buttons: 'Please answer by clicking an option above 👆',
    hint_start: 'Choose a field above to start 👆',
    hint_goal: 'Choose "Offer my services" or "Learn the field" above 👆',
    hint_done: 'Journey complete! Tap "Start over" for a new field, or browse the training below.',
    qualified: '🎉 Congratulations! You scored {s}% — you are <strong>qualified</strong> to offer your services in {d}. Complete your freelancer registration below to appear in "Freelancers & Portfolios" with a demo test score (identity not verified).',
    not_qualified: 'You scored {s}%. To protect platform quality, the qualification threshold is 80%. No worries: that’s exactly why FeydaLink exists. Take the level test to get a tailored training path, then retake the exam.',
    level: 'Your estimated level in {d}: <strong>{lvl}</strong>. Here are the recommended training courses to progress effectively:',
    levels: { debutant: 'Beginner', intermediaire: 'Intermediate', confirme: 'Advanced' },
    enroll: 'Enroll',
    enrolled: '✓ Pre-enrolled',
    enroll_done: 'Enrollment requested for "{t}". Demo only: no real request is sent. 📚',
    reg_title: 'Freelancer registration — {d}',
    reg_name: 'Full name',
    reg_email: 'Professional email',
    reg_wilaya: 'Wilaya',
    reg_rate: 'Indicative daily rate (DZD)',
    reg_submit: 'Confirm my registration',
    reg_done: '🎉 Registration validated! Welcome {name} — your "{d}" freelancer profile is now visible in "Freelancers & Portfolios" with the {s}% badge. You can apply to missions right away.',
    view_profile: 'View my profile',
    restart: '↺ Start over',
    level_test: 'Take the level test',
    see_formations: 'View training',
  },
  ar: {
    welcome: 'مرحباً بك في مساعد المهارات 👋 راح نعاونك تتقدم أو تنطلق كمستقل. أولاً، اختر المجال تاعك:',
    goal: 'ممتاز، مجال «{d}». واش تحب تدير؟',
    offer: '🎯 نقدم خدماتي (امتحان تأهيل)',
    learn: '📚 نتعلم المجال (اختبار مستوى)',
    back: '← غيّر المجال',
    q: 'السؤال {n}/{total}',
    correct: '✅ إجابة صحيحة!',
    wrong: '❌ ماشي بالضبط. الإجابة الصحيحة كانت: {a}',
    use_buttons: 'جاوب بالضغط على خيار من فوق 👆',
    hint_start: 'اختر مجال من فوق باش نبداو 👆',
    hint_goal: 'اختر «نقدم خدماتي» أو «نتعلم المجال» من فوق 👆',
    hint_done: 'كملنا المسار! اضغط «إعادة البدء» لمجال جديد، أو تصفح التكوينات من تحت.',
    qualified: '🎉 مبروك! جبت {s}% — أنت <strong>مؤهل</strong> لتقديم خدماتك في {d}. كمّل تسجيلك كمستقل من تحت باش تظهر في «مستقلون ومعارض أعمال» مع نتيجة اختبار تجريبية (دون التحقق من الهوية).',
    not_qualified: 'جبت {s}%. باش نحميو جودة المنصة، عتبة التأهيل هي 80%. ما تخافش: لهذا بالضبط وُجد FeydaLink. اجتز اختبار المستوى باش تستقبل مسار تكوين مناسب، ثم عاود الامتحان.',
    level: 'مستواك التقديري في {d}: <strong>{lvl}</strong>. هاذو التكوينات الموصى بها باش تتقدم بفعالية:',
    levels: { debutant: 'مبتدئ', intermediaire: 'متوسط', confirme: 'متقدم' },
    enroll: 'سجّل',
    enrolled: '✓ مسجّل مسبقاً',
    enroll_done: 'تم طلب التسجيل لـ«{t}». هذا مجرد عرض تجريبي: لم يُرسل أي طلب حقيقي. 📚',
    reg_title: 'التسجيل كمستقل — {d}',
    reg_name: 'الاسم الكامل',
    reg_email: 'البريد المهني',
    reg_wilaya: 'الولاية',
    reg_rate: 'السعر اليومي الاسترشادي (دج)',
    reg_submit: 'تأكيد التسجيل',
    reg_done: '🎉 تم التحقق من التسجيل! مرحباً {name} — ملفك كمستقل «{d}» أصبح ظاهراً الآن في «مستقلون ومعارض أعمال» مع شارة {s}%. تقدر تترشح للمهام مباشرة.',
    view_profile: 'شوف ملفي',
    restart: '↺ إعادة البدء',
    level_test: 'اجتز اختبار المستوى',
    see_formations: 'شوف التكوينات',
  },
};

function CTEXT(lang) { return COMP_TEXT[lang] || COMP_TEXT.fr; }

const COMP = { step: 'idle', domainId: null, goal: null, qIndex: 0, answers: [], messages: [], chips: [], score: null, level: null, registered: null };

function compPush(from, html, chips) {
  COMP.messages.push({ from, html });
  if (chips !== undefined) COMP.chips = chips;
  compRender();
}

function compRender() {
  const box = document.getElementById('compMessages');
  if (!box) return;
  box.innerHTML = COMP.messages.map(m => `<div class="bot-msg ${m.from}">${m.html}</div>`).join('');
  const chipsBox = document.getElementById('compChips');
  if (chipsBox) {
    chipsBox.innerHTML = COMP.chips.map(c =>
      `<button class="bot-chip" onclick="compChip(this)" data-action="${c.action}">${c.label}</button>`).join('');
  }
  box.scrollTop = box.scrollHeight;
}

function compChip(btn) {
  const [cmd, arg] = btn.dataset.action.split(':');
  if (cmd === 'comp_domain') compPickDomain(arg);
  else if (cmd === 'comp_goal') compPickGoal(arg);
  else if (cmd === 'comp_answer') compAnswer(parseInt(arg, 10));
  else if (cmd === 'comp_enroll') compEnroll(arg);
  else if (cmd === 'comp_restart') compStart();
  else if (cmd === 'comp_level') { COMP.goal = 'learn'; compStartQuiz('learn'); }
  else if (cmd === 'comp_formations') compShowFormations();
  else if (cmd === 'comp_profile') { STATE.missionSubTab = 'talents'; navigate('missions'); }
  else if (cmd === 'comp_back') compStart();
}

function compStart() {
  COMP.session = (COMP.session || 0) + 1;
  COMP.step = 'domain'; COMP.domainId = null; COMP.goal = null;
  COMP.qIndex = 0; COMP.answers = []; COMP.answerLocked = false; COMP.score = null; COMP.level = null; COMP.registered = null;
  COMP.messages = [];
  compPush('bot', CTEXT(LANG).welcome,
    DOMAINS.map(d => ({ label: `${d.icon} ${L(d.name)}`, action: `comp_domain:${d.id}` })));
}

function compPickDomain(id) {
  COMP.domainId = id; COMP.step = 'goal';
  const d = DOMAINS.find(x => x.id === id);
  compPush('user', `${d.icon} ${L(d.name)}`);
  compPush('bot', CTEXT(LANG).goal.replace('{d}', L(d.name)), [
    { label: CTEXT(LANG).offer, action: 'comp_goal:offer' },
    { label: CTEXT(LANG).learn, action: 'comp_goal:learn' },
    { label: CTEXT(LANG).back, action: 'comp_back' },
  ]);
}

function compPickGoal(goal) {
  COMP.goal = goal;
  compPush('user', goal === 'offer' ? CTEXT(LANG).offer : CTEXT(LANG).learn);
  compStartQuiz(goal);
}

function compStartQuiz(goal) {
  COMP.step = 'quiz'; COMP.qIndex = 0; COMP.answers = [];
  compAskQuestion();
}

function compAskQuestion() {
  const d = DOMAINS.find(x => x.id === COMP.domainId);
  COMP.answerLocked = false;
  const q = d.questions[COMP.qIndex];
  const total = d.questions.length;
  const html = `
    <div class="comp-q-head">
      <span class="badge badge-orange">${CTEXT(LANG).q.replace('{n}', COMP.qIndex + 1).replace('{total}', total)}</span>
      <span class="text-muted" style="font-size:11px;">${L(d.name)}</span>
    </div>
    <div class="comp-q-text">${L(q.q)}</div>
    <div class="comp-opts">
      ${q.options.map((o, i) => `
        <button class="quiz-option" onclick="compAnswer(${i})">
          <span class="mono text-orange" style="font-weight:700;">0${i + 1}</span>
          <span>${L(o)}</span>
        </button>`).join('')}
    </div>`;
  compPush('bot', html, []);
}

function compAnswer(idx) {
  if (COMP.step !== 'quiz' || COMP.answerLocked) return;
  COMP.answerLocked = true;
  COMP.messages.forEach(m => { m.html = m.html.replace(/onclick="compAnswer\(\d+\)"/g, 'disabled'); });
  document.querySelectorAll('#compMessages .quiz-option').forEach(b => b.disabled = true);
  const d = DOMAINS.find(x => x.id === COMP.domainId);
  const q = d.questions[COMP.qIndex];
  COMP.answers[COMP.qIndex] = idx;
  compPush('user', L(q.options[idx]));
  const ok = idx === q.correct;
  const fb = COMP.goal === 'offer' ? ({fr:'Réponse enregistrée.',en:'Answer recorded.',ar:'تم تسجيل الإجابة.'}[LANG]) : (ok ? CTEXT(LANG).correct : CTEXT(LANG).wrong.replace('{a}', L(q.options[q.correct])));
  COMP.qIndex++;
  if (COMP.qIndex < d.questions.length) {
    compPush('bot', fb, []);
    const session = COMP.session; setTimeout(() => { if (session === COMP.session && COMP.step === 'quiz') compAskQuestion(); }, 500);
  } else {
    compPush('bot', fb, []);
    const session = COMP.session; setTimeout(() => { if (session === COMP.session && COMP.step === 'quiz') compFinish(); }, 700);
  }
}

function compFinish() {
  const d = DOMAINS.find(x => x.id === COMP.domainId);
  let ok = 0;
  d.questions.forEach((q, i) => { if (COMP.answers[i] === q.correct) ok++; });
  const score = Math.round((ok / d.questions.length) * 100);
  COMP.score = score; COMP.step = 'result';
  STATE.quiz = { step: 0, answers: COMP.answers.slice(), finished: true, score };
  trackEvent('skill_test_completed', 'micro', { score, domain: d.id });
  toast(`${t('toast.quiz_done')} ${score}% ${t('toast.badge_updated')}`);
  if (COMP.goal === 'offer') {
    if (score >= 80) {
      trackEvent('freelancer_qualified', 'macro', { domain: d.id, score });
      compPush('bot', CTEXT(LANG).qualified.replace('{s}', score).replace('{d}', L(d.name)), []);
      compShowRegisterForm(d);
    } else {
      compPush('bot', CTEXT(LANG).not_qualified.replace('{s}', score), [
        { label: CTEXT(LANG).level_test, action: 'comp_level' },
        { label: CTEXT(LANG).see_formations, action: 'comp_formations' },
        { label: CTEXT(LANG).restart, action: 'comp_restart' },
      ]);
    }
  } else {
    compShowLevel(d, score);
  }
}

function compFormationCard(f) {
  const booked = STATE.bookedCourses.includes(f.id);
  return `
    <div class="bot-card">
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
        <strong style="font-size:13px;">${L(f.title)}</strong>
        <span class="badge badge-orange" style="white-space:nowrap;">${L(LEVELS[f.level])}</span>
      </div>
      <div class="text-muted" style="font-size:11.5px;margin:4px 0;">${f.trainer} · ${L(f.format)}</div>
      <p class="text-sec" style="font-size:12px;margin:0 0 8px;">${L(f.desc)}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <strong class="text-orange mono">${f.price}</strong>
        ${booked
          ? `<span class="badge badge-green">${CTEXT(LANG).enrolled}</span>`
          : `<button class="btn btn-secondary btn-sm" onclick="compEnroll('${f.id}')">${CTEXT(LANG).enroll}</button>`}
      </div>
    </div>`;
}

function compShowLevel(d, score) {
  const lvl = score <= 20 ? 'debutant' : score <= 60 ? 'intermediaire' : 'confirme';
  COMP.level = lvl;
  const ordered = d.formations.filter(f => f.level === lvl).concat(d.formations.filter(f => f.level !== lvl));
  compPush('bot',
    CTEXT(LANG).level.replace('{d}', L(d.name)).replace('{lvl}', CTEXT(LANG).levels[lvl]) +
    `<div class="comp-cards">${ordered.map(compFormationCard).join('')}</div>`,
    [{ label: CTEXT(LANG).restart, action: 'comp_restart' }]);
}

function compShowFormations() {
  const d = DOMAINS.find(x => x.id === COMP.domainId);
  const lvl = COMP.level || 'debutant';
  compPush('bot',
    CTEXT(LANG).level.replace('{d}', L(d.name)).replace('{lvl}', CTEXT(LANG).levels[lvl]) +
    `<div class="comp-cards">${d.formations.map(compFormationCard).join('')}</div>`,
    [{ label: CTEXT(LANG).restart, action: 'comp_restart' }]);
}

function compShowRegisterForm(d) {
  const wilayas = ['Alger', 'Oran', 'Blida', 'Constantine', 'Béjaïa', 'Sétif', 'Tizi Ouzou', 'Annaba', 'Mostaganem', 'Autre'];
  const html = `
    <form class="comp-reg" onsubmit="compSubmitRegister(event)">
      <div class="comp-reg-title">${CTEXT(LANG).reg_title.replace('{d}', L(d.name))}</div>
      <div class="form-group"><label>${CTEXT(LANG).reg_name}</label><input id="regName" class="input" required placeholder="Ex : Amine Benali" /></div>
      <div class="form-group"><label>${CTEXT(LANG).reg_email}</label><input id="regEmail" type="email" class="input" required placeholder="amine@exemple.dz" /></div>
      <div class="grid-2" style="gap:10px;">
        <div class="form-group"><label>${CTEXT(LANG).reg_wilaya}</label><select id="regWilaya" class="select">${wilayas.map(w => `<option>${w}</option>`).join('')}</select></div>
        <div class="form-group"><label>${CTEXT(LANG).reg_rate}</label><input id="regRate" class="input" required value="4 000 DZD" /></div>
      </div>
      <button type="submit" class="btn btn-primary btn-block">${CTEXT(LANG).reg_submit}</button>
    </form>`;
  compPush('bot', html, []);
}

function compSubmitRegister(e) {
  e.preventDefault();
  const d = DOMAINS.find(x => x.id === COMP.domainId);
  if (COMP.goal !== 'offer' || COMP.score < 80 || COMP.registered) return;
  const name = document.getElementById('regName').value.trim();
  const wilaya = document.getElementById('regWilaya').value;
  const rate = document.getElementById('regRate').value.trim();
  const initials = name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'FL';
  FREELANCES.unshift({
    id: 'fr-new-' + Date.now(), name: escapeHtml(name), initials: escapeHtml(initials), wilaya,
    title: { fr: `Freelance ${d.name.fr} (test démo)`, en: `${d.name.en} freelancer (demo test)`, ar: `مستقل ${d.name.ar} (اختبار تجريبي)` },
    status: { fr: 'Profil démo · Identité non vérifiée', en: 'Demo profile · Identity not verified', ar: 'ملف تجريبي · الهوية غير متحقَّق منها' },
    score: { fr: `${COMP.score}% · Test validé`, en: `${COMP.score}% · Test passed`, ar: `${COMP.score}% · اختبار ناجح` },
    rate: escapeHtml(/DZD|دج/.test(rate) ? rate : rate + ' DZD*'),
    missionsDone: 0,
    skills: [d.name],
    portfolio: [],
  });
  COMP.registered = name;
  trackEvent('freelancer_registered', 'macro', { domain: d.id, score: COMP.score });
  compPush('user', `${CTEXT(LANG).reg_submit} — ${escapeHtml(name)}`);
  compPush('bot', CTEXT(LANG).reg_done.replace('{name}', escapeHtml(name)).replace('{d}', L(d.name)).replace('{s}', COMP.score), [
    { label: CTEXT(LANG).view_profile, action: 'comp_profile' },
    { label: CTEXT(LANG).restart, action: 'comp_restart' },
  ]);
}

function compEnroll(id) {
  const d = DOMAINS.find(x => x.id === COMP.domainId);
  const f = d.formations.find(x => x.id === id);
  if (!STATE.bookedCourses.includes(id)) STATE.bookedCourses.push(id);
  trackEvent('training_interest_submitted', 'micro', { course_id: id });
  toast(`${t('acad.book_toast')} ${L(f.title)} »`);
  compPush('bot', CTEXT(LANG).enroll_done.replace('{t}', L(f.title)), [
    { label: CTEXT(LANG).restart, action: 'comp_restart' },
  ]);
}

const COMP_DOMAIN_ALIASES = {
  design: ['design','designer','graphisme','ui','ux','تصميم','ديزاين'],
  ecommerce: ['ecommerce','e commerce','e-commerce','online selling','تجارة إلكترونية','التجارة الإلكترونية','التجارة الالكترونية','ايكومرس','ايكومارس'],
  dev: ['developpement','developer','development','dev','web','برمجة','البرمجة','تطوير','ديفلوبمون'],
  marketing: ['marketing','digital marketing','تسويق','التسويق','ماركتينغ'],
  contenu: ['contenu','content','video','writing','محتوى','المحتوى','فيديو','مونتاج','كتابة']
};
function compSend(e) {
  e.preventDefault();
  const inp = document.getElementById('compInput');
  const text = inp.value.trim();
  if (!text) return;
  inp.value = '';
  if (COMP.step === 'domain') {
    const domain = findAlias(text, COMP_DOMAIN_ALIASES);
    if (domain) { compPickDomain(domain); return; }
    compPush('user', escapeHtml(text));
    compPush('bot', CTEXT(LANG).hint_start); return;
  }
  if (COMP.step === 'goal') {
    const offer = anyMatch(text, ['offer','offer services','proposer','services','travailler','freelance','مستقل','نخدم','نقدم خدماتي','نقدم الخدمة','نقدم خدمات','خدمة']);
    const learn = anyMatch(text, ['learn','learning','apprendre','formation','study','etudier','نتعلم','تعلم','تكوين','فورماسيون']);
    if (offer !== learn) { compPickGoal(offer ? 'offer' : 'learn'); return; }
    compPush('user', escapeHtml(text));
    compPush('bot', CTEXT(LANG).hint_goal); return;
  }
  if (COMP.step === 'quiz') {
    const q = DOMAINS.find(x => x.id === COMP.domainId).questions[COMP.qIndex];
    const digits = text.trim().replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c));
    let idx = /^[1-3]$/.test(digits) ? Number(digits) - 1 : -1;
    if (idx < 0 && q) {
      const key = normalizedText(text);
      const candidates = q.options.map((o, i) => Object.values(o).some(v => normalizedText(v) === key || (key.length >= 3 && matches(v, key))) ? i : -1).filter(i => i >= 0);
      if (candidates.length === 1) idx = candidates[0];
    }
    if (idx >= 0 && q && idx < q.options.length && !COMP.answerLocked) { compAnswer(idx); return; }
    compPush('user', escapeHtml(text));
    const msg = {fr:'Répondez avec 1, 2 ou 3, ou sélectionnez une réponse ci-dessus.',en:'Reply with 1, 2 or 3, or select an answer above.',ar:'جاوب بـ 1 أو 2 أو 3، أو اضغط على الإجابة من فوق.'};
    compPush('bot', msg[LANG]); return;
  }
  compPush('user', escapeHtml(text));
  compPush('bot', CTEXT(LANG).hint_done, [{ label: CTEXT(LANG).restart, action: 'comp_restart' }]);
}
