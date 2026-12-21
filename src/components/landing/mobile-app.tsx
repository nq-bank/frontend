import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import DownloadIcon from "@mui/icons-material/Download";
import { appChips, appStores } from "./data";
import Logo from "./logo";

const rub = (value: number) =>
  `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(value)} ₽`;

function BalanceScreen() {
  return (
    <>
      <div style={{ paddingBottom: "0.75rem" }}>
        <p className="label" style={{ margin: 0 }}>
          Основной счёт
        </p>
        <p style={{ margin: "0.25rem 0 0", fontSize: "1.5rem", fontWeight: 800 }}>
          {rub(128450)}
        </p>
        <p className="label" style={{ margin: "0.5rem 0 0" }}>
          карта •• 1234 · {rub(38290)} доступно
        </p>
      </div>
      <ul className="tx-list">
        <li>
          <span className="tx-name">Кофейня «Дрип»</span>
          <span className="tx-sum">−240 ₽</span>
        </li>
        <li>
          <span className="tx-name">Кэшбэк за месяц</span>
          <span className="tx-sum bold">+1 850 ₽</span>
        </li>
        <li>
          <span className="tx-name">Зарплата</span>
          <span className="tx-sum">+85 000 ₽</span>
        </li>
      </ul>
    </>
  );
}

const cashbackRows = [
  { name: "Рестораны", rate: "15%", progress: 100, accent: true },
  { name: "Такси", rate: "10%", progress: 62, accent: false },
  { name: "Продукты", rate: "5%", progress: 38, accent: false },
];

function CashbackScreen() {
  return (
    <>
      <div style={{ paddingBottom: "0.75rem" }}>
        <p className="label" style={{ margin: 0 }}>
          Кэшбэк за май
        </p>
        <p style={{ margin: "0.25rem 0 0", fontSize: "1.5rem", fontWeight: 800 }}>
          {rub(1850)}
        </p>
        <p className="label" style={{ margin: "0.5rem 0 0" }}>
          начислим рублями 1 июня
        </p>
      </div>
      <div className="tx-list">
        {cashbackRows.map((row) => (
          <div key={row.name} style={{ paddingBlock: "0.625rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="tx-name">{row.name}</span>
              <span style={{ fontWeight: 700 }}>{row.rate}</span>
            </div>
            <div className="cb-progress" style={{ marginTop: "0.375rem" }}>
              <div
                className={row.accent ? undefined : "dim"}
                style={{ width: `${row.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

const analyticsSegments = [
  { name: "Продукты", share: 45, color: "var(--accent)" },
  { name: "Кафе", share: 30, color: "var(--foreground)" },
  { name: "Транспорт", share: 15, color: "rgba(128, 130, 134, 0.55)" },
  { name: "Другое", share: 10, color: "rgba(128, 130, 134, 0.25)" },
];

function AnalyticsScreen() {
  const segments = analyticsSegments.map((segment, index) => ({
    ...segment,
    dasharray: `${segment.share} ${100 - segment.share}`,
    dashoffset:
      25 - analyticsSegments.slice(0, index).reduce((sum, part) => sum + part.share, 0),
  }));

  return (
    <>
      <svg viewBox="0 0 42 42" style={{ width: "9rem", height: "9rem", marginInline: "auto" }} aria-hidden>
        {segments.map((segment) => (
          <circle
            key={segment.name}
            cx="21"
            cy="21"
            r="15.9155"
            fill="none"
            stroke={segment.color}
            strokeWidth={5}
            strokeDasharray={segment.dasharray}
            strokeDashoffset={segment.dashoffset}
          />
        ))}
        <text x="21" y="20" textAnchor="middle" fill="var(--foreground)" fontSize={5} fontWeight={800}>
          {rub(42300)}
        </text>
        <text x="21" y="25.5" textAnchor="middle" fill="var(--muted-foreground)" fontSize={3}>
          траты за май
        </text>
      </svg>
      <ul className="legend">
        {analyticsSegments.map((segment) => (
          <li key={segment.name}>
            <span>
              <span className="swatch" style={{ background: segment.color }} />
              <span style={{ fontWeight: 500 }}>{segment.name}</span>
            </span>
            <span className="tx-sum">{segment.share}%</span>
          </li>
        ))}
      </ul>
    </>
  );
}

const screens = [
  { id: "balance", label: "Счёт", node: <BalanceScreen /> },
  { id: "cashback", label: "Кэшбэк", node: <CashbackScreen /> },
  { id: "analytics", label: "Аналитика", node: <AnalyticsScreen /> },
];

const perks = [
  "Переводы и платежи в два касания",
  "Кэшбэк рублями и подписки с бонусами",
  "Аналитика расходов по категориям",
  "Открытие вклада за 3 минуты",
];

export default function MobileApp() {
  const [screenId, setScreenId] = useState(screens[0].id);
  const screen = screens.find((s) => s.id === screenId) ?? screens[0];

  return (
    <section id="app" className="section">
      <div
        className="wrap"
        style={{ display: "flex", flexDirection: "column", justifyContent: "flex-start", flex: 1 }}
      >
        <div className="section-grid">
          <div className="col-7" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="section-head">
              <h2>Весь банк в одном приложении</h2>
              <p>
                Управляйте деньгами из любого места: переводы, платежи, вклады
                и инвестиции всегда под рукой.
              </p>
            </div>

            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {perks.map((perk) => (
                <li key={perk} style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontWeight: 500 }}>
                  <span
                    style={{
                      display: "grid",
                      placeItems: "center",
                      width: "1.5rem",
                      height: "1.5rem",
                      borderRadius: "50%",
                      background: "var(--accent)",
                      color: "var(--accent-foreground)",
                      flexShrink: 0,
                    }}
                  >
                    <CheckIcon style={{ width: "1rem", height: "1rem" }} />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>

            <div className="stores-row">
              {appStores.map((store) => (
                <button key={store} type="button" className="btn btn-outline">
                  <DownloadIcon fontSize="small" />
                  {store}
                </button>
              ))}
            </div>
          </div>

          <div className="phone-col col-5">
            <div data-ui style={{ width: "100%" }}>
              <div className="phone-tabs" role="tablist" aria-label="Экраны приложения">
                {screens.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    className="phone-tab"
                    aria-selected={item.id === screenId}
                    onClick={() => setScreenId(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="phone">
                <div className="phone-screen">
                  <div className="screen-head">
                    <span className="greet">
                      <Logo style={{ width: "1.5rem", height: "1.5rem" }} />
                      Добрый вечер!
                    </span>
                    <span className="avatar" />
                  </div>
                  {screen.node}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="app-chips">
          <span className="chip-label">Ещё в приложении:</span>
          {appChips.map((chip) => (
            <span key={chip} className="chip">
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
