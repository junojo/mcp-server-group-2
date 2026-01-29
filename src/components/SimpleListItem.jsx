import React from 'react';
import './SimpleListItem.css';

const SimpleListItem = ({ 
  label = 'Label',
  onClick,
  disabled = false,
  className = '',
  ...props
}) => {
  const handleClick = () => {
    if (disabled || !onClick) return;
    onClick();
  };

  const handleKeyDown = (e) => {
    if (disabled || !onClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  const isInteractive = !!onClick;

  return (
    <div 
      className={`simple-list-item ${disabled ? 'disabled' : ''} ${isInteractive ? 'interactive' : ''} ${className}`}
      onClick={isInteractive ? handleClick : undefined}
      onKeyDown={isInteractive ? handleKeyDown : undefined}
      tabIndex={isInteractive && !disabled ? 0 : undefined}
      role={isInteractive ? 'button' : undefined}
      aria-disabled={disabled}
      data-name="List item"
      data-node-id="19490:1375"
      {...props}
    >
      <div className="simple-list-item__content" data-name="Content frame">
        <div className="simple-list-item__spacer" data-name="Spacer" />
        
        <div className="simple-list-item__text-frame" data-name="Text frame">
          <div className="simple-list-item__typography" data-name="Typography">
            <p className="simple-list-item__label">{label}</p>
          </div>
        </div>
      </div>
      
      <div className="simple-list-item__divider" data-name="Divider">
        <div className="simple-list-item__cell-divider" data-name="Cell divider" />
      </div>
    </div>
  );
};

export default SimpleListItem;

