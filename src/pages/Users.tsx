import { useEffect, useState } from "react";

// Тестовая связка фронт -> users-service: браузер ходит в HTTP-фасад сервиса
// (тот же in-memory store, что у gRPC). URL задаётся VITE_USERS_API при сборке,
// по умолчанию localhost:8081 (проброс порта на хосте в deploy).
const API_BASE = import.meta.env.VITE_USERS_API || "http://localhost:8081";

interface User {
  id: string;
  email: string;
  name: string;
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await fetch(`${API_BASE}/users`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setUsers(data.users ?? []);
      setError(null);
    } catch {
      setError("users-service недоступен: HTTP-фасад на :8081 не отвечает");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const create = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { user } = await res.json();
      setUsers((us) => [...us, user]);
      setEmail("");
      setName("");
    } catch {
      setError("Не удалось создать пользователя");
    }
  };

  return (
    <section>
      <h1>Users</h1>
      <p className="muted">Фронт читает/пишет users-service через HTTP ({API_BASE}), стор общий с gRPC :50051.</p>
      {loading && <p>Загрузка…</p>}
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={create}>
        <input
          className="input"
          type="email"
          required
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="input"
          type="text"
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="button" type="submit">
          Создать
        </button>
      </form>
      <ul className="user-list">
        {users.map((u) => (
          <li key={u.id}>
            #{u.id} {u.email} — {u.name}
          </li>
        ))}
      </ul>
      {!loading && !error && users.length === 0 && <p className="muted">Пользователей пока нет.</p>}
    </section>
  );
}
