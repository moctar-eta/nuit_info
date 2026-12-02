import { ExternalLink } from "lucide-react";
import Section from "./Section.jsx";
import Icone from "./Icone.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { CONTRIBUTIONS } from "../data/contenus.js";

export default function Rejoindre() {
  const { t, pick } = useLang();
  return (
    <Section id="rejoindre" surTitre={t("rej_sur")} titre={t("rej_titre")} intro={t("rej_intro")}>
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
