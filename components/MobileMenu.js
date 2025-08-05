// components/MobileMenu.js
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import ThemeSwitcher from './ThemeSwitcher'; // 1. Importamos el ThemeSwitcher

const navLinks = [
  { name: 'Inicio', href: '/' },
  { name: 'Quiénes Somos', href: '/quienes-somos' },
  { name: 'Consultar Pedido', href: '/consultar-pedido' },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="lg:hidden">
      <button onClick={() => setIsOpen(true)} aria-label="Abrir menú">
        <Bars3Icon className="h-8 w-8 text-gray-600 dark:text-gray-300" />
      </button>

      <div 
        className={`
          fixed inset-0 z-50 bg-white dark:bg-gray-900 transition-transform duration-300 ease-in-out
          flex flex-col
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
          <h2 className="font-bold text-pink-600 text-lg">Menú</h2>
          <button onClick={() => setIsOpen(false)} aria-label="Cerrar menú">
            <XMarkIcon className="h-8 w-8 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
        
        {/* Los enlaces de navegación ocupan el espacio principal */}
        <nav className="flex flex-col p-6 space-y-4 flex-grow">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-gray-800 dark:text-gray-200 text-lg font-semibold hover:text-pink-600 dark:hover:text-pink-500 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* --- 👇 AQUÍ ESTÁ LA MODIFICACIÓN --- */}
        {/* Pie del menú con el selector de tema */}
        <div className="mt-auto border-t dark:border-gray-700 p-6 flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400 font-semibold">Cambiar Tema</span>
            <ThemeSwitcher />
        </div>
      </div>

      {isOpen && <div className="fixed inset-0 z-40 bg-black/30" onClick={() => setIsOpen(false)}></div>}
    </div>
  );
}