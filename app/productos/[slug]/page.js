// app/productos/[slug]/page.js

// NO LLEVA 'use client'. Es un Componente de Servidor.
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/firebase/config';
import ProductDetailClient from './ProductDetailClient';

// 1. Restauramos generateStaticParams. Es OBLIGATORIO para 'output: "export"'.
//    Construirá las páginas "esqueleto" para cada producto.
export async function generateStaticParams() {
  const productsRef = collection(db, 'productos');
  const productsSnapshot = await getDocs(query(productsRef, where('slug', '!=', null)));

  return productsSnapshot.docs.map((doc) => ({
    slug: doc.data().slug,
  }));
}

// 2. La página en sí ahora es muy simple.
//    No obtiene datos, solo pasa el 'slug' al componente cliente.
export default function ProductDetailPage({ params }) {
  const { slug } = params;

  return (
    <div className="bg-white dark:bg-gray-900">
      <main className="container mx-auto p-4 md:p-8">
        {/* Renderizamos el componente cliente y le pasamos el slug */}
        <ProductDetailClient slug={slug} /> 
      </main>
    </div>
  );
}