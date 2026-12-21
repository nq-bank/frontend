import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";

const depositRate = 0.16;

const terms = [
  { months: 6, label: "6 месяцев" },
  { months: 12, label: "1 год" },
  { months: 24, label: "2 года" },
];

const minAmount = 100_000;
const maxAmount = 3_000_000;
const amountStep = 50_000;

const points = [
  "Пополнение без ограничений",
  "Снятие процентов в любой день",
  "Страхование вкладов государства",
];

const rub = (value: number) =>
  `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(value)} ₽`;

/** Тёмная секция-калькулятор вклада */
export default function Calculator() {
  const [amount, setAmount] = useState(500_000);
  const [months, setMonths] = useState(12);

  const income = Math.round((amount * depositRate * months) / 12);

  return (
    <section
      id="calculator"
      className="section section-inverse"
      style={{ ["--focus" as string]: "var(--background)" }}
    >
      <div className="wrap" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div className="section-head">
          <h2>Рассчитайте выгоду по вкладу</h2>
          <p>Ставка 16% годовых. Пополнение и снятие процентов без потери ставки.</p>
        </div>

        <div className="calc-grid" style={{ marginTop: "1.5rem" }} data-ui>
          <div className="calc-controls">
            <div className="calc-row">
              <div className="row-line">
                <label htmlFor="deposit-amount" className="label">
                  Сумма вклада
                </label>
                <span className="calc-figure">{rub(amount)}</span>
              </div>
              <input
                id="deposit-amount"
                type="range"
                min={minAmount}
                max={maxAmount}
                step={amountStep}
                value={amount}
                onChange={(event) => setAmount(Number(event.target.value))}
                className="calc-range"
              />
              <div className="calc-scale">
                <span>{rub(minAmount)}</span>
                <span>{rub(maxAmount)}</span>
              </div>
            </div>

            <div className="calc-row">
              <span className="label">Срок вклада</span>
              <div className="calc-chips" role="group" aria-label="Срок вклада">
                {terms.map((term) => (
                  <button
                    key={term.months}
                    type="button"
                    className="calc-chip"
                    aria-pressed={months === term.months}
                    onClick={() => setMonths(term.months)}
                  >
                    {term.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="calc-results" style={{ padding: "1.25rem" }}>
            <div className="row-line">
              <span className="label">Ставка</span>
              <span className="calc-figure">16%</span>
            </div>
            <div className="row-line">
              <span className="label">Доход по вкладу</span>
              <span className="calc-figure accent">+{rub(income)}</span>
            </div>
            <div className="row-line">
              <span className="label">Сумма в конце срока</span>
              <span className="calc-figure">{rub(amount + income)}</span>
            </div>
            <p className="calc-note">
              Расчёт предварительный и не является публичной офертой. Точные условия
              вы узнаете после оформления вклада.
            </p>
          </div>
        </div>

        <ul className="calc-points" style={{ marginTop: "1rem" }}>
          {points.map((point) => (
            <li key={point}>
              <CheckIcon className="check" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
