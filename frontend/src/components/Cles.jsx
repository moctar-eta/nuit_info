import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { KeyRound } from "lucide-react";
import { useLang } from "../i18n/LangContext.jsx";
import { CLES, useProgression } from "../progression/Progression.jsx";
import { MiraSvg } from "./Mira.jsx";

// Compteur de clés affiché dans l'en-tête.
export function CompteurCles() {
  const { t } = useLang();
  const { cles, a } = useProgression();
  const calme = useReducedMotion();
  return (
    <a href="#rejoindre" className="cles" aria-label={`${t("cles_label")} : ${cles.length} ${t("cles_sur")} ${CLES.length}`}>
      <span className="cles-fentes" aria-hidden="true">
        {CLES.map(c => (
          <motion.span key={c + a(c)} className={`cle-fente ${a(c) ? "cle-gagnee" : ""}`}
            initial={a(c) && !calme ? { scale: 0.2, rotate: -90 } : false}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 14 }}>
            <KeyRound size={15} strokeWidth={2.4} />
          </motion.span>
        ))}
      </span>
      <span className="cles-compte" aria-hidden="true">{cles.length}/{CLES.length}</span>
    </a>
  );
}

// Annonce qui apparaît quand une clé est gagnée.
export function AnnonceCle() {
  const { t } = useLang();
  const { derniere, effacerAnnonce } = useProgression();
  const calme = useReducedMotion();

  useEffect(() => {
    if (!derniere) return;
    const minuteur = setTimeout(effacerAnnonce, 4500);
    return () => clearTimeout(minuteur);
  }, [derniere, effacerAnnonce]);

  return (
    <div className="annonce-zone" role="status" aria-live="polite">
      <AnimatePresence>
        {derniere && (
          <motion.div key={derniere.id} className="annonce"
            initial={calme ? false : { y: 80, rotate: 4, opacity: 0 }}
            animate={{ y: 0, rotate: -1.5, opacity: 1 }}
            exit={calme ? { opacity: 0 } : { y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}>
            <MiraSvg taille={52} />
            <p>
              <strong>{t("cle_gagnee")} {t(`cle_${derniere.cle}`)}</strong>
              <span>{derniere.total === CLES.length ? t("cle_toutes") : `${derniere.total} ${t("cles_sur")} ${CLES.length}`}</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
