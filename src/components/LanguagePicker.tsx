import React from "react";
import { Languages } from "lucide-react";
import { languages, defaultLang } from "../i18n/ui";

export default function LanguagePicker() {
  // Detectamos el idioma actual por la URL
  const currentLang =
    typeof window !== "undefined"
      ? window.location.pathname.split("/")[1] || defaultLang
      : defaultLang;

  const handleLanguageChange = () => {
    const isEn = window.location.pathname.startsWith("/en");
    const pathWithoutLang = isEn
      ? window.location.pathname.replace(/^\/en/, "")
      : window.location.pathname;

    // Si vamos a inglés, añadimos /en. Si vamos a español, quitamos el /en.
    if (!isEn) {
      window.location.href = `/en${pathWithoutLang === "/" ? "" : pathWithoutLang}`;
    } else {
      window.location.href = pathWithoutLang || "/";
    }
  };

  return (
    <button
      onClick={handleLanguageChange}
      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold transition-colors hover:bg-muted text-slate-600 dark:text-slate-300 border border-transparent hover:border-border"
      aria-label="Cambiar idioma"
    >
      <Languages size={18} />
      <span className="uppercase">{currentLang === "es" ? "EN" : "ES"}</span>
    </button>
  );
}
