import React, { useState, useRef, useEffect } from 'react';
import './CodeInput.css';

const CodeInput = ({
  length = 4,
  label = 'Label',
  hint = 'Hint',
  showLabel = true,
  showHint = true,
  secure = true,
  state = 'enabled', // enabled, active, error, readonly, pressed
  value = '',
  onChange,
  onComplete,
  errorMessage,
  className = '',
  disabled = false,
  autoFocus = false,
}) => {
  const [values, setValues] = useState(Array(length).fill(''));
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (value) {
      const valueArray = value.split('').slice(0, length);
      setValues([...valueArray, ...Array(length - valueArray.length).fill('')]);
    }
  }, [value, length]);

  useEffect(() => {
    if (autoFocus && inputRefs.current[0] && state !== 'readonly') {
      inputRefs.current[0].focus();
    }
  }, [autoFocus, state]);

  const handleChange = (index, newValue) => {
    if (state === 'readonly' || disabled) return;

    // Only allow single character
    const sanitizedValue = newValue.slice(-1);
    
    const newValues = [...values];
    newValues[index] = sanitizedValue;
    setValues(newValues);

    // Call onChange callback
    if (onChange) {
      onChange(newValues.join(''));
    }

    // Move to next input if value was entered
    if (sanitizedValue && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check if complete
    if (newValues.every(v => v !== '') && onComplete) {
      onComplete(newValues.join(''));
    }
  };

  const handleKeyDown = (index, e) => {
    if (state === 'readonly' || disabled) return;

    if (e.key === 'Backspace') {
      if (!values[index] && index > 0) {
        // If current is empty, move to previous and clear it
        const newValues = [...values];
        newValues[index - 1] = '';
        setValues(newValues);
        inputRefs.current[index - 1]?.focus();
        
        if (onChange) {
          onChange(newValues.join(''));
        }
      } else if (values[index]) {
        // Clear current value
        const newValues = [...values];
        newValues[index] = '';
        setValues(newValues);
        
        if (onChange) {
          onChange(newValues.join(''));
        }
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleFocus = (index) => {
    if (state !== 'readonly' && !disabled) {
      setActiveIndex(index);
    }
  };

  const handleBlur = () => {
    setActiveIndex(-1);
  };

  const handlePaste = (e) => {
    if (state === 'readonly' || disabled) return;
    
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, length);
    const newValues = pastedData.split('');
    
    // Fill remaining slots with empty strings
    while (newValues.length < length) {
      newValues.push('');
    }
    
    setValues(newValues);
    
    if (onChange) {
      onChange(newValues.join(''));
    }

    // Focus last filled input or first empty
    const lastFilledIndex = Math.min(pastedData.length, length - 1);
    inputRefs.current[lastFilledIndex]?.focus();

    // Check if complete
    if (newValues.every(v => v !== '') && onComplete) {
      onComplete(newValues.join(''));
    }
  };

  const getSlotClassName = (index) => {
    const classes = ['code-input-slot'];
    
    if (state === 'error') {
      classes.push('code-input-slot--error');
    } else if (state === 'readonly') {
      classes.push('code-input-slot--readonly');
    } else if (state === 'pressed' && values[index]) {
      classes.push('code-input-slot--pressed');
    } else if (activeIndex === index && state === 'active') {
      classes.push('code-input-slot--active');
    } else if (values[index] && state === 'enabled') {
      classes.push('code-input-slot--filled');
    } else {
      classes.push('code-input-slot--enabled');
    }
    
    return classes.join(' ');
  };

  const getDisplayValue = (index) => {
    const val = values[index];
    if (!val) return '';
    return secure ? '●' : val;
  };

  const isActive = state === 'active' || (state === 'enabled' && activeIndex >= 0);

  return (
    <div className={`code-input ${className}`} data-name="CodeInput">
      {showLabel && (
        <div className="code-input-label" data-name="Input element / Label">
          <span className="code-input-label-text">{label}</span>
        </div>
      )}
      
      <div className="code-input-slots" data-name="input frame">
        {Array.from({ length }).map((_, index) => (
          <div key={index} className={getSlotClassName(index)} data-name="Input element / PIN slot">
            <input
              ref={el => inputRefs.current[index] = el}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={values[index]}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onFocus={() => handleFocus(index)}
              onBlur={handleBlur}
              onPaste={handlePaste}
              disabled={disabled || state === 'readonly'}
              className="code-input-slot-input"
              aria-label={`${label} digit ${index + 1}`}
              aria-invalid={state === 'error'}
            />
            <div className="code-input-slot-content">
              {activeIndex === index && !values[index] && isActive ? (
                <div className="code-input-cursor" data-name="UI/Cursor" />
              ) : (
                <span className="code-input-slot-value">
                  {getDisplayValue(index)}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {showHint && (hint || errorMessage) && (
        <div className={`code-input-hint ${state === 'error' ? 'code-input-hint--error' : ''}`} data-name="Hint">
          {state === 'error' && (
            <svg className="code-input-hint-icon" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              <path d="M7 4v3.5M7 10v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          )}
          <span className="code-input-hint-text">
            {state === 'error' && errorMessage ? errorMessage : hint}
          </span>
        </div>
      )}
    </div>
  );
};

export default CodeInput;

