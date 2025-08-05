// app/carrito/page.js
'use client';

import { useCart } from '@/context/CartContext';
import CartItem from '@/components/CartItem';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react'; // Importamos useState y useEffect

export default function CartPage() {
  const { cart } = useCart();
  const router = useRouter();
  // 1. Estado para saber si el componente ya está montado.
  const [isClient, setIsClient] = useState(false);

  // 2. useEffect que se ejecuta solo en el cliente.
  useEffect(() => {
    setIsClient(true);
  }, []);

  // 3. Si no estamos en el cliente todavía, mostramos un estado de carga.
  // Esto evita cualquier renderizado con un carrito potencialmente "vacío" del servidor.
  if (!isClient) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-4xl font-bold mb-4 animate-pulse">Cargando carrito...</h1>
      </div>
    );
  }

  // --- A partir de aquí, el código solo se ejecuta en el cliente ---
  const total = cart.reduce((acc, item) => acc + item.precioVenta * item.quantity, 0);

  const handleCheckout = () => {
    router.push('/finalizar-pedido');
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto text-center py-20">
        <div className="bg-white p-12 rounded-xl shadow-lg inline-block">
          <h1 className="text-4xl font-bold mb-4">Tu Carrito está Vacío</h1>
          <p className="text-gray-600 mb-8">Parece que aún no has añadido productos.</p>
          <Link href="/" className="bg-pink-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-pink-700 transition-colors text-lg">
            Ir a la Tienda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6">Tu Carrito de Compras</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-md sticky top-28">
            <h2 className="text-xl font-bold border-b pb-4 mb-4">Resumen del Pedido</h2>
            <div className="flex justify-between mb-2 text-gray-600">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-800">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-600">
              <span>Envío</span>
              <span className="font-semibold text-gray-800">A coordinar</span>
            </div>
            <div className="flex justify-between text-xl font-extrabold border-t pt-4">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full mt-6 bg-pink-600 text-white font-bold py-3 rounded-lg text-lg text-center hover:bg-pink-700 transition-colors"
            >
              Finalizar Pedido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}