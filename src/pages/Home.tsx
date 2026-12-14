import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <h1>Home</h1>
      <p>Базовый фронтенд без подключения к бэкенду.</p>
      <p className="muted">Backend not connected</p>
      <button type="button" className="button" onClick={() => setCount((c) => c + 1)}>
        Счётчик: {count}
      </button>
    </section>
  );
}
