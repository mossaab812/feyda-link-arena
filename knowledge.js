/* FeydaLink — base de connaissances locale, documentée et limitée au MVP.
   Sources publiques consultées ; ces fiches ne sont pas une recherche web en direct. */
const KB_SOURCES = {
  analytics: ['Google Analytics Academy', 'https://support.google.com/analytics/answer/15440208?hl=en'],
  seo: ['Google Search Central', 'https://developers.google.com/search/docs'],
  reporting: ['Google : Search Console & Analytics', 'https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console'],
  anae: ['ANAE — Agence nationale', 'https://anae.dz/fr/'],
  ecommerce: ['Ministère du Commerce — loi 18-05', 'https://www.commerce.gov.dz/fr/actualites/la-loi-relative-au-commerce-electronique-fixant-les-regles-generales-du-commerce-electronique-des-biens-et-des-services']
};
const KB = [
  {id:'auto', terms:['auto entrepreneur','auto entrepreneur card','carte auto entrepreneur','anae','مقاول ذاتي','المقاول الذاتي','بطاقة مقاول','كارت مقاول','كارت المقاول'], source:'anae', text:{
    ar:'بطاقة المقاول الذاتي تخص أنشطة مؤهلة. ابدأ بمراجعة النشاط وشروط السن والإقامة على موقع ANAE الرسمي، ثم قدّم طلبك هناك إذا كنت مؤهلاً. اختبار FeydaLink التجريبي لا يصدر البطاقة ولا يعوّض التحقق القانوني.',
    fr:'La carte d’auto-entrepreneur concerne les activités éligibles. Vérifiez votre activité et les conditions d’âge et de résidence sur le site officiel ANAE, puis déposez votre demande si vous êtes éligible. Le test FeydaLink ne délivre aucune carte.',
    en:'The auto-entrepreneur card applies to eligible activities. Check the activity, working-age and residency conditions on the official ANAE site before applying. The FeydaLink demo test does not issue a card.'}},
  {id:'analytics', terms:['ga4','google analytics','جوجل اناليتكس','قوقل اناليتكس'], source:'analytics', text:{
    ar:'GA4 يساعدك تقيس زيارات الموقع والتفاعلات. عملياً: حدّد هدفاً مثل طلب عرض، خطّط الأحداث، ثبّت القياس واختبره، ثم قارن الطلبات حسب مصدر الزيارة. Google توفر دروس Analytics Academy؛ سجل الأحداث هنا مجرد محاكاة ولا يرسل بيانات إلى GA4.',
    fr:'GA4 mesure notamment les visites et interactions. Définissez un objectif (ex. demande de devis), planifiez et testez les événements, puis comparez les demandes par source. Analytics Academy propose des cours ; le journal de cette démo n’envoie rien à GA4.',
    en:'GA4 helps measure visits and interactions. Define a goal such as a quote request, plan and test events, then compare requests by source. Analytics Academy offers courses; this demo event log sends nothing to GA4.'}},
  {id:'seo', terms:['seo','referencement naturel','search engine optimization','تحسين محركات البحث','سيو'], source:'seo', text:{
    ar:'SEO هو تحسين ظهور صفحاتك في نتائج البحث العضوية. ابدأ بفهم سؤال الزبون، أنشئ صفحة مفيدة تجيب عليه، تأكد أن Google تستطيع فهرستها، ثم راقب الاستعلامات والنقرات في Search Console. الظهور الأول غير مضمون.',
    fr:'Le SEO vise à améliorer la visibilité dans les résultats organiques. Comprenez l’intention, créez une page utile, vérifiez son indexation et suivez requêtes et clics dans Search Console. Aucun classement n’est garanti.',
    en:'SEO improves visibility in organic search. Understand the user’s intent, create a useful page, check indexability and monitor queries and clicks in Search Console. Rankings are not guaranteed.'}},
  {id:'searchconsole', terms:['search console','searchconsole','سيرش كونسول'], source:'reporting', text:{
    ar:'Search Console يبيّن الاستعلامات والظهور والنقرات في بحث Google. أما GA4 فيقيس تفاعل الزوار داخل الموقع ومصادرهم؛ الأرقام بينهما قد تختلف لأن طريقة القياس مختلفة.',
    fr:'Search Console présente les requêtes, impressions et clics dans Google Search. GA4 mesure les interactions sur le site et leurs sources ; leurs chiffres peuvent différer car les méthodes de mesure ne sont pas identiques.',
    en:'Search Console shows Google Search queries, impressions and clicks. GA4 measures on-site interactions and traffic sources; numbers can differ because the measurement systems differ.'}},
  {id:'cro', terms:['cro','conversion rate optimization','taux de conversion','conversion rate','معدل التحويل','تحسين التحويل'], text:{
    ar:'CRO هو تحسين نسبة الزوار الذين يكملون هدفاً. مثال: طلبات عروض الأسعار ÷ الزيارات المؤهلة × 100. راقب البيانات أولاً ثم اختبر تغييراً واحداً مثل نص الزر، مع مقارنة عادلة وحجم بيانات كافٍ.',
    fr:'Le CRO améliore la part de visiteurs qui réalisent un objectif. Exemple : demandes de devis ÷ visites pertinentes × 100. Mesurez d’abord, puis testez une modification, comme le texte du bouton, avec une comparaison et un volume suffisants.',
    en:'CRO improves the share of visitors completing a goal. Example: quote requests ÷ relevant visits × 100. Measure first, then test one change such as button text with a fair comparison and enough data.'}},
  {id:'cac', terms:['cac','cout acquisition client','customer acquisition cost','تكلفة اكتساب العميل','تكلفة اكتساب الزبون'], text:{
    ar:'CAC تقدير تكلفة اكتساب الزبون: تكاليف التسويق والبيع خلال فترة ÷ عدد الزبائن الجدد في الفترة نفسها. عرّف التكاليف والعميل بوضوح، وقارن مع الربح المتوقع؛ ماشي كل نقرة تعتبر زبوناً.',
    fr:'Le CAC estime le coût d’acquisition : dépenses marketing et commerciales de la période ÷ nouveaux clients de la même période. Définissez bien les coûts et le client, puis comparez à la marge attendue ; un clic n’est pas un client.',
    en:'CAC estimates acquisition cost: marketing and sales costs in a period ÷ new customers in the same period. Define costs and customer consistently and compare with expected margin; a click is not a customer.'}},
  {id:'ads', terms:['meta ads','facebook ads','google ads','publicite payante','paid ads','إعلانات ممولة','اعلانات ممولة','إشهار ممول','اشهار ممول','اعلان ممول'], text:{
    ar:'قبل الإعلانات: حدّد العميل والهدف والعرض، جهّز صفحة واضحة واختبر تتبع طلب أو شراء. بعدها جرّب جمهوراً ورسالة بميزانية قابلة للتحمّل، وقارن تكلفة العميل والطلبات المؤهلة، ماشي النقرات وحدها.',
    fr:'Avant les publicités : définissez cible, objectif et offre ; préparez une page claire et vérifiez le suivi du devis ou de l’achat. Testez ensuite une audience et un message avec un budget maîtrisé ; comparez coût par client et demandes qualifiées, pas seulement les clics.',
    en:'Before paid ads, define the audience, objective and offer; prepare a clear page and test quote or purchase tracking. Then test an audience and message within a manageable budget; compare customer cost and qualified leads, not clicks alone.'}},
  {id:'portfolio', terms:['portfolio','portefeuille de competences','معرض اعمال','معرض الأعمال','بورتفوليو','بورتفوليو'], text:{
    ar:'باش تبني portfolio: اختار خدمة محددة، أنجز نموذجين أو ثلاثة حتى لو مشاريع تدريبية وسمّها بوضوح، واشرح المشكلة ودورك والنتيجة أو ما تعلّمته. ما تنسبش لنفسك نتائج أو مشاريع ما درتهاش.',
    fr:'Pour construire un portfolio : choisissez une offre précise, réalisez deux ou trois exemples, même des projets d’exercice clairement identifiés, et expliquez problème, rôle et résultat ou apprentissage. N’inventez ni client ni résultat.',
    en:'Build a portfolio by choosing a specific service, creating two or three samples—even clearly labelled practice projects—and explaining the problem, your role and outcome or lesson. Do not invent clients or results.'}},
  {id:'freelance_start', terms:['devenir freelance','start freelancing','become a freelancer','كيف نبدا فريلانس','كيفاش نبدا فريلانس','نبدا فريلانس','نولي فريلانس','كيف نبدأ فريلانسر','نبدا كفريلانسر','نبدأ فريلانس'], text:{
    ar:'باش تبدأ فريلانس: اختار مهارة عليها طلب، تعلم الأساسيات وطبّق في مشاريع تدريبية، حضّر portfolio وعرض واضح، وراسل زبائن محتملين بحلول تناسبهم. في FeydaLink جرّب اختبار المجال؛ النتيجة مجرد محاكاة وليست توثيقاً حقيقياً.',
    fr:'Pour démarrer en freelance : choisissez une compétence recherchée, apprenez et pratiquez sur des projets d’exercice, préparez un portfolio et une offre claire, puis contactez des clients avec une proposition adaptée. Le test FeydaLink est une simulation, pas une vérification réelle.',
    en:'Start freelancing by choosing an in-demand skill, learning and practising through sample projects, preparing a portfolio and clear offer, and approaching potential clients with tailored proposals. The FeydaLink test is a simulation, not real verification.'}},
  {id:'freelance_rate', terms:['prix freelance','tarif freelance','freelance rates','freelancer rate','تسعير الخدمات','سعر خدماتي','نسعر خدماتي','تسعير خدمة','شحال نسعر'], text:{
    ar:'لتسعير الخدمة: حدّد نطاق العمل والمخرجات والمراجعات والمدة، احسب وقتك وتكاليفك، ثم قارن بالسوق وأرسل عرضاً مكتوباً. السعر فرضية تفاوضية وليس رقماً مضموناً؛ اتفق مسبقاً على الدفع والتعديلات.',
    fr:'Pour fixer un tarif : définissez périmètre, livrables, révisions et délai ; estimez temps et coûts, comparez au marché et remettez un devis écrit. Le tarif est une hypothèse à négocier ; convenez du paiement et des modifications.',
    en:'Price a service by defining scope, deliverables, revisions and deadline; estimate time and costs, compare the market and issue a written quote. Your price is a negotiable hypothesis; agree on payment and revisions.'}},
  {id:'ecommerce_legal', terms:['loi 18 05','loi e commerce','e commerce legal','legal ecommerce','قانون التجارة الالكترونية','قانون التجارة الإلكترونية','قانون البيع عبر الانترنت','قانون بيع اونلاين'], source:'ecommerce', text:{
    ar:'قانون 18-05 ينظّم التجارة الإلكترونية في الجزائر ويذكر التزامات تخص التسجيل والعرض التجاري وحماية المستهلك. الشروط تختلف حسب النشاط وتتغير؛ راجع النص الحالي والجهات المختصة أو مختصاً قانونياً قبل الإطلاق. هذا ليس استشارة قانونية.',
    fr:'La loi 18-05 encadre le commerce électronique en Algérie et prévoit notamment des obligations d’inscription, d’offre commerciale et de protection du consommateur. Vérifiez les textes en vigueur et votre cas auprès des autorités ou d’un juriste. Ceci n’est pas un avis juridique.',
    en:'Algeria’s Law 18-05 regulates e-commerce, including registration, commercial offers and consumer protection. Requirements depend on the activity and can change; check current texts and consult the authorities or a lawyer before launch. This is not legal advice.'}},
  {id:'ecommerce_start', terms:['start ecommerce','start an online store','lancer boutique en ligne','lancer e commerce','بدء التجارة الالكترونية','نبدأ تجارة إلكترونية','نبدا تجارة الكترونية','نفتح متجر','نفتح بوتيك','نبدأ ايكومرس','نبدا ايكومارس'], text:{
    ar:'لبداية التجارة الإلكترونية: 1) حدّد منتجاً وزبوناً ومشكلة واضحة. 2) احسب تكلفة المنتج والتوصيل والمرتجعات والربح. 3) اختبر الطلب بعرض بسيط. 4) تأكد من الإطار القانوني ووضّح الدفع والتوصيل والعودة. 5) قس الطلبات المؤكدة والمرتجعة؛ لا تبدأ بالإعلانات قبل تتبعها.',
    fr:'Pour démarrer en e-commerce : définissez produit, client et besoin ; calculez coût, livraison, retours et marge ; testez la demande ; vérifiez les obligations légales et clarifiez paiement, livraison et retour ; mesurez les commandes confirmées et les retours avant de multiplier les publicités.',
    en:'To start e-commerce: define product, customer and need; calculate costs, delivery, returns and margin; test demand; verify legal obligations and clarify payment, delivery and returns; measure confirmed orders and returns before scaling ads.'}},
  {id:'supplier_choice', terms:['choisir fournisseur','compare fournisseurs','choisir un fournisseur','compare suppliers','choose supplier','كيف نختار مورد','كيفاش نختار مورد','اختيار المورد','نختار المورد'], text:{
    ar:'قارن الموردين بنفس المواصفات والكمية: السعر الإجمالي، الحد الأدنى، الجودة والعينة، أجل وتكلفة التوصيل، شروط الدفع والعودة. تحقّق من الهوية والوثائق بنفسك؛ علامات التطبيق تجريبية وليست توثيقاً حقيقياً.',
    fr:'Comparez les fournisseurs sur les mêmes spécifications et quantités : prix total, minimum, qualité et échantillon, délai et coût de livraison, paiement et retour. Vérifiez vous-même identité et documents ; les badges du MVP sont fictifs.',
    en:'Compare suppliers on the same specifications and quantity: total price, minimum order, quality and sample, delivery time and cost, payment and returns. Independently verify identity and documents; MVP badges are fictional.'}},
  {id:'business_plan', terms:['business plan','business project plan','bpp','خطة مشروع','خطة عمل','plan d affaires'], text:{
    ar:'ابدأ الـBPP بالمشكلة والزبون والقيمة المقترحة، ثم نموذج الدخل والتكاليف والقنوات ومؤشرات القياس. استعمل مولّد BPP في التطبيق لهيكلة الفكرة؛ الأرقام يجب اختبارها مع السوق.',
    fr:'Commencez le BPP par problème, client et proposition de valeur, puis revenus, coûts, canaux et indicateurs. Le générateur de l’application structure l’idée ; les chiffres doivent être validés sur le marché.',
    en:'Start a BPP with the problem, customer and value proposition, then revenue, costs, channels and metrics. The app generator structures the idea; numbers must be validated with the market.'}}
];
function kbSource(source, lang) {
  if (!source) return '';
  const [label, url] = KB_SOURCES[source];
  const prefix = {fr:'Source',en:'Source',ar:'المصدر'}[lang];
  return `<div class="kb-source">${prefix} : <a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a></div>`;
}
function kbKnowledgeReply(text, lang) {
  // A recognized topic is answered only when an explicit term is present.
  const article = KB.find(x => anyMatch(text, x.terms));
  if (!article) return null;
  return { html: article.text[lang] + kbSource(article.source, lang), chips: BOT_TEXT[lang].chips };
}

const TRAINING_WORDS = ['formation','formations','formasion','formasyon','cours','course','courses','training','trainings','learn','apprendre','etudier','تعلم','نتعلم','تكوين','تكوينات','دورة','فورماسيون','فورماسيو','فورماسيوا','فورماسي','فورماصيون','فورماصيو','nt3alem'];
const TRAINING_LEARN = ['learn','learning','apprendre','etudiant','student','net3alem','nt3alem','نتعلم','تعلم','نتكون','نقرا','نقرأ','التعلم'];
const TRAINING_TEACH = ['teach','trainer','instructor','formateur','former des gens','je forme','enseigner','مدرب','مكون','مكوّن','نكوّن','نكون الناس','نعلّم','نعلم الناس','نقدم تكوين','نقدم فورماسيون','نعطي فورماسيون','نعطي فورماسيو','نعطي تكوين','نقدم فورماسيو','نعلّم الناس','نحب ندرب','teach a course','proposer une formation'];
const TR_TEXT = {
  ar:{choose:'أكيد نقدر نوجّهك. تحب <strong>تتعلّم</strong> في فورماسيون، ولا <strong>تقدّم تكوين</strong> بصفتك مكوّن؟ وواش هو المجال: ديزاين، إيكومارس، تطوير، ماركتينغ أو محتوى؟', needGoal:'فهمت المجال: <strong>{domain}</strong>. تحب تتعلّم ولا تقدّم تكوين للناس؟', needDomain:'مليح! واش المجال اللي تحب تتعلّمو: ديزاين، إيكومارس، تطوير، ماركتينغ أو محتوى؟', ready:'في <strong>{domain}</strong>، نقدر نبدأ لك اختبار مستوى تجريبي من 5 أسئلة، وبعده نقترح تكوينات مناسبة من بيانات العرض. الاختبار ماشي شهادة حقيقية.', teach:'باش تقدّم تكوين: حدّد الجمهور، الهدف التعليمي، البرنامج، المدة وطريقة تقييم المتعلمين. في النموذج تقدر تختار دور «مكوّن» وتشوف صفحة التكوين؛ نشر دورة حقيقية والتسجيل فيها غير متاحين بعد.', learn:'نتعلّم', teachButton:'نقدّم تكوين', start:'ابدأ اختبار {domain}', open:'صفحة التكوين'},
  fr:{choose:'Je peux vous orienter. Voulez-vous <strong>apprendre</strong> ou <strong>proposer une formation</strong> comme formateur ? Et dans quel domaine : design, e-commerce, développement, marketing ou contenu ?', needGoal:'Domaine compris : <strong>{domain}</strong>. Voulez-vous apprendre ou former des personnes ?', needDomain:'Dans quel domaine voulez-vous apprendre : design, e-commerce, développement, marketing ou contenu ?', ready:'En <strong>{domain}</strong>, je peux lancer un diagnostic de 5 questions, puis suggérer des formations issues des données fictives. Ce test ne délivre pas de certification réelle.', teach:'Pour proposer une formation : définissez public, objectifs, programme, durée et évaluation. Dans la démo, choisissez le profil Formateur et consultez la page compétences ; la publication réelle de cours et les inscriptions ne sont pas encore disponibles.', learn:'Apprendre',teachButton:'Proposer une formation',start:'Tester mon niveau : {domain}',open:'Page compétences'},
  en:{choose:'I can guide you. Do you want to <strong>learn</strong> or <strong>teach a course</strong> as a trainer? Which field: design, e-commerce, development, marketing or content?', needGoal:'Field understood: <strong>{domain}</strong>. Do you want to learn or teach?', needDomain:'Which field would you like to learn: design, e-commerce, development, marketing or content?', ready:'For <strong>{domain}</strong>, I can start a five-question demo diagnostic and suggest sample training. It does not issue a real certification.', teach:'To offer a course, define the audience, learning goals, syllabus, duration and assessment. In the demo, select Trainer and visit Skills; publishing real courses or accepting real enrollments is not available.',learn:'Learn',teachButton:'Teach a course',start:'Test my {domain} level',open:'Skills page'}
};
function trainingReply(text, lang) {
  const namedTraining = anyMatch(text, TRAINING_WORDS);
  const goalLearn = anyMatch(text, TRAINING_LEARN);
  const goalTeach = anyMatch(text, TRAINING_TEACH);
  const domain = findAlias(text, COMP_DOMAIN_ALIASES);
  const inFlow = BOT.flow === 'training';
  if (!namedTraining && !(inFlow && (goalLearn || goalTeach || domain))) return null;
  if (!inFlow) BOT.training = {domain:null, goal:null};
  BOT.flow = 'training';
  if (domain) BOT.training.domain = domain;
  if (goalLearn !== goalTeach) BOT.training.goal = goalLearn ? 'learn' : 'teach';
  const tr = TR_TEXT[lang];
  const choices = [{label:tr.learn,action:'query:learn'}, {label:tr.teachButton,action:'query:teach'}];
  if (BOT.training.goal === 'teach') return {html:tr.teach, chips:[{label:tr.open,action:'nav:academy'}]};
  if (!BOT.training.goal) {
    const name = domain && DOMAINS.find(d => d.id === domain).name[lang];
    return {html:name ? tr.needGoal.replace('{domain}',name) : tr.choose, chips:choices};
  }
  if (!BOT.training.domain) return {html:tr.needDomain, chips:DOMAINS.map(d => ({label:d.icon+' '+d.name[lang], action:'domain:'+d.id}))};
  const d = DOMAINS.find(x => x.id === BOT.training.domain);
  const extra = {
    design: ['Figma Learn', 'https://help.figma.com/hc/en-us/articles/30848209492887-Course-overview-Figma-Design-for-beginners-2025'],
    dev: ['MDN Learn', 'https://developer.mozilla.org/en-US/docs/Learn_web_development'],
    marketing: ['Google Analytics Academy', 'https://support.google.com/analytics/answer/15440208?hl=en']
  }[d.id];
  const label = {ar:'مورد خارجي حقيقي للتعلّم',fr:'Ressource externe pour apprendre',en:'External learning resource'}[lang];
  const resource = extra ? `<div class="kb-source">${label} : <a href="${extra[1]}" target="_blank" rel="noopener noreferrer">${extra[0]} ↗</a></div>` : '';
  return {html:tr.ready.replace('{domain}',d.name[lang]) + resource,chips:[{label:tr.start.replace('{domain}',d.name[lang]),action:`comp:${d.id}:learn`},...BOT_TEXT[lang].chips]};
}
