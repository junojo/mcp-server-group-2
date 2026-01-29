import React from 'react';
import './FilterChip.css';

/**
 * FilterChip Component - Search/Filter Chip
 * 
 * A pill-shaped chip for filtering or selecting options with optional icon and dropdown arrow.
 * Used in search screens for quick filters like time, trip type, passengers, etc.
 * 
 * @param {string} label - The text to display
 * @param {React.ReactNode} icon - Optional icon element to display before label
 * @param {boolean} hasArrow - Whether to show dropdown arrow
 * @param {function} onClick - Callback when chip is clicked
 * @param {boolean} active - Whether the chip is in active state
 * @param {boolean} disabled - Whether the chip is disabled
 * @param {string} className - Additional CSS classes
 */
const FilterChip = ({
  label = 'Label',
  icon = null,
  hasArrow = true,
  onClick,
  active = false,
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
    <button
      type="button"
      className={`filter-chip ${active ? 'filter-chip--active' : ''} ${disabled ? 'filter-chip--disabled' : ''} ${className}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      aria-label={label}
      aria-pressed={active}
      data-name="Filter Chip"
      data-node-id="10:999"
    >
      <div className="filter-chip__container">
        {icon && (
          <div className="filter-chip__icon">
            {icon}
          </div>
        )}
        <span className="filter-chip__label">{label}</span>
        {hasArrow && (
          <svg
            className="filter-chip__arrow"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M4 6l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </button>
  );
};

export default FilterChip;

