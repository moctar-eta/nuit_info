import { useEffect, useState } from "react";
import { Menu, X, Languages } from "lucide-react";
import { useLang } from "../i18n/LangContext.jsx";
import { useSectionActive } from "../hooks/useApparition.js";
import { CompteurCles } from "./Cles.jsx";

const LIENS = [
  ["enjeux", "nav_enjeux"],
  ["diagnostic", "nav_diag"],
  ["simulateur", "nav_simu"],
  ["jeu", "nav_jeu"],
  ["parcours", "nav_parcours"],
  ["rejoindre", "nav_rejoindre"],
];
const IDS = LIENS.map(([id]) => id);

export default function Header() {
  const { t, basculer } = useLang();
  const [ouvert, setOuvert] = useState(false);
  const [defile, setDefile] = useState(false);
  const active = useSectionActive(IDS);

  useEffect(() => {
    const onScroll = () => setDefile(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Échap ferme le menu mobile.
  useEffect(() => {
    if (!ouvert) return;
    const onKey = e => e.key === "Escape" && setOuvert(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ouvert]);

  return (
    <header className={`site-entete ${defile ? "defile" : ""}`}>
      <div className="conteneur entete-ligne">
        <a href="#accueil" className="logo" onClick={() => setOuvert(false)}>
          <img src="./favicon.svg" alt="" width="32" height="32" />
          <span>{t("logo")}</span>
        </a>

        <nav id="menu-principal" className={`nav ${ouvert ? "ouvert" : ""}`} aria-label="Navigation principale">
          {LIENS.map(([id, cle]) => (
            <a key={id} href={`#${id}`}
               className={active === id ? "actif" : ""}
               aria-current={active === id ? "true" : undefined}
               onClick={() => setOuvert(false)}>
              {t(cle)}
            </a>
          ))}
        </nav>

        <div className="entete-actions">
          <CompteurCles />
          <button type="button" className="btn btn-fantome btn-petit" onClick={basculer} aria-label={t("langue_label")}>
            <Languages size={18} aria-hidden="true" />
            <span>{t("langue_autre")}</span>
          </button>
          <button type="button" className="btn-icone burger"
                  aria-expanded={ouvert} aria-controls="menu-principal"
                  aria-label={t("menu")} onClick={() => setOuvert(o => !o)}>
            {ouvert ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
