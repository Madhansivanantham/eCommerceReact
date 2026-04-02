import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Cart.css';
import useWindowSize from '../hooks/useWindowSize';

function Cart({ cartItems, onRemoveItem, onUpdateItemQuantity }) {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const showPrize = (item) => {
    const total = item.price * item.quantity;
    alert(`Total Prize - ${total}`);
  };
  const { width, height } = useWindowSize()
  return (
    <div className="app-wrapper">
      <Header />

      <div className="window-size-display">
        <p>{width} - {height}</p>
      </div>


      <main className="app-main">
        <div className="cart-container">
          <h1>Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p className="cart-item-price">₹{item.price}</p>
                      <div className="cart-item-quantity" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span>Quantity:</span>
                        <button
                          className='update-btn'
                          type="button"
                          onClick={() => onUpdateItemQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <strong>{item.quantity}</strong>
                        <button
                          className='update-btn'
                          type="button"
                          onClick={() => onUpdateItemQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <p className="cart-item-total">Total: ₹{item.price * item.quantity}</p>
                    </div>
                    <div className="cart-item-buttons">
                      <button
                        className="buyNow-btn"
                        onClick={() => showPrize(item)}
                      >
                        Buy Now
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => onRemoveItem(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <h2>Total: ₹{calculateTotal()}</h2>
                <button className="checkout-btn">Proceed to Checkout</button>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Cart;
