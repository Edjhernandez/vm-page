export const languages = {
  es: "Español",
  en: "English",
};

export const defaultLang: keyof typeof languages = "es";

export const ui = {
  es: {
    "site.title": "Ingeniería en Climatización y Electricidad en Maracay",
    "nav.home": "Inicio",
    "nav.about": "Nosotros",
    "nav.services": "Servicios",
    "nav.projects": "Proyectos",
    "hero.badge": "Servicio Profesional en Maracay",
    "heroHome.title": "El clima perfecto no tiene por qué",
    "heroHome.title.span": "sacrificar tu estilo",
    "heroHome.sub":
      "Instalaciones de alta gama, soluciones en tecnología Inverter y climatización que se integra a tu hogar o proyecto.",
    "heroHome.altMainImage": "Imagen principal de la sección de inicio",
    "languagePicker.ariaLabel": "Cambiar idioma",
    "themeToggle.ariaLabel": "Cambiar tema",
  },
  en: {
    "site.title": "HVAC & Electrical Engineering in Maracay",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.projects": "Projects",
    "hero.badge": "Professional Service in Maracay",
    "heroHome.title": "Perfect climate doesn't have to",
    "heroHome.title.span": "sacrifice your style",
    "heroHome.sub":
      "High-end installations, Inverter technology solutions, and climate control that integrates into your home or project.",
    "heroHome.altMainImage": "Main image of the home section",
    "languagePicker.ariaLabel": "Change language",
    "themeToggle.ariaLabel": "Toggle theme",
  },
} as const;

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)["es"]) {
    return ui[lang][key] || ui["es"][key];
  };
}
