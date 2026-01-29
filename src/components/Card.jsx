import React, { useState, useEffect } from 'react';
import './Card.css';

/**
 * Card Component - Uber Base Gallery
 * 
 * A versatile card component with media, heading, paragraph, trailing artwork, and action button.
 * Includes loading state with skeleton placeholders.
 * 
 * @param {string} heading - The main heading text
 * @param {string} paragraph - The description text
 * @param {string} buttonLabel - The button text
 * @param {string} mediaUrl - URL for the top media image
 * @param {string} trailingArtworkUrl - URL for the trailing icon/badge
 * @param {function} onButtonClick - Callback function when button is clicked
 * @param {boolean} isLoading - Whether to show loading state
 * @param {number} minLoadingTime - Minimum loading duration in milliseconds (default: 2000)
 * @param {boolean} disabled - Whether the card is disabled
 * @param {string} className - Additional CSS classes
 */
function Card({
  heading = 'Heading',
  paragraph = 'Paragraph',
  buttonLabel = 'Button',
  mediaUrl = '',
  trailingArtworkUrl = '',
  onButtonClick,
  isLoading: isLoadingProp = false,
  minLoadingTime = 2000,
  disabled = false,
  className = ''
}) {
  const [isLoading, setIsLoading] = useState(isLoadingProp);
  const [hasCompletedInitialLoad, setHasCompletedInitialLoad] = useState(false);

  useEffect(() => {
    if (isLoadingProp && !hasCompletedInitialLoad) {
      // Ensure loading animation runs for at least minLoadingTime
      const timer = setTimeout(() => {
        setIsLoading(false);
        setHasCompletedInitialLoad(true);
      }, minLoadingTime);

      return () => clearTimeout(timer);
    } else {
      setIsLoading(isLoadingProp);
    }
  }, [isLoadingProp, minLoadingTime, hasCompletedInitialLoad]);

  const handleButtonClick = (e) => {
    if (!disabled && onButtonClick) {
      onButtonClick(e);
    }
  };

  if (isLoading) {
    return (
      <div 
        className={`card card--loading ${className}`}
        role="article"
        aria-busy="true"
        aria-label="Loading card content"
        data-name="Card / Isolated / Media top / Loading"
        data-node-id="22326:207298"
      >
        <div className="card__container">
          {/* Loading Media Placeholder */}
          <div 
            className="card__media-placeholder skeleton"
            aria-hidden="true"
          />
          
          <div className="card__spacer card__spacer--16" />
          
          <div className="card__content-frame">
            <div className="card__content-leading">
              {/* Loading Heading Placeholder */}
              <div className="card__line-item">
                <div className="card__heading-placeholder skeleton" aria-hidden="true" />
              </div>
              
              <div className="card__spacer card__spacer--12" />
              
              {/* Loading Paragraph Placeholder */}
              <div className="card__line-item">
                <div className="card__paragraph-placeholder skeleton" aria-hidden="true" />
              </div>
              
              <div className="card__spacer card__spacer--16" />
            </div>
            
            {/* Loading Trailing Artwork Placeholder */}
            <div className="card__artwork-trailing-container">
              <div className="card__artwork-trailing-placeholder skeleton" aria-hidden="true" />
            </div>
          </div>
          
          {/* Loading Button Placeholder */}
          <div className="card__button-container">
            <div className="card__button-placeholder skeleton" aria-hidden="true" />
          </div>
          
          <div className="card__spacer card__spacer--16" />
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`card ${disabled ? 'card--disabled' : ''} ${className}`}
      role="article"
      aria-label={`Card: ${heading}`}
      data-name="Card / Isolated / Media top / Enabled"
      data-node-id="22326:207903"
    >
      <div className="card__container">
        {/* Media Section */}
        {mediaUrl && (
          <div 
            className="card__media"
            data-name="Card element - Media item"
            data-node-id="22326:207905"
          >
            <div className="card__media-crop">
              <img 
                src={mediaUrl} 
                alt=""
                className="card__media-image"
                loading="lazy"
              />
            </div>
          </div>
        )}
        
        <div className="card__spacer card__spacer--16" />
        
        {/* Content Frame */}
        <div className="card__content-frame">
          <div className="card__content-leading">
            {/* Heading */}
            <div className="card__line-item">
              <h3 className="card__heading">{heading}</h3>
            </div>
            
            <div className="card__spacer card__spacer--12" />
            
            {/* Paragraph */}
            <div className="card__line-item">
              <p className="card__paragraph">{paragraph}</p>
            </div>
            
            <div className="card__spacer card__spacer--16" />
          </div>
          
          {/* Trailing Artwork */}
          {trailingArtworkUrl && (
            <div className="card__artwork-trailing-container">
              <div className="card__artwork-trailing">
                <img 
                  src={trailingArtworkUrl} 
                  alt=""
                  className="card__artwork-trailing-image"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}
        </div>
        
        {/* Button */}
        <div className="card__button-container">
          <button
            type="button"
            className="card__button"
            onClick={handleButtonClick}
            disabled={disabled}
            aria-label={buttonLabel}
          >
            <div className="card__button-content">
              <span className="card__button-label">{buttonLabel}</span>
            </div>
          </button>
        </div>
        
        <div className="card__spacer card__spacer--16" />
      </div>
    </div>
  );
}

export default Card;

