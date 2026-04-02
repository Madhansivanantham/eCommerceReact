import { useEffect, useMemo, useRef, useState } from 'react';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Home({ products, onAddToCart, reviewsByProductId }) {
//   const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef(null);

  useEffect(() => {
    searchInputRef.current.focus();
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) return products;

    return products.filter((product) =>
      product.name.toLowerCase().includes(normalizedSearch)
    );
  }, [products, searchTerm]);

  return (
    <div className="app-wrapper">
      <Header></Header>

      <main className="app-main">
        <section className="search-section">
          <input
            ref={searchInputRef}
            type="text"
            className="product-search-input"
            placeholder="Search products by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <p className="search-meta">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </section>

        <div className="products-container">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              reviewCount={(reviewsByProductId?.[product.id] || []).length}
            />
          ))}
        </div>
        {!filteredProducts.length && (
          <p className="no-products-message">No products match your search :)</p>
        )}
      </main>

      <Footer></Footer>
    </div>
  );
}

export default Home;
