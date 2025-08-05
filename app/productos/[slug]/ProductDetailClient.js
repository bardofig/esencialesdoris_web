// app/productos/[slug]/ProductDetailClient.js
'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { useCart } from '@/context/CartContext';
import toast from 'react-hot-toast';
import Link from 'next/link';
import ProductImageCarousel from '@/components/ProductImageCarousel';

// --- Componente Esqueleto de Carga ---
function ProductSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 animate-pulse">
      <div className="w-full aspect-square bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
      <div className="flex flex-col justify-center">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
        <div className="h-10 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-6"></div>
        <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded w-full mb-8"></div>
        <div className="h-16 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-4"></div>
        <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
      </div>
    </div>
  );
}


// Este componente ahora recibe el 'slug' en lugar del objeto 'product' completo.
export default function ProductDetailClient({ slug }) {
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // useEffect se encarga de obtener los datos del producto usando el slug.
  useEffect(() => {
    const getProductData = async () => {
      setLoading(true);
      try {
        const productsRef = collection(db, 'productos');
        const q = query(productsRef, where("slug", "==", slug), limit(1));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const docSnap = querySnapshot.docs[0];
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          setProduct(null); // Producto no encontrado
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      getProductData();
    }
  }, [slug]);

  // Si está cargando, muestra el esqueleto.
  if (loading) {
    return <ProductSkeleton />;
  }

  // Si no se encontró el producto, muestra un mensaje.
  if (!product) {
    return <div className="text-center py-20"><h2>Producto no encontrado</h2><p>El producto que buscas no existe o fue eliminado.</p></div>;
  }

  const handleAddToCart = () => {
    addItem(product, 1);
    toast.success(`${product.nombre} añadido al carrito!`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
      <div className="p-4 border rounded-xl shadow-lg">
        <ProductImageCarousel images={product.imagenUrls} />
      </div>

      <div className="flex flex-col justify-center">
        <p className="text-sm font-semibold text-pink-600 uppercase">{product.nombreCategoria}</p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">{product.nombre}</h1>
        {product.descripcion && <p className="text-gray-700 mt-4 text-base leading-relaxed whitespace-pre-line">{product.descripcion}</p>}
        <div className="mt-8">
          <span className="text-gray-500 text-lg">Precio:</span>
          <p className="text-5xl font-black text-gray-900">${product.precioVenta.toFixed(2)}</p>
        </div>
        <div className="mt-8 flex flex-col gap-4">
          <button onClick={handleAddToCart} className="w-full bg-pink-600 text-white font-bold py-4 px-6 rounded-xl text-lg hover:bg-pink-700 ...">Añadir al Carrito</button>
          <Link href="/" className="w-full bg-gray-200 text-gray-800 font-bold py-3 px-6 rounded-xl ...">Seguir Comprando</Link>
        </div>
      </div>
    </div>
  );
}