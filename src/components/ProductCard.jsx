function ProductCard({ name, price, image }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-6 flex flex-col h-full cursor-pointer">
      <img src={image} alt={name} className="w-full h-48 object-contain bg-gray-50 rounded-md p-4 mb-4" />
      <h2 className="text-lg font-semibold text-gray-800 mb-2 flex-grow flex items-center justify-center">{name}</h2>
      <p className="text-xl font-bold text-center text-blue-600 mb-4">₹{price}</p>
      <button className="mt-auto bg-gradient-to-r from-blue-200 to-purple-300 hover:from-blue-400 hover:to-purple-500 text-white font-semibold py-3 px-6 rounded-md transition-all duration-300 transform hover:scale-105 active:scale-95">
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard