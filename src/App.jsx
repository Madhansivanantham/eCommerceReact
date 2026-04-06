import { useState, useMemo } from "react";

const productsData = [
  { id: 1, name: "Shirt", price: 500 },
  { id: 2, name: "Shoes", price: 1500 },
  { id: 3, name: "Watch", price: 2500 },
];

function App() {
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    console.log("Filtering...");
    return productsData.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]); // only runs when search changes

  return (
    <>
      <input
        type="text"
        placeholder="Search product"
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredProducts.map((p) => (
        <p key={p.id}>{p.name}</p>
      ))}
    </>
  );
}

export default App;