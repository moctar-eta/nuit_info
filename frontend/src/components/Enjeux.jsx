import Section from "./Section.jsx";
import Icone from "./Icone.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { ENJEUX } from "../data/contenus.js";

export default function Enjeux() {
  const { t, pick } = useLang();
  return (
    <Section id="enjeux" surTitre={t("enjeux_sur")} titre={t("enjeux_titre")} intro={t("enjeux_intro")}>
      <ul className="grille grille-4" role="list">
        {ENJEUX.map(e => (
          <li key={e.icone} className="carte carte-enjeu">
            <span className="pastille pastille-alerte"><Icone nom={e.icone} /></span>
            <h3>{pick(e.titre)}</h3>
            <p>{pick(e.texte)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
