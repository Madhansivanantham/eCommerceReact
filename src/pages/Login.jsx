import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [name, setName] = useState('');
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login(name.trim() || 'Demo User');
    navigate('/shop');
  };

  if (isAuthenticated) {
    navigate('/shop');
    return null;
  }

  return (
    <div className="app-wrapper">
      <Header />
      <main className="app-main">
        <section className="login-card">
          <h1 className='login-texts'>Login to Tech Store</h1>
          <p className='login-texts'>Enter your name to login (mock authentication).</p>
          <input
            type="text"
            className="product-search-input"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ maxWidth: 360 }}
          />
          <button className="add-to-cart-btn" onClick={handleLogin}>
            Login
          </button>
         <a href="">SignUp</a>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Login;