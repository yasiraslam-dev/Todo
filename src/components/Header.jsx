function Header({ darkMode, setDarkMode }) {
  return (
    <>
      <h1 className="title">📝 Todo App</h1>
      <button className="button" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </>
  );
}

export default Header;