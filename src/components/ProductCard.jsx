import { useState } from 'react';

function ProductCard({ name, price, image }) {
  const [quantity, setQuantity] = useState(0);

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => prev - 1);

  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h2 className="product-name">{name}</h2>
      <p className="product-price">₹{price}</p>

      <div className="quantity-controls">
        <button onClick={decrement} disabled={quantity <= 0}>-</button>
        <span className="quantity-value">{quantity}</span>
        <button onClick={increment}>+</button>
      </div>

      <button className="add-to-cart-btn">Add to Cart</button>
    </div>
  );
}

export default ProductCard