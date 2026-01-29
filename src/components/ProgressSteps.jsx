import React from 'react';
import './ProgressSteps.css';

const ProgressSteps = ({ 
  steps = [],
  currentStep = 0,
  className = '' 
}) => {
  const renderStepIndicator = (step, index) => {
    const isCompleted = index < currentStep;
    const isCurrent = index === currentStep;
    const isUpcoming = index > currentStep;

    let indicatorClass = 'progress-steps__indicator';
    if (isCompleted) indicatorClass += ' progress-steps__indicator--completed';
    if (isCurrent) indicatorClass += ' progress-steps__indicator--current';
    if (isUpcoming) indicatorClass += ' progress-steps__indicator--upcoming';

    return (
      <div 
        key={index}
        className="progress-steps__step"
        data-name="ProgressSteps"
        data-node-id="21149:278910"
      >
        <div className="progress-steps__content">
          {index > 0 && (
            <div 
              className={`progress-steps__line ${
                isCompleted || isCurrent 
                  ? 'progress-steps__line--active' 
                  : 'progress-steps__line--inactive'
              }`}
            />
          )}
          <div className={indicatorClass}>
            {isCompleted ? (
              <svg 
                className="progress-steps__checkmark" 
                viewBox="0 0 16 16" 
                fill="none"
                aria-hidden="true"
              >
                <path 
                  d="M13.3333 4L6 11.3333L2.66667 8" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <span className="progress-steps__number" aria-label={`Step ${index + 1}`}>
                {index + 1}
              </span>
            )}
          </div>
        </div>
        <div className="progress-steps__label-container">
          <div className="progress-steps__label-wrapper">
            <p className={`progress-steps__label ${
              isUpcoming ? 'progress-steps__label--inactive' : ''
            }`}>
              {step.label || `Step ${index + 1}`}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div 
      className={`progress-steps ${className}`}
      role="progressbar"
      aria-valuenow={currentStep + 1}
      aria-valuemin="1"
      aria-valuemax={steps.length}
      aria-label="Progress indicator"
    >
      {steps.map((step, index) => renderStepIndicator(step, index))}
    </div>
  );
};

export default ProgressSteps;

