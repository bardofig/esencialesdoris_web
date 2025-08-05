// components/Navbar.js
import Link from 'next/link';
import CartIcon from './CartIcon';
import ThemeSwitcher from './ThemeSwitcher';
import MobileMenu from './MobileMenu';

const navLinks = [
  { name: 'Inicio', href: '/' },
  { name: 'Quiénes Somos', href: '/quienes-somos' },
  { name: 'Consultar Pedido', href: '/consultar-pedido' },
];

export default function Navbar() {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-40 transition-colors duration-300">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Bloque del Logo (sin cambios) */}
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <div>
            <h1 className="text-2xl font-bold text-pink-600">
              ✨ Esenciales Doris
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
              Calidad y eficiencia para un hogar impecable.
            </p>
          </div>
        </Link>

        {/* --- 👇 AQUÍ ESTÁ LA MODIFICACIÓN --- */}
        {/* Navegación para Escritorio (ahora incluye el ThemeSwitcher) */}
        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-gray-600 dark:text-gray-300 font-semibold hover:text-pink-600 dark:hover:text-pink-500 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          {/* El ThemeSwitcher ahora es parte de este bloque de escritorio */}
          <ThemeSwitcher />
        </div>

        {/* Iconos de la derecha y Menú Móvil */}
        <div className="flex items-center gap-4">
          {/* Se elimina el ThemeSwitcher de aquí */}
          <CartIcon />
          <MobileMenu />
        </div>
        
      </nav>
    </header>
  );
}