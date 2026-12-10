'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

const heroSlides = [
  '/assets/images/2023-tesla-model-s-midnight-silver-metallic-color.jpg',
  '/assets/images/2023-tesla-model-s-pearl-white-multi-coat-color.jpg',
  '/assets/images/articleimage_1116825.jpg',
  '/assets/images/messageImage_1669295138729.jpg',
  '/assets/images/messageImage_1669295186175.jpg',
  '/assets/images/messageImage_1669295251544.jpg',
  '/assets/images/messageImage_1669295340714.jpg',
  '/assets/images/messageImage_1669295431236.jpg',
  '/assets/images/pexels-juan-pablo-serrano-arenas-827991.jpg',
  '/assets/images/photo-1553260485-b073c3515d92.jpeg',
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(
    () => setCurrent((p) => (p + 1) % heroSlides.length),
    []
  );
  const prev = useCallback(
    () => setCurrent((p) => (p - 1 + heroSlides.length) % heroSlides.length),
    []
  );

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  return (
    /* h-[500px] matches original site ~500px hero */
    <div className="relative w-full h-[500px] overflow-hidden bg-gray-800">
      {heroSlides.map((src, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={src}
            alt={`GAMA slide ${i + 1}`}
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority={i === 0}
          />
          {/* same dark overlay as original */}
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      {/* Prev arrow */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black/40 hover:bg-black/70 text-white transition-colors"
      >
        <i className="fas fa-chevron-left text-xs" />
      </button>

      {/* Next arrow */}
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black/40 hover:bg-black/70 text-white transition-colors"
      >
        <i className="fas fa-chevron-right text-xs" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? 'bg-white scale-125' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
