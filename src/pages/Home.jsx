// import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Home({ products }) {
//   const navigate = useNavigate();

  return (
    <div className="app-wrapper">
      <Header></Header>

      <main className="app-main">
        <div className="products-container">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </main>

      <Footer></Footer>
    </div>
  );
}

export default Home;
