// import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Home({ products, onAddToCart, reviewsByProductId }) {
//   const navigate = useNavigate();

  return (
    <div className="app-wrapper">
      <Header></Header>

      <main className="app-main">
        <div className="products-container">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              reviewCount={(reviewsByProductId?.[product.id] || []).length}
            />
          ))}
        </div>
      </main>

      <Footer></Footer>
    </div>
  );
}

export default Home;
