import { useEffect, useRef, useState } from "react";
import "../styles/components/header.scss";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 761px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    const previousOverflow = document.body.style.overflow;
    if (main) main.inert = true;
    if (footer) footer.inert = true;
    document.body.style.overflow = "hidden";
    return () => {
      if (main) main.inert = false;
      if (footer) footer.inert = false;
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  function closeOnEscape(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className={`container header${menuOpen ? " header--menu-open" : ""}`} onKeyDown={closeOnEscape}>
      {menuOpen && <div className="header__backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
      <button
        ref={menuButton}
        className="header__toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="main-navigation" className={`header__nav${menuOpen ? " header__nav--open" : ""}`} aria-label="Основная навигация">
        <ul className="header__menu">
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Главная</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>Обо мне</a></li>
          <li><a href="#technologies" onClick={() => setMenuOpen(false)}>Технологии</a></li>
          <li><a href="#projects" onClick={() => setMenuOpen(false)}>Проекты</a></li>
        </ul>
      </nav>
      <a className="header__github" href="https://github.com/alsails" target="_blank" rel="noopener noreferrer" inert={menuOpen}>
        GitHub
      </a>
    </header>
  );
}

export default Header;
