import { useState } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import CheckIcon from "@mui/icons-material/Check";
import {
  cashbackCategories,
  creditSteps,
  depositSparkPoints,
  investmentQuotes,
  products,
} from "./data";

function Spark() {
  const max = Math.max(...depositSparkPoints);
  const min = Math.min(...depositSparkPoints);
  const points = depositSparkPoints
    .map((value, index) => {
      const x = (index / (depositSparkPoints.length - 1)) * 100;
      const y = 30 - ((value - min) / (max - min)) * 26;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 32" className="spark" preserveAspectRatio="none" aria-hidden>
      <polygon points={`0,32 ${points} 100,32`} fill="var(--accent)" opacity={0.25} />
      <polyline
        points={points}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ProductVisual({ visual }: { visual: "steps" | "spark" | "quotes" }) {
  if (visual === "steps") {
    return (
      <ol className="steps">
        {creditSteps.map((step) => (
          <li key={step.label} className="step">
            <span className={step.done ? "step-dot" : "step-dot pending"}>
              {step.done ? <CheckIcon /> : null}
            </span>
            <span className={step.done ? "step-done" : undefined}>{step.label}</span>
          </li>
        ))}
      </ol>
    );
  }

  if (visual === "spark") {
    return <Spark />;
  }

  return (
    <ul className="quotes">
      {investmentQuotes.map((quote) => (
        <li key={quote.name} className="quote-row">
          <span className="quote-name">{quote.name}</span>
          <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span className="quote-price">{quote.price}</span>
            <span className={quote.up ? "quote-up" : "quote-down"}>
              {quote.up ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
              {quote.delta}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function CashbackCard() {
  const [category, setCategory] = useState(cashbackCategories[0]);
  const product = products[0];

  return (
    <article className="product-featured" data-ui>
      <div className="featured-text">
        <div className="featured-top">
          <h3>{product.title}</h3>
          <span className="badge">{product.badge}</span>
        </div>
        <p className="featured-figure">{product.highlight}</p>
        <p className="featured-desc">{product.description}</p>
        <ul className="check-list">
          {product.details.map((detail) => (
            <li key={detail}>
              <CheckIcon className="check" />
              {detail}
            </li>
          ))}
        </ul>
      </div>

      <div className="featured-select cb-select">
        <p className="label">Выберите категорию месяца</p>
        <div className="cb-chips" role="group" aria-label="Категория кэшбэка">
          {cashbackCategories.map((item) => (
            <button
              key={item.name}
              type="button"
              className="cb-chip"
              aria-pressed={item.name === category.name}
              onClick={() => setCategory(item)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <p className="label">
          Кэшбэк в категории{" "}
          <span style={{ fontWeight: 700 }}>{category.name.toLowerCase()}</span>
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
          <span className="cb-figure">{category.rate}%</span>
          <a href="#app" className="cta-line" style={{ color: "var(--accent)" }}>
            {product.cta}
            <ArrowForwardIcon fontSize="small" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const rest = products.slice(1);

  return (
    <section id="products" className="section">
      <div className="wrap" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div className="section-head">
          <h2>Продукты NQ Банка</h2>
          <p>Оформление онлайн, без визита в офис. Ставки и кэшбэк без мелкого шрифта.</p>
        </div>

        <div className="section-grid" style={{ marginTop: "1rem" }}>
          <CashbackCard />

          <div className="product-cards">
            {rest.map((product) => {
              const Icon = product.icon;
              return (
                <article key={product.title} className="product-card">
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                      }}
                    >
                      <span className="icon-tile">
                        <Icon />
                      </span>
                      <span className="badge badge-outline">{product.badge}</span>
                    </div>
                    <h3>{product.title}</h3>
                    <p className="featured-figure">{product.highlight}</p>
                    <p className="product-desc">{product.description}</p>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <ProductVisual visual={product.visual} />
                    <a href="#app" className="cta-line">
                      {product.cta}
                      <ArrowForwardIcon fontSize="small" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
