import React, { useState, useEffect } from "react";
import { Languages } from "lucide-react";
import { defaultLang } from "../i18n/ui";

export default function LanguagePicker() {
  const [mounted, setMounted] = useState(false);
  const [currentLang, setCurrentLang] = useState(defaultLang);

  useEffect(() => {
    // Una vez montado en el cliente, ya es seguro leer la URL
    setMounted(true);
    const langFromPath = window.location.pathname.split("/")[1];
    setCurrentLang(langFromPath === "en" ? "en" : "es");
  }, []);

  const handleLanguageChange = () => {
    const isEn = window.location.pathname.startsWith("/en");
    const pathWithoutLang = isEn
      ? window.location.pathname.replace(/^\/en/, "")
      : window.location.pathname;

    if (!isEn) {
      window.location.href = `/en${pathWithoutLang === "/" ? "" : pathWithoutLang}`;
    } else {
      window.location.href = pathWithoutLang || "/";
    }
  };

  // IMPORTANTE: El servidor y el primer render del cliente verán esto.
  // Mantenemos la estructura pero con un contenido neutro para que coincidan.
  if (!mounted) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 opacity-0">
        <Languages size={18} />
        <span className="uppercase">--</span>
      </div>
    );
  }

  return (
    <button
      onClick={handleLanguageChange}
      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold transition-colors hover:bg-muted text-slate-600 dark:text-slate-300 border border-transparent hover:border-border"
      aria-label="Cambiar idioma"
    >
      <Languages size={18} />
      {/* Si estamos en ES, mostramos EN para invitar al cambio, y viceversa */}
      <span className="uppercase">{currentLang === "es" ? "EN" : "ES"}</span>
    </button>
  );
}
