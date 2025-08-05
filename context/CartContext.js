// context/CartContext.js
'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};

// --- Helper para obtener el carrito inicial desde localStorage ---
const getInitialCart = () => {
  if (typeof window !== 'undefined') {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  }
  return [];
};


export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(getInitialCart());

  // --- Guardar en localStorage cada vez que el carrito cambie ---
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);


  const addItem = (product, quantity) => {
    setCart((prevCart) => {
      const itemInCart = prevCart.find((item) => item.id === product.id);
      if (itemInCart) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity }];
      }
    });
  };

  // --- NUEVA FUNCIÓN: Eliminar un producto del carrito ---
  const removeItem = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };
  
  // --- NUEVA FUNCIÓN: Actualizar la cantidad de un producto ---
  const updateItemQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      // Si la cantidad es 0 o menos, eliminamos el producto
      removeItem(productId);
    } else {
      setCart(
        cart.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  // --- NUEVA FUNCIÓN: Vaciar todo el carrito ---
  const clearCart = () => {
    setCart([]);
  };

  // El valor que proveemos ahora incluye las nuevas funciones
  const value = {
    cart,
    addItem,
    removeItem,
    updateItemQuantity,
    clearCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};