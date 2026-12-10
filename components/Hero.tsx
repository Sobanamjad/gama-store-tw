'use client';

import { useState, useEffect } from 'react';

const heroSlides = [
  {
    url: '/assets/images/2023-tesla-model-s-midnight-silver-metallic-color.jpg',
  },
  {
    url: '/assets/images/2023-tesla-model-s-pearl-white-multi-coat-color.jpg',
  },
  {
    url: '/assets/images/articleimage_1116825.jpg',
  },
  {
    url: '/assets/images/messageImage_1669295138729.jpg',
  },
  {
    url: '/assets/images/messageImage_1669295186175.jpg',
  },
  {
    url: '/assets/images/messageImage_1669295251544.jpg',
  },
  {
    url: '/assets/images/messageImage_1669295340714.jpg',
  },
  {
    url: '/assets/images/messageImage_1669295431236.jpg',
  },
  {
    url: '/assets/images/pexels-juan-pablo-serrano-arenas-827991.jpg',
  },
  {
    url: '/assets/images/photo-1553260485-b073c3515d92.jpeg',
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      className="elementor-section elementor-top-section elementor-section-full_width elementor-section-height-min-height elementor-section-items-bottom elementor-section-height-default"
      data-elementor-type="wp-page"
    >
      <div className="elementor-background-overlay"></div>
      <div className="elementor-container elementor-column-gap-no">
        <div className="elementor-column elementor-col-100 elementor-top-column">
          <div className="elementor-widget-wrap">
            <div 
              className="hero-slider"
              style={{
                position: 'relative',
                width: '100%',
                height: '550px',
                overflow: 'hidden'
              }}
            >
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className="header-slide-item"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    opacity: index === currentSlide ? 1 : 0,
                    transition: 'opacity 0.5s ease-in-out',
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    backgroundImage: `url(${slide.url})`
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
