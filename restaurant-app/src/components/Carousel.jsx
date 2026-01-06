import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Carousel = ({ items, autoSlideInterval = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying || items.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, autoSlideInterval);

    return () => clearInterval(interval);
  }, [isAutoPlaying, autoSlideInterval, items.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? items.length - 1 : prevIndex - 1));
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden rounded-xl shadow-lg border border-gray-200">
      {/* Carousel Container */}
      <div className="relative h-[280px] md:h-[320px] lg:h-[360px]">
        {items.map((item, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center relative"
              style={
                item.image
                  ? {
                      backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url(${item.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }
                  : {}
              }
            >
              {/* Fallback gradient background if no image */}
              {!item.image && (
                <div className="w-full h-full bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 flex items-center justify-center">
                  <span className="text-6xl opacity-20 absolute">{item.emoji || '🍽️'}</span>
                </div>
              )}

              {/* Content Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-6 max-w-3xl">
                  {item.badge && (
                    <span className="inline-block bg-accent-400/95 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold mb-3 tracking-wide shadow-lg">
                      {item.badge}
                    </span>
                  )}
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-tight">
                    {item.title}
                  </h2>
                  <p className="text-sm md:text-base lg:text-lg mb-5 opacity-95 leading-relaxed max-w-2xl mx-auto">
                    {item.description}
                  </p>
                  {item.ctaText && item.ctaLink && (
                    <Link
                      to={item.ctaLink}
                      className="inline-block bg-white text-primary-600 px-6 py-2.5 rounded-lg font-semibold text-sm md:text-base hover:bg-gray-50 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                      {item.ctaText}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {items.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-2 md:left-3 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-md z-20 transition-all duration-200 hover:scale-110 backdrop-blur-sm"
            aria-label="Previous slide"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-2 md:right-3 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-md z-20 transition-all duration-200 hover:scale-110 backdrop-blur-sm"
            aria-label="Next slide"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {items.length > 1 && (
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 z-20 flex space-x-1.5">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-white w-6 h-2'
                  : 'bg-white/60 hover:bg-white/80 w-2 h-2'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;
