import { useLang } from "../i18n/LangContext.jsx";

// Mira, la papillonne du village : le guide du site.
// Dessinée comme un tirage risographe (deux encres décalées, en multiply).
export function MiraSvg({ taille = 64 }) {
  return (
    <svg className="mira-svg" width={taille} height={taille} viewBox="0 0 64 64" aria-hidden="true">
      <g style={{ mixBlendMode: "multiply" }}>
        {/* encre jaune : ailes du haut */}
        <path d="M31 30 C24 14 9 8 6 16 C3 25 14 32 31 33 Z" fill="var(--rose)" />
        <path d="M33 30 C40 14 55 8 58 16 C61 25 50 32 33 33 Z" fill="var(--rose)" />
        {/* encre verte : ailes du bas, légèrement décalées */}
        <path d="M31 34 C20 35 12 42 15 49 C18 55 27 49 31 38 Z" fill="var(--vert)" transform="translate(1.5 1)" />
        <path d="M33 34 C44 35 52 42 49 49 C46 55 37 49 33 38 Z" fill="var(--vert)" transform="translate(1.5 1)" />
      </g>
      {/* encre bleu nuit : contours, corps, antennes */}
      <g fill="none" stroke="var(--encre)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 30 C23 15 10 10 7.5 17 C5 24 15 31 30 32" />
        <path d="M34 30 C41 15 54 10 56.5 17 C59 24 49 31 34 32" />
        <path d="M30 35 C21 36 14 42 16.5 48 C19 53 26 47 30 38" />
        <path d="M34 35 C43 36 50 42 47.5 48 C45 53 38 47 34 38" />
        <path d="M30 22 C28 16 25 13 22 12" />
        <path d="M34 22 C36 16 39 13 42 12" />
      </g>
      <rect x="29.5" y="21" width="5" height="27" rx="2.5" fill="var(--encre)" />
      <circle cx="22" cy="12" r="2" fill="var(--encre)" />
      <circle cx="42" cy="12" r="2" fill="var(--encre)" />
      <circle cx="31" cy="25" r="1" fill="var(--papier-clair)" />
      <circle cx="33" cy="25" r="1" fill="var(--papier-clair)" />
    </svg>
  );
}

// Bulle de dialogue de Mira, posée en tête d'une étape.
export default function Guide({ texte }) {
  const { t } = useLang();
  return (
    <div className="guide">
      <MiraSvg taille={72} />
      <p className="guide-bulle">
        <strong className="guide-nom">{t("guide_nom")}</strong>
        {texte}
      </p>
    </div>
  );
}
