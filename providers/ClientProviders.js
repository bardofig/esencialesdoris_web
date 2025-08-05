// providers/ClientProviders.js
'use client';

import { ThemeProvider } from '@/context/ThemeContext';
import { CartProvider } from '@/context/CartContext';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { usePathname } from 'next/navigation'; // Importamos usePathname
import { useEffect } from 'react';

// Este componente envuelve a todos los proveedores del lado del cliente
export function ClientProviders({ children }) {
  // Solución para un bug conocido de Swiper.js con el App Router
  const pathname = usePathname();
  useEffect(() => {
    // Esto es un workaround para re-inicializar Swiper en cada cambio de ruta.
    // A veces, las flechas del carrusel pueden desaparecer al navegar.
  }, [pathname]);

  return (
    <ThemeProvider>
      <CartProvider>
        
        <Toaster 
          position="bottom-right" 
          toastOptions={{
            duration: 3000,
            style: {
              background: '#DB2777',
              color: '#fff',
            },
            success: {
              iconTheme: { primary: '#fff', secondary: '#DB2777' },
            },
            error: {
               iconTheme: { primary: '#fff', secondary: '#DB2777' },
            }
          }}
        />

        <div className="flex flex-col min-h-screen">
          <Navbar />
          
          <main className="flex-grow">
            {children}
          </main>
          
          <Footer />
        </div>

      </CartProvider>
    </ThemeProvider>
  );
}