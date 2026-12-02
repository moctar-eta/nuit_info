import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { textes } from "./textes.js";

const LangContext = createContext(null);
const LANGUES = ["fr", "ar"];

function langueInitiale() {
  // Priorité : ?lang=ar dans l'URL (lien partageable), puis le choix mémorisé.
  const param = new URLSearchParams(window.location.search).get("lang");
  if (LANGUES.includes(param)) return param;
  try {
    const sauvee = localStorage.getItem("langue");
    if (LANGUES.includes(sauvee)) return sauvee;
  } catch { /* stockage indisponible : on garde le français */ }
  return "fr";
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(langueInitiale);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("langue", lang); } catch { /* ignoré */ }
  }, [lang]);

  const valeur = useMemo(() => ({
    lang,
    basculer: () => setLang(l => (l === "fr" ? "ar" : "fr")),
    // t("cle") : texte d'interface ; tombe sur le français si la traduction manque.
    t: cle => textes[lang][cle] ?? textes.fr[cle] ?? cle,
    // pick({ fr, ar }) : pour les données (questions, cartes du jeu…).
    pick: obj => (obj ? obj[lang] ?? obj.fr : ""),
    // Nombres formatés selon la langue (chiffres latins conservés en arabe pour la lisibilité).
    nombre: (n, opts) => new Intl.NumberFormat(lang === "ar" ? "ar-u-nu-latn" : "fr-FR", opts).format(n),
  }), [lang]);

  return <LangContext.Provider value={valeur}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
