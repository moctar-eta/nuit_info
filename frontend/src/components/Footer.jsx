import { ArrowUp } from "lucide-react";
import { useLang } from "../i18n/LangContext.jsx";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="pied">
      <div className="conteneur pied-ligne">
        <p>
          <img src="./favicon.svg" alt="" width="20" height="20" /> {t("pied")}
        </p>
        <nav className="pied-liens" aria-label="Liens de pied de page">
          <span>{t("pied_licence")}</span>
          <a href="https://github.com/moctar-eta/nuit_info" target="_blank" rel="noopener noreferrer">{t("pied_code")}</a>
          <a href="#accueil"><ArrowUp size={16} aria-hidden="true" /> {t("pied_haut")}</a>
        </nav>
      </div>
    </footer>
  );
}
