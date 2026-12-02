import { ExternalLink, KeyRound, RotateCcw } from "lucide-react";
import { MiraSvg } from "./Mira.jsx";
import { CLES, useProgression } from "../progression/Progression.jsx";
import Section from "./Section.jsx";
import Icone from "./Icone.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { CONTRIBUTIONS } from "../data/contenus.js";

export default function Rejoindre() {
  const { t, pick } = useLang();
  return (
    <Section id="rejoindre" surTitre={t("rej_sur")} titre={t("rej_titre")} intro={t("rej_intro")}>
      <EtatVillage />
      <ul className="grille grille-3" role="list">
        {CONTRIBUTIONS.map(c => (
          <li key={c.icone} className="carte carte-enjeu">
            <span className="pastille pastille-durable"><Icone nom={c.icone} /></span>
            <h3>{pick(c.titre)}</h3>
            <p>{pick(c.texte)}</p>
          </li>
        ))}
      </ul>
      <div className="appel carte-verre">
        <a className="btn" href="https://nird.forge.apps.education.fr/" target="_blank" rel="noopener noreferrer">
          {t("rej_cta")} <ExternalLink size={18} aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}

// Bilan de l'aventure : village libéré, ou les clés qui manquent encore.
const ANCRES = { diagnostic: ["diagnostic", "nav_diag"], simulateur: ["simulateur", "nav_simu"], jeu: ["jeu", "nav_jeu"], parcours: ["parcours", "nav_parcours"] };

function EtatVillage() {
  const { t } = useLang();
  const { cles, a, complet, recommencer } = useProgression();
  const manquantes = CLES.filter(c => !a(c));

  if (complet) {
    return (
      <div className="village-etat village-libere">
        <MiraSvg taille={96} />
        <div>
          <h3>{t("fin_titre")}</h3>
          <p>{t("fin_texte")}</p>
          <button type="button" className="btn btn-secondaire btn-petit" onClick={recommencer}>
            <RotateCcw size={16} aria-hidden="true" /> {t("recommencer")}
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="village-etat">
      <p className="village-compte"><span>{CLES.length - cles.length}</span></p>
      <div>
        <h3>{t("manque_titre")}</h3>
        <ul className="liens-cles" role="list">
          {manquantes.map(c => (
            <li key={c}><a href={`#${ANCRES[c][0]}`}><KeyRound size={16} aria-hidden="true" /> {t(ANCRES[c][1])}</a></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
