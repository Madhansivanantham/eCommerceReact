
import './App.css'
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddProduct from './pages/AddProduct';
import Cart from './pages/Cart';
import ProductReviews from './pages/ProductReviews';

const App = () => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [reviewsByProductId, setReviewsByProductId] = useState({});

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products');
        const result = await res.json();
       

        // customized the API data:)
        const normalizedProducts = (result.products.splice(10, 10) || []).map((item) => ({
          id: item.id,
          name: item.title,
          price: item.price,
          stock: 15,
          image: item.images,
        }));
        console.log(normalizedProducts)
        setProducts(normalizedProducts);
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
      // console.log('productreviewobj', reviewsByProductId[productId])
      // console.log('previous obj', prev[productId])
      
      const prevReviews = prev[productId] || [];
      return {
        ...prev,
        [productId]: [review, ...prevReviews],
      };
    });
  };

  const handleAddToCart = (product, quantity) => {
    if (quantity <= 0) return;

    // updating the stock after items added to cart
    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - quantity } : p
      )
    );

    // update the cartItems and quantity
    setCartItems((prevCartItems) => {
      const existingItem = prevCartItems.find((item) => item.id === product.id);
      
      if (existingItem) {
        // updating quantity only if item is already in cart
        return prevCartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCartItems, { ...product, quantity }];
    });
  };


  const handleRemoveFromCart = (index) => {
    setCartItems((prevCartItems) => {
      const removedItem = prevCartItems[index];
      if (!removedItem) return prevCartItems;

      // updating the stock quantity, when removing from item from cart 

      setProducts((prevProducts) => {
        return prevProducts.map((product) => {
          return product.id === removedItem.id ? { ...product, stock: product.stock + removedItem.quantity } : product
        })
      })

      return prevCartItems.filter((_, i) => i !== index);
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
        <Route path="/cart" element={<Cart cartItems={cartItems} onRemoveItem={handleRemoveFromCart} />} />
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

export default App;