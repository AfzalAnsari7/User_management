import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function NavBar() {
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">UserApp</Link>
      </div>

      <div className="navbar-right">
        <Link to="/deleted-users" className="menu-icon">🗑️</Link>
        <button
          className="theme-btn"
          onClick={() => setDark(!dark)}
        >
          {dark ? "Light" : "Dark"}
        </button>
      </div>
    </nav>
  );
}
