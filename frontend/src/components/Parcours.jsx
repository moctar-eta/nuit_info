import Section from "./Section.jsx";
import Icone from "./Icone.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { PARCOURS } from "../data/contenus.js";

export default function Parcours() {
  const { t, pick } = useLang();
  return (
    <Section id="parcours" surTitre={t("parcours_sur")} titre={t("parcours_titre")} intro={t("parcours_intro")} variante="section-alt">
      <ol className="frise">
        {PARCOURS.map((e, i) => (
          <li key={e.icone} className="frise-etape">
            <span className="frise-point" aria-hidden="true"><Icone nom={e.icone} taille={20} /></span>
            <div className="carte">
              <p className="frise-num">{String(i + 1).padStart(2, "0")}</p>
              <h3>{pick(e.titre)}</h3>
              <p>{pick(e.texte)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
