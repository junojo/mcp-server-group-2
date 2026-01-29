import React, { useState, useRef, useEffect } from 'react';
import './TextInput.css';

/**
 * TextInput Component
 * 
 * A flexible text input field following Uber Base Gallery design system
 * 
 * @param {string} label - Label text for the input
 * @param {string} hint - Helper text below the input
 * @param {string} errorMessage - Error message to display
 * @param {string} placeholder - Placeholder text
 * @param {string} value - Controlled value
 * @param {string} type - Input type (text, email, password, tel, url)
 * @param {string} state - Visual state: 'enabled', 'active', 'error', 'readonly', 'disabled'
 * @param {boolean} showLabel - Show/hide label
 * @param {boolean} showHint - Show/hide hint text
 * @param {boolean} required - Mark field as required
 * @param {boolean} disabled - Disable the input
 * @param {boolean} autoFocus - Auto focus on mount
 * @param {number} maxLength - Maximum character length
 * @param {string} leftIcon - Icon name for left side (optional)
 * @param {string} rightIcon - Icon name for right side (optional)
 * @param {boolean} clearable - Show clear button when has value
 * @param {Function} onChange - Change event handler
 * @param {Function} onFocus - Focus event handler
 * @param {Function} onBlur - Blur event handler
 * @param {Function} onClear - Clear button click handler
 * @param {string} className - Additional CSS classes
 */
const TextInput = ({
  label = 'Label',
  hint = 'Hint text',
  errorMessage = '',
  placeholder = '',
  value = '',
  type = 'text',
  state = 'enabled',
  showLabel = true,
  showHint = true,
  required = false,
  disabled = false,
  autoFocus = false,
  maxLength,
  leftIcon = '',
  rightIcon = '',
  clearable = false,
  onChange,
  onFocus,
  onBlur,
  onClear,
  className = ''
}) => {
  const [internalValue, setInternalValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef(null);

  // Sync external value changes
  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  // Auto focus
  useEffect(() => {
    if (autoFocus && inputRef.current && state !== 'readonly' && !disabled) {
      inputRef.current.focus();
    }
  }, [autoFocus, state, disabled]);

  const isControlled = onChange !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const isReadonly = state === 'readonly';
  const isError = state === 'error';
  const isDisabled = disabled || state === 'disabled';
  const isActive = (state === 'active' || isFocused) && !isDisabled && !isReadonly;

  const handleChange = (e) => {
    const newValue = e.target.value;
    
    if (!isControlled) {
      setInternalValue(newValue);
    }
    
    if (onChange) {
      onChange(e);
    }
  };

  const handleFocus = (e) => {
    if (!isDisabled && !isReadonly) {
      setIsFocused(true);
      if (onFocus) {
        onFocus(e);
      }
    }
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    if (onBlur) {
      onBlur(e);
    }
  };

  const handleClear = () => {
    const syntheticEvent = {
      target: { value: '' },
      currentTarget: { value: '' }
    };
    
    if (!isControlled) {
      setInternalValue('');
    }
    
    if (onChange) {
      onChange(syntheticEvent);
    }
    
    if (onClear) {
      onClear();
    }
    
    // Focus back to input after clearing
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const getInputClassName = () => {
    const classes = ['text-input-field'];
    
    if (isError) classes.push('text-input-field--error');
    else if (isActive) classes.push('text-input-field--active');
    else if (isReadonly) classes.push('text-input-field--readonly');
    else if (isDisabled) classes.push('text-input-field--disabled');
    else if (currentValue) classes.push('text-input-field--filled');
    
    if (leftIcon) classes.push('text-input-field--with-left-icon');
    if (rightIcon || (clearable && currentValue) || type === 'password') {
      classes.push('text-input-field--with-right-icon');
    }
    
    return classes.join(' ');
  };

  const inputId = `text-input-${label.toLowerCase().replace(/\s+/g, '-')}-${Math.random().toString(36).substr(2, 9)}`;
  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className={`text-input ${className}`} data-name="TextInput">
      {showLabel && (
        <div className="text-input-label" data-name="Label">
          <label htmlFor={inputId} className="text-input-label-text">
            {label}
            {required && <span className="text-input-label-required" aria-label="required">*</span>}
          </label>
        </div>
      )}
      
      <div className={`text-input-container ${getInputClassName()}`} data-name="Input Container">
        {leftIcon && (
          <div className="text-input-icon text-input-icon--left" aria-hidden="true">
            <span className="text-input-icon-content">{leftIcon}</span>
          </div>
        )}
        
        <input
          ref={inputRef}
          id={inputId}
          type={inputType}
          className="text-input-element"
          value={currentValue}
          placeholder={placeholder}
          disabled={isDisabled}
          readOnly={isReadonly}
          required={required}
          maxLength={maxLength}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          aria-label={label}
          aria-invalid={isError}
          aria-describedby={showHint ? `${inputId}-hint` : undefined}
          aria-required={required}
          data-name="Input Element"
        />
        
        {type === 'password' && currentValue && (
          <button
            type="button"
            className="text-input-action text-input-action--password"
            onClick={togglePasswordVisibility}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            tabIndex={-1}
          >
            {showPassword ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 2.5L17.5 17.5M8.5 8.5C8.18 8.82 8 9.23 8 9.67C8 10.59 8.74 11.33 9.67 11.33C10.11 11.33 10.52 11.15 10.84 10.83M14.5 14.5C13.15 15.5 11.58 16 10 16C6.5 16 3.5 13.5 2 10C2.91 8.08 4.24 6.5 5.84 5.34M10 4C13.5 4 16.5 6.5 18 10C17.45 11.23 16.67 12.33 15.72 13.23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 10C3.5 6.5 6.5 4 10 4C13.5 4 16.5 6.5 18 10C16.5 13.5 13.5 16 10 16C6.5 16 3.5 13.5 2 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            )}
          </button>
        )}
        
        {clearable && currentValue && type !== 'password' && !isReadonly && !isDisabled && (
          <button
            type="button"
            className="text-input-action text-input-action--clear"
            onClick={handleClear}
            aria-label="Clear input"
            tabIndex={-1}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="8" fill="currentColor" opacity="0.12"/>
              <path d="M7.5 7.5L12.5 12.5M12.5 7.5L7.5 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        )}
        
        {rightIcon && !clearable && type !== 'password' && (
          <div className="text-input-icon text-input-icon--right" aria-hidden="true">
            <span className="text-input-icon-content">{rightIcon}</span>
          </div>
        )}
      </div>
      
      {showHint && (hint || errorMessage) && (
        <div className="text-input-hint" id={`${inputId}-hint`} data-name="Hint">
          {isError && (
            <svg 
              className="text-input-hint-icon" 
              width="14" 
              height="14" 
              viewBox="0 0 14 14" 
              fill="none"
              aria-hidden="true"
            >
              <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              <path d="M7 4v3.5M7 10v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          )}
          <span className={`text-input-hint-text ${isError ? 'text-input-hint-text--error' : ''}`}>
            {isError && errorMessage ? errorMessage : hint}
          </span>
        </div>
      )}
    </div>
  );
};

export default TextInput;

