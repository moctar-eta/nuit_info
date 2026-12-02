import { useApparition } from "../hooks/useApparition.js";
import Guide from "./Mira.jsx";

// Gabarit commun à toutes les sections : sur-titre, titre, intro, contenu.
export default function Section({ id, surTitre, titre, intro, guide, children, variante = "" }) {
  const ref = useApparition();
  return (
    <section id={id} className={`section ${variante}`} aria-labelledby={`${id}-titre`}>
      <div className="conteneur apparition" ref={ref}>
        <header className="section-entete">
          {surTitre && <p className="sur-titre">{surTitre}</p>}
          <h2 id={`${id}-titre`}>{titre}</h2>
          {intro && <p className="section-intro">{intro}</p>}
          {guide && <Guide texte={guide} />}
        </header>
        {children}
      </div>
    </section>
  );
}
