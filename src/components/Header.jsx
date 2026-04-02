import { NavLink } from 'react-router-dom';

const Header = () => {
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
        </nav>
      </div>
    </header>
  );
};

export default Header;