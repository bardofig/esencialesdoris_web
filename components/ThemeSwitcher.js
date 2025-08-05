// components/ThemeSwitcher.js
'use client';

import { useTheme } from '@/context/ThemeContext';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { useState, useEffect } from 'react';

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  // Evitamos errores de hidratación asegurándonos de que el componente
  // solo se renderice en el cliente después del montaje inicial.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // Muestra un placeholder o nada hasta que el cliente se haya montado
    return <div className="h-8 w-8" />; 
  }
  
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      aria-label="Cambiar tema"
    >
      {theme === 'light' ? (
        <MoonIcon className="h-6 w-6" />
      ) : (
        <SunIcon className="h-6 w-6" />
      )}
    </button>
  );
}