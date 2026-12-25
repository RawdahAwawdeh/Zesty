
import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    } catch (error) {
      console.log("Could not save cart:", error);
    }
  }, [cartItems]);

  
  const addToCart = (product) => {
    const productId = product.id ?? product.productId;

    const cartProduct = {
      ...product,
      id: productId,
      finalPrice: product.finalPrice ?? product.price,
    };

    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === productId);

      if (exists) {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...cartProduct, quantity: 1 }];
    });
  };

 
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

 
  const updateQuantity = (id, change) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };


  const clearCart = () => setCartItems([]);


  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  
  const cartTotal = cartItems.reduce(
    (sum, item) =>
      sum + (Number(item.finalPrice) || 0) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
