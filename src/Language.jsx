import { createContext, useContext, useEffect, useState } from "react";
import cvEN from "./assets/pdf/Thiago_Dambroski_CV_EN.pdf";
import cvPT from "./assets/pdf/thiago-dambroski-cv.pdf";
import letterEN from "./assets/pdf/Thiago_Dambroski_Cover_Letter_EN.pdf";
import letterPT from "./assets/pdf/Thiago_Dambroski_Carta_PT.pdf";

const Language = createContext(null);
const key = "thiago.portfolio.language";

function initialLanguage() {
  try {
    const saved = localStorage.getItem(key);
    if (saved === "pt" || saved === "en") return saved;
  } catch {}
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);
  const pt = language === "pt";
  const t = (english, portuguese) => pt ? portuguese : english;

  useEffect(() => {
    document.documentElement.lang = pt ? "pt-PT" : "en";
  }, [pt]);

  function choose(value) {
    setLanguage(value);
    try { localStorage.setItem(key, value); } catch {}
  }

  return (
    <Language.Provider value={{
      t, pt, choose,
      cv: t(cvEN, cvPT),
      letter: t(letterEN, letterPT),
      cvName: t("Thiago_Dambroski_CV_EN.pdf", "Thiago_Dambroski_CV_PT.pdf"),
      letterName: t("Thiago_Dambroski_Cover_Letter_EN.pdf", "Thiago_Dambroski_Carta_PT.pdf")
    }}>
      {children}
    </Language.Provider>
  );
}

export function useLanguage() {
  return useContext(Language);
}

export function LanguageSwitch() {
  const { t, pt, choose } = useLanguage();
  return (
    <div className="languages" role="group" aria-label={t("Language", "Idioma")}>
      <button lang="en" aria-label="English" aria-pressed={!pt} onClick={() => choose("en")}>EN</button>
      <button lang="pt-PT" aria-label="Português" aria-pressed={pt} onClick={() => choose("pt")}>PT</button>
    </div>
  );
}
