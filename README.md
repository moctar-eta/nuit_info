# 🦋 Le Village Numérique Résistant — Nuit de l'Info 2026

**Sujet :** comment les établissements scolaires peuvent-ils tenir tête aux Big Tech ?
Notre réponse : un site bilingue (FR / AR) qui fait découvrir la démarche
[NIRD](https://nird.forge.apps.education.fr/) — **N**umérique **I**nclusif, **R**esponsable et **D**urable —
et aide un établissement à passer à l'action, pas à pas.

## Parcours utilisateur

| Section | Rôle | Objectif |
|---|---|---|
| Accueil | 2 + 5 | Accrocher : fin de Windows 10, licences, données hors UE |
| Enjeux | 5 | Pourquoi résister (obsolescence, coûts, données, enfermement) |
| Piliers NIRD | 5 | Inclusif · Responsable · Durable |
| Diagnostic | 4 | 6 questions → score d'autonomie + actions personnalisées |
| Simulateur | 2 | Économies et CO₂ évité en reconditionnant sous Linux |
| Jeu | 3 | « Défends ton village » : choisir l'alternative libre à chaque menace |
| Parcours | 5 | 5 étapes concrètes pour passer à l'action |
| Rejoindre | 2 + 5 | Contribuer à la communauté NIRD |

## Lancer le frontend

Prérequis : Node.js 18 ou plus.

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
npm run build    # version de production dans frontend/dist
```

Astuce : `?lang=ar` dans l'URL ouvre directement la version arabe.

## Structure

```
frontend/
├── index.html
├── public/favicon.svg
└── src/
    ├── main.jsx / App.jsx      # point d'entrée, ordre des sections
    ├── styles.css              # design system (variables de couleur en haut)
    ├── i18n/
    │   ├── LangContext.jsx     # langue, RTL, t() et pick()
    │   └── textes.js           # ← textes d'interface FR/AR (rôle 5)
    ├── data/
    │   ├── contenus.js         # ← enjeux, piliers, parcours, contributions (rôle 5)
    │   ├── questions.js        # ← questions du diagnostic (rôle 4)
    │   └── jeu.js              # ← vagues du mini-jeu (rôle 3)
    ├── hooks/useApparition.js  # animations au défilement, menu actif
    └── components/             # une section = un composant
```

**Ajouter du contenu sans toucher au code :** il suffit de modifier les fichiers de `src/data/`
et `src/i18n/textes.js`. Chaque texte existe en `fr` et `ar`.

## Choix UI/UX

- Thème sombre « nuit » avec des cartes en verre, des dégradés violet → magenta et du vert « durable » pour les actions positives.
- Police **Atkinson Hyperlegible**, hébergée localement (pas de Google Fonts : cohérent avec le sujet).
- Accessibilité : lien d'évitement, focus visible, cibles de 44 px minimum, `aria-live` sur le diagnostic et le jeu, respect de `prefers-reduced-motion`.
- Bilingue : l'arabe passe automatiquement en RTL grâce aux propriétés CSS logiques.
- Responsive : menu burger sous 960 px, frise verticale sous 1080 px.

## Licence

AGPL-3.0 (à confirmer par l'équipe).
