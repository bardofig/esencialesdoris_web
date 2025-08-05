// app/page.js
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/firebase/config';
import ProductCard from '@/components/ProductCard';

async function getProductsFromFirestore() {
  const productsRef = collection(db, 'productos');
  // Esta es la consulta que filtra los productos
  const q = query(productsRef, where('activo', '==', true));
  const querySnapshot = await getDocs(q);
  
  const products = querySnapshot.docs.map(doc => {
    const data = doc.data();
    // Nos aseguramos de obtener todos los datos necesarios para la tarjeta
    return {
      id: doc.id,
      nombre: data.nombre,
      precioVenta: data.precioVenta,
      imagenUrls: data.imagenUrls,
      nombreCategoria: data.nombreCategoria,
      slug: data.slug,
    };
  });
  return products;
}

export default async function HomePage() {
  const products = await getProductsFromFirestore();

  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}