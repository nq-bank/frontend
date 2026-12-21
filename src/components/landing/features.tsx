import {
  AccountBalance as AccountBalanceIcon,
  CreditCard as CreditCardIcon,
  ShowChart as ShowChartIcon,
} from "@mui/icons-material";
import { features } from "./data";

/** Диаграмма: заявка → решение → три продуктовых потока */
function FlowDiagram() {
  const lanes = [
    { y: 40, label: "Карта", accent: true, icon: <CreditCardIcon /> },
    { y: 76, label: "Вклад", accent: false, icon: <AccountBalanceIcon /> },
    { y: 112, label: "Инвестиции", accent: false, icon: <ShowChartIcon /> },
  ];

  return (
    <div className="flow-card" data-ui>
      <svg viewBox="0 0 1200 150" aria-hidden>
        <rect x="8" y="55" width="150" height="44" rx="8" fill="var(--foreground)" />
        <text x="83" y="82" textAnchor="middle" fill="var(--background)" fontSize={15} fontWeight={700}>
          Заявка
        </text>
        <line x1="158" y1="77" x2="330" y2="77" stroke="var(--border)" strokeWidth={2} />
        <rect x="330" y="52" width="190" height="50" rx="8" fill="var(--accent)" />
        <text x="425" y="82" textAnchor="middle" fill="var(--accent-foreground)" fontSize={15} fontWeight={700}>
          Решение за 2 мин
        </text>
        <path
          d="M520 77 H600 M600 77 V48 M600 77 V113 M600 40 H760 M600 76 H760 M600 113 H760"
          stroke="var(--border)"
          strokeWidth={2}
          fill="none"
        />
        {lanes.map((lane) => (
          <g key={lane.label}>
            <rect
              x="760"
              y={lane.y - 18}
              width="200"
              height="36"
              rx="8"
              fill={lane.accent ? "var(--accent)" : "var(--background)"}
              stroke={lane.accent ? "none" : "var(--border)"}
            />
            <text
              x="860"
              y={lane.y + 5}
              textAnchor="middle"
              fill={lane.accent ? "var(--accent-foreground)" : "var(--foreground)"}
              fontSize={14}
              fontWeight={600}
            >
              {lane.label}
            </text>
            <circle cx="1000" cy={lane.y} r={5} fill="var(--accent)" />
            <line
              x1="1005"
              y1={lane.y}
              x2="1192"
              y2={lane.y}
              stroke="var(--border)"
              strokeWidth={2}
              strokeDasharray="6 8"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="wrap" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div className="section-head">
          <h2>Почему клиенты выбирают NQ Банк</h2>
          <p>Никаких скрытых комиссий и мелкого шрифта: только понятные условия.</p>
        </div>

        <div className="section-grid" style={{ marginTop: "1.5rem" }}>
          <ul className="feature-list col-7">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <li key={feature.title} className="feature-row">
                  <h3>
                    <span className="icon-tile">
                      <Icon />
                    </span>
                    {feature.title}
                  </h3>
                  <p>{feature.text}</p>
                </li>
              );
            })}
          </ul>

          <div className="col-5">
            <FlowDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}
