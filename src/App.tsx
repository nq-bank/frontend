import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Users from "./pages/Users";

export default function App() {
  return (
    <Routes>
      {/* Лендинг — без общего Layout: у него свои шапка и футер */}
      <Route path="/" element={<Landing />} />
      <Route element={<Layout />}>
        <Route path="/users" element={<Users />} />
        <Route path="/about" element={<About />} />
      </Route>
    </Routes>
  );
}
