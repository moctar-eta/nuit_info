import { useState } from "react";
import { Coins, Leaf, Recycle } from "lucide-react";
import Section from "./Section.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { useProgression } from "../progression/Progression.jsx";

// Hypothèse affichée à l'écran : ordre de grandeur, pas une mesure.
const CO2_PAR_PC_KG = 250;

export default function Simulateur() {
  const { t, nombre } = useLang();
  const { gagner } = useProgression();
  // La clé du simulateur se gagne au premier réglage d'un curseur.
  const regler = setter => v => { setter(v); gagner("simulateur"); };
  const [nb, setNb] = useState(60);
  const [neuf, setNeuf] = useState(750);
  const [recond, setRecond] = useState(80);

  const coutNeuf = nb * neuf;
  const coutRecond = nb * recond;
  const economie = Math.max(0, coutNeuf - coutRecond);
  const co2 = nb * CO2_PAR_PC_KG;
  const euros = v => nombre(v, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const co2Texte = co2 >= 1000 ? `${nombre(co2 / 1000, { maximumFractionDigits: 1 })} ${t("unite_t")}` : `${nombre(co2)} ${t("unite_kg")}`;
  const ratio = coutNeuf ? coutRecond / coutNeuf : 0;

  return (
    <Section id="simulateur" surTitre={t("simu_sur")} titre={t("simu_titre")} intro={t("simu_intro")} guide={t("guide_simulateur")} variante="section-alt">
      <div className="simu">
        <div className="carte simu-reglages">
          <Curseur id="nb" label={t("simu_nb")} valeur={nb} min={1} max={500} pas={1} onChange={regler(setNb)} affichage={nombre(nb)} />
          <Curseur id="neuf" label={t("simu_prix_neuf")} valeur={neuf} min={300} max={1500} pas={10} onChange={regler(setNeuf)} affichage={euros(neuf)} />
          <Curseur id="recond" label={t("simu_prix_recond")} valeur={recond} min={0} max={300} pas={5} onChange={regler(setRecond)} affichage={euros(recond)} />

          <div className="barres" aria-hidden="true">
            <div className="barre-ligne">
              <span>{t("simu_neuf")}</span>
              <div className="barre"><div className="barre-neuf" style={{ width: "100%" }} /></div>
              <strong>{euros(coutNeuf)}</strong>
            </div>
            <div className="barre-ligne">
              <span>{t("simu_recond")}</span>
              <div className="barre"><div className="barre-recond" style={{ width: `${Math.max(2, ratio * 100)}%` }} /></div>
              <strong>{euros(coutRecond)}</strong>
            </div>
          </div>
        </div>

        <div className="simu-resultats" aria-live="polite">
          <Tuile icone={<Coins aria-hidden="true" />} label={t("simu_economie")} valeur={euros(economie)} accent="village" />
          <Tuile icone={<Leaf aria-hidden="true" />} label={t("simu_co2")} valeur={co2Texte} accent="durable" />
          <Tuile icone={<Recycle aria-hidden="true" />} label={t("simu_machines")} valeur={nombre(nb)} accent="magenta" />
        </div>
      </div>
      <p className="note">{t("simu_hypothese")}</p>
    </Section>
  );
}

function Curseur({ id, label, valeur, min, max, pas, onChange, affichage }) {
  const pct = ((valeur - min) / (max - min)) * 100;
  return (
    <div className="curseur">
      <div className="curseur-entete">
        <label htmlFor={`simu-${id}`}>{label}</label>
        <output htmlFor={`simu-${id}`}>{affichage}</output>
      </div>
      <input id={`simu-${id}`} type="range" min={min} max={max} step={pas} value={valeur}
             style={{ "--pct": `${pct}%` }}
             onChange={e => onChange(Number(e.target.value))} />
    </div>
  );
}

function Tuile({ icone, label, valeur, accent }) {
  return (
    <div className={`tuile accent-${accent}`}>
      <span className={`pastille pastille-${accent}`}>{icone}</span>
      <p className="tuile-label">{label}</p>
      <p className="tuile-valeur">{valeur}</p>
    </div>
  );
}
