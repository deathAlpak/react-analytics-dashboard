import "./Header.css";

function Header({ theme, toggleTheme }) {
  return (
    <header className="header">
      <h1 className="logo">Dashboard</h1>

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </header>
  );
}

export default Header;
