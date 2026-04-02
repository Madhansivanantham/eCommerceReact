import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const themeContext = useTheme();
  const theme = themeContext?.theme ?? 'light';
  const toggleTheme = themeContext?.toggleTheme ?? (() => {});

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo-wrap">
          <span className="logo">Tech Store</span>
        </div>

        <nav className="main-nav">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-active' : ''}>Home</NavLink>
          <NavLink to="/add-product" className={({ isActive }) => isActive ? 'nav-active' : ''}>Add Product</NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-active' : ''}>Cart</NavLink>
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;