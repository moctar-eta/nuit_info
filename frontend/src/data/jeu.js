/* Vagues du mini-jeu « Défends ton village » (rôle 3).
   Une seule option a `bon: true`. Les options sont mélangées à chaque partie. */

export const VAGUES = [
  {
    menace: { fr: "Windows 11 refuse tes vieux PC", ar: "Windows 11 يرفض حواسيبك القديمة" },
    options: [
      { fr: "Installer une distribution Linux", ar: "تثبيت توزيعة لينكس", bon: true },
      { fr: "Racheter 200 PC neufs", ar: "شراء 200 حاسوب جديد" },
      { fr: "Rester sur un système sans mises à jour", ar: "البقاء على نظام بلا تحديثات" },
    ],
    explication: { fr: "Linux fonctionne très bien sur du matériel ancien, et il est gratuit.", ar: "لينكس يعمل جيداً على الأجهزة القديمة، وهو مجاني." },
  },
  {
    menace: { fr: "La licence bureautique augmente encore", ar: "ترخيص الحزمة المكتبية يرتفع مجدداً" },
    options: [
      { fr: "Payer sans rien dire", ar: "الدفع بصمت" },
      { fr: "Passer à LibreOffice", ar: "الانتقال إلى LibreOffice", bon: true },
      { fr: "Pirater la licence", ar: "قرصنة الترخيص" },
    ],
    explication: { fr: "LibreOffice est libre, gratuit et lit les formats courants.", ar: "LibreOffice حر ومجاني ويقرأ الصيغ الشائعة." },
  },
  {
    menace: { fr: "Les données des élèves partent outre-Atlantique", ar: "بيانات التلاميذ تعبر الأطلسي" },
    options: [
      { fr: "Un cloud public de l'Éducation (Nextcloud)", ar: "سحابة عمومية للتربية (Nextcloud)", bon: true },
      { fr: "Une clé USB qui circule", ar: "مفتاح USB يتنقل" },
      { fr: "Le cloud gratuit d'un géant", ar: "السحابة المجانية لعملاق" },
    ],
    explication: { fr: "apps.education.fr propose un Nextcloud hébergé en France.", ar: "يوفر apps.education.fr خدمة Nextcloud مستضافة في فرنسا." },
  },
  {
    menace: { fr: "Les vidéos de classe sont pleines de pubs", ar: "فيديوهات القسم مليئة بالإعلانات" },
    options: [
      { fr: "Désactiver le son des pubs", ar: "كتم صوت الإعلانات" },
      { fr: "Envoyer les vidéos par e-mail", ar: "إرسال الفيديوهات بالبريد" },
      { fr: "Publier sur PeerTube", ar: "النشر على PeerTube", bon: true },
    ],
    explication: { fr: "PeerTube est une plateforme vidéo libre, sans publicité ni pistage.", ar: "PeerTube منصة فيديو حرة، بلا إعلانات ولا تتبع." },
  },
  {
    menace: { fr: "Un PC « obsolète » va partir à la benne", ar: "حاسوب «متقادم» سيُرمى" },
    options: [
      { fr: "Le reconditionner en atelier", ar: "إعادة تأهيله في ورشة", bon: true },
      { fr: "Le stocker au fond d'un placard", ar: "تخزينه في خزانة" },
      { fr: "Le jeter, c'est plus simple", ar: "رميه، أبسط" },
    ],
    explication: { fr: "La fabrication concentre l'essentiel de l'impact : faire durer, c'est gagner.", ar: "التصنيع يحمل معظم الأثر: الإطالة ربح." },
  },
  {
    menace: { fr: "La visio impose un compte chez un géant", ar: "الاتصال المرئي يفرض حساباً لدى عملاق" },
    options: [
      { fr: "Créer des comptes perso aux élèves", ar: "إنشاء حسابات شخصية للتلاميذ" },
      { fr: "Utiliser la visio libre (BigBlueButton)", ar: "استعمال اتصال مرئي حر (BigBlueButton)", bon: true },
      { fr: "Annuler les cours à distance", ar: "إلغاء الدروس عن بُعد" },
    ],
    explication: { fr: "BigBlueButton est libre et proposé aux enseignants sans compte commercial.", ar: "BigBlueButton حر ومتاح للمدرّسين دون حساب تجاري." },
  },
  {
    menace: { fr: "Les documents sont dans un format fermé", ar: "المستندات بصيغة مغلقة" },
    options: [
      { fr: "Tout imprimer", ar: "طباعة كل شيء" },
      { fr: "Acheter un logiciel de conversion", ar: "شراء برنامج تحويل" },
      { fr: "Adopter les formats ouverts (ODF)", ar: "اعتماد الصيغ المفتوحة (ODF)", bon: true },
    ],
    explication: { fr: "Les formats ouverts restent lisibles dans 20 ans, par n'importe quel logiciel.", ar: "الصيغ المفتوحة تبقى مقروءة بعد 20 سنة، بأي برنامج." },
  },
  {
    menace: { fr: "Le seul expert informatique quitte l'école", ar: "الخبير المعلوماتي الوحيد يغادر المدرسة" },
    options: [
      { fr: "Tout documenter et former un collectif", ar: "توثيق كل شيء وتكوين جماعة", bon: true },
      { fr: "Espérer qu'il revienne", ar: "الأمل في عودته" },
      { fr: "Tout externaliser à un géant", ar: "إسناد كل شيء لعملاق" },
    ],
    explication: { fr: "La force du village, c'est le collectif et le partage des savoirs.", ar: "قوة القرية في الجماعة وتقاسم المعارف." },
  },
];
