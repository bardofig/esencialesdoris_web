// components/ProductImageCarousel.js
'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function ProductImageCarousel({ images }) {
  if (!images || images.length === 0) {
    return (
      <div className="relative w-full aspect-square bg-gray-100 rounded-xl overflow-hidden">
        <Image
          src="https://via.placeholder.com/600x600.png?text=Sin+Imagen"
          alt="Imagen no disponible"
          fill
          className="object-contain"
          unoptimized
        />
      </div>
    );
  }

  return (
    <Swiper
      modules={[Navigation, Pagination, A11y]}
      navigation
      pagination={{ clickable: true }}
      loop={true}
      className="w-full h-full rounded-xl"
    >
      {images.map((url, index) => (
        <SwiperSlide key={index}>
          <div className="relative w-full h-full aspect-square">
            <Image
              src={url}
              alt={`Imagen ${index + 1} del producto`}
              fill
              className="object-contain rounded-xl"
              // La propiedad 'priority' solo se aplicaba a la primera imagen (index === 0)
              // La eliminamos para evitar conflictos con el prefetching del Link.
              // priority={index === 0} // <-- LÍNEA ELIMINADA/COMENTADA
              unoptimized
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}