import React from 'react';
import './LocationListItem.css';

/**
 * LocationListItem Component - Location Selection Item
 * 
 * A list item for displaying location options with icon, title, and subtitle.
 * Used in search results, recent locations, and saved places.
 * 
 * @param {string} title - The location name/title
 * @param {string} subtitle - The location address/details
 * @param {string} iconType - The type of icon ('star', 'pin', 'home', 'work')
 * @param {function} onClick - Callback when item is clicked
 * @param {boolean} showDivider - Whether to show bottom divider
 * @param {boolean} disabled - Whether the item is disabled
 * @param {string} className - Additional CSS classes
 */
const LocationListItem = ({
  title = 'Location Name',
  subtitle = 'Location address details...',
  iconType = 'pin',
  onClick,
  showDivider = true,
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

  const renderIcon = () => {
    switch (iconType) {
      case 'star':
        return (
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="15" cy="15" r="15" fill="#6B6B6B"/>
            <path
              d="M15 8l2.163 6.552h6.887l-5.575 4.051 2.163 6.552L15 20.104l-5.638 5.051 2.163-6.552-5.575-4.051h6.887L15 8z"
              fill="#ffffff"
            />
          </svg>
        );
      case 'home':
        return (
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="16" fill="#6B6B6B"/>
            <path
              d="M16 10l-6 6v7h4v-5h4v5h4v-7l-6-6z"
              fill="#ffffff"
            />
          </svg>
        );
      case 'work':
        return (
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="16" fill="#6B6B6B"/>
            <path
              d="M21 12h-2v-1a2 2 0 00-2-2h-2a2 2 0 00-2 2v1h-2a2 2 0 00-2 2v7a2 2 0 002 2h10a2 2 0 002-2v-7a2 2 0 00-2-2zm-6-1h2v1h-2v-1z"
              fill="#ffffff"
            />
          </svg>
        );
      case 'pin':
      default:
        return (
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="16" fill="#6B6B6B"/>
            <path
              d="M16 9c-3.314 0-6 2.686-6 6 0 4.5 6 9 6 9s6-4.5 6-9c0-3.314-2.686-6-6-6zm0 8a2 2 0 110-4 2 2 0 010 4z"
              fill="#ffffff"
            />
          </svg>
        );
    }
  };

  return (
    <div
      className={`location-item ${disabled ? 'location-item--disabled' : ''} ${className}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={`${title}, ${subtitle}`}
      data-name="Location List Item"
      data-node-id="10:1111"
    >
      <div className="location-item__container">
        {/* Icon */}
        <div className="location-item__icon">
          {renderIcon()}
        </div>

        {/* Content */}
        <div className="location-item__content">
          <h3 className="location-item__title">{title}</h3>
          <p className="location-item__subtitle">{subtitle}</p>
        </div>

        {/* Arrow (optional) */}
        {iconType === 'star' && (
          <div className="location-item__arrow">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M6 4l4 4-4 4"
                stroke="#AFAFAF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Divider */}
      {showDivider && (
        <div className="location-item__divider" />
      )}
    </div>
  );
};

export default LocationListItem;

