import React, { useState } from 'react';
import './RadioListItem.css';

const RadioListItem = ({ 
  label = 'Label', 
  paragraph = 'Paragraph',
  name = 'radio-group',
  value = '',
  defaultSelected = false,
  selected = null,
  disabled = false,
  onChange,
  className = '' 
}) => {
  const [isSelected, setIsSelected] = useState(defaultSelected);
  
  // Use controlled state if selected prop is provided
  const isControlled = selected !== null;
  const currentSelected = isControlled ? selected : isSelected;

  const handleSelect = () => {
    if (disabled) return;
    
    if (!isControlled) {
      setIsSelected(true);
    }
    
    if (onChange) {
      onChange(value);
    }
  };

  // Generate unique id for accessibility
  const radioId = `radio-${name}-${value || Math.random().toString(36).substr(2, 9)}`;

  return (
    <div 
      className={`radio-list-item ${className}`}
      data-name="List item"
      data-node-id="19490:250"
    >
      <div className="radio-list-item__content" data-name="Content frame">
        <div className="radio-list-item__text-frame" data-name="Text frame">
          <label 
            htmlFor={radioId}
            className={`radio-list-item__label ${disabled ? 'disabled' : ''}`}
          >
            {label}
          </label>
          <div className={`radio-list-item__paragraph ${disabled ? 'disabled' : ''}`}>
            {paragraph}
          </div>
        </div>
        
        <div className="radio-list-item__control-container">
          <div className="radio-list-item__control-frame" data-name="Control frame">
            <button
              type="button"
              role="radio"
              id={radioId}
              aria-checked={currentSelected}
              aria-labelledby={radioId}
              disabled={disabled}
              onClick={handleSelect}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSelect();
                }
              }}
              className={`radio-list-item__radio ${currentSelected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
              data-name="Radio"
            >
              <div className="radio-list-item__radio-icon" data-name={currentSelected ? "Selected" : "Unselected"}>
                {currentSelected ? (
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <circle cx="12" cy="12" r="6" fill="currentColor"/>
                  </svg>
                ) : (
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>
      
      <div className="radio-list-item__divider" data-name="Cell divider" />
    </div>
  );
};

export default RadioListItem;

