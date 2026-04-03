import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const themeContext = useTheme();
  const theme = themeContext?.theme ?? 'light';
  const toggleTheme = themeContext?.toggleTheme ?? (() => {});
  const { isAuthenticated, user, login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleAuthButtonClick = () => {
    if (isAuthenticated) {
      logout();
      return;
    }
    navigate('/login');
  };

  return (
    <header className={`app-header ${location.pathname === '/' ? 'header-landing' : ''}`}>
      <div className="header-content">
        <div className="logo-wrap">
          <span className="logo">Tech Store</span>
        </div>

        <nav className="main-nav">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-active' : ''}>Landing</NavLink>
          <NavLink to="/shop" className={({ isActive }) => isActive ? 'nav-active' : ''}>Shop</NavLink>
          <NavLink to="/add-product" className={({ isActive }) => isActive ? 'nav-active' : ''}>Add Product</NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-active' : ''}>Cart</NavLink>
          {isAuthenticated && (
            <>
              <span className="auth-user-name">Hi, {user?.name}</span>
            </>
          )}
          <button className="theme-toggle-btn" onClick={handleAuthButtonClick}>
            {isAuthenticated ? 'Logout' : 'Login'}
          </button>
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;