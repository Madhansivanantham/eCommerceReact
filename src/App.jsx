
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import useProducts from './hooks/useProducts';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Home from './pages/Home';
import AddProduct from './pages/AddProduct';
import Cart from './pages/Cart';
import ProductReviews from './pages/ProductReviews';
import Login from './pages/Login';
import ProductDetail from './pages/ProductDetail';


const AppContent = () => {
  const { products, setProducts, isLoading, reviewsByProductId, handleAddReview } = useProducts();
  const { cartItems, dispatchCart } = useCart();

  const handleAddToCart = (product, quantity) => {
    console.log('product', product)
    if (quantity <= 0) return;

    const currentProduct = products.find((p) => p.id === product.id);
    const availableStock = currentProduct?.stock ?? product.stock ?? 0;
    const qtyToAdd = Math.max(0, Math.min(quantity, availableStock));
    if (qtyToAdd <= 0) return;

    // Update stock after items added to cart
    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === product.id ? { ...p, stock: Math.max(0, p.stock - qtyToAdd) } : p
      )
    );

    dispatchCart({
      type: 'ADD_ITEM',
      payload: { product, quantity: qtyToAdd },
    });
  };


  const handleRemoveFromCart = (productId) => {
    const removedItem = cartItems.find((item) => item.id === productId);
    if (!removedItem) return;

    // Update stock (outside cart setState to avoid double-applying in dev/StrictMode)
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        if (product.id !== productId) return product;

        const maxStock = product.maxStock ?? 15;
        const nextStock = product.stock + removedItem.quantity;
        return { ...product, stock: Math.min(maxStock, nextStock) };
      })
    );

    dispatchCart({
      type: 'REMOVE_ITEM',
      payload: { productId },
    });
  };

  const handleUpdateCartQuantity = (productId, nextQuantity) => {
    const cartItem = cartItems.find((item) => item.id === productId);
    if (!cartItem) return;

    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const maxAllowedQuantity = cartItem.quantity + (product.stock ?? 0);
    const safeNextQuantity = Math.max(0, Math.min(nextQuantity, maxAllowedQuantity));
    const delta = safeNextQuantity - cartItem.quantity;

    if (delta > 0) {
      // Increase cart quantity by taking from available stock.
      setProducts((prevProducts) =>
        prevProducts.map((p) =>
          p.id === productId ? { ...p, stock: Math.max(0, p.stock - delta) } : p
        )
      );
    } else if (delta < 0) {
      // Decrease cart quantity and return items back to stock.
      setProducts((prevProducts) =>
        prevProducts.map((p) => {
          if (p.id !== productId) return p;
          const maxStock = p.maxStock ?? 15;
          return { ...p, stock: Math.min(maxStock, p.stock + Math.abs(delta)) };
        })
      );
    }

    dispatchCart({
      type: 'UPDATE_QUANTITY',
      payload: { productId, quantity: safeNextQuantity },
    });
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/shop"
          element={
            <Home
              products={isLoading ? [] : products}
              onAddToCart={handleAddToCart}
              reviewsByProductId={reviewsByProductId}
            />
          }
        />
        <Route
          path="/add-product"
          element={(
            <ProtectedRoute>
              <AddProduct products={products} setProducts={setProducts} />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart
                cartItems={cartItems}
                onRemoveItem={handleRemoveFromCart}
                onUpdateItemQuantity={handleUpdateCartQuantity}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/products/:id"
          element={
            <ProductDetail
              products={products}
              onAddToCart={handleAddToCart}
              reviewsByProductId={reviewsByProductId}
            />
          }
        />
        <Route
          path="/products/:productId/reviews"
          element={
            <ProtectedRoute>
              <ProductReviews
                products={products}
                reviewsByProductId={reviewsByProductId}
                onAddReview={handleAddReview}
              />
            </ProtectedRoute>
          }
        />
        {/* <Route path="/test" element={<Test />} /> */}
      </Routes>
    </Router>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;