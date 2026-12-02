import { useEffect, useRef, useState } from "react";
import { Shield, ShieldOff, Swords, Trophy, RotateCcw, ArrowRight, Castle } from "lucide-react";
import Section from "./Section.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { VAGUES } from "../data/jeu.js";
import { useProgression } from "../progression/Progression.jsx";

const BOUCLIERS = 3;

function melanger(tableau) {
  const a = [...tableau];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function nouvellePartie() {
  return {
    vagues: melanger(VAGUES).map(v => ({ ...v, options: melanger(v.options) })),
    index: 0, boucliers: BOUCLIERS, score: 0, choix: null, phase: "jeu",
  };
}

export default function Jeu() {
  const { t } = useLang();
  const [partie, setPartie] = useState(null);

  return (
    <Section id="jeu" surTitre={t("jeu_sur")} titre={t("jeu_titre")} intro={t("jeu_intro")} guide={t("guide_jeu")}>
      <div className="carte carte-large jeu" aria-live="polite">
        {!partie && (
          <div className="jeu-accueil">
            <Castle size={56} className="jeu-chateau" aria-hidden="true" />
            <button type="button" className="btn" onClick={() => setPartie(nouvellePartie())}>
              <Swords size={18} aria-hidden="true" /> {t("jeu_commencer")}
            </button>
          </div>
        )}
        {partie?.phase === "jeu" && <Vague partie={partie} setPartie={setPartie} />}
        {partie?.phase === "fin" && <Fin partie={partie} onRejouer={() => setPartie(nouvellePartie())} />}
      </div>
    </Section>
  );
}

function Vague({ partie, setPartie }) {
  const { t, pick } = useLang();
  const v = partie.vagues[partie.index];
  const repondu = partie.choix !== null;
  const bon = repondu && v.options[partie.choix].bon;
  const suivantRef = useRef(null);

  useEffect(() => { if (repondu) suivantRef.current?.focus(); }, [repondu]);

  const choisir = i => setPartie(p => {
    const juste = p.vagues[p.index].options[i].bon;
    return { ...p, choix: i, score: p.score + (juste ? 1 : 0), boucliers: p.boucliers - (juste ? 0 : 1) };
  });

  const suivant = () => setPartie(p => {
    const dernier = p.index + 1 >= p.vagues.length;
    if (dernier || p.boucliers <= 0) return { ...p, phase: "fin" };
    return { ...p, index: p.index + 1, choix: null };
  });

  return (
    <div className="vague">
      <div className="jeu-hud">
        <span>{t("jeu_vague")} <strong>{partie.index + 1}</strong>/{partie.vagues.length}</span>
        <span className="boucliers" aria-label={`${t("jeu_boucliers")} : ${partie.boucliers}/${BOUCLIERS}`}>
          {Array.from({ length: BOUCLIERS }, (_, i) =>
            i < partie.boucliers
              ? <Shield key={i} size={22} className="bouclier-plein" aria-hidden="true" />
              : <ShieldOff key={i} size={22} className="bouclier-vide" aria-hidden="true" />)}
        </span>
        <span>{t("jeu_score")} <strong>{partie.score}</strong></span>
      </div>

      <div className={`menace ${repondu ? (bon ? "menace-repoussee" : "menace-touche") : ""}`}>
        <p className="sur-titre">{t("jeu_menace")}</p>
        <p className="menace-texte">{pick(v.menace)}</p>
      </div>

      <div className="choix-liste choix-3">
        {v.options.map((o, i) => {
          const etat = !repondu ? "" : o.bon ? "choix-bon" : i === partie.choix ? "choix-faux" : "choix-grise";
          return (
            <button key={i} type="button" className={`choix ${etat}`} disabled={repondu} onClick={() => choisir(i)}>
              {pick(o)}
            </button>
          );
        })}
      </div>

      {repondu && (
        <div className="retour">
          <p className={`bulle ${bon ? "bulle-bon" : "bulle-faux"}`}>
            <strong>{bon ? t("jeu_correct") : t("jeu_faux")}</strong> {pick(v.explication)}
          </p>
          <button ref={suivantRef} type="button" className="btn" onClick={suivant}>
            {t("jeu_suivant")} <ArrowRight size={18} className="fleche" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

function Fin({ partie, onRejouer }) {
  const { t } = useLang();
  const { gagner } = useProgression();
  useEffect(() => { gagner("jeu"); }, [gagner]);
  const gagne = partie.boucliers > 0;
  return (
    <div className="jeu-fin">
      {gagne
        ? <Trophy size={56} className="jeu-trophee" aria-hidden="true" />
        : <ShieldOff size={56} className="bouclier-vide" aria-hidden="true" />}
      <h3>{gagne ? t("jeu_fin_gagne") : t("jeu_fin_perdu")}</h3>
      <p>{t("jeu_fin_txt")} <strong>{partie.score}</strong> {t("jeu_fin_txt2")} {partie.vagues.length}.</p>
      <button type="button" className="btn" onClick={onRejouer}>
        <RotateCcw size={18} aria-hidden="true" /> {t("jeu_rejouer")}
      </button>
    </div>
  );
}
