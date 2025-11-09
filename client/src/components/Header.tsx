import { NavLink } from "react-router-dom";
import "./Header.css";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith("zh") ? "en" : "zh";
    i18n.changeLanguage(newLang);
    localStorage.setItem("i18nextLng", newLang);
  };

  const [darkMode, setDarkMode] = useState(false);

  // 初始化时从 localStorage 读取主题
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

    // 切换主题
  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle("dark", newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  return (
    <header className="header">
      <div className="header-container">
        <div>
          <NavLink to="/" className="logo">XILAO CO.,LTD</NavLink>
        </div>
        <nav className="nav">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            end
          >
            {t("nav.home")}
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {t("nav.about")}
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {t("nav.contact")}
          </NavLink>
        </nav>
        <div className="header-buttons">
          <button className="icon-btn" onClick={toggleTheme}>
            {darkMode ? "🌙" : "☀️"}
          </button>
          <button className="icon-btn" onClick={toggleLanguage}>
            {i18n.language.startsWith("zh") ? "EN" : "中"}
          </button>
        </div>
      </div>
    </header>
  );
}
