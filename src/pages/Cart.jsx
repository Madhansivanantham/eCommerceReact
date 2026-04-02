import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Cart.css';
import useWindowSize from '../hooks/useWindowSize';

function Cart({ cartItems, onRemoveItem }) {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const showPrize = (index) => {
    const item = cartItems[index].price * cartItems[index].quantity
    alert(`Total Prize - ${item}`)
  }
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
                {cartItems.map((item, index) => (
                  <div key={index} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p className="cart-item-price">₹{item.price}</p>
                      <p className="cart-item-quantity">Quantity: {item.quantity}</p>
                      <p className="cart-item-total">Total: ₹{item.price * item.quantity}</p>
                    </div>
                    <div className="cart-item-buttons">
                      <button
                        className="buyNow-btn"
                        onClick={() => showPrize(index)}
                      >
                        Buy Now
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => onRemoveItem(index)}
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
