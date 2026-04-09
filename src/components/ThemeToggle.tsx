import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTranslations } from "../i18n/utils";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState("light");
  const t = useTranslations("es");

  useEffect(() => {
    setMounted(true);
    const savedTheme = document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
    setTheme(savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  if (!mounted) {
    return <div className="h-9 w-9" />;
  }

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-muted hover:border-border transition-colors"
      type="button"
      aria-label={t("themeToggle.ariaLabel")}
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5 text-accent" />
      ) : (
        <Moon className="h-5 w-5 text-muted-foreground" />
      )}
    </button>
  );
}
