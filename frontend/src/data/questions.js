/* Questions du diagnostic (rôle 4 + rôle 5).
   Chaque réponse rapporte p = 0 à 3 points d'autonomie.
   `conseil` s'affiche dans le résultat si la réponse choisie n'a pas eu le maximum. */

export const QUESTIONS = [
  {
    q: { fr: "Sous quel système tournent les ordinateurs de l'établissement ?", ar: "ما نظام التشغيل على حواسيب المؤسسة؟" },
    retour: { fr: "Linux prolonge la vie des machines que Windows 11 abandonne.", ar: "لينكس يطيل عمر الأجهزة التي يتخلى عنها Windows 11." },
    conseil: { fr: "Installe Linux sur 2 ou 3 postes pilotes pour tester en conditions réelles.", ar: "ثبّت لينكس على 2 أو 3 أجهزة تجريبية للاختبار في ظروف حقيقية." },
    r: [
      { fr: "Tout sous Windows 10", ar: "كله Windows 10", p: 0 },
      { fr: "Surtout Windows 11", ar: "معظمه Windows 11", p: 1 },
      { fr: "Un mélange avec quelques postes Linux", ar: "خليط مع بعض أجهزة لينكس", p: 2 },
      { fr: "Une grande partie sous Linux", ar: "جزء كبير على لينكس", p: 3 },
    ],
  },
  {
    q: { fr: "Que devient un ordinateur jugé trop vieux ?", ar: "ماذا يحدث لحاسوب يُعتبر قديماً؟" },
    retour: { fr: "Reconditionner coûte bien moins cher qu'acheter neuf, et évite des déchets.", ar: "إعادة التأهيل أقل كلفة بكثير من الشراء الجديد وتتجنب النفايات." },
    conseil: { fr: "Lance un atelier de reconditionnement avec un club d'élèves.", ar: "أطلق ورشة لإعادة التأهيل مع نادٍ للتلاميذ." },
    r: [
      { fr: "Il part à la benne", ar: "يُرمى", p: 0 },
      { fr: "Il dort dans un placard", ar: "ينام في خزانة", p: 1 },
      { fr: "On le reconditionne ou on le donne", ar: "نعيد تأهيله أو نتبرع به", p: 3 },
    ],
  },
  {
    q: { fr: "Où sont stockées les données des élèves ?", ar: "أين تُخزَّن بيانات التلاميذ؟" },
    retour: { fr: "Héberger en local ou en Europe protège la vie privée et respecte le RGPD.", ar: "الاستضافة محلياً أو في أوروبا تحمي الخصوصية وتحترم RGPD." },
    conseil: { fr: "Fais l'inventaire des services utilisés et repère ceux hébergés hors UE.", ar: "اجرد الخدمات المستعملة وحدّد تلك المستضافة خارج الاتحاد الأوروبي." },
    r: [
      { fr: "Je ne sais pas", ar: "لا أعرف", p: 0 },
      { fr: "Chez un géant américain", ar: "عند عملاق أمريكي", p: 0 },
      { fr: "En partie sur des services européens", ar: "جزئياً على خدمات أوروبية", p: 2 },
      { fr: "Sur des services publics ou libres", ar: "على خدمات عمومية أو حرة", p: 3 },
    ],
  },
  {
    q: { fr: "Quelle suite bureautique utilisent élèves et enseignants ?", ar: "أي حزمة مكتبية يستعملها التلاميذ والمدرّسون؟" },
    retour: { fr: "Une suite libre comme LibreOffice est gratuite pour l'école… et pour les familles.", ar: "حزمة حرة مثل LibreOffice مجانية للمدرسة… وللأسر." },
    conseil: { fr: "Installe LibreOffice partout et privilégie les formats ouverts (.odt, .ods).", ar: "ثبّت LibreOffice في كل مكان وفضّل الصيغ المفتوحة (.odt، .ods)." },
    r: [
      { fr: "Uniquement une suite payante", ar: "حزمة مدفوعة فقط", p: 0 },
      { fr: "Les deux, selon les gens", ar: "الاثنتان، حسب الأشخاص", p: 1 },
      { fr: "Une suite libre par défaut", ar: "حزمة حرة افتراضياً", p: 3 },
    ],
  },
  {
    q: { fr: "Pour la visio et le partage de fichiers, vous utilisez…", ar: "للاتصال المرئي ومشاركة الملفات، تستعملون…" },
    retour: { fr: "L'Éducation nationale propose des services libres sur apps.education.fr.", ar: "توفر وزارة التربية خدمات حرة على apps.education.fr." },
    conseil: { fr: "Teste les services de apps.education.fr (visio, Nextcloud, PeerTube…).", ar: "جرّب خدمات apps.education.fr (اتصال مرئي، Nextcloud، PeerTube…)." },
    r: [
      { fr: "Les outils d'un géant du numérique", ar: "أدوات عملاق رقمي", p: 0 },
      { fr: "Un mélange", ar: "خليط", p: 1 },
      { fr: "Des services libres ou publics", ar: "خدمات حرة أو عمومية", p: 3 },
    ],
  },
  {
    q: { fr: "Qui porte le numérique responsable dans l'établissement ?", ar: "من يحمل الرقمنة المسؤولة في المؤسسة؟" },
    retour: { fr: "Une démarche collective tient dans la durée, même quand une personne part.", ar: "المقاربة الجماعية تدوم، حتى عند رحيل شخص ما." },
    conseil: { fr: "Constitue un petit groupe moteur : enseignants, élèves, agents, direction.", ar: "كوّن مجموعة محرّكة صغيرة: مدرّسون، تلاميذ، أعوان، إدارة." },
    r: [
      { fr: "Personne", ar: "لا أحد", p: 0 },
      { fr: "Une personne motivée, seule", ar: "شخص متحمس، وحده", p: 1 },
      { fr: "Un groupe avec des élèves et la direction", ar: "مجموعة مع تلاميذ والإدارة", p: 3 },
    ],
  },
];
