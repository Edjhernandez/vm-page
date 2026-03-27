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
    "hero.title": "Ingeniería en Climatización e Instalaciones Eléctricas",
    "hero.sub":
      "Soluciones eficientes con garantía técnica para hogares y empresas.",
  },
  en: {
    "site.title": "HVAC & Electrical Engineering in Maracay",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.projects": "Projects",
    "hero.badge": "Professional Service in Maracay",
    "hero.title": "HVAC & Electrical Engineering Specialists",
    "hero.sub":
      "Efficient solutions with technical warranty for homes and businesses.",
  },
} as const;

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)["es"]) {
    return ui[lang][key] || ui["es"][key];
  };
}
