import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Dashboard", path: "/dashboard", protected: true },
  { label: "Skills", path: "/skills", protected: true },
  { label: "Target Role", path: "/target-role", protected: true },
  { label: "Roadmap", path: "/roadmap", protected: true },
  { label: "Profile", path: "/profile", protected: true },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    window.location.reload();
  };

  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <header className={`site-header ${isScrolled ? "site-header--scrolled" : ""} ${isAuthPage ? "site-header--auth" : ""}`.trim()}>
      <div className="shell site-header__inner">
        <Link to={token ? "/dashboard" : "/"} className="brand-mark">
          <span className="brand-mark__icon">✦</span>
          <span>
            <strong>Skill Gap</strong>
            <small>Analyzer</small>
          </span>
        </Link>

        <button type="button" className="nav-toggle" onClick={() => setMenuOpen((prev) => !prev)} aria-label="Toggle navigation">
          <span />
          <span />
          <span />
        </button>

        <div className={`site-nav ${menuOpen ? "site-nav--open" : ""}`.trim()}>
          <nav className="site-nav__links">
            {!token && (
              <>
                <Link className={location.pathname === "/" ? "active" : ""} to="/">Home</Link>
                <a href="#features">Features</a>
                <a href="#how-it-works">How it works</a>
              </>
            )}
            {token && navItems.map((item) => (
              <Link key={item.path} className={location.pathname === item.path ? "active" : ""} to={item.path}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-nav__actions">
            <ThemeToggle />
            {token ? (
              <button type="button" className="btn btn-secondary" onClick={handleLogout}>Logout</button>
            ) : (
              <>
                <Link to="/login" className={`btn btn-ghost ${location.pathname === "/login" ? "is-current" : ""}`.trim()}>Login</Link>
                <Link to="/signup" className="btn btn-primary">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
