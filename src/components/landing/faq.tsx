import { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { faqItems } from "./data";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="wrap" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div className="section-head">
          <h2>Частые вопросы</h2>
          <p>Не нашли ответ? Напишите в чат приложения: ответим за пару минут.</p>
        </div>

        <div className="faq-list" data-ui style={{ marginTop: "1.5rem" }}>
          {faqItems.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question} className={open ? "faq-item open" : "faq-item"}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  {item.question}
                  <ExpandMoreIcon />
                </button>
                {open ? <p className="faq-a">{item.answer}</p> : null}
              </div>
            );
          })}
        </div>

        <div className="faq-cta" style={{ marginTop: "1.5rem" }}>
          <a href="#products" className="btn btn-primary">
            Открыть карту
          </a>
        </div>
      </div>
    </section>
  );
}
