import React from 'react';
import './MessageCard.css';

/**
 * MessageCard Component - Uber Base Gallery
 * 
 * A message card component with artwork, heading, paragraph, action button, and optional dismiss button.
 * Designed for promotional content, announcements, or informational messages.
 * 
 * @param {string} heading - The main heading text
 * @param {string} paragraph - The description text
 * @param {string} buttonLabel - The button text with arrow
 * @param {string} artworkUrl - URL for the top artwork/illustration
 * @param {function} onButtonClick - Callback function when action button is clicked
 * @param {function} onDismiss - Callback function when dismiss button is clicked (enables dismiss button when provided)
 * @param {boolean} disabled - Whether the card is disabled
 * @param {string} className - Additional CSS classes
 * @param {string} ariaLabel - Custom aria-label for the card
 */
function MessageCard({
  heading = 'Heading',
  paragraph = 'Consilio difficultates superare potest esse, immo',
  buttonLabel = 'Label',
  artworkUrl = '',
  onButtonClick,
  onDismiss,
  disabled = false,
  className = '',
  ariaLabel
}) {
  const handleButtonClick = (e) => {
    if (!disabled && onButtonClick) {
      onButtonClick(e);
    }
  };

  const handleDismiss = (e) => {
    if (!disabled && onDismiss) {
      onDismiss(e);
    }
  };

  return (
    <div 
      className={`message-card ${disabled ? 'message-card--disabled' : ''} ${className}`}
      role="article"
      aria-label={ariaLabel || `Message: ${heading}`}
      data-name="Card"
      data-node-id="22326:290295"
    >
      <div className="message-card__container">
        {/* Artwork Container */}
        {artworkUrl && (
          <div 
            className="message-card__artwork"
            data-name="Artwork container"
            data-node-id="22326:290296"
          >
            <img 
              src={artworkUrl} 
              alt=""
              className="message-card__artwork-image"
              aria-hidden="true"
            />
          </div>
        )}
        
        {/* Content Container */}
        <div 
          className="message-card__content"
          data-name="Content container"
          data-node-id="22326:290298"
        >
          {/* Heading */}
          <div 
            className="message-card__heading-container"
            data-name="Heading"
            data-node-id="22326:290299"
          >
            <h3 className="message-card__heading">{heading}</h3>
          </div>
          
          <div className="message-card__spacer message-card__spacer--4" />
          
          {/* Paragraph */}
          <div 
            className="message-card__paragraph-container"
            data-name="Paragraph"
            data-node-id="22326:290301"
          >
            <p className="message-card__paragraph">{paragraph}</p>
          </div>
          
          <div className="message-card__spacer message-card__spacer--4" />
          
          {/* Tertiary Button */}
          <div 
            className="message-card__button-wrapper"
            data-name="Tertiary button"
            data-node-id="22326:290303"
          >
            <button
              type="button"
              className="message-card__button"
              onClick={handleButtonClick}
              disabled={disabled}
              aria-label={buttonLabel}
              data-name="Button"
            >
              <div 
                className="message-card__button-content"
                data-name="Content"
              >
                <span className="message-card__button-label">
                  {buttonLabel} →
                </span>
              </div>
            </button>
          </div>
        </div>
        
        {/* Dismiss Button (Optional) */}
        {onDismiss && (
          <button
            type="button"
            className="message-card__dismiss"
            onClick={handleDismiss}
            disabled={disabled}
            aria-label="Dismiss message"
            data-name="Button"
            data-node-id="22326:290304"
          >
            <div 
              className="message-card__dismiss-icon"
              data-name="Icon"
            >
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 16 16" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                data-name="x"
              >
                <path 
                  d="M12 4L4 12M4 4L12 12" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}

export default MessageCard;

