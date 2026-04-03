import { useState } from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product, onAddToCart, reviewCount = 0 }) {
  const [quantity, setQuantity] = useState(0);

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 0 ? prev - 1 : 0));

  const handleAddToCart = () => {
    if (quantity > 0) {
      onAddToCart(product, quantity);
      setQuantity(0); 
    }
  };

  
  const outOfStock = product.stock <= 0;
  const canIncrement = quantity < product.stock;

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} className="product-image" />
        <h2 className="product-name">{product.name}</h2>
      </Link>
      <p className="product-price">₹{product.price}</p>

      <p className="product-stock">
        {outOfStock ? 'Out of stock' : `Stock Available: ${product.stock}`}
      </p>


      <div className="quantity-controls">
        <button onClick={decrement} disabled={quantity <= 0 || outOfStock}>-</button>
        <span className="quantity-value">{quantity}</span>
        <button onClick={increment} disabled={!canIncrement || outOfStock}>+</button>
      </div>

      <button
        className="add-to-cart-btn"
        disabled={outOfStock || quantity === 0}
        onClick={handleAddToCart}
      >
        {outOfStock ? 'Unavailable' : 'Add to Cart'}
      </button>

      <div className="reviews-section">
        <div className="reviews-header">
          <p className="reviews-title">Reviews</p>
          <div className="reviews-actions">
            <span className="reviews-count">{reviewCount}</span>
            <Link className="review-toggle-btn" to={`/products/${product.id}/reviews`}>
              View & Add
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;