import { createContext, useCallback, useContext, useMemo, useState } from "react";

// Les clés du village : une par étape interactive du parcours.
// On les gagne en finissant le diagnostic, en utilisant le simulateur,
// en terminant une partie du jeu et en lisant le parcours.
export const CLES = ["diagnostic", "simulateur", "jeu", "parcours"];
const STOCKAGE = "cles-village";

const ProgressionContext = createContext(null);

function lire() {
  try {
    const brut = JSON.parse(localStorage.getItem(STOCKAGE) || "[]");
    return Array.isArray(brut) ? brut.filter(c => CLES.includes(c)) : [];
  } catch { return []; }
}

function ecrire(cles) {
  try { localStorage.setItem(STOCKAGE, JSON.stringify(cles)); } catch { /* stockage indisponible */ }
}

export function ProgressionProvider({ children }) {
  const [cles, setCles] = useState(lire);
  const [derniere, setDerniere] = useState(null); // dernière clé gagnée, pour l'annonce

  const gagner = useCallback(cle => {
    setCles(actuelles => {
      if (actuelles.includes(cle)) return actuelles;
      const suivantes = [...actuelles, cle];
      ecrire(suivantes);
      setDerniere({ cle, total: suivantes.length, id: Date.now() });
      return suivantes;
    });
  }, []);

  const recommencer = useCallback(() => { ecrire([]); setCles([]); setDerniere(null); }, []);

  const valeur = useMemo(() => ({
    cles, derniere, gagner, recommencer,
    a: cle => cles.includes(cle),
    complet: cles.length === CLES.length,
    effacerAnnonce: () => setDerniere(null),
  }), [cles, derniere, gagner, recommencer]);

  return <ProgressionContext.Provider value={valeur}>{children}</ProgressionContext.Provider>;
}

export function useProgression() {
  return useContext(ProgressionContext);
}
