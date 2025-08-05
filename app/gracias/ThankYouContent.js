// app/gracias/ThankYouContent.js
'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function ThankYouContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="bg-white p-12 rounded-xl shadow-2xl inline-block">
      <h1 className="text-4xl font-extrabold text-green-600 mb-4">¡Gracias por tu Pedido!</h1>
      <p className="text-gray-700 text-lg mb-6">
        Hemos recibido tu pedido correctamente.<br/>
        Nos pondremos en contacto contigo a la brevedad.
      </p>
      
      {orderId && (
        <div className="bg-pink-50 border-2 border-dashed border-pink-200 p-4 rounded-lg mb-8">
          <p className="text-gray-600">Guarda tu número de pedido para futuras consultas:</p>
          <p className="text-lg font-bold text-pink-600 tracking-wider select-all">
            {orderId}
          </p>
        </div>
      )}

      <Link href="/" className="bg-pink-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-pink-700 transition-colors text-lg">
        Volver a la Tienda
      </Link>
    </div>
  );
}