import React from 'react';
import './Button.css';

const Button = ({ label = 'Label', onClick, className = '' }) => {
  return (
    <button 
      className={`button ${className}`}
      onClick={onClick}
      data-name="Button"
      data-node-id="21149:269420"
    >
      <div className="button-content" data-name="Content" data-node-id="I21149:269420;84661:188911">
        <span className="button-label" data-node-id="I21149:269420;84661:188913">{label}</span>
      </div>
    </button>
  );
};

export default Button;

