import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

function ProductDetail({ products, onAddToCart, reviewsByProductId }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="app-wrapper">
        <Header />
        <main className="app-main">
          <section className="landing-card">
            <h1>Product not found</h1>
            <button className="add-to-cart-btn" onClick={() => navigate('/shop')}>
              Back to Shop
            </button>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    if (quantity > 0 && quantity <= product.stock) {
      onAddToCart(product, quantity);
      navigate('/cart');
    }
  };

  const reviewCount = reviewsByProductId[product.id]?.length || 0;
  const outOfStock = product.stock <= 0;

  return (
    <div className="app-wrapper">
      <Header />
      <main className="app-main">
        <section className="product-detail">
          <div className="product-detail-content">
            <img src={product.image} alt={product.name} className="product-detail-image" />
            <div className="product-detail-info">
              <h1>{product.name}</h1>
              <p className="product-price">₹{product.price}</p>
              <p className="product-description">{product.description || 'No description available.'}</p>
              <p className="product-stock">
                {outOfStock ? 'Out of stock' : `Stock Available: ${product.stock}`}
              </p>
              <div className="reviews-section">
                <p>Reviews: {reviewCount}</p>
                {isAuthenticated && (
                  <button className="review-toggle-btn" onClick={() => navigate(`/products/${product.id}/reviews`)}>
                    View & Add Reviews
                  </button>
                )}
              </div>
              {!outOfStock && (
                <div className="quantity-controls">
                  <button onClick={decrement} disabled={quantity <= 1}>-</button>
                  <span className="quantity-value">{quantity}</span>
                  <button onClick={increment} disabled={quantity >= product.stock}>+</button>
                </div>
              )}
              <button
                className="add-to-cart-btn"
                disabled={outOfStock || !isAuthenticated}
                onClick={handleAddToCart}
              >
                {outOfStock ? 'Unavailable' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default ProductDetail;