import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Swords } from "lucide-react";
import { useLang } from "../i18n/LangContext.jsx";

// Ouverture de la page : le titre s'« imprime » en deux encres (bleu nuit puis jaune vif)
// qui glissent jusqu'au repérage, comme un tirage risographe. Désactivé si l'utilisateur
// préfère réduire les animations.
const ENCRE = 0.75;   // durée d'une ligne d'encre bleue
const DECALAGE = 0.14; // délai entre deux lignes

export default function Hero() {
  const { t } = useLang();
  const calme = useReducedMotion();
  const etapes = ["hero_carte_1", "hero_carte_2", "hero_carte_3", "hero_carte_4"];
  const stats = [1, 2, 3];
  const lignes = [t("hero_titre_1"), t("hero_titre_2")];

  const ligne = i => ({
    initial: calme ? false : { y: "105%" },
    animate: { y: 0 },
    transition: { duration: ENCRE, delay: 0.1 + i * DECALAGE, ease: [0.2, 0.8, 0.2, 1] },
  });
  const apres = (retard, deplacement = 18) => ({
    initial: calme ? false : { opacity: 0, y: deplacement },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: retard, ease: "easeOut" },
  });

  return (
    <section id="accueil" className="hero" aria-labelledby="hero-titre">
      <div className="hero-fond" aria-hidden="true" />
      <div className="conteneur hero-grille">
        <div className="hero-texte">
          <motion.p className="badge" {...apres(0, 0)}>{t("hero_badge")}</motion.p>

          <h1 id="hero-titre" className="riso-titre">
            <span className="riso-encre">
              {lignes.map((l, i) => (
                <span key={i} className="riso-ligne">
                  <motion.span className="riso-ligne-txt" {...ligne(i)}>{l}</motion.span>
                </span>
              ))}
            </span>
            {/* Second passage, encre jaune : purement décoratif. */}
            <motion.span
              className="riso-calque"
              aria-hidden="true"
              initial={calme ? false : { opacity: 0, x: -26, y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 + lignes.length * DECALAGE + 0.35, ease: [0.3, 1.4, 0.5, 1] }}
            >
              {lignes.map((l, i) => <span key={i} className="riso-ligne">{l}</span>)}
            </motion.span>
          </h1>

          <motion.p className="hero-intro" {...apres(1.05)}>{t("hero_intro")}</motion.p>
          <motion.div className="groupe" {...apres(1.2)}>
            <a className="btn" href="#diagnostic">
              {t("hero_cta1")} <ArrowRight size={18} className="fleche" aria-hidden="true" />
            </a>
            <a className="btn btn-secondaire" href="#jeu">
              <Swords size={18} aria-hidden="true" /> {t("hero_cta2")}
            </a>
          </motion.div>
        </div>

        <motion.aside className="hero-carte" aria-label={t("hero_carte_titre")}
          initial={calme ? false : { opacity: 0, rotate: 6, y: 40 }}
          animate={{ opacity: 1, rotate: -2.5, y: 0 }}
          transition={{ duration: 0.8, delay: 1.35, ease: [0.3, 1.3, 0.5, 1] }}>
          <p className="hero-carte-titre">{t("hero_carte_titre")}</p>
          <ol className="liste-etapes">
            {etapes.map((cle, i) => (
              <li key={cle}>
                <span className="puce-num">{i + 1}</span>
                <span>{t(cle)}</span>
                <Check size={16} className="coche" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </motion.aside>
      </div>

      <div className="conteneur">
        <motion.dl className="stats" {...apres(1.5, 0)}>
          {stats.map(n => (
            <div key={n} className="stat">
              <dt>{t(`hero_stat${n}_l`)}</dt>
              <dd><span>{t(`hero_stat${n}_v`)}</span></dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
