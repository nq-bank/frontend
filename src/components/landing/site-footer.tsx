import { footerColumns } from "./data";
import Logo from "./logo";

const storeBadges = ["RuStore", "App Store", "Google Play"];

export default function SiteFooter() {
  return (
    <footer className="site-footer closing">
      <div className="wrap">
        <div className="footer-content" style={{ gap: "2rem" }}>
          <div className="footer-grid">
            <div className="footer-brand" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="#top" className="brand">
                <Logo className="brand-mark" />
                NQ Банк
              </a>
              <p>Цифровой банк без отделений: карта, кредиты, вклады и инвестиции в одном приложении.</p>
            </div>

            {footerColumns.map((column) => (
              <nav key={column.title} className="footer-col" aria-label={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="app-strip">
            <div className="strip-text">
              <p>NQ Банк в вашем телефоне</p>
              <p>Переводы, вклады и инвестиции: установите приложение за минуту.</p>
            </div>
            <div className="strip-badges">
              {storeBadges.map((store) => (
                <button key={store} type="button" className="btn btn-outline">
                  {store}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="legal">
          <p>
            ООО «ЭнКью Банк» (NQ Банк). Банк является участником системы
            обязательного страхования вкладов.
          </p>
          <p>
            Информация на странице не является публичной офертой. Условия
            продуктов уточняйте в мобильном приложении или в чате поддержки.
          </p>
          <p className="copyright">© 2026 NQ Банк. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
