import React from 'react';
import { IconHome, IconServices, IconActivity, IconAccount } from './Icons';
import './BottomNavigation.css';

const iconComponents = {
  home: IconHome,
  services: IconServices,
  activity: IconActivity,
  account: IconAccount
};

const BottomNavigation = ({ 
  items = [
    { id: 'home', label: 'Home', active: true },
    { id: 'services', label: 'Services', active: false },
    { id: 'activity', label: 'Activity', active: false },
    { id: 'account', label: 'Account', active: false }
  ],
  onItemClick,
  className = '' 
}) => {
  const handleItemClick = (item) => {
    if (onItemClick) {
      onItemClick(item);
    }
  };

  return (
    <nav 
      className={`bottom-navigation ${className}`}
      data-name="bottom-navigation"
      data-node-id="10:332"
      role="navigation"
      aria-label="Bottom navigation"
    >
      <div className="bottom-navigation-container" data-node-id="10:331">
        {items.map((item) => {
          const IconComponent = iconComponents[item.id] || IconHome;
          const iconColor = item.active ? '#000000' : '#afafaf';
          
          return (
            <button
              key={item.id}
              className={`bottom-navigation-item ${item.active ? 'bottom-navigation-item--active' : ''}`}
              onClick={() => handleItemClick(item)}
              aria-current={item.active ? 'page' : undefined}
              data-name={`nav-item-${item.id}`}
            >
              <span className="bottom-navigation-icon">
                <IconComponent color={iconColor} size={32} />
              </span>
              <span className="bottom-navigation-label">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
