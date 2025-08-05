// app/gracias/page.js
'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react'; // Importamos Suspense

// Creamos un componente separado para el contenido que usa el hook
function ThankYouContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const numeroPedido = searchParams.get('numeroPedido'); // Leemos el nuevo parámetro

  return (
    <div className="bg-white dark:bg-gray-800 p-12 rounded-xl shadow-2xl inline-block">
      <h1 className="text-4xl font-extrabold text-green-600 mb-4">¡Gracias por tu Pedido!</h1>
      <p className="text-gray-700 dark:text-gray-300 text-lg mb-6">
        Hemos recibido tu pedido correctamente.<br/>
        Nos pondremos en contacto contigo a la brevedad.
      </p>
      
      {/* --- 👇 AQUÍ ESTÁ LA MODIFICACIÓN --- */}
      {/* Mostramos el 'numeroPedido' si existe, si no, mostramos el 'orderId' */}
      {(numeroPedido || orderId) && (
        <div className="bg-pink-50 dark:bg-gray-700 border-2 border-dashed border-pink-200 dark:border-gray-600 p-4 rounded-lg mb-8">
          <p className="text-gray-600 dark:text-gray-400">Guarda tu número de pedido para futuras consultas:</p>
          <p className="text-2xl font-bold text-pink-600 tracking-wider select-all">
            {numeroPedido ? `#${numeroPedido}` : orderId}
          </p>
        </div>
      )}

      <Link href="/" className="bg-pink-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-pink-700 transition-colors text-lg">
        Volver a la Tienda
      </Link>
    </div>
  );
}


// La página principal ahora solo se encarga de envolver en Suspense
export default function ThankYouPage() {
  return (
    <div className="container mx-auto text-center py-20">
      <Suspense fallback={<div>Cargando...</div>}>
        <ThankYouContent />
      </Suspense>
    </div>
  );
}