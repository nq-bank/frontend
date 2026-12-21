import { useState } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import { cardSkins } from "./data";
import Logo from "./logo";

/** Committed-жёлтый первый экран с конструктором карты */
export default function Hero() {
  const [skinId, setSkinId] = useState(cardSkins[0].id);
  const skin = cardSkins.find((s) => s.id === skinId) ?? cardSkins[0];

  return (
    <section id="top" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-text">
            <h1 className="hero-title enter">
              Банк, где деньги{" "}
              <span style={{ position: "relative", display: "inline-block", zIndex: 0 }}>
                работают
                <span
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: "auto 0 4px",
                    height: "0.75rem",
                    borderRadius: "0.25rem",
                    background: "var(--background)",
                    zIndex: -1,
                  }}
                />
              </span>{" "}
              на вас
            </h1>
            <p className="hero-sub enter d1">
              Карта, кредит, вклад и инвестиции в одном приложении. Оформление
              онлайн за 5 минут, без отделений и очередей.
            </p>
            <div className="hero-actions enter d2">
              <button type="button" className="btn btn-primary">
                Открыть карту
                <ArrowForwardIcon fontSize="small" />
              </button>
              <a href="#app" className="cta-line">
                <SmartphoneIcon fontSize="small" />
                Скачать приложение
              </a>
            </div>
            <p className="proof enter d3 tabular">
              <b>2,4 млн</b> клиентов доверяют NQ · <b>4,9</b> в сторах ·
              поддержка <b>24/7</b>
            </p>
            <p className="stores enter d4">
              Доступно в: RuStore · App Store · Google Play
            </p>
          </div>

          <div className="hero-card-col enter d3" data-ui>
            <div className="card-mock" data-ui style={skin.card}>
              <div className="top">
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontWeight: 700,
                  }}
                >
                  <Logo className="brand-mark" style={skin.logoMark} />
                  NQ Банк
                </span>
                <span style={skin.label}>дебетовая</span>
              </div>
              <div className="chip" style={skin.chip} />
              <p className="number">5536&nbsp;&nbsp;••••&nbsp;&nbsp;••••&nbsp;&nbsp;1234</p>
              <div className="holder">
                <div>
                  <p className="holder-label" style={skin.label}>
                    Владелец карты
                  </p>
                  <p className="holder-name">ВАШЕ ИМЯ</p>
                </div>
                <span className="marks" aria-hidden>
                  <span style={{ background: "var(--accent)" }} />
                  <span style={skin.secondaryDot} />
                </span>
              </div>
            </div>

            <div className="skins" role="group" aria-label="Дизайн карты">
              {cardSkins.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="skin-chip"
                  aria-pressed={item.id === skinId}
                  onClick={() => setSkinId(item.id)}
                >
                  <span className="dot" style={{ background: item.dot }} />
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
