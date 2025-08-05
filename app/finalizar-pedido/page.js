// app/finalizar-pedido/page.js
'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { collection, doc, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db } from '@/firebase/config';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();

  // ... (todos los estados useState sin cambios) ...
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState('');
  const [betweenStreets, setBetweenStreets] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [loading, setLoading] = useState(false);


  const total = cart.reduce((acc, item) => acc + item.precioVenta * item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      toast.error("Tu carrito está vacío.");
      return;
    }
    setLoading(true);

    const counterRef = doc(db, 'contadores', 'pedidos');
    const newOrderRef = doc(collection(db, 'orders'));
    let friendlyOrderId = null;

    try {
      await runTransaction(db, async (transaction) => {
        const counterDoc = await transaction.get(counterRef);
        if (!counterDoc.exists()) {
          throw "El documento del contador de pedidos no existe.";
        }
        
        const ultimoPedido = counterDoc.data().ultimoPedido;
        const nuevoNumeroPedido = ultimoPedido + 1;
        friendlyOrderId = nuevoNumeroPedido;

        // --- 👇 AQUÍ ESTÁ LA MODIFICACIÓN ---
        const order = {
          numeroPedido: nuevoNumeroPedido,
          customer: { 
            name, phone, email,
            address: { street, number, betweenStreets, neighborhood, zipCode } 
          },
          items: cart.map(item => ({
            id: item.id,
            nombre: item.nombre,
            quantity: item.quantity,
            price: item.precioVenta,
            codigoProducto: item.codigoBarras || '',
            totalItem: item.precioVenta * item.quantity
          })),
          total: total,
          status: 'pending',
          createdAt: serverTimestamp(),
          archivado: false // Se añade el nuevo campo con el valor por defecto
        };

        transaction.set(newOrderRef, order);
        transaction.update(counterRef, { ultimoPedido: nuevoNumeroPedido });
      });

      clearCart();
      router.push(`/gracias?orderId=${newOrderRef.id}&numeroPedido=${friendlyOrderId}`);

    } catch (error) {
      console.error("Error en la transacción del pedido: ", error);
      toast.error("Hubo un error muy grave al procesar tu pedido.");
      setLoading(false);
    }
  };

  return (
    // El JSX del formulario no cambia en absoluto
    <div className="container mx-auto p-4 md:p-8">
      {/* ... (todo el código del formulario que ya tienes) ... */}
       <h1 className="text-3xl font-bold mb-6">Finalizar Compra</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
          <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Datos de Contacto</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nombre Completo</label>
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 text-gray-900 dark:text-gray-100"/>
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Teléfono (WhatsApp)</label>
              <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 text-gray-900 dark:text-gray-100"/>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Correo Electrónico</label>
              <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 text-gray-900 dark:text-gray-100"/>
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Dirección de Entrega</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                        <label htmlFor="street" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Calle</label>
                        <input type="text" id="street" value={street} onChange={(e) => setStreet(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 text-gray-900 dark:text-gray-100"/>
                    </div>
                    <div>
                        <label htmlFor="number" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Número (Ext/Int)</label>
                        <input type="text" id="number" value={number} onChange={(e) => setNumber(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 text-gray-900 dark:text-gray-100"/>
                    </div>
                </div>
                <div>
                  <label htmlFor="betweenStreets" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Entre Calles (Referencias)</label>
                  <input type="text" id="betweenStreets" value={betweenStreets} onChange={(e) => setBetweenStreets(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 text-gray-900 dark:text-gray-100"/>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="neighborhood" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Colonia</label>
                        <input type="text" id="neighborhood" value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 text-gray-900 dark:text-gray-100"/>
                    </div>
                    <div>
                        <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Código Postal (Opcional)</label>
                        <input type="text" id="zipCode" value={zipCode} onChange={(e) => setZipCode(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 text-gray-900 dark:text-gray-100"/>
                    </div>
                </div>
              </div>
            </div>
            <button type="submit" disabled={loading || cart.length === 0} className="w-full !mt-8 bg-green-600 text-white font-bold py-3 rounded-lg text-lg hover:bg-green-700 transition-colors disabled:bg-gray-400">
              {loading ? 'Procesando...' : `Confirmar Pedido ($${total.toFixed(2)})`}
            </button>
          </form>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md h-fit sticky top-28">
          <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Resumen de tu Carrito</h2>
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center border-b py-2 text-gray-700 dark:text-gray-300">
              <span>{item.nombre} x {item.quantity}</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">${(item.precioVenta * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between font-extrabold text-xl mt-4 pt-4 border-t text-gray-900 dark:text-gray-50">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}