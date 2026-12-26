/**
 * Contenu du site, en trois langues. Source : CV d'Idriss Kriouile (décembre 2026)
 * et README des applications. Aucun chiffre qui n'y figure pas.
 */
import type { Lang } from './library';
import coursJson from './cours.json';

export type T = Record<Lang, string>;
const t = (fr: string, en: string, ar: string): T => ({ fr, en, ar });

export const CONTACT = {
  email: 'contact@salistar.com',
  linkedin: 'https://www.linkedin.com/in/idriss-kriouile',
  github: 'https://github.com/salistar',
};

export const UI = {
  menu: t('Menu', 'Menu', 'القائمة'),
  fermer: t('Fermer', 'Close', 'إغلاق'),
  langue: t('Langue', 'Language', 'اللغة'),
  contenu: t('Aller au contenu', 'Skip to content', 'انتقل إلى المحتوى'),
  accueil: t('Accueil', 'Home', 'الرئيسية'),
  projets: t('Projets', 'Projects', 'المشاريع'),
  formation: t('Formation', 'Courses', 'الدورات'),
  parcours: t('Parcours', 'Experience', 'المسار المهني'),
  biblio: t('Bibliothèque', 'Library', 'المكتبة'),
  cv: t('CV', 'Resume', 'السيرة الذاتية'),
  contact: t('Contact', 'Contact', 'تواصل'),
  role: t('Ingénieur QA Senior', 'Senior QA Engineer', 'مهندس أول لضمان الجودة'),
  roleLong: t(
    'Ingénieur QA Senior. Test Automation et Qualité en CI/CD',
    'Senior QA Engineer. Test automation and quality in CI/CD',
    'مهندس أول لضمان الجودة. أتمتة الاختبارات والجودة في CI/CD'
  ),
  heroTitre: t(
    'Je bloque les régressions avant la production.',
    'I stop regressions before they reach production.',
    'أوقف الأخطاء المتكررة قبل وصولها إلى الإنتاج.'
  ),
  heroTexte: t(
    'Je suis Idriss Kriouile, Tech Lead Automation & QA chez ALTEN. J’automatise les tests fonctionnels, API et de non-régression, je mène des tests de charge et je branche la qualité sur les pipelines CI/CD.',
    'I am Idriss Kriouile, Automation & QA Tech Lead at ALTEN. I automate functional, API and regression tests, run load tests, and build quality into CI/CD pipelines.',
    'أنا إدريس كريويل، قائد تقني للأتمتة وضمان الجودة في ALTEN. أؤتمت الاختبارات الوظيفية واختبارات API والانحدار، وأنفذ اختبارات التحميل، وأدمج الجودة في مسارات CI/CD.'
  ),
  voirProjets: t('Voir les projets', 'See the projects', 'شاهد المشاريع'),
  voirCours: t('Suivre une formation', 'Take a course', 'ابدأ دورة'),
  telechargerCv: t('Télécharger le CV', 'Download resume', 'تحميل السيرة الذاتية'),
  dispo: t('Disponible sous 1 mois. Meknès, mobilité Casablanca et Rabat, sur site ou à distance.', 'Available within 1 month. Based in Meknès, open to Casablanca and Rabat, on site or remote.', 'متاح خلال شهر. مقيم في مكناس، مع إمكانية العمل في الدار البيضاء والرباط، حضورياً أو عن بعد.'),
  resultats: t('Des résultats, et où ils ont été obtenus', 'Results, and where they were achieved', 'نتائج، وأين تحققت'),
  outilsQa: t('Cinq outils QA que j’ai créés', 'Five QA tools I built', 'خمس أدوات لضمان الجودة من ابتكاري'),
  outilsQaTexte: t(
    'Chacun répond à un problème concret du métier. Ils sont en ligne, avec une vidéo d’une minute et des données de démonstration.',
    'Each one solves a concrete problem of the job. They are live, with a one-minute video and demo data.',
    'كل أداة تعالج مشكلة حقيقية في المهنة. جميعها متاحة على الإنترنت مع فيديو من دقيقة وبيانات تجريبية.'
  ),
  decouvrir: t('Voir le projet', 'See the project', 'عرض المشروع'),
  ouvrirApp: t('Ouvrir l’application', 'Open the app', 'فتح التطبيق'),
  ouvrirSite: t('Ouvrir le site', 'Open the site', 'فتح الموقع'),
  tousProjets: t('Tous les projets', 'All projects', 'كل المشاريع'),
  autresProjets: t('Autres produits en ligne', 'Other live products', 'منتجات أخرى متاحة'),
  autresTexte: t(
    'Avec SallyStar, je conçois, développe et exploite mes propres produits : code, infrastructure, supervision et astreinte.',
    'With SallyStar, I design, build and run my own products: code, infrastructure, monitoring and on-call.',
    'مع SallyStar، أصمم منتجاتي الخاصة وأطورها وأشغلها: البرمجة والبنية التحتية والمراقبة والمناوبة.'
  ),
  formationTitre: t('Six formations pour devenir QA', 'Six courses to become a QA engineer', 'ست دورات لتصبح مهندس ضمان جودة'),
  formationTexte: t(
    'Environ deux heures de vidéo par cours, des schémas, des travaux pratiques corrigés et un support PDF. Gratuit, sans inscription.',
    'About two hours of video per course, diagrams, hands-on labs with solutions and a PDF handout. Free, no sign-up. The courses are in French.',
    'حوالي ساعتين من الفيديو لكل دورة، مع مخططات وتمارين تطبيقية محلولة وملف PDF. مجانية وبدون تسجيل. الدورات باللغة الفرنسية.'
  ),
  bientot: t('Vidéo en préparation', 'Video in preparation', 'الفيديو قيد الإعداد'),
  bientotTexte: t('Le support PDF et les travaux pratiques sont déjà disponibles.', 'The PDF handout and the labs are already available.', 'ملف PDF والتمارين متاحة الآن.'),
  modules: t('modules', 'modules', 'وحدة'),
  tp: t('TP', 'labs', 'تمارين'),
  commencer: t('Commencer', 'Start', 'ابدأ'),
  parcoursTitre: t('Huit ans de systèmes où l’erreur coûte cher', 'Eight years on systems where mistakes are costly', 'ثماني سنوات مع أنظمة لا تحتمل الخطأ'),
  parcoursTexte: t('Banque, monétique, ERP industriel et retail.', 'Banking, payments, industrial ERP and retail.', 'البنوك والمدفوعات وأنظمة ERP الصناعية والتجزئة.'),
  cvComplet: t('Lire le CV complet', 'Read the full resume', 'قراءة السيرة الكاملة'),
  competences: t('Ce que je maîtrise', 'What I work with', 'ما أتقنه'),
  biblioTitre: t('Une bibliothèque technique ouverte', 'An open technical library', 'مكتبة تقنية مفتوحة'),
  biblioTexte: t(
    'Mes notes de travail, classées par outil : installation, commandes, mise en production et dépannage. Articles en français.',
    'My working notes, sorted by tool: setup, commands, production and troubleshooting. Articles are in French.',
    'ملاحظات عملي مرتبة حسب الأداة: التثبيت والأوامر والإنتاج وحل المشكلات. المقالات باللغة الفرنسية.'
  ),
  articles: t('articles', 'articles', 'مقالاً'),
  technos: t('technologies', 'technologies', 'تقنية'),
  parcourir: t('Parcourir les articles', 'Browse the articles', 'تصفح المقالات'),
  contactTitre: t('Parlons de votre qualité logicielle', 'Let’s talk about your software quality', 'لنتحدث عن جودة برمجياتكم'),
  contactTexte: t(
    'Un poste de QA Lead, une mission d’automatisation ou une question sur un cours : écrivez-moi, je réponds en général sous 24 heures.',
    'A QA Lead position, an automation assignment or a question about a course: write to me, I usually reply within 24 hours.',
    'منصب قائد ضمان جودة، أو مهمة أتمتة، أو سؤال حول دورة: راسلوني، أرد عادة خلال 24 ساعة.'
  ),
  video: t('La démonstration en vidéo', 'Video demo', 'عرض بالفيديو'),
  version: t('Choisissez la version', 'Choose a version', 'اختر النسخة'),
  version2: t('Voix naturelle', 'Natural voice', 'صوت طبيعي'),
  version2Texte: t('Rythme naturel, images calées sur la voix', 'Natural pace, visuals timed to the voice', 'إيقاع طبيعي وصور متزامنة مع الصوت'),
  version3: t('Ma voix', 'My voice', 'صوتي'),
  version3Texte: t('La voix d’Idriss, recréée par IA', 'Idriss’s voice, recreated with AI', 'صوت إدريس مُعاد إنشاؤه بالذكاء الاصطناعي'),
  version1: t('Voix rapide', 'Fast voice', 'صوت سريع'),
  version1Texte: t('Première version, plus courte', 'First version, shorter', 'النسخة الأولى، أقصر'),
  videoNote: t('Voix de synthèse en français, sous-titres disponibles.', 'Synthetic voice in French, subtitles available.', 'صوت اصطناعي بالفرنسية مع ترجمة نصية.'),
  captures: t('L’application en images', 'The app in pictures', 'التطبيق بالصور'),
  probleme: t('Le problème', 'The problem', 'المشكلة'),
  reponse: t('La réponse', 'The answer', 'الحل'),
  fait: t('Ce que fait l’application', 'What the app does', 'ما يقدمه التطبيق'),
  pile: t('Technologies', 'Technologies', 'التقنيات'),
  capture: t('Capture', 'Screenshot', 'لقطة'),
  precedent: t('Précédent', 'Previous', 'السابق'),
  suivant: t('Suivant', 'Next', 'التالي'),
  demoNote: t('Les écrans montrent des données de démonstration.', 'Screens show demo data.', 'تعرض الشاشات بيانات تجريبية.'),
  programme: t('Programme', 'Syllabus', 'البرنامج'),
  acquis: t('Ce que tu sauras faire', 'What you will be able to do', 'ما ستتمكن من فعله'),
  prerequis: t('Avant de commencer', 'Before you start', 'قبل البدء'),
  formateur: t('Ton formateur', 'Your instructor', 'مدربك'),
  formateurTexte: t(
    'Idriss Kriouile, Ingénieur QA Senior, Test Automation et Qualité en CI/CD. Aujourd’hui Tech Lead Automation & QA chez ALTEN, avec plus de 8 ans d’expérience en banque, monétique, ERP et retail.',
    'Idriss Kriouile, Senior QA Engineer, test automation and quality in CI/CD. Currently Automation & QA Tech Lead at ALTEN, with 8+ years in banking, payments, ERP and retail.',
    'إدريس كريويل، مهندس أول لضمان الجودة وأتمتة الاختبارات والجودة في CI/CD. حالياً قائد تقني للأتمتة وضمان الجودة في ALTEN، بخبرة تتجاوز 8 سنوات في البنوك والمدفوعات وERP والتجزئة.'
  ),
  supportPdf: t('Support PDF', 'PDF handout', 'ملف PDF'),
  tpZip: t('TP et corrigés (ZIP)', 'Labs and solutions (ZIP)', 'التمارين والحلول (ZIP)'),
  chapitres: t('Chapitres', 'Chapters', 'الفصول'),
  vu: t('vu', 'watched', 'تمت المشاهدة'),
  marquer: t('Marquer comme vu', 'Mark as watched', 'وضع علامة تمت المشاهدة'),
  progression: t('modules vus', 'modules watched', 'وحدات تمت مشاهدتها'),
  moduleSuivant: t('Module suivant', 'Next module', 'الوحدة التالية'),
  coursNote: t(
    'Cours indépendant. Textes préparés avec l’aide d’outils d’IA, voix de synthèse, sous-titres synchronisés avec Whisper.',
    'Independent course. Written with the help of AI tools, synthetic voice, subtitles aligned with Whisper.',
    'دورة مستقلة. أُعدت بمساعدة أدوات الذكاء الاصطناعي، بصوت اصطناعي وترجمة متزامنة بواسطة Whisper.'
  ),
  istqbNote: t(
    'Cours non accrédité par l’ISTQB. L’examen blanc est inventé et ne contient aucune question officielle.',
    'This course is not accredited by ISTQB. The mock exam is original and contains no official question.',
    'هذه الدورة غير معتمدة من ISTQB. الامتحان التجريبي أصلي ولا يتضمن أي سؤال رسمي.'
  ),
  droits: t('Tous droits réservés.', 'All rights reserved.', 'جميع الحقوق محفوظة.'),
  introuvable: t('Cette page n’existe pas', 'This page does not exist', 'هذه الصفحة غير موجودة'),
  retourAccueil: t('Revenir à l’accueil', 'Back to home', 'العودة إلى الرئيسية'),
} satisfies Record<string, T>;

export const RESULTATS: { valeur: T; texte: T; lieu: string }[] = [
  { valeur: t('85 %', '85%', '85%'), texte: t('de couverture de tests automatisés', 'automated test coverage', 'تغطية بالاختبارات المؤتمتة'), lieu: 'Sylob' },
  { valeur: t('−60 %', '−60%', '−60%'), texte: t('de bugs grâce à l’automatisation', 'bugs thanks to automation', 'من الأخطاء بفضل الأتمتة'), lieu: 'Sylob' },
  { valeur: t('2 M+', '2M+', '2M+'), texte: t('de transactions par jour couvertes par les tests API', 'transactions a day covered by API tests', 'معاملة يومياً تغطيها اختبارات API'), lieu: 'Sylob' },
  { valeur: t('3 000+', '3,000+', '3,000+'), texte: t('utilisateurs simulés en tests de charge', 'users simulated in load tests', 'مستخدم في محاكاة اختبارات التحميل'), lieu: 'VISEO, Groupe Rocher' },
  { valeur: t('−35 %', '−35%', '−35%'), texte: t('d’incidents après déploiement', 'incidents after deployment', 'من الحوادث بعد النشر'), lieu: 'Sylob' },
  { valeur: t('98 %', '98%', '98%'), texte: t('de SLA tenu sur plus de 200 incidents critiques', 'SLA met on 200+ critical incidents', 'التزام بـSLA في أكثر من 200 حادث حرج'), lieu: 'HPS' },
  { valeur: t('8', '8', '8'), texte: t('ingénieurs encadrés, et 20 collègues ou plus formés', 'engineers led, and 20+ colleagues trained', 'مهندسين تحت الإشراف، وأكثر من 20 زميلاً تم تدريبهم'), lieu: 'ALTEN, VISEO' },
  { valeur: t('−70 %', '−70%', '−70%'), texte: t('de temps de détection des incidents', 'time to detect incidents', 'من وقت اكتشاف الحوادث'), lieu: 'ALTEN, Saham Bank' },
];

export interface App {
  slug: string; nom: string; accent: string; url: string; duree: number;
  ligne: T; resume: T; probleme: T; reponse: T; points: T[]; stack: string[]; shots: { f: string; t: string; mobile?: boolean }[];
}
const cap = (l: string) => l.trim().split('\n').map((x) => { const [f, n] = x.trim().split('|'); return { f, t: n, mobile: f.includes('mobile') }; });

export const APPS: App[] = [
  {
    slug: 'storytest', nom: 'StoryTest', accent: '#0F8A74', url: 'https://storytest.salistar.com', duree: 0,
    ligne: t('Chaque cas de test cite la phrase qui le justifie', 'Every test case cites the sentence behind it', 'كل حالة اختبار تستشهد بالجملة التي تبررها'),
    resume: t('Une user story entre, des cas de test justifiés sortent. Ce qui est flou devient une question pour le product owner.', 'A user story goes in, justified test cases come out. Anything vague becomes a question for the product owner.', 'تدخل قصة المستخدم فتخرج حالات اختبار مبررة. وكل غموض يتحول إلى سؤال لمالك المنتج.'),
    probleme: t('Écrire des cas de test à partir d’une user story prend du temps, et l’on ne sait plus toujours d’où vient chaque cas. Quand la story est floue, chacun devine à sa façon.', 'Writing test cases from a user story takes time, and it is not always clear where each case comes from. When the story is vague, everyone guesses differently.', 'كتابة حالات الاختبار من قصة مستخدم تستغرق وقتاً، ولا يكون مصدر كل حالة واضحاً دائماً. وعندما تكون القصة غامضة، يخمن كل شخص بطريقته.'),
    reponse: t('StoryTest applique des règles de test connues, en local et sans modèle de langage : le même texte donne toujours le même résultat. Chaque cas reste relié à la phrase surlignée, et une personne accepte, refuse ou retouche.', 'StoryTest applies well-known test design rules, locally and without a language model: the same text always gives the same result. Each case stays linked to the highlighted sentence, and a person accepts, rejects or edits it.', 'يطبق StoryTest قواعد معروفة لتصميم الاختبارات محلياً ودون نموذج لغوي: النص نفسه يعطي دائماً النتيجة نفسها. وتبقى كل حالة مرتبطة بالجملة المميزة، ويقرر الإنسان القبول أو الرفض أو التعديل.'),
    points: [t('Valeurs limites, partitions, tables de décision et transitions d’état', 'Boundary values, partitions, decision tables and state transitions', 'القيم الحدية والتقسيمات وجداول القرار وانتقالات الحالة'), t('Questions précises quand un critère n’est pas vérifiable', 'Precise questions when a criterion cannot be verified', 'أسئلة دقيقة عندما يتعذر التحقق من معيار'), t('Suivi de la couverture des critères d’acceptation', 'Acceptance criteria coverage tracking', 'متابعة تغطية معايير القبول'), t('Import CSV, export CSV et Gherkin', 'CSV import, CSV and Gherkin export', 'استيراد CSV وتصدير CSV وGherkin')],
    stack: ['Next.js', 'TypeScript', 'Clerk', 'Docker', 'Playwright'],
    shots: cap('01-accueil|Page d’accueil\n02-suivi|Suivi de la couverture\n03-stories|Liste des stories\n04-relecture|Relecture d’une story\n05-relecture-cas|Cas de test en Gherkin\n06-questions|Questions pour le product owner\n07-nouvelle-story|Nouvelle story\n08-import-csv|Import CSV\n09-journal|Journal des actions\n10-fonctionnalites|Techniques de test\n12-mobile-accueil|Accueil sur mobile\n13-mobile-application|Suivi sur mobile'),
  },
  {
    slug: 'testshift', nom: 'TestShift', accent: '#C2552F', url: 'https://testshift.salistar.com', duree: 0,
    ligne: t('De Selenium Java à Playwright TypeScript, avec la preuve', 'From Selenium Java to Playwright TypeScript, with proof', 'من Selenium Java إلى Playwright TypeScript مع الإثبات'),
    resume: t('Une migration suivie ligne par ligne. Ce que les règles ne savent pas convertir est signalé, jamais supprimé.', 'A migration tracked line by line. What the rules cannot convert is flagged, never dropped.', 'ترحيل متابَع سطراً بسطر. ما لا تستطيع القواعد تحويله يُشار إليه ولا يُحذف أبداً.'),
    probleme: t('Migrer une suite Selenium à la main est long. Et une conversion automatique peut affaiblir une vérification sans que personne ne le voie : le test reste vert, mais il ne contrôle plus rien.', 'Migrating a Selenium suite by hand is slow. And automatic conversion can weaken a check without anyone noticing: the test stays green but no longer verifies anything.', 'ترحيل مجموعة Selenium يدوياً يستغرق وقتاً طويلاً. وقد يُضعف التحويل الآلي أحد الفحوص دون أن يلاحظ أحد: يبقى الاختبار أخضر لكنه لم يعد يتحقق من شيء.'),
    reponse: t('TestShift relie chaque ligne TypeScript à sa ligne Java, compte les assertions conservées, et demande une double preuve : le test réussit sur la vraie application et échoue sur des pages vides.', 'TestShift links every TypeScript line to its Java source, counts preserved assertions, and asks for double proof: the test passes on the real app and fails on empty pages.', 'يربط TestShift كل سطر TypeScript بمصدره في Java، ويحصي التأكيدات المحفوظة، ويطلب إثباتاً مزدوجاً: ينجح الاختبار على التطبيق الحقيقي ويفشل على صفحات فارغة.'),
    points: [t('Comparaison côte à côte, ligne par ligne', 'Side-by-side, line-by-line comparison', 'مقارنة جنباً إلى جنب وسطراً بسطر'), t('Attentes fixes remplacées par l’attente automatique', 'Fixed waits replaced by auto-waiting', 'استبدال الانتظار الثابت بالانتظار التلقائي'), t('Contrôle des types et des assertions à chaque correction', 'Type and assertion checks on every edit', 'فحص الأنواع والتأكيدات عند كل تعديل'), t('Export d’un projet Playwright prêt à lancer', 'Export of a ready-to-run Playwright project', 'تصدير مشروع Playwright جاهز للتشغيل')],
    stack: ['Next.js', 'TypeScript', 'Clerk', 'Docker', 'Playwright'],
    shots: cap('01-accueil|Page d’accueil\n02-tableau-de-bord|Tableau de bord\n03-projets|Projets\n04-projet|Synthèse d’un projet\n05-comparaison|Comparaison Java et TypeScript\n06-comparaison-code|Relire et corriger\n07-a-revoir|Points à revoir\n08-suivi|Preuve d’exécution\n09-nouveau-projet|Nouveau projet\n10-essai|Essai sans compte\n12-mobile-accueil|Accueil sur mobile\n13-mobile-application|Tableau de bord sur mobile'),
  },
  {
    slug: 'picktest', nom: 'PickTest', accent: '#B97A06', url: 'https://picktest.salistar.com', duree: 0,
    ligne: t('Les bons tests à chaque commit, et la raison de chaque choix', 'The right tests for each commit, and the reason for each choice', 'الاختبارات المناسبة لكل commit وسبب كل اختيار'),
    resume: t('Il choisit les tests utiles à chaque commit, et lance tout au moindre doute. Le temps gagné et les régressions manquées sont affichés côte à côte.', 'It picks the useful tests for each commit and runs everything when in doubt. Time saved and missed regressions are shown side by side.', 'يختار الاختبارات المفيدة لكل commit، ويشغل الكل عند أدنى شك. ويعرض الوقت الموفر والأخطاء الفائتة جنباً إلى جنب.'),
    probleme: t('Relancer toute la suite à chaque commit ralentit l’équipe. En lancer seulement une partie fait peur, car personne ne sait ce qui a été écarté.', 'Running the full suite on every commit slows the team down. Running only part of it is scary, because nobody knows what was skipped.', 'تشغيل كل الاختبارات عند كل commit يبطئ الفريق. وتشغيل جزء منها فقط مقلق، لأن لا أحد يعرف ما الذي استُبعد.'),
    reponse: t('PickTest commence par observer sans rien écarter. Il explique chaque décision, compte ses propres erreurs et n’est activé que lorsque ses chiffres sont assez bons.', 'PickTest starts by observing without skipping anything. It explains every decision, counts its own mistakes, and is only enabled once its numbers are good enough.', 'يبدأ PickTest بالملاحظة دون استبعاد أي شيء. يشرح كل قرار ويحصي أخطاءه، ولا يُفعَّل إلا عندما تصبح أرقامه جيدة بما يكفي.'),
    points: [t('Raison affichée pour chaque test retenu ou écarté', 'A reason for every test kept or skipped', 'سبب واضح لكل اختبار تم الاحتفاظ به أو استبعاده'), t('Score d’instabilité des tests', 'Test flakiness score', 'مؤشر عدم استقرار الاختبارات'), t('Calcul du nombre de machines vraiment utile', 'How many machines are really useful', 'حساب عدد الأجهزة المفيد فعلاً'), t('Rapport d’observation avant l’activation', 'Observation report before activation', 'تقرير ملاحظة قبل التفعيل')],
    stack: ['Next.js', 'TypeScript', 'Clerk', 'Docker', 'GitHub Actions'],
    shots: cap('01-accueil|Page d’accueil\n02-projets|Projets\n03-tableau-de-bord|Tableau de bord\n04-graphique|Temps de test par jour\n05-commits|Liste des commits\n06-commit|Décision pour un commit\n07-tests|Historique des tests\n08-regles|Règles du projet\n09-repartition|Répartition sur plusieurs machines\n10-rapport|Rapport d’observation\n11-integration|Intégration à la CI\n12-mobile-accueil|Accueil sur mobile\n13-mobile-application|Projets sur mobile'),
  },
  {
    slug: 'selectorfix', nom: 'SelectorFix', accent: '#8A6A00', url: 'https://selectorfix.salistar.com', duree: 0,
    ligne: t('Réparé, mais jamais en cachette', 'Fixed, but never behind your back', 'إصلاح واضح لا يتم خفيةً أبداً'),
    resume: t('Quand l’interface change, il retrouve l’élément, montre ses preuves et propose un sélecteur plus solide. Le test reste rouge jusqu’à votre accord.', 'When the interface changes, it finds the element, shows its evidence and suggests a sturdier selector. The test stays red until you agree.', 'عندما تتغير الواجهة، يجد العنصر ويعرض أدلته ويقترح محدداً أقوى. ويبقى الاختبار أحمر حتى موافقتك.'),
    probleme: t('Un bouton change de nom et dix tests cassent. Les outils qui réparent tout seuls peuvent cliquer sur le mauvais élément, et cacher un vrai bug.', 'A button is renamed and ten tests break. Tools that heal on their own may click the wrong element and hide a real bug.', 'يتغير اسم زر فتتعطل عشرة اختبارات. والأدوات التي تصلح تلقائياً قد تنقر على العنصر الخطأ وتخفي خللاً حقيقياً.'),
    reponse: t('SelectorFix cherche d’abord la vraie cause de l’échec. S’il a un doute, il s’abstient. Sinon il montre la page d’avant et la page actuelle, et laisse une personne décider.', 'SelectorFix first looks for the real cause of the failure. When in doubt, it abstains. Otherwise it shows the page before and after, and lets a person decide.', 'يبحث SelectorFix أولاً عن السبب الحقيقي للفشل. وعند الشك يمتنع. وإلا فإنه يعرض الصفحة السابقة والحالية ويترك القرار للإنسان.'),
    points: [t('Pages d’avant et d’après côte à côte', 'Before and after pages side by side', 'الصفحة السابقة والحالية جنباً إلى جنب'), t('Sélecteurs classés selon 30 changements de page simulés', 'Selectors ranked against 30 simulated page changes', 'ترتيب المحددات وفق 30 تغييراً محاكى للصفحة'), t('Propositions fausses et abstentions comptées', 'Wrong suggestions and abstentions are counted', 'إحصاء الاقتراحات الخاطئة وحالات الامتناع'), t('Liste des sélecteurs fragiles à renforcer', 'List of fragile selectors to strengthen', 'قائمة المحددات الهشة الواجب تقويتها')],
    stack: ['Next.js', 'TypeScript', 'Clerk', 'Docker', 'Playwright'],
    shots: cap('01-accueil|Page d’accueil\n02-tableau-de-bord|Tableau de bord\n03-relecture|Échecs et propositions\n04-proposition|Fiche d’une proposition\n05-proposition-preuves|Choix du sélecteur\n06-selecteurs|Sélecteurs fragiles\n07-analyser|Analyser une page\n08-ruptures|Ruptures de démonstration\n09-fonctionnalites|Fonctionnalités\n10-demonstration|Démonstration publique\n12-mobile-accueil|Accueil sur mobile\n13-mobile-application|Tableau de bord sur mobile'),
  },
  {
    slug: 'qa-mensuel', nom: 'QA Mensuel', accent: '#4B56C9', url: 'https://qamensuel.salistar.com', duree: 0,
    ligne: t('Avant de livrer, demandez un avis écrit', 'Before you ship, ask for a written verdict', 'قبل الإطلاق، اطلب رأياً مكتوباً'),
    resume: t('Le portail d’un service de test par abonnement : parcours critiques, anomalies, avis de livraison et rapport mensuel.', 'The portal of a subscription testing service: critical journeys, defects, release verdicts and a monthly report.', 'بوابة خدمة اختبار بالاشتراك: المسارات الحرجة والأعطال ورأي الإطلاق والتقرير الشهري.'),
    probleme: t('Une jeune entreprise sans testeur livre souvent au ressenti. Quand un bug bloque les paiements, il est trop tard pour chercher qui avait vérifié quoi.', 'A young company without a tester often ships on gut feeling. When a bug blocks payments, it is too late to find out who checked what.', 'غالباً ما تطلق الشركات الناشئة التي لا تملك مختبِراً منتجاتها بالحدس. وعندما يوقف خلل عمليات الدفع، يكون الأوان قد فات لمعرفة من تحقق من ماذا.'),
    reponse: t('QA Mensuel suit les parcours qui comptent, décrit les anomalies simplement et rend un avis écrit avant chaque livraison. Les preuves sont figées, et le client garde la décision.', 'QA Mensuel tracks the journeys that matter, describes defects simply and gives a written verdict before each release. The evidence is frozen, and the client keeps the decision.', 'يتابع QA Mensuel المسارات المهمة ويصف الأعطال ببساطة ويقدم رأياً مكتوباً قبل كل إطلاق. تُجمَّد الأدلة ويبقى القرار للعميل.'),
    points: [t('État des parcours critiques', 'Status of critical journeys', 'حالة المسارات الحرجة'), t('Import des résultats de tests JUnit', 'JUnit test results import', 'استيراد نتائج اختبارات JUnit'), t('Avis de livraison daté, avec décision du client', 'Dated release verdict, with the client’s decision', 'رأي إطلاق مؤرخ مع قرار العميل'), t('Rapport mensuel prêt à imprimer', 'Printable monthly report', 'تقرير شهري جاهز للطباعة')],
    stack: ['Next.js', 'TypeScript', 'Clerk', 'Docker', 'JUnit'],
    shots: cap('01-accueil|Page d’accueil\n02-tableau-de-bord|Tableau de bord\n03-projet|Vue d’ensemble d’un projet\n04-avis-de-livraison|Avis de livraison\n05-parcours|Parcours critiques\n06-executions|Exécutions\n07-execution|Détail d’une exécution\n08-anomalies|Anomalies\n09-anomalie|Fiche d’une anomalie\n10-rapport-mensuel|Rapport mensuel\n11-offres|Offres\n12-mobile-accueil|Accueil sur mobile\n13-mobile-application|Tableau de bord sur mobile'),
  },
];

export interface Autre { slug: string; nom: string; url?: string; image?: string; fiche?: string; ligne: T; texte: T; stack: string[] }
export const AUTRES: Autre[] = [
  { slug: 'sallycards', nom: 'SallyCards', url: 'https://sallycards.salistar.com', image: '/projects/sallycards.webp', fiche: '/projects/sallycards',
    ligne: t('11 jeux de cartes multijoueurs', '11 multiplayer card games', '11 لعبة ورق متعددة اللاعبين'),
    texte: t('Belote, Ronda, Tarot, Poker et d’autres, en temps réel, avec la voix et la vidéo entre joueurs.', 'Belote, Ronda, Tarot, Poker and more, in real time, with voice and video between players.', 'Belote وRonda وTarot وPoker وغيرها، في الوقت الفعلي مع الصوت والصورة بين اللاعبين.'), stack: ['NestJS', 'Socket.IO', 'Redis', 'WebRTC', 'Expo', 'Nx'] },
  { slug: 'sallycourse', nom: 'SallyCourse', url: 'https://sallycourse.salistar.com', image: '/projects/sallycourse.webp',
    ligne: t('Génération de cours par IA', 'AI course generation', 'إنشاء الدورات بالذكاء الاصطناعي'),
    texte: t('Une plateforme SaaS qui produit des cours complets, avec plusieurs modèles de langage et un rendu vidéo.', 'A SaaS platform that produces complete courses, using several language models and video rendering.', 'منصة SaaS تنتج دورات كاملة باستخدام عدة نماذج لغوية ومعالجة فيديو.'), stack: ['Next.js 15', 'BullMQ', 'MongoDB', 'MinIO', 'ffmpeg'] },
  { slug: 'sudoku-sally', nom: 'Sudoku Sally', url: 'https://sallysudo.com', image: '/projects/sudoku.webp',
    ligne: t('Sudoku multijoueur avec visio', 'Multiplayer sudoku with video calls', 'سودوكو متعدد اللاعبين مع مكالمات فيديو'),
    texte: t('Parties à plusieurs, visioconférence et diffusion en direct sur YouTube.', 'Group games, video calls and live streaming to YouTube.', 'ألعاب جماعية ومكالمات فيديو وبث مباشر على YouTube.'), stack: ['React Native', 'Express', 'Socket.IO', 'WebRTC', 'MongoDB'] },
  { slug: 'gowithsally', nom: 'GoWithSally', url: 'https://gowithsally.com', image: '/projects/gowithsally.webp',
    ligne: t('Plateforme web, back-office et API', 'Web platform, back office and API', 'منصة ويب ولوحة إدارة وAPI'),
    texte: t('Une plateforme complète en conteneurs, déployée par GitHub Actions derrière un tunnel Cloudflare.', 'A complete containerised platform, deployed by GitHub Actions behind a Cloudflare tunnel.', 'منصة كاملة داخل حاويات، تُنشر عبر GitHub Actions خلف نفق Cloudflare.'), stack: ['NestJS', 'Docker', 'GitHub Actions', 'Cloudflare'] },
  { slug: 'salorie', nom: 'Salorie', url: 'https://salorie.com', image: '/projects/salorie.webp',
    ligne: t('Site vitrine et application', 'Landing site and app', 'موقع تعريفي وتطبيق'),
    texte: t('Un site public avec sa chaîne de livraison automatique.', 'A public site with its own automated delivery pipeline.', 'موقع عام مع مسار نشر آلي خاص به.'), stack: ['Web', 'Cloudflare Tunnel', 'CI/CD'] },
  { slug: 'salistar-portfolio', nom: 'salistar.com', url: 'https://github.com/salistar/salistar', image: '/projects/salistar.webp',
    ligne: t('Ce site', 'This site', 'هذا الموقع'),
    texte: t('Next.js en conteneur, image construite pour deux architectures et déployée à chaque envoi de code.', 'Next.js in a container, built for two architectures and deployed on every push.', 'Next.js داخل حاوية، يُبنى لمعماريتين ويُنشر مع كل دفعة شيفرة.'), stack: ['Next.js 15', 'Docker', 'GitHub Actions', 'Oracle Cloud'] },
  { slug: 'sally-suite', nom: 'Sally Suite',
    ligne: t('Applications éducatives et jeux', 'Educational apps and games', 'تطبيقات تعليمية وألعاب'),
    texte: t('SallyHifz pour la mémorisation, SallyWords pour le vocabulaire et SallySudoku, sur un même socle mobile.', 'SallyHifz for memorisation, SallyWords for vocabulary and SallySudoku, on a shared mobile base.', 'SallyHifz للحفظ وSallyWords للمفردات وSallySudoku، على أساس مشترك للهاتف.'), stack: ['React Native', 'Expo', 'TypeScript'] },
  { slug: 'infra-devops', nom: 'Infrastructure',
    ligne: t('4 serveurs Linux de production', '4 production Linux servers', '4 خوادم Linux للإنتاج'),
    texte: t('Déploiement automatique, tunnels sans port exposé, sauvegardes testées par restauration, supervision et astreinte.', 'Automated deployment, tunnels with no exposed port, backups tested by restoring them, monitoring and on-call.', 'نشر آلي وأنفاق دون منافذ مكشوفة ونسخ احتياطية مختبرة بالاستعادة ومراقبة ومناوبة.'), stack: ['Docker', 'Caddy', 'Cloudflare', 'GitHub Actions', 'UFW'] },
];

export interface Poste { societe: string; logo?: string; lieu: T; periode: T; role: T; points: T[]; env: string[] }
export const POSTES: Poste[] = [
  { societe: 'ALTEN', logo: '/logos/alten.png', lieu: t('Rabat, Maroc', 'Rabat, Morocco', 'الرباط، المغرب'), periode: t('Juin 2024, aujourd’hui', 'June 2024 to now', 'يونيو 2024 إلى اليوم'), role: t('Senior DevOps, Tech Lead Automation & QA', 'Senior DevOps, Automation & QA Tech Lead', 'مهندس DevOps أول، قائد تقني للأتمتة وضمان الجودة'),
    points: [
      t('Worldline (OMS), Tech Lead Automation : pipelines Jenkins et GitLab CI avec validation automatisée, retours arrière automatiques, contrôles de sécurité avant chaque promotion.', 'Worldline (OMS), Automation Tech Lead: Jenkins and GitLab CI pipelines with automated validation, automatic rollbacks, security checks before each promotion.', 'Worldline (OMS)، قائد تقني للأتمتة: مسارات Jenkins وGitLab CI مع تحقق آلي وتراجع تلقائي وفحوص أمنية قبل كل ترقية.'),
      t('Saham Bank, chef d’équipe monitoring et product owner : 8 tableaux de bord Grafana et ELK, 70 % de temps de détection en moins.', 'Saham Bank, monitoring team lead and product owner: 8 Grafana and ELK dashboards, 70% less detection time.', 'Saham Bank، قائد فريق المراقبة ومالك المنتج: 8 لوحات Grafana وELK وتقليص وقت الاكتشاف بنسبة 70٪.'),
      t('Encadrement de 8 ingénieurs, 40 % de temps de déploiement en moins.', 'Led 8 engineers, 40% less deployment time.', 'الإشراف على 8 مهندسين وتقليص وقت النشر بنسبة 40٪.')],
    env: ['Jenkins', 'GitLab CI', 'Docker', 'Kubernetes', 'Helm', 'ELK', 'Grafana', 'Harbor', 'Vault'] },
  { societe: 'SallyStar', lieu: t('Maroc', 'Morocco', 'المغرب'), periode: t('Janvier 2024, aujourd’hui', 'January 2024 to now', 'يناير 2024 إلى اليوم'), role: t('Fondateur, ingénieur DevOps et SRE', 'Founder, DevOps and SRE engineer', 'مؤسس ومهندس DevOps وSRE'),
    points: [
      t('Administration de 4 serveurs Linux et 17 conteneurs en production, supervision et astreinte.', 'Running 4 Linux servers and 17 containers in production, monitoring and on-call.', 'إدارة 4 خوادم Linux و17 حاوية في الإنتاج مع المراقبة والمناوبة.'),
      t('Sauvegardes quotidiennes testées par restauration, procédures de retour arrière documentées.', 'Daily backups tested by restoring them, documented rollback procedures.', 'نسخ احتياطية يومية مختبرة بالاستعادة وإجراءات تراجع موثقة.')],
    env: ['Linux', 'Docker', 'GitHub Actions', 'Caddy', 'Cloudflare', 'MongoDB', 'Redis'] },
  { societe: 'VISEO, Groupe Rocher', logo: '/logos/viseo.png', lieu: t('Casablanca, Maroc', 'Casablanca, Morocco', 'الدار البيضاء، المغرب'), periode: t('Septembre 2023 à avril 2024', 'September 2023 to April 2024', 'سبتمبر 2023 إلى أبريل 2024'), role: t('Consultant senior DevOps et cloud', 'Senior DevOps and cloud consultant', 'مستشار أول DevOps والسحابة'),
    points: [
      t('Tests de charge JMeter à plus de 3 000 utilisateurs sur les plateformes e-commerce.', 'JMeter load tests with 3,000+ users on e-commerce platforms.', 'اختبارات تحميل بـJMeter لأكثر من 3000 مستخدم على منصات التجارة الإلكترونية.'),
      t('Pipelines pour 12 applications Spring Boot, 15 tableaux de bord ELK, 70 % d’interventions manuelles en moins.', 'Pipelines for 12 Spring Boot applications, 15 ELK dashboards, 70% fewer manual operations.', 'مسارات لـ12 تطبيق Spring Boot و15 لوحة ELK وتقليص التدخلات اليدوية بنسبة 70٪.'),
      t('Formation de plus de 20 collaborateurs.', 'Trained 20+ colleagues.', 'تدريب أكثر من 20 زميلاً.')],
    env: ['JMeter', 'GitLab CI', 'Jenkins', 'ELK', 'Terraform', 'Ansible', 'AWS'] },
  { societe: 'Sylob (Forterro)', lieu: t('France', 'France', 'فرنسا'), periode: t('Août 2022 à septembre 2023', 'August 2022 to September 2023', 'أغسطس 2022 إلى سبتمبر 2023'), role: t('Ingénieur QA senior, intégrateur et DevOps', 'Senior QA engineer, integrator and DevOps', 'مهندس ضمان جودة أول ومُدمج وDevOps'),
    points: [
      t('Automatisation avec Cypress et Robot Framework : 85 % de couverture, 60 % de bugs en moins.', 'Automation with Cypress and Robot Framework: 85% coverage, 60% fewer bugs.', 'أتمتة بـCypress وRobot Framework: تغطية 85٪ وتقليص الأخطاء بنسبة 60٪.'),
      t('Tests API sur plus de 2 millions de transactions par jour, campagnes de non-régression avant chaque livraison.', 'API tests on 2M+ transactions a day, regression campaigns before each release.', 'اختبارات API على أكثر من مليوني معاملة يومياً وحملات انحدار قبل كل إطلاق.'),
      t('Tests intégrés à la chaîne CI/CD, 35 % d’incidents en moins après déploiement.', 'Tests built into the CI/CD pipeline, 35% fewer incidents after deployment.', 'اختبارات مدمجة في مسار CI/CD وتقليص الحوادث بعد النشر بنسبة 35٪.')],
    env: ['Cypress', 'Robot Framework', 'GitLab CI', 'Docker', 'Kubernetes', 'Ansible'] },
  { societe: 'HPS', lieu: t('Casablanca, Maroc', 'Casablanca, Morocco', 'الدار البيضاء، المغرب'), periode: t('Septembre 2021 à août 2022', 'September 2021 to August 2022', 'سبتمبر 2021 إلى أغسطس 2022'), role: t('Ingénieur DevOps et test automation, monétique', 'DevOps and test automation engineer, payments', 'مهندس DevOps وأتمتة الاختبارات، المدفوعات'),
    points: [
      t('Tests automatisés Robot Framework et Python sur PowerCARD (ISO 8583), pour 5 banques.', 'Robot Framework and Python test automation on PowerCARD (ISO 8583), for 5 banks.', 'اختبارات مؤتمتة بـRobot Framework وPython على PowerCARD (ISO 8583) لخمسة بنوك.'),
      t('Conformité PCI DSS. Plus de 200 incidents critiques résolus, SLA de 98 % tenu.', 'PCI DSS compliance. 200+ critical incidents resolved, 98% SLA met.', 'الامتثال لـPCI DSS. حل أكثر من 200 حادث حرج مع التزام SLA بنسبة 98٪.')],
    env: ['Jenkins', 'Linux', 'Robot Framework', 'Python', 'PCI DSS', 'ISO 8583'] },
  { societe: 'Orange Business Services', logo: '/logos/orangebusiness.png', lieu: t('Maroc', 'Morocco', 'المغرب'), periode: t('2021', '2021', '2021'), role: t('Consultant technique', 'Technical consultant', 'مستشار تقني'), points: [t('Mise en place d’une stack ELK, migration Angular et Django, pipelines CI/CD.', 'ELK stack setup, Angular and Django migration, CI/CD pipelines.', 'إعداد منظومة ELK وترحيل Angular وDjango ومسارات CI/CD.')], env: ['ELK', 'Angular', 'Django'] },
  { societe: 'Lafarge Maroc', logo: '/logos/lafarge.png', lieu: t('Maroc', 'Morocco', 'المغرب'), periode: t('2014 à 2018', '2014 to 2018', '2014 إلى 2018'), role: t('Développeur full-stack', 'Full-stack developer', 'مطور متكامل'), points: [t('Trois applications web et mobile, avec chaîne CI/CD et tests automatisés.', 'Three web and mobile applications, with a CI/CD pipeline and automated tests.', 'ثلاثة تطبيقات ويب وهاتف مع مسار CI/CD واختبارات مؤتمتة.')], env: ['Web', 'Mobile', 'CI/CD'] },
];

export const COMPETENCES: { titre: T; items: string[] }[] = [
  { titre: t('Automatisation des tests', 'Test automation', 'أتمتة الاختبارات'), items: ['Cypress', 'Robot Framework', 'Python', 'Bash'] },
  { titre: t('API et performance', 'API and performance', 'API والأداء'), items: ['Tests API', 'JMeter', 'ISO 8583'] },
  { titre: t('Qualité en CI/CD', 'Quality in CI/CD', 'الجودة في CI/CD'), items: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'SonarQube', 'Trivy'] },
  { titre: t('Plateforme', 'Platform', 'المنصة'), items: ['Docker', 'Kubernetes', 'Helm', 'Terraform', 'Ansible', 'AWS', 'Linux'] },
  { titre: t('Observabilité', 'Observability', 'المراقبة'), items: ['ELK', 'Grafana', 'Prometheus', 'Datadog'] },
];

export const ETUDES: { nom: string; logo: string; texte: T }[] = [
  { nom: 'UIR, Rabat', logo: '/logos/uir.png', texte: t('Cycle ingénieur informatique, 2018 à 2021', 'Computer engineering programme, 2018 to 2021', 'سلك مهندس في المعلوميات، 2018 إلى 2021') },
  { nom: 'ECAM Louis de Broglie, Bruz', logo: '/logos/ecam.png', texte: t('2012 à 2014, cursus suivi, non achevé', '2012 to 2014, attended, not completed', '2012 إلى 2014، مسار غير مكتمل') },
  { nom: 'EFREI, Villejuif', logo: '/logos/efrei.png', texte: t('2010 à 2012, cursus suivi, non achevé', '2010 to 2012, attended, not completed', '2010 إلى 2012، مسار غير مكتمل') },
];
export const LANGUES = t('Arabe (langue maternelle), français et anglais (courants)', 'Arabic (native), French and English (fluent)', 'العربية (اللغة الأم)، الفرنسية والإنجليزية (بطلاقة)');
export const PROFIL = t(
  'Ingénieur QA et test automation, aujourd’hui Tech Lead Automation & QA chez ALTEN. J’automatise les tests fonctionnels, API et de non-régression (Cypress, Robot Framework), je mène des tests de charge (JMeter) et j’intègre la qualité dans les pipelines CI/CD (Jenkins, GitLab CI) pour bloquer les régressions avant la production. Expérience en environnements critiques : monétique (HPS, PCI DSS), banque (Worldline, Saham Bank) et ERP industriel (Sylob).',
  'QA and test automation engineer, currently Automation & QA Tech Lead at ALTEN. I automate functional, API and regression tests (Cypress, Robot Framework), run load tests (JMeter) and build quality into CI/CD pipelines (Jenkins, GitLab CI) to stop regressions before production. Experience in critical environments: payments (HPS, PCI DSS), banking (Worldline, Saham Bank) and industrial ERP (Sylob).',
  'مهندس ضمان جودة وأتمتة الاختبارات، حالياً قائد تقني للأتمتة وضمان الجودة في ALTEN. أؤتمت الاختبارات الوظيفية واختبارات API والانحدار (Cypress وRobot Framework)، وأنفذ اختبارات التحميل (JMeter)، وأدمج الجودة في مسارات CI/CD (Jenkins وGitLab CI) لإيقاف الأخطاء قبل الإنتاج. خبرة في بيئات حرجة: المدفوعات (HPS، PCI DSS) والبنوك (Worldline، Saham Bank) وERP الصناعي (Sylob).'
);

export interface ModuleCours { n: number; slug: string; titre: string; objectif: string; duree: number; chapitres: [number, string][]; duree2: number; chapitres2: [number, string][]; duree3: number; chapitres3: [number, string][] }
export interface Cours { cle: string; titre: string; sousTitre: string; niveau: string; prerequis: string[]; acquis: string[]; duree: number; tp: number; pages: number; modules: ModuleCours[] }
/** projets dont la vidéo existe aussi avec la voix d'Idriss */
export const PROJETS_MA_VOIX: string[] = ['storytest', 'testshift', 'picktest', 'selectorfix', 'qa-mensuel'];
export const COURS = coursJson as unknown as Cours[];
export const COURS_I18N: Record<string, { court: string; accent: string; en: string; ar: string }> = {
  istqb: { court: 'ISTQB', accent: '#FFC247', en: 'ISTQB Foundation certification', ar: 'شهادة ISTQB التأسيسية' },
  qa: { court: 'QA', accent: '#7FE3B0', en: 'The QA profession, from first test to lead', ar: 'مهنة ضمان الجودة من أول اختبار إلى القيادة' },
  playwright: { court: 'Playwright', accent: '#7DD3FC', en: 'Playwright with TypeScript', ar: 'Playwright مع TypeScript' },
  selenium: { court: 'Selenium', accent: '#A6E35F', en: 'Selenium WebDriver with Java', ar: 'Selenium WebDriver مع Java' },
  robot: { court: 'Robot Framework', accent: '#5EEAD4', en: 'Robot Framework', ar: 'Robot Framework' },
  cypress: { court: 'Cypress', accent: '#C4B5FD', en: 'Cypress', ar: 'Cypress' },
};
export const heures = (s: number) => { const m = Math.round(s / 60); return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; };
export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
