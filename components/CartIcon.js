// components/CartIcon.js
'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { useState, useEffect } from 'react'; // Importamos useState y useEffect

export default function CartIcon() {
  const { cart } = useCart();
  // 1. Estado para saber si el componente ya está montado en el cliente.
  const [isClient, setIsClient] = useState(false);

  // 2. useEffect que se ejecuta solo una vez en el cliente.
  useEffect(() => {
    setIsClient(true);
  }, []);

  // 3. Calculamos el total solo si estamos en el cliente.
  const totalItems = isClient ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;

  return (
    <Link href="/carrito" className="relative group">
      <ShoppingCartIcon className="h-8 w-8 text-gray-600 group-hover:text-pink-600 transition-colors" />
      
      {/* 4. Mostramos la burbuja solo si estamos en el cliente y hay items. */}
      {isClient && totalItems > 0 && (
        <span 
          className="
            absolute -top-2 -right-2 
            bg-red-500 text-white text-xs 
            w-5 h-5 rounded-full 
            flex items-center justify-center
            font-bold
            transform group-hover:scale-110 transition-transform
          "
        >
          {totalItems}
        </span>
      )}
    </Link>
  );
}