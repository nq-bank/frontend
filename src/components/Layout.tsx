import { NavLink, Outlet, useLocation } from "react-router-dom";

export default function Layout() {
  const location = useLocation();
  const isLanding = location.pathname === "/";

  return (
    <div className="layout">
      {!isLanding && (
        <header className="header">
          <span className="logo">frontend</span>
          <nav className="nav">
            <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Home
            </NavLink>
            <NavLink to="/users" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Users
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              About
            </NavLink>
          </nav>
        </header>
      )}
      <main
        className="main"
        style={{
          maxWidth: isLanding ? "none" : "72rem",
          width: isLanding ? "100%" : "100%",
          padding: isLanding ? 0 : "1.5rem 1rem",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}
