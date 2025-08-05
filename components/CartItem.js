// components/CartItem.js
'use client';

import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function CartItem({ item }) {
  const { updateItemQuantity, removeItem } = useCart();
  
  const imageUrl = item.imagenUrls && item.imagenUrls.length > 0
    ? item.imagenUrls[0]
    : 'https://via.placeholder.com/100x100.png?text=Sin+Imagen';

  return (
    // Contenedor principal basado en CSS Grid.
    // Móvil: una sola columna (los elementos hijos se apilan).
    // Escritorio (md): rejilla de 3 columnas para un layout horizontal.
    <div className="grid grid-cols-1 md:grid-cols-3 md:gap-4 items-center border-b border-gray-200 dark:border-gray-700 py-4">

      {/* --- Parte 1: Imagen y Nombre del Producto --- */}
      {/* Ocupa 2 de las 3 columnas en escritorio */}
      <div className="md:col-span-2 flex items-center gap-4 w-full">
        <Image 
          src={imageUrl} 
          alt={item.nombre} 
          width={80} 
          height={80} 
          className="rounded-md object-cover flex-shrink-0"
          unoptimized
        />
        <div className="flex-grow">
          <h3 className="font-bold text-gray-800 dark:text-gray-100">{item.nombre}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            ${item.precioVenta.toFixed(2)} c/u
          </p>
        </div>
      </div>

      {/* --- Parte 2: Controles (Cantidad, Precio, Eliminar) --- */}
      {/* Ocupa la columna restante en escritorio. En móvil, se coloca debajo. */}
      {/* mt-4 aplica un margen superior solo en móvil. md:mt-0 lo quita en escritorio. */}
      <div className="flex items-center justify-between w-full mt-4 md:mt-0 md:justify-end md:gap-4">
        
        {/* Selector de Cantidad */}
        <div className="flex items-center border rounded-md dark:border-gray-600">
          <button onClick={() => updateItemQuantity(item.id, item.quantity - 1)} className="px-3 py-1 text-lg font-bold text-gray-700 dark:text-gray-300">-</button>
          <span className="px-4 py-1 text-gray-800 dark:text-gray-200">{item.quantity}</span>
          <button onClick={() => updateItemQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-lg font-bold text-gray-700 dark:text-gray-300">+</button>
        </div>

        {/* Precio Total del Item */}
        <p className="font-bold w-24 text-right text-gray-900 dark:text-gray-50">
          ${(item.precioVenta * item.quantity).toFixed(2)}
        </p>

        {/* Botón de Eliminar */}
        <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-700 font-bold p-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
        </button>
      </div>
    </div>
  );
}