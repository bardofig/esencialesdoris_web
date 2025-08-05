// components/Footer.js
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white dark:bg-gray-900 border-t border-gray-700 relative z-10 transition-colors duration-300">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div>
            <h3 className="text-lg font-bold text-pink-500 mb-2">Esenciales Doris</h3>
            <p className="text-gray-400 text-sm">
              Tu aliado número uno en productos de limpieza de alta calidad.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2">Navegación</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="/quienes-somos" className="text-gray-400 hover:text-white transition-colors">Quiénes Somos</Link></li>
              <li><Link href="/consultar-pedido" className="text-gray-400 hover:text-white transition-colors">Consultar Pedido</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2">Contacto</h3>
            <p className="text-gray-400 text-sm">¿Preguntas? Estamos aquí para ayudar.</p>
            <p className="text-gray-300 mt-2 font-semibold">ventas@esencialesdoris.com</p>
          </div>

        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Esenciales Doris. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}