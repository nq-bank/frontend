import { DarkModeIcon, LightModeIcon } from "./icons";

/** Переключатель светлой/тёмной темы (.dark на <html>, выбор в localStorage) */
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("nq-theme", next ? "dark" : "light");
    } catch {
      /* приватный режим — тема не сохраняется */
    }
  };

  return (
    <button
      type="button"
      className="btn btn-outline btn-icon"
      onClick={toggle}
      aria-label="Переключить светлую и тёмную тему"
      title="Переключить тему"
    >
      <LightModeIcon className="theme-icon-sun" />
      <DarkModeIcon className="theme-icon-moon" />
    </button>
  );
}
