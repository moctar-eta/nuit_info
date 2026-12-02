import { useEffect } from "react";
import Section from "./Section.jsx";
import { useProgression } from "../progression/Progression.jsx";
import Icone from "./Icone.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { PARCOURS } from "../data/contenus.js";

export default function Parcours() {
  const { t, pick } = useLang();
  const { gagner } = useProgression();
  // La clé du parcours se gagne quand la dernière étape a été affichée à l'écran.
  useEffect(() => {
    const derniere = document.querySelector("#parcours .frise-etape:last-child");
    if (!derniere || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { gagner("parcours"); obs.disconnect(); } }, { threshold: 0.9 });
    obs.observe(derniere);
    return () => obs.disconnect();
  }, [gagner]);
  return (
    <Section id="parcours" surTitre={t("parcours_sur")} titre={t("parcours_titre")} intro={t("parcours_intro")} guide={t("guide_parcours")} variante="section-alt">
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
