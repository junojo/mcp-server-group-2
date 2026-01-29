import React, { useState, useEffect, useCallback } from 'react';
import './BannerCarousel.css';

const BannerCarousel = ({ 
  banners = [],
  autoPlayInterval = 5000,
  enableAutoPlay = true,
  pauseOnHover = true,
  showDots = true,
  onSlideChange,
  className = '' 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play functionality
  useEffect(() => {
    if (!enableAutoPlay || isPaused || banners.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [currentIndex, enableAutoPlay, isPaused, banners.length, autoPlayInterval]);

  // Notify parent of slide change
  useEffect(() => {
    if (onSlideChange) {
      onSlideChange(currentIndex);
    }
  }, [currentIndex, onSlideChange]);

  const goToSlide = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (pauseOnHover) {
      setIsPaused(true);
    }
  }, [pauseOnHover]);

  const handleMouseLeave = useCallback(() => {
    if (pauseOnHover) {
      setIsPaused(false);
    }
  }, [pauseOnHover]);

  const handleKeyDown = useCallback((e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goToSlide(index);
    }
  }, [goToSlide]);

  if (!banners || banners.length === 0) {
    return null;
  }

  const currentBanner = banners[currentIndex];

  return (
    <div 
      className={`banner-carousel ${className}`}
      data-name="banner-carousel"
      role="region"
      aria-label="Banner carousel"
      aria-roledescription="carousel"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        className="banner-carousel__slide"
        role="group"
        aria-roledescription="slide"
        aria-label={`Slide ${currentIndex + 1} of ${banners.length}`}
      >
        <div 
          className="banner-carousel__banner"
          style={{ backgroundColor: currentBanner.backgroundColor }}
          data-node-id="10:639"
        >
          {/* Background */}
          <div 
            className="banner-carousel__background"
            data-node-id="10:622"
          />
          
          {/* Decorative elements */}
          {currentBanner.decorativeCircle && (
            <div 
              className="banner-carousel__decoration"
              style={{ backgroundColor: currentBanner.decorativeCircle }}
              data-node-id="10:629"
            />
          )}

          {/* Image */}
          {currentBanner.imageUrl && (
            <div className="banner-carousel__image-container">
              <img 
                src={currentBanner.imageUrl} 
                alt={currentBanner.imageAlt || ''}
                className="banner-carousel__image"
                data-node-id="10:630"
                loading="lazy"
              />
            </div>
          )}

          {/* Content */}
          <div className="banner-carousel__content" data-node-id="10:631">
            <div className="banner-carousel__text" data-node-id="10:632">
              {currentBanner.title.split('\n').map((line, i) => (
                <p key={i} className="banner-carousel__title" data-node-id={`10:${633 + i}`}>
                  {line}
                </p>
              ))}
            </div>
            
            {currentBanner.action && (
              <button
                type="button"
                className="banner-carousel__action"
                onClick={currentBanner.action.onClick}
                aria-label={currentBanner.action.label}
                data-node-id="10:635"
              >
                <span className="banner-carousel__action-text" data-node-id="10:636">
                  {currentBanner.action.label}
                </span>
                <svg 
                  className="banner-carousel__arrow" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 16 16" 
                  fill="none"
                  data-name="icon-arrow-right"
                  data-node-id="10:637"
                  aria-hidden="true"
                >
                  <path
                    d="M6 4L10 8L6 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* Pagination Dots */}
          {showDots && banners.length > 1 && (
            <div 
              className="banner-carousel__dots"
              role="tablist"
              aria-label="Carousel pagination"
              data-node-id="10:623"
            >
              {banners.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-selected={index === currentIndex}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`banner-carousel__dot ${index === currentIndex ? 'banner-carousel__dot--active' : ''}`}
                  onClick={() => goToSlide(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  data-node-id={`10:${624 + index}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Screen reader live region for announcements */}
      <div 
        className="banner-carousel__sr-only" 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
      >
        Slide {currentIndex + 1} of {banners.length}
      </div>
    </div>
  );
};

export default BannerCarousel;

