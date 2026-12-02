import { Check } from "lucide-react";
import Section from "./Section.jsx";
import Icone from "./Icone.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { PILIERS } from "../data/contenus.js";

export default function Piliers() {
  const { t, pick } = useLang();
  return (
    <Section id="piliers" surTitre={t("piliers_sur")} titre={t("piliers_titre")} intro={t("piliers_intro")} variante="section-alt">
      <ul className="grille grille-3" role="list">
        {PILIERS.map(p => (
          <li key={p.icone} className={`carte carte-pilier accent-${p.couleur}`}>
            <span className={`pastille pastille-${p.couleur}`}><Icone nom={p.icone} taille={26} /></span>
            <h3>{pick(p.titre)}</h3>
            <p>{pick(p.texte)}</p>
            <ul className="liste-coches" role="list">
              {p.points.map((pt, i) => (
                <li key={i}><Check size={16} aria-hidden="true" /> {pick(pt)}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
