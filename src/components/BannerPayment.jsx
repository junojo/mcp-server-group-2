import React from 'react';
import './BannerPayment.css';

const BannerPayment = ({ 
  amount = '₹170.71',
  currency = '₹',
  label = 'Finalize payment:',
  actionLabel = 'Pay',
  onActionClick,
  className = '' 
}) => {
  const handleClick = () => {
    if (onActionClick) {
      onActionClick(amount);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div 
      className={`banner-payment ${className}`}
      data-name="banner-payment"
      data-node-id="9:145"
      role="banner"
      aria-label={`${label} ${amount}`}
    >
      {/* Background with decorative circles */}
      <div className="banner-payment__background" data-node-id="9:125" />
      
      {/* Decorative circles */}
      <div className="banner-payment__decoration">
        <div className="banner-payment__circle banner-payment__circle--large" data-node-id="9:133" />
        <div className="banner-payment__circle banner-payment__circle--medium" data-node-id="9:134" />
        <div className="banner-payment__circle banner-payment__circle--small" data-node-id="9:135" />
        <div className="banner-payment__icon" data-node-id="9:136" />
      </div>

      {/* Content */}
      <div className="banner-payment__content" data-node-id="9:126">
        <div className="banner-payment__text" data-node-id="9:127">
          <p className="banner-payment__label" data-node-id="9:128">
            {label}
          </p>
          <p className="banner-payment__amount" data-node-id="9:129">
            {amount}
          </p>
        </div>
        
        <div 
          className="banner-payment__action"
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={`${actionLabel} ${amount}`}
          data-node-id="9:130"
        >
          <span className="banner-payment__action-text" data-node-id="9:131">
            {actionLabel}
          </span>
          <svg 
            className="banner-payment__arrow" 
            width="16" 
            height="16" 
            viewBox="0 0 16 16" 
            fill="none"
            data-name="icon-arrow-right"
            data-node-id="9:89"
            aria-hidden="true"
          >
            <path
              d="M6 4L10 8L6 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              data-node-id="9:87"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default BannerPayment;

