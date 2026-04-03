import { useEffect, useState } from 'react';

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [reviewsByProductId, setReviewsByProductId] = useState({});

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products?limit=12');
        const result = await res.json();

        const productsFromApi = result?.products || [];
        const normalizedProducts = productsFromApi.map((item) => ({
          id: item.id,
          name: item.title,
          price: item.price ?? Math.floor(Math.random() * 100) + 10,
          stock: item.stock ?? 15,
          maxStock: item.stock ?? 15,
          description: item.description || 'A high-quality product for your needs.',
          image:
            item.thumbnail || item.images?.[0] ||
            'https://placehold.co/200x200?text=Product',
        }));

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
      const prevReviews = prev[productId] || [];
      return {
        ...prev,
        [productId]: [review, ...prevReviews],
      };
    });
  };

  return {
    products,
    setProducts,
    isLoading,
    reviewsByProductId,
    handleAddReview,
  };
}
