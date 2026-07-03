import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem('cartItems');
    return stored ? JSON.parse(stored) : [];
  });

  // Whenever cartItems changes, mirror it to localStorage so a page
  // refresh doesn't wipe the cart. This is the React equivalent of a
  // "watcher" — it's not a form submission, just a side effect tied
  // to state changing.
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, qty) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product === product._id);

      if (existing) {
        // Item already in cart — just bump the quantity instead of
        // adding a duplicate row.
        return prev.map((item) =>
          item.product === product._id ? { ...item, qty } : item
        );
      }

      return [
        ...prev,
        {
          product: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          countInStock: product.countInStock,
          qty,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.product !== productId));
  };

  const clearCart = () => setCartItems([]);

  const itemsPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart, itemsPrice }}
    >
      {children}
    </CartContext.Provider>
  );
};
