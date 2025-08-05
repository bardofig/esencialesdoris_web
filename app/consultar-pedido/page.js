// app/consultar-pedido/page.js
'use client';

import { useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';

// Componente para mostrar el resultado (lo creamos en el mismo archivo por simplicidad)
function OrderStatus({ orderData }) {
  if (!orderData) return null;

  return (
    <div className="mt-8 bg-gray-50 p-6 rounded-lg border">
      <h2 className="text-xl font-bold mb-4">Estado del Pedido</h2>
      <div className="flex justify-between items-center">
        <p className="text-gray-700">ID del Pedido:</p>
        <p className="font-mono text-sm">{orderData.id}</p>
      </div>
      <div className="flex justify-between items-center mt-2">
        <p className="text-gray-700">Estado Actual:</p>
        <p className="font-bold text-lg text-pink-600 capitalize">{orderData.status}</p>
      </div>
      <p className="text-xs text-gray-500 mt-4">Fecha del pedido: {new Date(orderData.createdAt).toLocaleDateString()}</p>
    </div>
  );
}


export default function ConsultarPedidoPage() {
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setLoading(true);
    setError('');
    setOrderData(null);

    try {
      const docRef = doc(db, 'orders', orderId.trim());
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setOrderData({ 
          id: docSnap.id, 
          status: data.status,
          createdAt: data.createdAt.toDate().toISOString(), // Serializamos la fecha
        });
      } else {
        setError('No se encontró ningún pedido con ese ID. Por favor, verifica el número.');
      }
    } catch (err) {
      console.error(err);
      setError('Ocurrió un error al buscar tu pedido. Inténtalo de nuevo más tarde.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-12 max-w-lg">
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-2">Consulta tu Pedido</h1>
        <p className="text-gray-600 text-center mb-6">Ingresa el ID que te proporcionamos al finalizar tu compra.</p>
        
        <form onSubmit={handleSearch}>
          <label htmlFor="orderId" className="block text-sm font-medium text-gray-700">
            Número de Pedido
          </label>
          <div className="mt-1 flex gap-2">
            <input
              type="text"
              id="orderId"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500"
              placeholder="Ej: ABc123XyZ"
            />
            <button 
              type="submit"
              disabled={loading}
              className="bg-pink-600 text-white font-bold py-2 px-6 rounded-md hover:bg-pink-700 transition-colors disabled:bg-gray-400"
            >
              {loading ? '...' : 'Buscar'}
            </button>
          </div>
        </form>

        {error && <p className="mt-4 text-center text-red-600">{error}</p>}

        <OrderStatus orderData={orderData} />
      </div>
    </div>
  );
}