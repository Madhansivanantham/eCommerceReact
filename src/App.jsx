
import './App.css'
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddProduct from './pages/AddProduct';
import Cart from './pages/Cart';

const App = () => {
  const initialProducts = [
    {
      id: 1,
      name: "Mobile",
      stock: 5,
      price: 21999,
      image: "https://www.pngall.com/wp-content/uploads/13/Samsung-Galaxy-PNG-Photos.png"
    },
    {
      id: 2,
      name: "Laptop",
      stock: 20,
      price: 49449,
      image: "https://static.vecteezy.com/system/resources/thumbnails/018/743/013/small/laptop-computer-with-blank-transparent-screen-and-background-format-png.png"
    },
    {
      id: 3,
      name: "Keyboard",
      stock: 12,
      price: 3000,
      image: "https://png.pngtree.com/png-vector/20241211/ourmid/pngtree-vibrant-rgb-keyboard-design-png-image_14699987.png"
    },
    {
      id: 4,
      name: "Headphones",
      stock: 0,
      price: 5000,
      image: "https://png.pngtree.com/png-vector/20250124/ourmid/pngtree-a-red-headphone-png-image_15320037.png"
    },
    {
      id: 5,
      name: "Smartwatch",
      stock: 1,
      price: 4999,
      image: "https://png.pngtree.com/png-vector/20240309/ourmid/pngtree-the-smartwatch-banner-png-image_11919210.png"
    },
    {
      id: 6,
      name: "Mouse",
      stock: 10,
      price: 2599,
      image: "https://png.pngtree.com/png-clipart/20241120/original/pngtree-a-realistic-black-mouse-png-image_17269470.png"
    },
    {
      id: 7,
      name: "PC",
      stock: 20,
      price: 89000,
      image: "https://png.pngtree.com/png-clipart/20250515/original/pngtree-modern-desktop-computer-png-image_20978094.png"
    },
    {
      id: 8,
      name: "Airpods",
      stock: 0,
      price: 2599,
      image: "https://png.pngtree.com/png-clipart/20230504/ourmid/pngtree-airpods-png-image_7081756.png"
    }
  ];

  const [products, setProducts] = useState(initialProducts);
  const [cartItems, setCartItems] = useState([]);

  // const handleAddProduct = (newProduct) => {
  //   const productWithId = {
  //     ...newProduct,
  //     id: products.length + 1,
  //     stock: Number(newProduct.stock || 0)
  //   };
  //   setProducts([...products, productWithId]);
  //   console.log(products)
  // };


  const handleAddToCart = (product, quantity) => {
    if (quantity <= 0) return;

    const productInList = products.find((p) => p.id === product.id);
    if (!productInList) return;

    // if (quantity > productInList.stock) {
    //   alert('Not enough stock for this item');
    //   return;
    // }

    // updating the stock after items added to cart
    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - quantity } : p
      )
    );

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
      return [...prevCartItems, { ...product, quantity:quantity }];
    });
  };


  const handleRemoveFromCart = (product, index) => {
    setCartItems((prevCartItems) => {
      // const removedItem = prevCartItems[index];
      // if (!removedItem) return prevCartItems;

      setProducts((prevProducts) =>
        prevProducts.map((p) =>
          p.id === product.id
            ? { ...p, stock: p.stock + product.quantity }
            : p
        )
      );

      return prevCartItems.filter((_, i) => i !== index);
    });
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home products={products} onAddToCart={handleAddToCart} />} />
        <Route path="/add-product" element={<AddProduct products={products} setProducts={setProducts} />} />
        <Route path="/cart" element={<Cart cartItems={cartItems} onRemoveItem={handleRemoveFromCart} />} />
      </Routes>
    </Router>
  );
};

export default App;