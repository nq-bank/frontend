import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import Logo from "./logo"
import ThemeToggle from "./theme-toggle";
import { navLinks } from "./data";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header nav">
      <div className="wrap">
        <a href="#top" className="brand" aria-label="NQ Банк — на главную">
          <Logo className="brand-mark" />
          NQ Банк
        </a>

        <nav className="site-nav" aria-label="Основная навигация">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <button type="button" className="btn btn-outline only-tablet-up">
            Войти
          </button>
          <button type="button" className="btn btn-primary only-desktop">
            Открыть карту
          </button>
          <button
            type="button"
            className="btn btn-outline btn-icon burger"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div className={open ? "mobile-menu open" : "mobile-menu"}>
        {navLinks.map((link) => (
          <a key={link.label} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <button type="button" className="btn btn-primary">
          Открыть карту
        </button>
        <button type="button" className="btn btn-outline">
          Войти
        </button>
      </div>
    </header>
  );
}
