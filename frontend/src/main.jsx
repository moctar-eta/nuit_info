import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "@fontsource/lalezar/400.css";
import "@fontsource/noto-naskh-arabic/400.css";
import "@fontsource/noto-naskh-arabic/700.css";
import "./styles.css";
import App from "./App.jsx";
import { LangProvider } from "./i18n/LangContext.jsx";
import { ProgressionProvider } from "./progression/Progression.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LangProvider>
      <ProgressionProvider>
        <App />
      </ProgressionProvider>
    </LangProvider>
  </React.StrictMode>
);
