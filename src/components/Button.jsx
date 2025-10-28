import React from 'react';
import './Button.css';

const Button = ({ label = 'Label', onClick, className = '' }) => {
  return (
    <button 
      className={`button ${className}`}
      onClick={onClick}
      data-name="Button"
      data-node-id="21149:269422"
    >
      <div className="button-content" data-name="Content">
        <span className="button-label">{label}</span>
      </div>
    </button>
  );
};

export default Button;

