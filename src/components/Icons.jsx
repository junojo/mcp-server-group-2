/**
 * Icon Library - Uber UI Design System
 * 
 * Collection of SVG icons extracted from the Figma design file.
 * All icons are 32x32px and support color customization via currentColor.
 * 
 * Figma Source: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-
 */

import React from 'react';
import './Icons.css';

/**
 * Home Icon
 * 
 * House/home icon representing the main navigation.
 * 
 * @param {Object} props - Component props
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.color - Icon color (default: currentColor)
 * @param {number} props.size - Icon size in pixels (default: 32)
 * 
 * Figma: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-250
 * Node ID: 10:250
 */
export const IconHome = ({ className = '', color = 'currentColor', size = 32 }) => (
  <svg 
    className={`icon icon-home ${className}`}
    width={size} 
    height={size} 
    viewBox="0 0 32 32" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    data-name="icon-home"
    data-node-id="10:250"
    aria-hidden="true"
  >
    <path 
      d="M16 7L6 15V27H13V19H19V27H26V15L16 7Z" 
      fill={color}
    />
  </svg>
);

/**
 * Services Icon
 * 
 * Grid icon (3x3) representing services, categories, or apps menu.
 * 
 * @param {Object} props - Component props
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.color - Icon color (default: currentColor)
 * @param {number} props.size - Icon size in pixels (default: 32)
 * 
 * Figma: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-294
 * Node ID: 10:294
 */
export const IconServices = ({ className = '', color = 'currentColor', size = 32 }) => (
  <svg 
    className={`icon icon-services ${className}`}
    width={size} 
    height={size} 
    viewBox="0 0 32 32" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    data-name="icon-services"
    data-node-id="10:294"
    aria-hidden="true"
  >
    <rect x="8" y="8" width="5.33" height="5.33" rx="1.33" fill={color}/>
    <rect x="16" y="8" width="5.33" height="5.33" rx="1.33" fill={color}/>
    <rect x="24" y="8" width="5.33" height="5.33" rx="1.33" fill={color}/>
    <rect x="8" y="16" width="5.33" height="5.33" rx="1.33" fill={color}/>
    <rect x="16" y="16" width="5.33" height="5.33" rx="1.33" fill={color}/>
    <rect x="24" y="16" width="5.33" height="5.33" rx="1.33" fill={color}/>
    <rect x="8" y="24" width="5.33" height="5.33" rx="1.33" fill={color}/>
    <rect x="16" y="24" width="5.33" height="5.33" rx="1.33" fill={color}/>
    <rect x="24" y="24" width="5.33" height="5.33" rx="1.33" fill={color}/>
  </svg>
);

/**
 * Activity Icon
 * 
 * Document/receipt icon with bookmark shape representing activity, history, or orders.
 * The icon shows a document with horizontal lines and a notched bottom edge.
 * 
 * @param {Object} props - Component props
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.color - Icon color (default: currentColor)
 * @param {number} props.size - Icon size in pixels (default: 32)
 * 
 * Figma: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-319
 * Node ID: 10:319
 */
export const IconActivity = ({ className = '', color = 'currentColor', size = 32 }) => (
  <svg 
    className={`icon icon-activity ${className}`}
    width={size} 
    height={size} 
    viewBox="0 0 32 32" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    data-name="icon-activity"
    data-node-id="10:319"
    aria-hidden="true"
  >
    <path 
      fillRule="evenodd" 
      clipRule="evenodd" 
      d="M8 7H23V25L19 22.33L16 25L13 22.33L8 25V7ZM11 10.33H20V13.67H11V10.33ZM20 16.33H11V19.67H20V16.33Z" 
      fill={color}
    />
  </svg>
);

/**
 * Account Icon
 * 
 * User profile icon representing account, profile, or user settings.
 * 
 * @param {Object} props - Component props
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.color - Icon color (default: currentColor)
 * @param {number} props.size - Icon size in pixels (default: 32)
 * 
 * Figma: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-325
 * Node ID: 10:325
 */
export const IconAccount = ({ className = '', color = 'currentColor', size = 32 }) => (
  <svg 
    className={`icon icon-account ${className}`}
    width={size} 
    height={size} 
    viewBox="0 0 32 32" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    data-name="icon-account"
    data-node-id="10:325"
    aria-hidden="true"
  >
    <circle cx="16" cy="11.33" r="4" fill={color}/>
    <path 
      d="M9.33 25C9.33 21.87 11.87 19.33 15 19.33H17C20.13 19.33 22.67 21.87 22.67 25V25.67H9.33V25Z" 
      fill={color}
    />
  </svg>
);

/**
 * Icon components map for easy access
 */
export const Icons = {
  home: IconHome,
  services: IconServices,
  activity: IconActivity,
  account: IconAccount
};

/**
 * Get icon component by name
 * 
 * @param {string} name - Icon name ('home', 'services', 'activity', 'account')
 * @returns {React.Component} Icon component
 */
export const getIcon = (name) => {
  return Icons[name] || IconHome;
};

export default Icons;

