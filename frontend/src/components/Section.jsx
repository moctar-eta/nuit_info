import { useApparition } from "../hooks/useApparition.js";

// Gabarit commun à toutes les sections : sur-titre, titre, intro, contenu.
export default function Section({ id, surTitre, titre, intro, children, variante = "" }) {
  const ref = useApparition();
  return (
    <section id={id} className={`section ${variante}`} aria-labelledby={`${id}-titre`}>
      <div className="conteneur apparition" ref={ref}>
        <header className="section-entete">
          {surTitre && <p className="sur-titre">{surTitre}</p>}
          <h2 id={`${id}-titre`}>{titre}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
