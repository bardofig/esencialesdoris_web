// app/quienes-somos/page.js

export default function QuienesSomosPage() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-800 sm:text-5xl">
            Conoce a <span className="text-pink-600">Esenciales Doris</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Nuestra historia, nuestro compromiso y nuestra promesa de calidad.
          </p>
        </div>

        {/* Contenedor principal con la rejilla de 2 columnas */}
        {/* 'grid-cols-1' para móviles, 'lg:grid-cols-2' para pantallas grandes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* --- Columna Izquierda: Nuestra Historia --- */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Nuestra Historia
            </h2>
            <div className="text-gray-600 text-base leading-relaxed space-y-4">
              <p>
                Esenciales Doris nació de una simple necesidad: encontrar productos de limpieza que no solo fueran efectivos, sino también duraderos y confiables. Cansados de soluciones que no cumplían sus promesas, decidimos crear nuestra propia línea, seleccionando cuidadosamente cada material para garantizar la máxima calidad.
              </p>
              <p>
                Desde un pequeño emprendimiento familiar, hemos crecido con el propósito de llevar eficiencia y brillo a cada rincón del país, convirtiéndonos en un aliado de confianza para miles de hogares y empresas.
              </p>
            </div>
          </div>

          {/* --- Columna Derecha: Misión y Visión --- */}
          {/* Usamos 'space-y-8' para separar los bloques de Misión y Visión */}
          <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 space-y-8">
            {/* Bloque de Misión */}
            <div>
              <h3 className="text-2xl font-bold text-pink-600 mb-3">
                Nuestra Misión
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Ofrecer a nuestros clientes las mejores herramientas de limpieza del mercado, combinando innovación, durabilidad y precios justos. Nos comprometemos a facilitar las tareas diarias, promoviendo ambientes más limpios, saludables y agradables para todos.
              </p>
            </div>

            {/* Bloque de Visión */}
            <div>
              <h3 className="text-2xl font-bold text-pink-600 mb-3">
                Nuestra Visión
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Ser la marca de referencia y la primera opción para familias y empresas en toda la región. Aspiramos a ser reconocidos por nuestra calidad inquebrantable, nuestro excelente servicio al cliente y nuestro compromiso constante con la satisfacción de quienes confían en nosotros.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}