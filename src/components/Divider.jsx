import React from 'react';
import './Divider.css';

const Divider = ({ type = 'full', className = '' }) => {
  const nodeId = type === 'full' ? '10:232' : '7:105';
  const lineNodeId = type === 'full' ? '10:234' : '7:104';
  const dataName = type === 'full' ? 'divider-full' : 'divider-half';

  return (
    <div 
      className={`divider divider--${type} ${className}`}
      role="separator"
      aria-orientation="horizontal"
      data-name={dataName}
      data-node-id={nodeId}
    >
      <div 
        className="divider-line" 
        data-node-id={lineNodeId}
      />
    </div>
  );
};

export default Divider;

