import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

function Landing() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="app-wrapper">
      <Header />
      <main className="app-main landing-main">
        <section className="landing-card">
          <h1>Welcome to Tech Store</h1>
          <p>Discover the latest in technology and gadgets.</p>
          {isAuthenticated ? (
            <>
              <p className="landing-user-greet">Welcome back, {user?.name}!</p>
              <button className="add-to-cart-btn" onClick={() => navigate('/shop')}>
                Continue to Shop
              </button>
            </>
          ) : (
            <>
              <button className="add-to-cart-btn" onClick={() => navigate('/login')}>
                Login to Shop
              </button>
            </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Landing;
