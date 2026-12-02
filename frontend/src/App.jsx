import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Enjeux from "./components/Enjeux.jsx";
import Piliers from "./components/Piliers.jsx";
import Diagnostic from "./components/Diagnostic.jsx";
import Simulateur from "./components/Simulateur.jsx";
import Jeu from "./components/Jeu.jsx";
import Parcours from "./components/Parcours.jsx";
import Rejoindre from "./components/Rejoindre.jsx";
import Footer from "./components/Footer.jsx";
import { AnnonceCle } from "./components/Cles.jsx";
import { useLang } from "./i18n/LangContext.jsx";

// Ordre des sections = ordre du parcours utilisateur :
// comprendre → se situer → mesurer → jouer → agir → rejoindre.
export default function App() {
  const { t } = useLang();
  return (
    <>
      <a className="lien-evitement" href="#contenu">{t("skip")}</a>
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <Enjeux />
        <Piliers />
        <Diagnostic />
        <Simulateur />
        <Jeu />
        <Parcours />
        <Rejoindre />
      </main>
      <Footer />
      <AnnonceCle />
    </>
  );
}
