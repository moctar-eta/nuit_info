import { ArrowRight, Check, Swords } from "lucide-react";
import { useLang } from "../i18n/LangContext.jsx";

export default function Hero() {
  const { t } = useLang();
  const etapes = ["hero_carte_1", "hero_carte_2", "hero_carte_3", "hero_carte_4"];
  const stats = [1, 2, 3];

  return (
    <section id="accueil" className="hero" aria-labelledby="hero-titre">
      <div className="hero-fond" aria-hidden="true" />
      <div className="conteneur hero-grille">
        <div className="hero-texte">
          <p className="badge">{t("hero_badge")}</p>
          <h1 id="hero-titre">
            {t("hero_titre_1")} <span className="degrade">{t("hero_titre_2")}</span>
          </h1>
          <p className="hero-intro">{t("hero_intro")}</p>
          <div className="groupe">
            <a className="btn" href="#diagnostic">
              {t("hero_cta1")} <ArrowRight size={18} className="fleche" aria-hidden="true" />
            </a>
            <a className="btn btn-secondaire" href="#jeu">
              <Swords size={18} aria-hidden="true" /> {t("hero_cta2")}
            </a>
          </div>
        </div>

        <aside className="hero-carte carte-verre" aria-label={t("hero_carte_titre")}>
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
        </aside>
      </div>

      <div className="conteneur">
        <dl className="stats">
          {stats.map(n => (
            <div key={n} className="stat">
              <dt>{t(`hero_stat${n}_l`)}</dt>
              <dd>{t(`hero_stat${n}_v`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
