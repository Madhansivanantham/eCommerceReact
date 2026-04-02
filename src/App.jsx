
import './App.css'
import { createContext, useContext, useEffect, useReducer, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import AddProduct from './pages/AddProduct';
import Cart from './pages/Cart';
import ProductReviews from './pages/ProductReviews';

const CART_STORAGE_KEY = 'cartItems';
const CartContext = createContext(null);

function getInitialCartItems() {
  try {
    const storedValue = localStorage.getItem(CART_STORAGE_KEY);
    if (!storedValue) return [];

    const parsedValue = JSON.parse(storedValue);
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch (error) {
    console.error('Failed to read cart items from localStorage:', error);
    return [];
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity } = action.payload;
      const existingItem = state.find((item) => item.id === product.id);

      if (existingItem) {
        return state.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...state,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
        },
      ];
    }

    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.payload.productId);

    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        return state.filter((item) => item.id !== productId);
      }

      return state.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      );
    }

    default:
      return state;
  }
}

function CartProvider({ children }) {
  const [cartItems, dispatchCart] = useReducer(cartReducer, [], getInitialCartItems);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error('Failed to save cart items to localStorage:', error);
    }
  }, [cartItems]);

  return (
    <CartContext.Provider value={{ cartItems, dispatchCart }}>
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

const AppContent = () => {
  const [products, setProducts] = useState([]);
  const { cartItems, dispatchCart } = useCart();
  const [isLoading, setIsLoading] = useState(true);
  const [reviewsByProductId, setReviewsByProductId] = useState({});

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Fetch real products with images from DummyJSON
        const res = await fetch('https://dummyjson.com/products?limit=12');
        const result = await res.json();
        console.log(result);

        // customized the API data to match our app shape
        const productsFromApi = result?.products || [];
        const normalizedProducts = productsFromApi.map((item) => ({
          id: item.id,
          name: item.title,
          price: item.price ?? (Math.floor(Math.random() * 100) + 10),
          stock: item.stock ?? 15,
          maxStock: item.stock ?? 15,
          image: item.thumbnail || item.images?.[0] || 'https://placehold.co/200x200?text=Product',
        }));

        setProducts(normalizedProducts);
        console.log('Products set:', normalizedProducts);
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddReview = (productId, review) => {
    setReviewsByProductId((prev) => {
     
      console.log('previous obj', prev)
      
      const prevReviews = prev[productId] || [];
      return {
        ...prev,
        [productId]: [review, ...prevReviews],
      };
    });
  };
  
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
        <Route
          path="/"
          element={
            <Home
              products={isLoading ? [] : products}
              onAddToCart={handleAddToCart}
              reviewsByProductId={reviewsByProductId}
            />
          }
        />
        <Route path="/add-product" element={<AddProduct products={products} setProducts={setProducts} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              onRemoveItem={handleRemoveFromCart}
              onUpdateItemQuantity={handleUpdateCartQuantity}
            />
          }
        />
        <Route
          path="/products/:productId/reviews"
          element={
            <ProductReviews
              products={products}
              reviewsByProductId={reviewsByProductId}
              onAddReview={handleAddReview}
            />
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
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;