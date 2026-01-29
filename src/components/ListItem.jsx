import React, { useState } from 'react';
import './ListItem.css';

const ListItem = ({ 
  label = 'Label', 
  paragraph = 'Paragraph',
  defaultChecked = false,
  disabled = false,
  onChange,
  className = '' 
}) => {
  const [isChecked, setIsChecked] = useState(defaultChecked);

  const handleToggle = () => {
    if (disabled) return;
    const newValue = !isChecked;
    setIsChecked(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <div 
      className={`list-item ${className}`}
      data-name="List item"
      data-node-id="19490:327"
    >
      <div className="list-item__content" data-name="Content frame">
        <div className="list-item__text-frame" data-name="Text frame">
          <div className="list-item__label">{label}</div>
          <div className="list-item__paragraph">{paragraph}</div>
        </div>
        
        <div className="list-item__control-frame" data-name="Control frame">
          <button
            type="button"
            role="switch"
            aria-checked={isChecked}
            disabled={disabled}
            onClick={handleToggle}
            className={`list-item__switch ${isChecked ? 'checked' : ''} ${disabled ? 'disabled' : ''}`}
            data-name="Switch"
          >
            <div className="list-item__switch-track" data-name="Track">
              <div className="list-item__switch-knob" data-name="Knob" />
            </div>
          </button>
        </div>
      </div>
      
      <div className="list-item__divider" data-name="Cell divider" />
    </div>
  );
};

export default ListItem;

