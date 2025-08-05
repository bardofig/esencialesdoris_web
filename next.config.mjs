// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Volvemos a la exportación estática.
  output: 'export',

  // Esta configuración es clave para evitar conflictos.
  trailingSlash: false,

  images: {
    remotePatterns: [
      { hostname: 'firebasestorage.googleapis.com' },
      { hostname: 'via.placeholder.com' },
    ],
    unoptimized: true,
  },
};

export default nextConfig;