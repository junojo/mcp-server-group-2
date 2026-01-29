import React from 'react';
import './MediaCard.css';

const MediaCard = ({ 
  heading = 'Heading',
  paragraph = 'Paragraph',
  buttonLabel = 'Button',
  mediaUrl = '',
  trailingArtworkUrl = '',
  onPlayClick,
  onButtonClick,
  isLoading = false,
  minLoadingTime = 2000,
  disabled = false,
  className = ''
}) => {
  const [isLoadingState, setIsLoadingState] = React.useState(isLoading);
  const [hasCompletedInitialLoad, setHasCompletedInitialLoad] = React.useState(false);

  React.useEffect(() => {
    if (isLoading && !hasCompletedInitialLoad) {
      const timer = setTimeout(() => {
        setIsLoadingState(false);
        setHasCompletedInitialLoad(true);
      }, minLoadingTime);
      return () => clearTimeout(timer);
    } else {
      setIsLoadingState(isLoading);
    }
  }, [isLoading, minLoadingTime, hasCompletedInitialLoad]);

  const handlePlayClick = (e) => {
    if (!disabled && onPlayClick) {
      onPlayClick(e);
    }
  };

  const handleButtonClick = (e) => {
    if (!disabled && onButtonClick) {
      onButtonClick(e);
    }
  };

  if (isLoadingState) {
    return (
      <div 
        className={`media-card media-card--loading ${className}`}
        role="article"
        aria-busy="true"
        aria-label="Loading media card content"
        data-name="Card / Isolated / Media middle / Enabled"
        data-node-id="22326:207978"
      >
        <div className="media-card__spacer media-card__spacer--top" />
        
        <div className="media-card__header">
          <div className="media-card__content-leading">
            <div className="media-card__heading-skeleton" />
            <div className="media-card__spacer media-card__spacer--small" />
            <div className="media-card__paragraph-skeleton" />
            <div className="media-card__spacer media-card__spacer--bottom" />
          </div>
          <div className="media-card__trailing-artwork-skeleton" />
        </div>

        <div className="media-card__media-skeleton" />
        
        <div className="media-card__spacer media-card__spacer--bottom" />
        
        <div className="media-card__button-container">
          <div className="media-card__button-skeleton" />
        </div>
        
        <div className="media-card__spacer media-card__spacer--bottom" />
      </div>
    );
  }

  return (
    <div 
      className={`media-card ${disabled ? 'media-card--disabled' : ''} ${className}`}
      role="article"
      aria-label={`Media card: ${heading}`}
      data-name="Card / Isolated / Media middle / Enabled"
      data-node-id="22326:207978"
    >
      <div className="media-card__spacer media-card__spacer--top" />
      
      <div className="media-card__header">
        <div className="media-card__content-leading">
          <h3 className="media-card__heading">
            {heading}
          </h3>
          <div className="media-card__spacer media-card__spacer--small" />
          <p className="media-card__paragraph">
            {paragraph}
          </p>
          <div className="media-card__spacer media-card__spacer--bottom" />
        </div>
        
        {trailingArtworkUrl && (
          <div className="media-card__trailing-artwork-wrapper">
            <div className="media-card__trailing-artwork">
              <img 
                src={trailingArtworkUrl} 
                alt="" 
                aria-hidden="true"
                loading="lazy"
              />
            </div>
          </div>
        )}
      </div>

      <div className="media-card__media">
        {mediaUrl && (
          <>
            <img 
              src={mediaUrl} 
              alt="" 
              className="media-card__media-image"
              loading="lazy"
            />
            <button
              type="button"
              className="media-card__play-button"
              onClick={handlePlayClick}
              disabled={disabled}
              aria-label="Play media"
            >
              <div className="media-card__play-icon">
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path 
                    d="M8 5.14v13.72L19 12L8 5.14z" 
                    fill="currentColor"
                  />
                </svg>
              </div>
            </button>
          </>
        )}
      </div>
      
      <div className="media-card__spacer media-card__spacer--bottom" />
      
      <div className="media-card__button-container">
        <button
          type="button"
          className="media-card__button"
          onClick={handleButtonClick}
          disabled={disabled}
          aria-label={buttonLabel}
        >
          <span className="media-card__button-label">
            {buttonLabel}
          </span>
        </button>
      </div>
      
      <div className="media-card__spacer media-card__spacer--bottom" />
    </div>
  );
};

export default MediaCard;


