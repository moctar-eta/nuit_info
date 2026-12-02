/* Contenus éditoriaux (rôle 5) : enjeux, piliers NIRD, parcours, contributions.
   `icone` = nom d'une icône lucide-react (voir src/components/Icone.jsx). */

export const ENJEUX = [
  {
    icone: "MonitorX",
    titre: { fr: "Obsolescence programmée", ar: "التقادم المبرمج" },
    texte: {
      fr: "Avec la fin de Windows 10, des milliers de PC encore fonctionnels sont poussés vers la benne parce qu'ils ne passent pas à Windows 11.",
      ar: "مع نهاية Windows 10، تُدفع آلاف الحواسيب الصالحة نحو الرمي لأنها لا تقبل Windows 11.",
    },
  },
  {
    icone: "Receipt",
    titre: { fr: "Licences et abonnements", ar: "تراخيص واشتراكات" },
    texte: {
      fr: "Systèmes, suites bureautiques, stockage en ligne : les coûts récurrents pèsent sur des budgets publics déjà serrés.",
      ar: "أنظمة، حزم مكتبية، تخزين سحابي: التكاليف المتكررة تُثقل ميزانيات عمومية محدودة أصلاً.",
    },
  },
  {
    icone: "ShieldAlert",
    titre: { fr: "Données hors de contrôle", ar: "بيانات خارج السيطرة" },
    texte: {
      fr: "Les données des élèves et des personnels sont souvent stockées hors de l'Union européenne, soumises à d'autres lois.",
      ar: "غالباً ما تُخزَّن بيانات التلاميذ والموظفين خارج الاتحاد الأوروبي، وتخضع لقوانين أخرى.",
    },
  },
  {
    icone: "Lock",
    titre: { fr: "Enfermement technologique", ar: "الانغلاق التكنولوجي" },
    texte: {
      fr: "Formats fermés, comptes imposés, dépendance aux mises à jour : plus on attend, plus il est difficile d'en sortir.",
      ar: "صيغ مغلقة، حسابات مفروضة، تبعية للتحديثات: كلما انتظرنا صعب الخروج.",
    },
  },
];

export const PILIERS = [
  {
    icone: "Users",
    couleur: "village",
    titre: { fr: "Inclusif", ar: "دامج" },
    texte: {
      fr: "Un numérique accessible à toutes et tous, qui forme les élèves au lieu d'en faire des consommateurs.",
      ar: "رقمنة في متناول الجميع، تكوّن التلاميذ بدل أن تجعلهم مستهلكين.",
    },
    points: [
      { fr: "Logiciels gratuits pour les familles", ar: "برمجيات مجانية للأسر" },
      { fr: "Accessibilité et sobriété des outils", ar: "سهولة الولوج وبساطة الأدوات" },
      { fr: "Élèves acteurs (clubs, ateliers)", ar: "تلاميذ فاعلون (نوادٍ، ورشات)" },
    ],
  },
  {
    icone: "Scale",
    couleur: "magenta",
    titre: { fr: "Responsable", ar: "مسؤول" },
    texte: {
      fr: "Des outils transparents et souverains, qui protègent les données et respectent la vie privée.",
      ar: "أدوات شفافة وسيادية تحمي البيانات وتحترم الخصوصية.",
    },
    points: [
      { fr: "Logiciels libres et formats ouverts", ar: "برمجيات حرة وصيغ مفتوحة" },
      { fr: "Hébergement local ou européen", ar: "استضافة محلية أو أوروبية" },
      { fr: "Services publics (apps.education.fr)", ar: "خدمات عمومية (apps.education.fr)" },
    ],
  },
  {
    icone: "Recycle",
    couleur: "durable",
    titre: { fr: "Durable", ar: "مستدام" },
    texte: {
      fr: "Faire durer le matériel : réparer, reconditionner, réemployer plutôt que racheter.",
      ar: "إطالة عمر الأجهزة: الإصلاح وإعادة التأهيل وإعادة الاستعمال بدل الشراء.",
    },
    points: [
      { fr: "Linux sur les PC « trop vieux »", ar: "لينكس على الحواسيب «القديمة»" },
      { fr: "Ateliers de reconditionnement", ar: "ورشات إعادة التأهيل" },
      { fr: "Mutualisation entre établissements", ar: "التشارك بين المؤسسات" },
    ],
  },
];

export const PARCOURS = [
  {
    icone: "Megaphone",
    titre: { fr: "Sensibiliser", ar: "التوعية" },
    texte: {
      fr: "Présenter les enjeux à la direction, aux enseignants, aux élèves et aux familles.",
      ar: "عرض الرهانات على الإدارة والمدرّسين والتلاميذ والأسر.",
    },
  },
  {
    icone: "FlaskConical",
    titre: { fr: "Expérimenter", ar: "التجريب" },
    texte: {
      fr: "Installer Linux sur quelques postes pilotes et tester les logiciels libres en classe.",
      ar: "تثبيت لينكس على بعض الأجهزة التجريبية واختبار البرمجيات الحرة في القسم.",
    },
  },
  {
    icone: "Wrench",
    titre: { fr: "Reconditionner", ar: "إعادة التأهيل" },
    texte: {
      fr: "Organiser un atelier avec les élèves pour redonner vie aux machines « obsolètes ».",
      ar: "تنظيم ورشة مع التلاميذ لإحياء الأجهزة «المتقادمة».",
    },
  },
  {
    icone: "CloudCog",
    titre: { fr: "Migrer les services", ar: "نقل الخدمات" },
    texte: {
      fr: "Basculer progressivement vers des services libres et publics : stockage, visio, documents.",
      ar: "الانتقال تدريجياً نحو خدمات حرة وعمومية: تخزين، اتصال مرئي، مستندات.",
    },
  },
  {
    icone: "Share2",
    titre: { fr: "Essaimer", ar: "النشر" },
    texte: {
      fr: "Documenter, partager sur la Forge des communs numériques et aider d'autres établissements.",
      ar: "التوثيق والمشاركة على منصة المشاعات الرقمية ومساعدة مؤسسات أخرى.",
    },
  },
];

export const CONTRIBUTIONS = [
  {
    icone: "Lightbulb",
    titre: { fr: "Contribuer", ar: "ساهم" },
    texte: { fr: "Propose une idée, un tutoriel, une correction.", ar: "اقترح فكرة أو درساً أو تصحيحاً." },
  },
  {
    icone: "MessageCircleHeart",
    titre: { fr: "Partager", ar: "شارك" },
    texte: { fr: "Parle de NIRD à ton équipe et à ton établissement.", ar: "حدّث فريقك ومؤسستك عن NIRD." },
  },
  {
    icone: "GraduationCap",
    titre: { fr: "Se former", ar: "تكوّن" },
    texte: { fr: "Découvre les ressources et retours d'expérience du collectif.", ar: "اكتشف موارد الجماعة وتجاربها." },
  },
];
