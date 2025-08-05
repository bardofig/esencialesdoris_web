// app/layout.js
import { Inter } from 'next/font/google';
import './globals.css';
import { ClientProviders } from '@/providers/ClientProviders'; // Importamos nuestro nuevo componente

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Esenciales Doris',
  description: 'Los mejores productos de limpieza para tu hogar y oficina.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="h-full" suppressHydrationWarning>
      <body className={`${inter.className} bg-gray-100 dark:bg-gray-900 flex flex-col h-full transition-colors duration-300`}>
        
        {/* Aquí renderizamos nuestro único componente de cliente, que se encargará de todo lo demás */}
        <ClientProviders>
          {children}
        </ClientProviders>

      </body>
    </html>
  );
}