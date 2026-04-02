
import ProductCard from './components/ProductCard'
import Header from './components/Header';
import Footer from './components/Footer';

const App = () => {
  const products = [
    {
      name: "Mobile",
      price: 21999,
      image: "https://www.freepnglogos.com/uploads/mobile-png/apple-iphone-jet-black-mobile-png-10.png"
    },
    {
      name: "Laptop",
      price: 49449,
      image: "https://static.vecteezy.com/system/resources/thumbnails/018/743/013/small/laptop-computer-with-blank-transparent-screen-and-background-format-png.png"
    },
    {
      name: "Keyboard",
      price: 3999,
      image: "https://png.pngtree.com/png-vector/20241211/ourmid/pngtree-vibrant-rgb-keyboard-design-png-image_14699987.png"
    },
    {
      name: "Headphones",
      price: 5999,
      image: "https://png.pngtree.com/png-vector/20250124/ourmid/pngtree-a-red-headphone-png-image_15320037.png"
    },
    {
      name: "Smartwatch",
      price: 4999,
      image: "https://png.pngtree.com/png-vector/20240309/ourmid/pngtree-the-smartwatch-banner-png-image_11919210.png"
    },
    {
      name: "Mouse",
      price: 2599,
      image: "https://png.pngtree.com/png-clipart/20241120/original/pngtree-a-realistic-black-mouse-png-image_17269470.png"
    },
    {
      name: "PC",
      price: 89999,
      image: "https://png.pngtree.com/png-clipart/20250515/original/pngtree-modern-desktop-computer-png-image_20978094.png"
    },
    {
      name: "Airpods",
      price: 2599,
      image: "https://png.pngtree.com/png-clipart/20230504/ourmid/pngtree-airpods-png-image_7081756.png"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <Header />

      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <ProductCard
                key={index}
                name={product.name}
                price={product.price}
                image={product.image}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App