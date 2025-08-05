// components/ProductCard.js
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import toast from 'react-hot-toast';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';

const ProductCard = ({ product }) => {
  const { addItem } = useCart();

  const imageUrl = product.imagenUrls && product.imagenUrls.length > 0
    ? product.imagenUrls[0]
    : 'https://via.placeholder.com/400x400.png?text=Sin+Imagen';

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    
    addItem(product, 1);
    toast.success(`${product.nombre} añadido al carrito!`);
  };

  return (
    <Link href={`/productos/${product.slug || product.id}`} className="group block">
      <div 
        className="overflow-hidden bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
      >
        <div className="relative w-full aspect-square"> 
          <Image
            src={imageUrl}
            alt={`Imagen de ${product.nombre}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
            // --- 👇 OPTIMIZACIÓN DE RENDIMIENTO ---
            // 'lazy' le dice al navegador que no cargue la imagen hasta que esté cerca de la pantalla.
            loading="lazy" 
          />
        </div>

        <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex flex-col flex-grow">
          <p className="text-xs text-pink-500 font-medium tracking-wider uppercase">
            {product.nombreCategoria}
          </p>
          <h3 className="mt-1 text-lg font-bold text-gray-800 dark:text-gray-100 truncate">
            {product.nombre}
          </h3>

          <div className="mt-auto pt-4">
            <div className="flex items-center justify-between">
              <p className="text-2xl font-extrabold text-gray-900 dark:text-gray-50">
                ${product.precioVenta.toFixed(2)}
              </p>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleAddToCart}
                  className="p-2 rounded-full bg-pink-100 dark:bg-gray-700 text-pink-600 dark:text-pink-400 hover:bg-pink-200 dark:hover:bg-gray-600 transition-colors"
                  aria-label="Añadir al carrito"
                >
                  <ShoppingCartIcon className="h-5 w-5"/>
                </button>

                <div className="bg-pink-600 text-white text-sm font-semibold px-3 py-2 rounded-lg group-hover:bg-pink-700 transition-colors whitespace-nowrap">
                  Ver Detalles
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;