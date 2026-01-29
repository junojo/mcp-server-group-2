import React from 'react';
import './RideOption.css';

/**
 * RideOption Component - Uber Booking Screen
 * 
 * A ride selection option with vehicle image, name, price, and availability info.
 * Can be selected and shows a faster badge when applicable.
 * 
 * @param {string} rideName - The name of the ride option (e.g., "Uber Go")
 * @param {string} price - The current price (e.g., "₹170.71")
 * @param {string} originalPrice - The original/crossed out price (optional)
 * @param {string} time - The pickup time (e.g., "8:46pm")
 * @param {string} waitTime - The wait time (e.g., "4 min away")
 * @param {string} vehicleImage - URL for the vehicle image
 * @param {boolean} isFaster - Whether to show the "Faster" badge
 * @param {boolean} isSelected - Whether this option is selected
 * @param {function} onClick - Callback when option is clicked
 * @param {boolean} disabled - Whether the option is disabled
 * @param {string} className - Additional CSS classes
 */
const RideOption = ({
  rideName = 'Uber Go',
  price = '₹170.71',
  originalPrice = '',
  time = '8:46pm',
  waitTime = '4 min away',
  vehicleImage = '',
  isFaster = false,
  isSelected = false,
  onClick,
  disabled = false,
  className = ''
}) => {
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };

  const handleKeyDown = (e) => {
    if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick && onClick();
    }
  };

  return (
    <div
      className={`ride-option ${isSelected ? 'ride-option--selected' : ''} ${disabled ? 'ride-option--disabled' : ''} ${className}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-pressed={isSelected}
      aria-disabled={disabled}
      aria-label={`${rideName}, ${price}, ${waitTime}`}
      data-name="Ride Option"
      data-node-id="10:939"
    >
      <div className="ride-option__container">
        {/* Vehicle Image */}
        {vehicleImage && (
          <div className="ride-option__vehicle">
            <img
              src={vehicleImage}
              alt={rideName}
              className="ride-option__vehicle-image"
            />
          </div>
        )}

        {/* Content */}
        <div className="ride-option__content">
          {/* Header with name and price */}
          <div className="ride-option__header">
            <h3 className="ride-option__name">{rideName}</h3>
            <div className="ride-option__price-container">
              {isSelected && (
                <div className="ride-option__diamond" aria-hidden="true" />
              )}
              <span className="ride-option__price">{price}</span>
            </div>
          </div>

          {/* Details row */}
          <div className="ride-option__details">
            <div className="ride-option__time-info">
              <span className="ride-option__time">{time}</span>
              <div className="ride-option__dot" aria-hidden="true" />
              <span className="ride-option__wait">{waitTime}</span>
            </div>

            {originalPrice && (
              <span className="ride-option__original-price">{originalPrice}</span>
            )}
          </div>

          {/* Faster Badge */}
          {isFaster && (
            <div className="ride-option__badge" data-name="Faster Badge">
              <svg
                width="9"
                height="12"
                viewBox="0 0 9 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ride-option__badge-icon"
                aria-hidden="true"
              >
                <path
                  d="M8.798 4.538L4.935.052a.137.137 0 00-.228.053L3.087 5.39a.137.137 0 00.13.18h2.52L2.21 11.35a.137.137 0 00.229.133l4.589-5.71a.137.137 0 00-.106-.224H4.223l4.442-1.076a.137.137 0 00.133-.135z"
                  fill="currentColor"
                />
              </svg>
              <span className="ride-option__badge-text">Faster</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RideOption;

