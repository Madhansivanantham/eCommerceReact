import { useEffect, useState } from 'react';

const CART_STORAGE_KEY = 'cartItems';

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

function useLocalStorage() {
  const [cartItems, setCartItems] = useState(getInitialCartItems);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error('Failed to save cart items to localStorage:', error);
    }
  }, [cartItems]);

  return [cartItems, setCartItems];
}

export default useLocalStorage;
