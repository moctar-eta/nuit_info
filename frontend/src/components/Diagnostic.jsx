import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, Lightbulb, Info } from "lucide-react";
import Section from "./Section.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { QUESTIONS } from "../data/questions.js";
import { useProgression } from "../progression/Progression.jsx";

const MAX = Math.max;

export default function Diagnostic() {
  const { t } = useLang();
  const [reponses, setReponses] = useState([]); // index de la réponse choisie pour chaque question
  const [choix, setChoix] = useState(null);     // réponse sélectionnée à l'étape courante
  const etape = reponses.length;
  const fini = etape >= QUESTIONS.length;
  const { gagner } = useProgression();
  useEffect(() => { if (fini) gagner("diagnostic"); }, [fini, gagner]);

  const valider = () => { setReponses(r => [...r, choix]); setChoix(null); };
  const recommencer = () => { setReponses([]); setChoix(null); };

  return (
    <Section id="diagnostic" surTitre={t("diag_sur")} titre={t("diag_titre")} intro={t("diag_intro")} guide={t("guide_diagnostic")}>
      <div className="carte carte-large" aria-live="polite">
        {fini
          ? <Resultat reponses={reponses} onRecommencer={recommencer} />
          : <Question index={etape} choix={choix} onChoisir={setChoix} onValider={valider} />}
      </div>
    </Section>
  );
}

function Question({ index, choix, onChoisir, onValider }) {
  const { t, pick } = useLang();
  const q = QUESTIONS[index];
  const total = QUESTIONS.length;
  const meilleur = MAX(...q.r.map(r => r.p));
  const repondu = choix !== null;
  const suivantRef = useRef(null);

  useEffect(() => { if (repondu) suivantRef.current?.focus(); }, [repondu]);

  return (
    <div className="question">
      <div className="progression-ligne">
        <span>{t("diag_question")} {index + 1} {t("diag_sur_total")} {total}</span>
        <div className="progression" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={index}>
          <div style={{ width: `${(index / total) * 100}%` }} />
        </div>
      </div>

      <fieldset>
      <legend className="question-titre">{pick(q.q)}</legend>
      <div className="choix-liste">
        {q.r.map((r, i) => {
          const etat = !repondu ? "" : i === choix ? (r.p === meilleur ? "choix-bon" : "choix-moyen") : r.p === meilleur ? "choix-ideal" : "choix-grise";
          return (
            <button key={i} type="button" className={`choix ${etat}`} disabled={repondu}
                    aria-pressed={i === choix} onClick={() => onChoisir(i)}>
              <span className="choix-lettre" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
              {pick(r)}
            </button>
          );
        })}
      </div>
      </fieldset>

      {repondu && (
        <div className="retour">
          <p className="bulle"><Info size={18} aria-hidden="true" /> {pick(q.retour)}</p>
          <button ref={suivantRef} type="button" className="btn" onClick={onValider}>
            {index + 1 === total ? t("diag_resultat") : t("diag_suivant")}
            <ArrowRight size={18} className="fleche" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

function Resultat({ reponses, onRecommencer }) {
  const { t, pick } = useLang();
  const score = reponses.reduce((s, ri, qi) => s + QUESTIONS[qi].r[ri].p, 0);
  const max = QUESTIONS.reduce((s, q) => s + MAX(...q.r.map(r => r.p)), 0);
  const pct = Math.round((score / max) * 100);
  const niveau = pct < 25 ? 0 : pct < 50 ? 1 : pct < 80 ? 2 : 3;
  const conseils = QUESTIONS.filter((q, qi) => q.r[reponses[qi]].p < MAX(...q.r.map(r => r.p)));

  return (
    <div className="resultat">
      <div className="resultat-score">
        <Anneau pct={pct} />
        <div>
          <p className="sur-titre">{t("diag_score")}</p>
          <h3 className="resultat-niveau">{t("diag_niveaux")[niveau]}</h3>
          <p>{t("diag_niveaux_txt")[niveau]}</p>
        </div>
      </div>

      <div className="resultat-conseils">
        <h4><Lightbulb size={20} aria-hidden="true" /> {t("diag_conseils")}</h4>
        {conseils.length === 0
          ? <p>{t("diag_bravo")}</p>
          : <ol className="liste-conseils">{conseils.map((q, i) => <li key={i}>{pick(q.conseil)}</li>)}</ol>}
      </div>

      <button type="button" className="btn btn-secondaire" onClick={onRecommencer}>
        <RotateCcw size={18} aria-hidden="true" /> {t("diag_rejouer")}
      </button>
    </div>
  );
}

function Anneau({ pct }) {
  const r = 52, c = 2 * Math.PI * r;
  return (
    <div className="anneau" role="img" aria-label={`${pct} / 100`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r={r} className="anneau-fond" />
        <circle cx="60" cy="60" r={r} className="anneau-valeur"
                strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} />
      </svg>
      <span className="anneau-texte">{pct}<small>/100</small></span>
    </div>
  );
}
